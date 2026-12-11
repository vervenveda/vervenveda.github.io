import json
import os
from pathlib import Path
import subprocess
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / "historical_credential_scan.py"


class HistoricalTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name) / "repo"
        self.root.mkdir()
        self.git("init", "-q")
        self.git("config", "user.name", "Synthetic Test")
        self.git("config", "user.email", "test@example.invalid")
        self.git("config", "commit.gpgsign", "false")

    def git(self, *args):
        return subprocess.check_output(["git", "-C", str(self.root), *args], stderr=subprocess.DEVNULL)

    def commit(self, message="fixture"):
        self.git("add", "-A")
        self.git("commit", "-qm", message)

    def scan(self, root=None):
        p = subprocess.run(["python3", str(SCRIPT), str(root or self.root)], capture_output=True)
        return p, json.loads(p.stdout)

    def test_deleted_content_and_redaction(self):
        value = b"gh" + b"p_" + b"A" * 36
        path = self.root / "old.bin"
        path.write_bytes(b"\0" + value)
        self.commit()
        path.unlink()
        self.commit()
        p, result = self.scan()
        self.assertEqual(p.returncode, 1)
        self.assertTrue(result["complete"])
        self.assertEqual(result["rule_object_counts"], {"GITHUB_TOKEN": 1})
        self.assertNotIn(value, p.stdout + p.stderr)
        self.assertNotIn(b"old.bin", p.stdout + p.stderr)

    def test_other_branch_and_commit_message(self):
        (self.root / "safe").write_text("safe")
        self.commit()
        initial = self.git("rev-parse", "HEAD").decode().strip()
        self.git("checkout", "-qb", "side")
        self.git("commit", "--allow-empty", "-qm", "gh" + "p_" + "A" * 36)
        self.git("checkout", "--detach", initial)
        p, result = self.scan()
        self.assertEqual(p.returncode, 1)
        self.assertEqual(result["rule_object_counts"], {"GITHUB_TOKEN": 1})

    def test_clean_history(self):
        (self.root / "safe").write_text("safe")
        self.commit()
        p, result = self.scan()
        self.assertEqual(p.returncode, 0)
        self.assertEqual(result["scanned_objects"], result["reachable_objects"])
        self.assertEqual(result["status"], "NO_MATCHES")

    def test_shallow_history_rejected(self):
        (self.root / "safe").write_text("safe")
        self.commit()
        dest = Path(self.tmp.name) / "shallow"
        subprocess.run(["git", "clone", "-q", "--depth", "1", self.root.as_uri(), str(dest)], check=True)
        p, result = self.scan(dest)
        self.assertEqual(p.returncode, 2)
        self.assertEqual(result["status"], "INCOMPLETE")

    def test_missing_head_rejected(self):
        p, result = self.scan()
        self.assertEqual(p.returncode, 2)
        self.assertFalse(result["complete"])


if __name__ == "__main__":
    unittest.main()
