"""Mutualisation strictement réversible du CSS des 114 sourates."""
from pathlib import Path
import re

root = Path(__file__).resolve().parents[1]
css = (root / "assets/lecteur-base.css").read_bytes()
assert css.endswith(b"\n")
old = b"<style>" + css[:-1]
new = b'<link rel="stylesheet" href="../assets/lecteur-base.css">\n<style>'
pages = sorted(p for p in (root / "sourates").glob("*.html") if re.match(r"\d{3}-", p.name))
assert len(pages) == 114
changes = []
for page in pages:
    data = page.read_bytes()
    if data.count(new) == 1:
        continue
    assert data.count(old) == 1, f"Styles divergents : {page}"
    updated = data.replace(old, new, 1)
    assert updated.replace(new, old, 1) == data, page
    changes.append((page, updated))
for page, data in changes:
    page.write_bytes(data)
assert all(p.read_bytes().count(new) == 1 for p in pages)
print(f"{len(changes)} pages migrées ; 114 pages vérifiées.")
