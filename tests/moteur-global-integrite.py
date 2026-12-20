"""Comparer exactement la migration globale à la publication des trois pilotes."""
import sys
import subprocess
from pathlib import Path

from lecteur_invariants import verifier_lecture, verifier_extras

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/"scripts"))
from mutualiser_navigation_globale import catalogue
from mutualiser_moteur_pilote import PILOTES, modifier, LINK, ASSET

BASE="3be5641901967c3565237a278cdfba6ea2331357"
for path,n,count in catalogue():
    old=subprocess.check_output(["git","show",BASE+":"+str(path.relative_to(ROOT))],cwd=ROOT)
    actual=path.read_bytes()
    assert actual.count(LINK.encode())==1,path
    if path.stem in PILOTES:
        assert actual==old,path
    else:
        assert modifier(actual.decode("utf-8"),n,count,True).encode("utf-8")==old,path
subprocess.run(["node","--check",str(ASSET)],check=True,cwd=ROOT)
verifier_lecture(ROOT, BASE)
verifier_extras(ROOT, BASE)
subprocess.run(["git","diff","--exit-code",BASE,"--","donnees/","assets/lecteur-navigation.js","assets/transitions.js","assets/lecteur-base.css","sourates.js"],check=True,cwd=ROOT)
print("114 moteurs partagés : 111 inversions exactes, 3 pages pilotes inchangées, données et styles préservés.")
