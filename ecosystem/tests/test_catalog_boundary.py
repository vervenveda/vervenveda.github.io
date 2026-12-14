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


class SharedOriginTests(unittest.TestCase):
    def test_reviewed_pages_retain_registry_origin_on_sync(self):
        import json
        from sync_public_ecosystem import catalog_url, page_url
        master = json.loads((Path(__file__).resolve().parents[1] / "master-ecosystem-directory.json").read_text())
        changed = set()
        for item in master["entries"]:
            repo, path = item["repository"].split("/")[-1], item["path"]
            original = page_url(repo, path)
            result = catalog_url(repo, path, item)
            if original != result:
                changed.add(item["id"])
                self.assertEqual(result, item["url"])
                self.assertEqual(catalog_url(repo, path, dict(item, status="internal")), original)
                self.assertEqual(catalog_url(repo, path, dict(item, url="https://example.org/")), original)
        self.assertEqual(changed, {
            "academy-diploma", "academy-homeschool", "academy-transcript",
            "higher-career-assess", "higher-career-mentor", "higher-directory-agi",
            "higher-ged", "higher-science", "higher-scholar-entry",
        })


if __name__ == "__main__":
    unittest.main()
