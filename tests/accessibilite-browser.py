"""Lisibilité et cibles tactiles (version 17), à 390 px.

- aucun texte visible sous 13 px ;
- commandes d'au moins 44 × 44 px, sauf exceptions documentées dans CHARTE.md :
  liens dans le texte, mots du verset, boutons d'outils de la carte de verset (42 px,
  dimensions des cartes inchangées), jours du calendrier d'Activité (7 colonnes),
  pastilles de référence dont la zone de toucher est étendue à 44 px ;
- repère de focus visible à la navigation au clavier (12 tabulations par page).
"""
import os
from playwright.sync_api import sync_playwright

BASE = "http://localhost:8765/"
PAGES = ["index.html", "index.html#sourates", "index.html#comprendre", "explorer.html", "vocabulaire.html", "pratiquer.html", "espace.html",
         "themes.html", "questions.html", "activite.html", "favoris.html", "khatm.html",
         "recherche.html", "personnages.html", "prophetes.html", "paraboles.html", "sira.html",
         "vie.html", "tesbih.html", "noms-allah.html", "annonces.html", "atlas.html", "cartes-fatiha.html",
         "fatiha.html", "fatiha.html#famille-5", "fil-or.html", "racine.html?r=%D8%B1%D8%AD%D9%85",
         "sourates/002-al-baqara.html", "sourates/001-al-fatiha.html#lire"]
MESURE = """() => {
 const vis = e => { const r = e.getBoundingClientRect(); if (!r.width || !r.height) return false;
   const s = getComputedStyle(e); return s.visibility !== 'hidden' && s.display !== 'none'
   && !e.closest('[hidden],[inert],dialog:not([open]),[aria-hidden=true]') };
 const nom = e => (e.id ? '#' + e.id : e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\\s+/)[0] : '')) + ' « ' + e.textContent.trim().slice(0, 20) + ' »';
 const textes = [], cibles = [];
 for (const e of document.querySelectorAll('body *')) {
   if (!vis(e) || ![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
   const f = parseFloat(getComputedStyle(e).fontSize); if (f > 0 && f < 13) textes.push(nom(e) + ' ' + f + 'px');
 }
 for (const e of document.querySelectorAll('button,[role=button],summary,select,input:not([type=hidden]),a[href]')) {
   if (!vis(e)) continue;
   if (e.tagName === 'A') { const p = e.parentElement;
     if (getComputedStyle(e).display === 'inline' && p && [...p.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 2)) continue; }
   if (e.matches('nav.bar :is(#prev,#next), #outils-reserve button')) continue; // V43 : hors écran, pour les lecteurs d'écran
   if (e.matches('#ar .w, #outils-verset > button')) { const r = e.getBoundingClientRect(); if (e.matches('#outils-verset > button') && (r.width < 42 || r.height < 42)) cibles.push(nom(e)); continue; }
   const r = e.getBoundingClientRect();
   let w = r.width, h = r.height;
   if (e.matches('#grille .jour')) { if (w < 40 || h < 44) cibles.push(nom(e)); continue; }
   const apres = getComputedStyle(e, '::after');
   if (apres.content !== 'none' && apres.position === 'absolute') { h += -2 * parseFloat(apres.top || 0); w += -2 * parseFloat(apres.left || 0); }
   if (w < 43.5 || h < 43.5) cibles.push(nom(e) + ' ' + Math.round(w) + '×' + Math.round(h));
 }
 return {textes: textes.slice(0, 8), n: textes.length, cibles: cibles.slice(0, 8), m: cibles.length};
}"""
FOCUS = """() => { const e = document.activeElement; if (!e || e === document.body) return null;
 const s = getComputedStyle(e); return (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none' }"""

with sync_playwright() as p:
    chemin = os.environ.get("CHROMIUM")
    browser = p.chromium.launch(executable_path=chemin) if chemin else p.chromium.launch()
    context = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True,
                                  has_touch=True, service_workers="block")
    page = context.new_page()
    erreurs = []
    for url in PAGES:
        page.goto(BASE + url, wait_until="load")
        page.wait_for_timeout(500)
        r = page.evaluate(MESURE)
        if r["n"]: erreurs.append((url, "textes < 13 px", r["n"], r["textes"]))
        if r["m"]: erreurs.append((url, "cibles < 44 px", r["m"], r["cibles"]))
        invisibles = 0
        for _ in range(12):
            page.keyboard.press("Tab")
            if page.evaluate(FOCUS) is False: invisibles += 1
        if invisibles: erreurs.append((url, "focus clavier invisible", invisibles))
        print(f"{url} : textes, cibles et focus vérifiés", flush=True)
    browser.close()
assert not erreurs, "\n".join(map(str, erreurs))
print(f"{len(PAGES)} pages conformes : textes ≥ 13 px, cibles ≥ 44 px, focus clavier visible")
