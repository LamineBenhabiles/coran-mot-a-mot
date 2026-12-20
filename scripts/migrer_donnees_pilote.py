"""Sépare les données D sans réécriture ni changement de portée JS."""
from pathlib import Path
import json
import re
root = Path(__file__).resolve().parents[1]
pages = sorted(p for p in (root / "sourates").glob("*.html") if re.match(r"\d{3}-", p.name))
assert len(pages) == 114
changes = []
for p in pages:
    if p.name not in ["001-al-fatiha.html","002-al-baqara.html","074-al-muddaththir.html"]:
        continue
    source = p.read_bytes().decode("utf-8")
    marker = "<script>\nconst D="
    assert source.count(marker) == 1, p
    start = source.index(marker) + len(marker)
    data, length = json.JSONDecoder().raw_decode(source[start:])
    end = start + length
    assert source[end] == ";", p
    assert isinstance(data, list) and data, p
    payload = source[start:end]
    filename = p.stem + ".js"
    external = "const D=" + payload + ";"
    replacement = '<script src="../donnees/' + filename + '"></script>\n<script>'
    original = marker + payload + ";"
    updated = source.replace(original, replacement, 1)
    assert updated.replace(replacement, original, 1) == source, p
    changes.append((p, updated, filename, external))
assert len(changes) == 3
(root / "donnees").mkdir(exist_ok=True)
for p, updated, filename, external in changes:
    (root / "donnees" / filename).write_bytes(external.encode("utf-8"))
    p.write_bytes(updated.encode("utf-8"))
print("Trois sourates migrées sans modification des données.")
