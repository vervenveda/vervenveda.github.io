#!/usr/bin/env python3
"""Offline, count-only screening of committed Git blobs. Not a secret certification."""
import argparse
import collections
import json
import re
import subprocess

RULES = {
    "PRIVATE_KEY_HEADER": rb"-----BEGIN (?:[A-Z0-9]+ )*PRIVATE KEY-----",
    "GITHUB_TOKEN": rb"\b(?:gh[pousr]_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{70,})\b",
    "AWS_ACCESS_KEY_ID": rb"\b(?:AKIA|ASIA)[A-Z0-9]{16}\b",
    "STRIPE_LIVE_SECRET": rb"\b(?:sk|rk)_live_[A-Za-z0-9]{20,}\b",
    "SLACK_TOKEN": rb"\bxox[baprs]-[A-Za-z0-9-]{20,}\b",
    "GOOGLE_API_KEY": rb"\bAIza[A-Za-z0-9_-]{35}\b",
    "GITLAB_TOKEN": rb"\bglpat-[A-Za-z0-9_-]{20,}\b",
    "NPM_TOKEN": rb"\bnpm_[A-Za-z0-9]{36}\b",
}
PATTERNS = {name: re.compile(rule) for name, rule in RULES.items()}


def git(root, *args):
    return subprocess.run(["git", "--no-replace-objects", "-C", root, *args],
                          stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
                          check=True).stdout


def scan(root):
    hits = collections.Counter()
    scanned = tracked = unsupported = 0
    try:
        # Resolve HEAD once; never read the mutable working tree or follow symlinks.
        revision = git(root, "rev-parse", "--verify", "HEAD^{commit}").strip().decode("ascii")
        entries = git(root, "ls-tree", "-r", "-z", revision).split(b"\0")
        cache = {}
        for entry in entries:
            if not entry:
                continue
            tracked += 1
            metadata, path = entry.split(b"\t", 1)
            mode, kind, oid = metadata.split(b" ")
            if kind != b"blob":
                unsupported += 1
                continue
            # Scan raw bytes, including binary files and symlink target strings.
            if oid not in cache:
                data = git(root, "cat-file", "blob", oid.decode("ascii"))
                cache[oid] = {name for name, pattern in PATTERNS.items() if pattern.search(data)}
            matched = cache[oid] | {name for name, pattern in PATTERNS.items() if pattern.search(path)}
            hits.update(matched)
            scanned += 1
        complete = tracked > 0 and unsupported == 0 and scanned == tracked
    except (OSError, subprocess.SubprocessError, ValueError):
        complete = False
    return {"schema": 1, "scope": "HEAD tracked blobs and paths; known formats only",
            "complete": complete, "tracked_entries": tracked, "scanned_entries": scanned,
            "unsupported_entries": unsupported, "rule_file_counts": dict(sorted(hits.items())),
            "status": "INCOMPLETE" if not complete else "REVIEW" if hits else "NO_MATCHES"}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", default=".")
    report = scan(parser.parse_args().root)
    print(json.dumps(report, sort_keys=True))
    return 2 if not report["complete"] else 1 if report["rule_file_counts"] else 0


if __name__ == "__main__":
    raise SystemExit(main())
