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
    if marker not in source:
        assert source.count('<script src="../donnees/' + p.stem + '.js"></script>') == 1, p
        assert (root / "donnees" / (p.stem + ".js")).is_file(), p
        continue
    assert source.count(marker) == 1, p
    assert re.fullmatch(r"[0-9]{3}-[a-z0-9-]+", p.stem), p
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
assert len(changes) == 111
(root / "donnees").mkdir(exist_ok=True)
for p, updated, filename, external in changes:
    (root / "donnees" / filename).write_bytes(external.encode("utf-8"))
    p.write_bytes(updated.encode("utf-8"))
print("111 sourates migrées sans modification des données.")
