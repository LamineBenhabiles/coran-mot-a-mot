"""Autoriser uniquement la suppression CSS documentée lors de l'harmonisation."""
from pathlib import Path
import subprocess

REGLE_ENTETE = b"      body:has(#tesbih-haut) .entete-accueil h1{padding-inline:56px}\n"
DEBUT_LIENS = b"// BEGIN LIENS DIRECTS V16\n"
FIN_LIENS = b"// END LIENS DIRECTS V16"

def verifier_lecture(racine: Path, base: str):
    original = subprocess.check_output(["git", "show", base + ":assets/lecture.js"], cwd=racine)
    assert original.count(REGLE_ENTETE) == 1, base
    actuel = (racine / "assets/lecture.js").read_bytes()
    # Version 16 : bloc autonome et délimité des liens directs, ajouté en fin de fichier.
    assert actuel.count(DEBUT_LIENS) == actuel.count(FIN_LIENS) == 1
    a = actuel.index(DEBUT_LIENS)
    z = actuel.index(FIN_LIENS, a) + len(FIN_LIENS) + 1
    assert z == len(actuel), "Le bloc des liens directs doit terminer lecture.js"
    actuel = actuel[:a]
    assert actuel == original.replace(REGLE_ENTETE, b"", 1), "Delta inattendu dans lecture.js"
    subprocess.run(["node", "--check", "assets/lecture.js"], cwd=racine, check=True)


# La correction ergonomique est un remplacement local et réversible du seul
# gestionnaire de clic du tiroir. Le reste d’extras.js doit rester identique.
ANCIEN_TIROIR = b'  // toucher n\'importe o\xc3\xb9 sur la fiche d\'un mot la ferme (sauf liens et boutons)\n  document.addEventListener("click", function (e) {\n    var sh = e.target.closest && e.target.closest("#sheet");\n    if (!sh || e.target.closest("a,button,summary,input,select,.echos-coraniques,.contrastes-coraniques,#atlas-tiroir")) return;\n    var x = document.getElementById("sx"); if (x) x.click();\n  });'
DEBUT_TIROIR = b"  // BEGIN PANNEAUX CONTEXTUELS COMMUNS"
FIN_TIROIR = b"  // END PANNEAUX CONTEXTUELS COMMUNS"

def verifier_extras(racine: Path, base: str):
    original = subprocess.check_output(["git", "show", base + ":assets/extras.js"], cwd=racine)
    actuel = (racine / "assets/extras.js").read_bytes()
    assert original.count(ANCIEN_TIROIR) == 1
    assert actuel.count(DEBUT_TIROIR) == actuel.count(FIN_TIROIR) == 1
    a = actuel.index(DEBUT_TIROIR)
    z = actuel.index(FIN_TIROIR, a) + len(FIN_TIROIR)
    assert actuel[:a] + ANCIEN_TIROIR + actuel[z:] == original, "Delta inattendu dans extras.js"
    subprocess.run(["node", "--check", "assets/extras.js"], cwd=racine, check=True)
