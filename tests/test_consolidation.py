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

    def test_theme_text_contrast(self):
        source = (ROOT / "assets/lecture.js").read_text(encoding="utf-8")
        def luminance(color):
            value = color.lstrip("#")
            if len(value) == 3:
                value = "".join(c * 2 for c in value)
            rgb = [int(value[i:i+2], 16) / 255 for i in (0, 2, 4)]
            rgb = [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in rgb]
            return sum(x * w for x, w in zip(rgb, (.2126, .7152, .0722)))
        palettes = re.findall(r"--bg:(#[0-9a-fA-F]+);--card:(#[0-9a-fA-F]+);--ink:(#[0-9a-fA-F]+);--mut:(#[0-9a-fA-F]+);--red:(#[0-9a-fA-F]+)", source)
        self.assertGreaterEqual(len(palettes), 6)
        for bg, card, ink, muted, accent in palettes:
            for surface in (bg, card):
                for foreground in (ink, muted, accent):
                    with self.subTest(surface=surface, foreground=foreground):
                        a, b = sorted((luminance(surface), luminance(foreground)))
                        self.assertGreaterEqual((b + .05) / (a + .05), 4.5)

    def test_offline_cache_guards(self):
        source = (ROOT / "sw.js").read_text(encoding="utf-8")
        self.assertIn('new Request(u, { cache: "no-cache" })', source)
        self.assertIn('...self.SOURATES.map(s => s.page)', source)
        self.assertIn('k.startsWith("mot-a-mot-")', source)
        self.assertIn('e.request.mode === "navigate"', source)

    def test_shared_reader_styles(self):
        css = ROOT / "assets/lecteur-base.css"
        self.assertTrue(css.is_file())
        self.assertIn('"assets/lecteur-base.css"', (ROOT / "sw.js").read_text(encoding="utf-8"))
        for name in ("001-al-fatiha.html", "002-al-baqara.html", "074-al-muddaththir.html"):
            with self.subTest(page=name):
                source = (ROOT / "sourates" / name).read_text(encoding="utf-8")
                self.assertEqual(source.count('href="../assets/lecteur-base.css"'), 1)
                self.assertLess(source.index('href="../assets/lecteur-base.css"'), source.index("<style>"))

    def test_all_reader_shared_assets(self):
        pages = [p for p in (ROOT / "sourates").glob("*.html") if re.match(r"\d{3}-", p.name)]
        self.assertEqual(len(pages), 114)
        cache = (ROOT / "sw.js").read_text(encoding="utf-8")
        for asset in ("lecteur-base.css", "lecteur-hors-ligne.js"):
            self.assertTrue((ROOT / "assets" / asset).is_file())
            self.assertIn('"assets/' + asset + '"', cache)
            for page in pages:
                with self.subTest(page=page.name, asset=asset):
                    self.assertEqual(page.read_text(encoding="utf-8").count('"../assets/' + asset + '"'), 1)

if __name__ == "__main__":
    unittest.main()
