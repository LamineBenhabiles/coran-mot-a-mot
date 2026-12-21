"""Contrôler le titre et les commandes sans modifier les données personnelles."""
import argparse
from playwright.sync_api import sync_playwright

BASE = "http://localhost:8765/"
PAGES = ("index.html", "explorer.html", "vocabulaire.html", "pratiquer.html", "espace.html", "fatiha.html", "noms-allah.html", "activite.html", "atlas.html", "personnages.html")
THEMES = ("light", "dark", "soir", "kenzy", "djohra", "kaaba")
LANGUES = ("fr", "ar", "deux")
TAILLES = ((320, 640), (390, 844), (430, 932), (844, 390), (1280, 800))
MESURE = """() => {
 const titre=document.querySelector('main > h1.ui-title, main > header > h1.ui-title');
 const boutons=[...document.querySelectorAll('body > #reglages.reglages-haut, body > #tesbih-haut')].filter(e=>e.getClientRects().length);
 const bounds=e=>{const {left,right,top,bottom,width,height}=e.getBoundingClientRect();return {left,right,top,bottom,width,height}};
 const textes=[...titre.querySelectorAll('.ui-title-fr,.ui-title-ar')].filter(e=>e.getClientRects().length).flatMap(e=>{const r=document.createRange();r.selectNodeContents(e);return [...r.getClientRects()].map(({left,right,top,bottom})=>({left,right,top,bottom}))});
 const css=getComputedStyle(titre);
 return {langue:document.documentElement.dataset.langue,theme:document.documentElement.dataset.theme,titre:bounds(titre),direction:css.direction,reserve:parseFloat(css.paddingInlineEnd),debut:parseFloat(css.paddingInlineStart),boutons:boutons.map(bounds),textes,barres:document.querySelectorAll('body > .raccourcis-accueil').length,retour:(()=>{const a=[...document.querySelectorAll('a.retour-acc')].find(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');const r=a?.getBoundingClientRect(),t=titre.getBoundingClientRect();return a?(getComputedStyle(titre).direction==='rtl'?t.right-r.left:r.right-t.left):0})(),largeur:document.documentElement.clientWidth};
}"""

def verifier(page, url, langue, taille, theme):
    page.goto(BASE+url, wait_until="load")
    page.locator("body > #reglages.reglages-haut").wait_for(state="visible")
    page.evaluate("document.fonts.ready")
    m=page.evaluate(MESURE)
    cas=(url, langue, taille)
    assert m["langue"] == langue and m["theme"] == theme, (cas,m)
    assert m["direction"] == ("rtl" if langue == "ar" else "ltr"), (cas,m)
    assert m["barres"] == 1, (cas,m)
    assert len(m["boutons"]) == (2 if url == "index.html" else 1), (cas,m)
    assert m["textes"], (cas,m)
    # Certains écrans ont un retour au-dessus du titre : aucune réserve
    # horizontale n’est nécessaire lorsque le titre commence sous les commandes.
    if m["titre"]["top"] < max(c["bottom"] for c in m["boutons"]):
        # Exception : flèche de retour sur la ligne du titre (Al-Fâtiha, Fil d’or) → réserve à gauche.
        assert (m["debut"] <= 1 or (m["retour"] > 0 and m["debut"] >= m["retour"])) and m["reserve"] >= (104 if url == "index.html" else 52), (cas,m)
    for c in m["boutons"]:
        assert c["width"] >= 43.9 and c["height"] >= 43.9, (cas,c)
        assert c["left"] >= -1 and c["right"] <= m["largeur"]+1, (cas,c)
        for t in m["textes"]:
            assert t["right"] <= c["left"]+1 or t["left"] >= c["right"]-1 or t["bottom"] <= c["top"] or t["top"] >= c["bottom"], (cas,t,c)
    for t in m["textes"]:
        assert t["left"] >= -1 and t["right"] <= m["largeur"]+1,(cas,t)
    assert page.evaluate("localStorage.getItem('navigation-cartes-v1')") == "vertical", cas
    assert page.evaluate("localStorage.getItem('sourates-fav')") == "[1,74]", cas
    # Contrôle de la cible, sans ouvrir les réglages ni modifier le suivi.
    assert page.locator("body > #reglages").get_attribute("aria-label"),cas

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument("--theme",choices=THEMES)
args=parser.parse_args()

with sync_playwright() as p:
    browser=p.chromium.launch()
    compte=0
    for i,theme in enumerate(THEMES):
        if args.theme and args.theme != theme:
            continue
        for j,taille in enumerate(TAILLES):
            langue=LANGUES[(i+j)%len(LANGUES)]
            contexte=browser.new_context(viewport={"width":taille[0],"height":taille[1]},is_mobile=taille[0]<1000,has_touch=taille[0]<1000,service_workers="block")
            contexte.add_init_script("""(() => { if(!sessionStorage.getItem('test-entete')) {localStorage.setItem('theme',%r);localStorage.setItem('langue',%r);localStorage.setItem('navigation-cartes-v1','vertical');localStorage.setItem('sourates-fav','[1,74]');sessionStorage.setItem('test-entete','oui')} })()""" % (theme,langue))
            page=contexte.new_page()
            for url in PAGES:
                verifier(page,url,langue,taille,theme)
                compte+=1
            contexte.close()
            print(theme,langue,taille,": 10 en-têtes validés",flush=True)
    browser.close()
print(f"{compte} contrôles d'en-têtes sur les thèmes sélectionnés, 3 langues et 5 fenêtres.",flush=True)
