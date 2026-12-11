#!/usr/bin/env python3
"""Count-only screening of unique Git objects reachable from locally available refs and HEAD."""
import collections
import json
import subprocess
import sys
from tracked_credential_scan import PATTERNS, git


def scan_history(root):
    counts = collections.Counter()
    kinds = collections.Counter()
    total = scanned = 0
    complete = False
    try:
        if git(root, "rev-parse", "--is-shallow-repository").strip() != b"false":
            raise ValueError("shallow")
        git(root, "rev-parse", "--verify", "HEAD^{commit}")
        ids = git(root, "rev-list", "--objects", "--no-object-names", "--all", "HEAD").splitlines()
        total = len(set(ids))
        # Read each object exactly once. Raw trees also contain historical path names.
        with subprocess.Popen(["git", "--no-replace-objects", "-C", root, "cat-file", "--batch"],
                              stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                              stderr=subprocess.DEVNULL) as proc:
            try:
                for oid in sorted(set(ids)):
                    proc.stdin.write(oid + b"\n")
                    proc.stdin.flush()
                    actual, kind, size = proc.stdout.readline().split()
                    if actual != oid or kind not in (b"blob", b"tree", b"commit", b"tag"):
                        raise ValueError("unexpected object")
                    size = int(size)
                    if size < 0:
                        raise ValueError("invalid size")
                    data = proc.stdout.read(size)
                    if len(data) != size or proc.stdout.read(1) != b"\n":
                        raise ValueError("truncated object")
                    counts.update(name for name, pattern in PATTERNS.items() if pattern.search(data))
                    kinds[kind.decode("ascii")] += 1
                    scanned += 1
                proc.stdin.close()
                complete = proc.wait() == 0 and total > 0 and scanned == total
            finally:
                if proc.poll() is None:
                    proc.kill()
    except (OSError, ValueError, subprocess.SubprocessError):
        complete = False
    return {"schema": 1, "scope": "unique objects reachable from local refs and HEAD",
            "complete": complete, "reachable_objects": total, "scanned_objects": scanned,
            "object_types": dict(sorted(kinds.items())),
            "rule_object_counts": dict(sorted(counts.items())),
            "status": "INCOMPLETE" if not complete else "REVIEW" if counts else "NO_MATCHES"}


if __name__ == "__main__":
    report = scan_history(sys.argv[1] if len(sys.argv) == 2 else ".")
    print(json.dumps(report, sort_keys=True))
    raise SystemExit(2 if not report["complete"] else 1 if report["rule_object_counts"] else 0)
