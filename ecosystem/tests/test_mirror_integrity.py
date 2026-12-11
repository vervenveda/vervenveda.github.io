import importlib.util
from pathlib import Path
import subprocess
import tempfile
import unittest

spec = importlib.util.spec_from_file_location("mirror", Path(__file__).resolve().parents[1] / "mirror_integrity.py")
mirror = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mirror)


class MirrorTests(unittest.TestCase):
    def test_committed_identity_missing_and_drift(self):
        with tempfile.TemporaryDirectory() as root:
            def git(*args):
                subprocess.run(["git", "-C", root, *args], check=True, capture_output=True)
            git("init", "-q")
            git("config", "user.name", "Synthetic")
            git("config", "user.email", "test@example.invalid")
            git("config", "commit.gpgsign", "false")
            a, b = Path(root) / "a", Path(root) / "b"
            a.write_text("same")
            b.write_text("same")
            def commit():
                git("add", "-A")
                git("commit", "-qm", "fixture")
            commit()
            pairs = (("a", "b"),)
            self.assertTrue(mirror.inspect(root, pairs)["ok"])
            b.write_text("different")
            self.assertTrue(mirror.inspect(root, pairs)["ok"])
            commit()
            self.assertFalse(mirror.inspect(root, pairs)["ok"])
            b.unlink()
            commit()
            self.assertFalse(mirror.inspect(root, pairs)["ok"])

    def test_missing_repository(self):
        with tempfile.TemporaryDirectory() as root:
            self.assertFalse(mirror.inspect(root)["complete"])


if __name__ == "__main__":
    unittest.main()
