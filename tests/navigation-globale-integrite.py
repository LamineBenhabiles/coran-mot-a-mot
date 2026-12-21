"""Vérification intégrale du delta par rapport à la version publiée des pilotes."""
import re
import subprocess
import sys
from pathlib import Path

from lecteur_invariants import verifier_lecture, verifier_extras

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from mutualiser_navigation_globale import catalogue, modifier, PILOTES, LINK
from mutualiser_moteur_pilote import modifier as inverser_moteur, LINK as LIEN_MOTEUR

BASE = "296a7ddae3c1a8a2be1d13888f45871ded5505e3"
for page, n, count in catalogue():
    rel = str(page.relative_to(ROOT))
    original = subprocess.check_output(["git", "show", BASE + ":" + rel], cwd=ROOT)
    source = page.read_bytes().decode("utf-8")
    assert source.count(LINK) == 1, page
    avant_moteur = inverser_moteur(source,n,count,inverse=True) if LIEN_MOTEUR in source else source
    restored = avant_moteur if page.stem in PILOTES else modifier(avant_moteur, n, count, inverse=True)
    assert restored.encode("utf-8") == original, page
    # Vérifier chaque script local réellement présent, pas seulement le composant.
    for code in re.findall(r"<script>(.*?)</script>", source, flags=re.S):
        subprocess.run(["node", "--check"], input=code, text=True, check=True,
                       stdout=subprocess.DEVNULL, cwd=ROOT)
verifier_lecture(ROOT, BASE)
verifier_extras(ROOT, BASE)
subprocess.run(["git", "diff", "--exit-code", BASE, "--", "donnees/", "assets/transitions.js",
                "assets/lecteur-navigation.js",
                "assets/lecteur-base.css", "sourates.js"],
               check=True, cwd=ROOT)
# fatiha.html est une vue de catalogue : le design V24/V25 peut changer sa présentation,
# mais les versets, la partition, les trois tris et les fiches restent identiques.
old_fa=subprocess.check_output(["git","show",BASE+":fatiha.html"],cwd=ROOT).decode("utf-8")
new_fa=(ROOT/"fatiha.html").read_text(encoding="utf-8")
def partie_fa(s):
    start=s.index('<section id="familles">')
    return s[start:s.index("</section></div></div></main>",start)]
assert partie_fa(old_fa)==partie_fa(new_fa),"Al-Fâtiha : contenu des sept familles modifié"
for ident in ("TR","TEXTES","ROLES","PONTS","ANCRAGES_ECHOS","ECHOS_VERSET","ORIENT",
              "PARCOURS","MODES","LIB","EXPL","LOGIQUES","SOURCE"):
    pattern=r"^\s*const "+ident+r"=.*$"
    avant=re.findall(pattern,old_fa,re.M)
    apres=re.findall(pattern,new_fa,re.M)
    assert len(avant)==1 and avant==apres,"Al-Fâtiha : donnée modifiée "+ident
# V25 : l’interaction passe aux cellules communes (accordéon) ; le tri par rôle reste identique.
for debut,fin in (("const rangRole=","function afficherFamille("),):
    assert old_fa[old_fa.index(debut):old_fa.index(fin)]==new_fa[new_fa.index(debut):new_fa.index(fin)],"Al-Fâtiha : interaction ou tri modifié"
print("114/114 lecteurs : inversion exacte des migrations de navigation et de moteur, syntaxe valide ; données, transitions et styles identiques.")
