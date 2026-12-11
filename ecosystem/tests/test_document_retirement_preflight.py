import importlib.util
from pathlib import Path
import subprocess
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / "document_retirement_preflight.py"
spec = importlib.util.spec_from_file_location("preflight", SCRIPT)
preflight = importlib.util.module_from_spec(spec)
spec.loader.exec_module(preflight)


class PreflightTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.git("init", "-q")
        self.git("config", "user.name", "Synthetic Test")
        self.git("config", "user.email", "test@example.invalid")
        self.git("config", "commit.gpgsign", "false")

    def git(self, *args):
        return subprocess.check_output(["git", "-C", str(self.root), *args], stderr=subprocess.DEVNULL)

    def put(self, path, data):
        p = self.root / path
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_bytes(data)

    def commit(self):
        self.git("add", "-A")
        self.git("commit", "-qm", "fixture")

    def oid(self, path):
        return self.git("rev-parse", "HEAD:" + path).decode().strip()

    def test_retained_and_candidate_references(self):
        self.put("old/alpha.md", b"historic")
        self.put("old/beta.md", b"alpha.md")
        self.put("workflow/index.md", b"[link](../old/ALPHA.md)")
        self.put("binary", b"\0alpha.md")
        self.commit()
        targets = {p: self.oid(p) for p in ("old/alpha.md", "old/beta.md")}
        report, refs = preflight.scan(str(self.root), targets)
        self.assertEqual(report["status"], "REVIEW")
        self.assertEqual(report["targets"]["old/alpha.md"]["retained_reference_count"], 2)
        self.assertEqual(report["targets"]["old/alpha.md"]["candidate_reference_count"], 1)
        self.assertEqual(len(refs["old/alpha.md"]), 3)

    def test_no_literal_references_and_untracked_ignored(self):
        self.put("old/alpha.md", b"historic")
        self.commit()
        self.put("untracked.md", b"alpha.md")
        report, _ = preflight.scan(str(self.root), {"old/alpha.md": self.oid("old/alpha.md")})
        self.assertEqual(report["status"], "NO_LITERAL_RETAINED_REFERENCES")

    def test_drift_and_missing_targets(self):
        self.put("alpha.md", b"changed")
        self.commit()
        report, _ = preflight.scan(str(self.root), {"alpha.md": "0" * 40, "missing.md": "1" * 40})
        self.assertEqual(report["status"], "SOURCE_DRIFT")

    def test_missing_head_is_incomplete(self):
        report, _ = preflight.scan(str(self.root), {"alpha.md": "0" * 40})
        self.assertEqual(report["status"], "INCOMPLETE")

    def test_retired_path_absent_or_reintroduced(self):
        self.put("safe.md", b"public information")
        self.commit()
        targets = {"old/alpha.md": None}
        report, _ = preflight.scan(str(self.root), targets)
        self.assertEqual(report["status"], "NO_LITERAL_RETAINED_REFERENCES")
        self.assertEqual(report["targets"]["old/alpha.md"]["expected_state"], "absent")
        self.put("old/alpha.md", b"reintroduced")
        self.commit()
        report, _ = preflight.scan(str(self.root), targets)
        self.assertEqual(report["status"], "SOURCE_DRIFT")

    def test_retired_reference_is_rejected_even_in_candidate(self):
        self.put("old/beta.md", b"alpha.md")
        self.commit()
        report, _ = preflight.scan(str(self.root), {"old/alpha.md": None, "old/beta.md": self.oid("old/beta.md")})
        self.assertEqual(report["status"], "RETIRED_REFERENCE")

    def test_path_hints_and_ambiguous_names(self):
        self.assertEqual(preflight.classify_reference(b"../admin/VALIDATION.md", "docs/index.md", "admin/VALIDATION.md"), "path_hint")
        self.assertEqual(preflight.classify_reference(b"VALIDATION.md", "reports/index.md", "admin/VALIDATION.md"), "ambiguous")
        self.assertEqual(preflight.classify_reference(b"admin/VALIDATION.md and VALIDATION.md", "index.md", "admin/VALIDATION.md"), "mixed")
        self.assertEqual(preflight.classify_reference(b"reports/VALIDATION.md", "index.md", "admin/VALIDATION.md"), "ambiguous")


if __name__ == "__main__":
    unittest.main()
