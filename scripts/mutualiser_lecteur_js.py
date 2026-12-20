from pathlib import Path
import re
root = Path(__file__).resolve().parents[1]
js = (root / "assets/lecteur-hors-ligne.js").read_bytes()
old = b"<script>" + js[:-1] + b"</script>"
new = b'<script src="../assets/lecteur-hors-ligne.js"></script>'
pages = sorted(p for p in (root / "sourates").glob("*.html") if re.match(r"\d{3}-", p.name))
assert len(pages) == 114
changes = []
for p in pages:
    data = p.read_bytes()
    assert data.count(old) == 1, p
    updated = data.replace(old, new, 1)
    assert updated.replace(new, old, 1) == data, p
    changes.append((p, updated))
for p, data in changes:
    p.write_bytes(data)
print("114 pages vérifiées et migrées")
