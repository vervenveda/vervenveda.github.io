#!/usr/bin/env python3
"""Read-only literal documentation reference preflight; no deletion or source excerpts."""
import collections
import json
import posixpath
import re
import subprocess
import sys

TARGETS = {
    "workflow/logs/2026/11/2026-11-24-gateway-deep-forensic-audit.md": None,
    "admin/ADMIN-INTEGRATION.txt": None,
    "admin/MENTOR-COUNCIL.md": None,
    "admin/VALIDATION.md": "0d71f22ad509085132365e2520239ac3f9133266",
    "ecosystem/STOS_MIGRATION_EVIDENCE.md": None,
    "migration/STOS_PUBLIC_GATEWAY_CUTOVER.md": None,
    "tools/ACCOUNT_CLOUD_SOURCE_CALLER.md": None,
}
SELF = {"ecosystem/document_retirement_preflight.py",
        "ecosystem/tests/test_document_retirement_preflight.py"}


def git(root, *args):
    return subprocess.run(["git", "--no-replace-objects", "-C", root, *args],
                          check=True, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL).stdout


def classify_reference(data, source, target):
    """Conservative literal path hints, not a full language parser."""
    basename = target.rsplit("/", 1)[-1]
    # A basename-only occurrence stays ambiguous even if a sibling exists.
    pattern = rb"[A-Za-z0-9_./-]*" + re.escape(basename.encode())
    matches = re.findall(pattern, data, re.I)
    resolved = False
    ambiguous = False
    for raw in matches:
        value = raw.decode("ascii")
        if "/" not in value:
            ambiguous = True
            continue
        candidates = {posixpath.normpath(value.lstrip("/")),
                      posixpath.normpath(posixpath.join(posixpath.dirname(source), value))}
        if target in candidates:
            resolved = True
        else:
            ambiguous = True
    return "path_hint" if resolved and not ambiguous else "mixed" if resolved else "ambiguous"


def scan(root, targets=None):
    targets = TARGETS if targets is None else targets
    # None marks an intentionally retired path: it must stay absent.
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
                verified[path] = targets[path] is not None and kind == b"blob" and oid.decode("ascii") == targets[path]
            if kind != b"blob":
                unsupported += 1
                continue
            if path in SELF:
                excluded += 1
                continue
            if oid not in cache:
                data = git(root, "cat-file", "blob", oid.decode("ascii"))
                cache[oid] = (data, [target for target, needle in needles.items() if needle.search(data)])
            data, matched = cache[oid]
            for target in matched:
                if path != target:
                    refs[target].append({"path": path, "candidate": path in targets,
                                         "classification": classify_reference(data, path, target)})
            scanned += 1
        complete = total > 0 and unsupported == 0 and scanned + excluded == total
    except (OSError, ValueError, subprocess.SubprocessError):
        complete = False
    results = {target: {"source_fingerprint_matches": verified.get(target, targets[target] is None),
                        "retained_reference_count": sum(not x["candidate"] for x in refs[target]),
                        "candidate_reference_count": sum(x["candidate"] for x in refs[target])}
               for target in targets}
    for target in targets:
        results[target]["path_hint_count"] = sum(x["classification"] in {"path_hint", "mixed"} for x in refs[target])
        results[target]["ambiguous_count"] = sum(x["classification"] in {"ambiguous", "mixed"} for x in refs[target])
        results[target]["expected_state"] = "absent" if targets[target] is None else "present"
    # Public CI prints aggregate counts only, not matching paths or text.
    status = ("INCOMPLETE" if not complete else "SOURCE_DRIFT" if not all(verified.get(t, targets[t] is None) for t in targets)
              else "RETIRED_REFERENCE" if any(refs[t] for t in targets if targets[t] is None)
              else "REVIEW" if any(v["retained_reference_count"] for v in results.values())
              else "NO_LITERAL_RETAINED_REFERENCES")
    return {"schema": 1, "revision": revision, "complete": complete,
            "tracked_entries": total, "scanned_entries": scanned, "excluded_tool_entries": excluded,
            "unsupported_entries": unsupported, "targets": results, "status": status}, dict(refs)


if __name__ == "__main__":
    report, _ = scan(sys.argv[1] if len(sys.argv) == 2 else ".")
    print(json.dumps(report, sort_keys=True))
    raise SystemExit(2 if report["status"] in {"INCOMPLETE", "SOURCE_DRIFT", "RETIRED_REFERENCE"} else 0)
