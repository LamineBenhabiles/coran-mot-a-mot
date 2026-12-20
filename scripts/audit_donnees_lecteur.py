"""Sépare les données D sans réécriture ni changement de portée JS."""
from pathlib import Path
import json
import re
root = Path(__file__).resolve().parents[1]
pages = sorted(p for p in (root / "sourates").glob("*.html") if re.match(r"\d{3}-", p.name))
assert len(pages) == 114
changes = []
for p in pages:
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
# Audit only: do not change pages until cache and consumers are validated.
print(f"{len(changes)} sourates compatibles avec la séparation exacte des données.")
