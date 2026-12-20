"""Comparer exactement le code restauré à la publication précédant la migration."""
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/"scripts"))
from mutualiser_moteur_pilote import PILOTES, modifier, LINK, ASSET

BASE = "284d51e34c7bf14ee3a98671985bda0261bd1b7e"
for path in sorted((ROOT/"sourates").glob("*.html")):
    actual = path.read_bytes()
    old = subprocess.check_output(["git","show",BASE+":"+str(path.relative_to(ROOT))],cwd=ROOT)
    if path.stem in PILOTES:
        n,count=PILOTES[path.stem]
        assert actual.count(LINK.encode())==1,path
        assert modifier(actual.decode("utf-8"),n,count,True).encode("utf-8")==old,path
    else:
        assert actual==old,path
subprocess.run(["node","--check",str(ASSET)],check=True,cwd=ROOT)
subprocess.run(["git","diff","--exit-code",BASE,"--","donnees/","assets/lecteur-navigation.js","assets/lecture.js","assets/decoupe.js","assets/extras.js","assets/transitions.js","assets/lecteur-base.css"],check=True,cwd=ROOT)
assert '"assets/lecteur-moteur.js"' in (ROOT/'sw.js').read_text()
print("3 pilotes reconstruits à l’octet, 111 autres lecteurs et données inchangés, moteur valide et précaché.")
