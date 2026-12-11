#!/usr/bin/env python3
"""Validate declared intentional mirrors in a pinned committed tree."""
import json
import subprocess
import sys

PAIRS = (
    ("assessment-engine/mentor/registry/ecosystem-repositories.json",
     "registry/ecosystem-repositories.json"),
)


def inspect(root, pairs=PAIRS):
    try:
        def git(*args):
            return subprocess.check_output(["git", "--no-replace-objects", "-C", root, *args],
                                           stderr=subprocess.DEVNULL)
        revision = git("rev-parse", "--verify", "HEAD^{commit}").strip().decode("ascii")
        entries = {}
        for entry in git("ls-tree", "-rz", revision).split(b"\0"):
            if entry:
                metadata, path = entry.split(b"\t", 1)
                entries[path.decode("utf-8", "surrogateescape")] = metadata.split()
        results = []
        for canonical, mirror in pairs:
            a, b = entries.get(canonical), entries.get(mirror)
            valid = bool(a and b and a[0] in (b"100644", b"100755") and a == b)
            results.append({"canonical": canonical, "mirror": mirror, "matches": valid})
        return {"complete": True, "ok": bool(results) and all(x["matches"] for x in results),
                "pairs": results}
    except (OSError, ValueError, subprocess.SubprocessError):
        return {"complete": False, "ok": False, "pairs": []}


if __name__ == "__main__":
    report = inspect(sys.argv[1] if len(sys.argv) == 2 else ".")
    print(json.dumps(report, sort_keys=True))
    raise SystemExit(0 if report["ok"] else 1)
