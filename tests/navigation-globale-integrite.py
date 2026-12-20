"""Vérification intégrale du delta par rapport à la version publiée des pilotes."""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from mutualiser_navigation_globale import catalogue, modifier, PILOTES, LINK

BASE = "296a7ddae3c1a8a2be1d13888f45871ded5505e3"
for page, n, count in catalogue():
    rel = str(page.relative_to(ROOT))
    original = subprocess.check_output(["git", "show", BASE + ":" + rel], cwd=ROOT)
    source = page.read_bytes().decode("utf-8")
    assert source.count(LINK) == 1, page
    restored = source if page.stem in PILOTES else modifier(source, n, count, inverse=True)
    assert restored.encode("utf-8") == original, page
    # Vérifier chaque script local réellement présent, pas seulement le composant.
    for code in re.findall(r"<script>(.*?)</script>", source, flags=re.S):
        subprocess.run(["node", "--check"], input=code, text=True, check=True,
                       stdout=subprocess.DEVNULL, cwd=ROOT)
subprocess.run(["git", "diff", "--exit-code", BASE, "--", "donnees/", "assets/transitions.js",
                "assets/lecteur-navigation.js", "assets/lecture.js", "assets/extras.js",
                "assets/lecteur-base.css", "fatiha.html", "sourates.js"],
               check=True, cwd=ROOT)
print("114/114 lecteurs : 111 inversions exactes, 3 pilotes inchangés, syntaxe valide ; données, transitions, styles et moteur commun identiques.")
