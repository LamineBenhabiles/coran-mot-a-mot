"""Comparer exactement le code restauré à la publication précédant la migration."""
from pathlib import Path
import subprocess
import sys

from lecteur_invariants import verifier_lecture, verifier_extras

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/"scripts"))
from mutualiser_moteur_pilote import PILOTES, modifier, LINK, ASSET
from mutualiser_navigation_globale import catalogue

BASE = "284d51e34c7bf14ee3a98671985bda0261bd1b7e"
for path,n,count in catalogue():
    actual = path.read_bytes()
    old = subprocess.check_output(["git","show",BASE+":"+str(path.relative_to(ROOT))],cwd=ROOT)
    if LINK.encode() in actual:
        assert actual.count(LINK.encode())==1,path
        assert modifier(actual.decode("utf-8"),n,count,True).encode("utf-8")==old,path
    else:
        assert path.stem not in PILOTES and actual==old,path
subprocess.run(["node","--check",str(ASSET)],check=True,cwd=ROOT)
verifier_lecture(ROOT, BASE)
verifier_extras(ROOT, BASE)
subprocess.run(["git","diff","--exit-code",BASE,"--","donnees/","assets/lecteur-navigation.js","assets/decoupe.js","assets/transitions.js","assets/lecteur-base.css"],check=True,cwd=ROOT)
assert '"assets/lecteur-moteur.js"' in (ROOT/'sw.js').read_text()
print("Tous les moteurs reconstruits à l’octet depuis la version précédant les pilotes ; données inchangées, moteur valide et précaché.")
