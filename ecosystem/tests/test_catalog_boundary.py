"""Ensure catalog generation uses the same path boundary as preflight."""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from sync_public_ecosystem import public_html_path
from directory_preflight import safe_path


class CatalogBoundaryTests(unittest.TestCase):
    def test_boundary_exclusions(self):
        for segment in ("offline", "credential", "credentials", "vault", "diagnostic", "diagnostics", "admin", "private", "backup", "stos", ".hidden", "..", "%6fffline"):
            with self.subTest(segment=segment):
                path = f"courses/{segment}/index.html"
                self.assertFalse(safe_path(path))
                self.assertFalse(public_html_path(path))

    def test_normal_public_learning_paths(self):
        for path in ("courses/science/index.html", "Protools/PROSE/editorial-gateway.html", "templates/lesson-plan.html"):
            with self.subTest(path=path):
                self.assertTrue(safe_path(path))
                self.assertTrue(public_html_path(path))

    def test_existing_exclusions_preserved(self):
        for path in ("vendor/index.html", "recovery.html", "offline.html", "course/teacher-keys/index.html"):
            self.assertFalse(public_html_path(path))


if __name__ == "__main__":
    unittest.main()
