"""Autoriser uniquement la suppression CSS documentée lors de l'harmonisation."""
from pathlib import Path
import subprocess

REGLE_ENTETE = b"      body:has(#tesbih-haut) .entete-accueil h1{padding-inline:56px}\n"

def verifier_lecture(racine: Path, base: str):
    original = subprocess.check_output(["git", "show", base + ":assets/lecture.js"], cwd=racine)
    assert original.count(REGLE_ENTETE) == 1, base
    actuel = (racine / "assets/lecture.js").read_bytes()
    assert actuel == original.replace(REGLE_ENTETE, b"", 1), "Delta inattendu dans lecture.js"
    subprocess.run(["node", "--check", "assets/lecture.js"], cwd=racine, check=True)
