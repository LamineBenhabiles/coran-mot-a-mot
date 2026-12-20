"""Tests statiques sans dépendance externe : python -m unittest discover -s tests -p 'test_consolidation.py'."""
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]

class ConsolidationTests(unittest.TestCase):
    def test_114_sourates(self):
        files = list((ROOT / "sourates").glob("*.html"))
        numbers = {int(m.group(1)) for p in files if (m := re.match(r"(\d{3})-", p.name))}
        self.assertEqual(numbers, set(range(1, 115)))

    def test_focus_not_globally_disabled(self):
        source = (ROOT / "assets/couleurs.js").read_text(encoding="utf-8")
        self.assertNotIn("*:focus,*:focus-visible{outline:none", source)
        self.assertIn(":focus:not(:focus-visible)", source)
        css = (ROOT / "assets/design-system.css").read_text(encoding="utf-8")
        self.assertRegex(css, r":focus-visible\s*\{\s*outline:")

    def test_core_pages_present(self):
        for name in ("index.html", "fatiha.html", "tesbih.html"):
            with self.subTest(page=name):
                self.assertTrue((ROOT / name).is_file())

if __name__ == "__main__":
    unittest.main()
