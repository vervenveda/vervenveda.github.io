#!/usr/bin/env python3
"""Read-only literal documentation reference preflight; no deletion or source excerpts."""
import collections
import json
import re
import subprocess
import sys

TARGETS = {
    "workflow/logs/2026/11/2026-11-24-gateway-deep-forensic-audit.md": "3e8dc7d68a02e436bd283f4713d740f62322ce7c",
    "admin/ADMIN-INTEGRATION.txt": "0ee73f6edeede874c1cb6f79b8fe5c9637ceca84",
    "admin/MENTOR-COUNCIL.md": "784d3ce576c45036ecb09738e38e2958782158a7",
    "admin/VALIDATION.md": "0d71f22ad509085132365e2520239ac3f9133266",
    "ecosystem/STOS_MIGRATION_EVIDENCE.md": "2c9f3c5331b795ca1a1e5a000af3cdc69e713ee7",
    "migration/STOS_PUBLIC_GATEWAY_CUTOVER.md": "099ec4a69b80cb27ffadb9e936fa5d846975d7ee",
    "tools/ACCOUNT_CLOUD_SOURCE_CALLER.md": "e7aa3acb3cb63e68649954f8270f52787d9cdbb0",
}
SELF = {"ecosystem/document_retirement_preflight.py",
        "ecosystem/tests/test_document_retirement_preflight.py"}


def git(root, *args):
    return subprocess.run(["git", "--no-replace-objects", "-C", root, *args],
                          check=True, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL).stdout


def scan(root, targets=None):
    targets = TARGETS if targets is None else targets
    refs = collections.defaultdict(list)
    verified = {}
    total = scanned = excluded = unsupported = 0
    complete = False
    revision = None
    try:
        revision = git(root, "rev-parse", "--verify", "HEAD^{commit}").strip().decode("ascii")
        entries = git(root, "ls-tree", "-r", "-z", revision).split(b"\0")
        needles = {path: re.compile(re.escape(path.rsplit("/", 1)[-1].encode()), re.I)
                   for path in targets}
        cache = {}
        for entry in entries:
            if not entry:
                continue
            total += 1
            meta, raw_path = entry.split(b"\t", 1)
            mode, kind, oid = meta.split(b" ")
            path = raw_path.decode("utf-8", "surrogateescape")
            if path in targets:
                verified[path] = kind == b"blob" and oid.decode("ascii") == targets[path]
            if kind != b"blob":
                unsupported += 1
                continue
            if path in SELF:
                excluded += 1
                continue
            if oid not in cache:
                data = git(root, "cat-file", "blob", oid.decode("ascii"))
                cache[oid] = [target for target, needle in needles.items() if needle.search(data)]
            for target in cache[oid]:
                if path != target:
                    refs[target].append({"path": path, "candidate": path in targets})
            scanned += 1
        complete = total > 0 and unsupported == 0 and scanned + excluded == total
    except (OSError, ValueError, subprocess.SubprocessError):
        complete = False
    results = {target: {"source_fingerprint_matches": verified.get(target, False),
                        "retained_reference_count": sum(not x["candidate"] for x in refs[target]),
                        "candidate_reference_count": sum(x["candidate"] for x in refs[target])}
               for target in targets}
    # Public CI prints aggregate counts only, not matching paths or text.
    status = ("INCOMPLETE" if not complete else "SOURCE_DRIFT" if not all(verified.get(t, False) for t in targets)
              else "REVIEW" if any(v["retained_reference_count"] for v in results.values())
              else "NO_LITERAL_RETAINED_REFERENCES")
    return {"schema": 1, "revision": revision, "complete": complete,
            "tracked_entries": total, "scanned_entries": scanned, "excluded_tool_entries": excluded,
            "unsupported_entries": unsupported, "targets": results, "status": status}, dict(refs)


if __name__ == "__main__":
    report, _ = scan(sys.argv[1] if len(sys.argv) == 2 else ".")
    print(json.dumps(report, sort_keys=True))
    raise SystemExit(2 if report["status"] in {"INCOMPLETE", "SOURCE_DRIFT"} else 0)
