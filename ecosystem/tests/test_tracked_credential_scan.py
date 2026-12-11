import importlib.util
import json
from pathlib import Path
import subprocess
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / "tracked_credential_scan.py"
spec = importlib.util.spec_from_file_location("scanner", SCRIPT)
scanner = importlib.util.module_from_spec(spec)
spec.loader.exec_module(scanner)


def command(root, *args):
    return subprocess.run(["git", "-C", str(root), *args], check=True,
                          stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


class ScannerTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        command(self.root, "init", "-q")
        command(self.root, "config", "user.name", "Synthetic Test")
        command(self.root, "config", "user.email", "test@example.invalid")
        command(self.root, "config", "commit.gpgsign", "false")

    def commit(self):
        command(self.root, "add", "-A")
        command(self.root, "commit", "-qm", "synthetic fixture")

    def test_known_formats(self):
        fixtures = {
            "PRIVATE_KEY_HEADER": b"-----BEGIN " + b"PRIVATE KEY-----",
            "GITHUB_TOKEN": b"gh" + b"p_" + b"A" * 36,
            "AWS_ACCESS_KEY_ID": b"AK" + b"IA" + b"A" * 16,
            "STRIPE_LIVE_SECRET": b"sk_" + b"live_" + b"A" * 24,
            "SLACK_TOKEN": b"xox" + b"b-" + b"A" * 24,
            "GOOGLE_API_KEY": b"AI" + b"za" + b"A" * 35,
            "GITLAB_TOKEN": b"gl" + b"pat-" + b"A" * 24,
            "NPM_TOKEN": b"np" + b"m_" + b"A" * 36,
        }
        for name, value in fixtures.items():
            with self.subTest(rule=name):
                self.assertIsNotNone(scanner.PATTERNS[name].search(value))
        self.assertEqual(set(fixtures), set(scanner.RULES))

    def test_clean_committed_snapshot_only(self):
        (self.root / "safe.txt").write_text("TOKEN=os.environ; https://buy.stripe.com/example; placeholder")
        self.commit()
        (self.root / "untracked.txt").write_bytes(b"gh" + b"p_" + b"A" * 36)
        report = scanner.scan(str(self.root))
        self.assertEqual(report["status"], "NO_MATCHES")
        self.assertEqual(report["scanned_entries"], 1)

    def test_binary_duplicate_paths_and_redaction(self):
        value = b"gh" + b"p_" + b"A" * 36
        for name in ("a.bin", "b.bin"):
            (self.root / name).write_bytes(b"\0" + value)
        (self.root / value.decode()).write_text("safe")
        self.commit()
        p = subprocess.run(["python3", str(SCRIPT), "--root", str(self.root)], capture_output=True)
        self.assertEqual(p.returncode, 1)
        self.assertEqual(json.loads(p.stdout)["rule_file_counts"], {"GITHUB_TOKEN": 3})
        self.assertNotIn(value, p.stdout + p.stderr)
        self.assertNotIn(b"a.bin", p.stdout + p.stderr)

    def test_missing_head_fails_closed(self):
        report = scanner.scan(str(self.root))
        self.assertFalse(report["complete"])
        self.assertEqual(report["status"], "INCOMPLETE")

    def test_gitlink_fails_closed(self):
        (self.root / "safe.txt").write_text("safe")
        self.commit()
        oid = subprocess.check_output(["git", "-C", str(self.root), "rev-parse", "HEAD"]).decode().strip()
        command(self.root, "update-index", "--add", "--cacheinfo", f"160000,{oid},nested")
        command(self.root, "commit", "-qm", "synthetic gitlink")
        report = scanner.scan(str(self.root))
        self.assertEqual(report["unsupported_entries"], 1)
        self.assertEqual(report["status"], "INCOMPLETE")


if __name__ == "__main__":
    unittest.main()
