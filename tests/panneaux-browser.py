"""Tiroir natif, cartes intégrées et réglages : interactions réelles Chromium."""
from playwright.sync_api import sync_playwright

BASE = "http://localhost:8765/"
STOCK = """() => Object.fromEntries(Object.keys(localStorage).filter(k=>
 /^(?:s[0-9]+|maryam|qaf)-(?:v|seen)$/.test(k)||['lus','dernier','favoris','sourates-fav'].includes(k)
).sort().map(k=>[k,localStorage.getItem(k)]))"""


def panneau(page, ouvert):
    page.wait_for_function("""o=>{const s=document.getElementById('sheet');
        return s.classList.contains('open')===o&&s.inert===!o&&s.getAttribute('aria-hidden')===String(!o)}""", arg=ouvert)


def charger(page, nom, v=None):
    page.goto(BASE + "sourates/" + nom + ".html" + ("#lire" if nom.startswith("001") else ""), wait_until="load")
    page.wait_for_function("self.mesureLecturePrete")
    if v is not None:
        page.evaluate("v=>go(v-1)", v)
    panneau(page, False)


def position(page):
    return page.locator("#vn").inner_text()


def verifier_retour(page, bouton, position_initiale, stock_initial):
    panneau(page, False)
    page.wait_for_function("s=>document.activeElement===document.querySelector(s)", arg=bouton)
    assert position(page) == position_initiale, (bouton, position(page), position_initiale)
    assert page.evaluate(STOCK) == stock_initial, bouton


with sync_playwright() as p:
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={"width":390,"height":844}, is_mobile=True,
                              has_touch=True, service_workers="block")
    ctx.add_init_script("""localStorage.setItem('transitions-lecture','non');
    localStorage.setItem('defilement-adaptatif','non');localStorage.setItem('ordre','ar')""")
    page = ctx.new_page()
    charger(page, "001-al-fatiha")
    assert page.evaluate("document.getElementById('sx').focus();document.activeElement.id") != "sx"
    initial, stock = position(page), page.evaluate(STOCK)
    premier = page.locator("#ar .w").first
    i = int(premier.get_attribute("data-i"))
    premier.click()
    panneau(page, True)
    page.wait_for_function("document.activeElement.id==='sx'")
    # Toucher le contenu ferme la fiche (choix de Lamine) et rend le focus au mot.
    page.locator("#sheet .big").click()
    verifier_retour(page, f'#ar .w[data-i="{i}"]', initial, stock)
    premier.click()
    panneau(page, True)
    page.wait_for_function("document.activeElement.id==='sx'")
    # Les flèches changent toujours de mot, jamais de verset.
    page.keyboard.press("ArrowLeft")
    page.wait_for_function("i=>+document.querySelector('#ar .w.on').dataset.i===i", arg=i+1)
    # Le dernier contrôle tabulable revient à la croix.
    page.locator("#sheet button[data-m='1']").focus()
    page.keyboard.press("Tab")
    page.wait_for_function("document.activeElement.id==='sx'")
    page.keyboard.press("Escape")
    verifier_retour(page, f'#ar .w[data-i="{i+1}"]', initial, stock)
    print("Fiche de mot : fermeture au toucher du contenu, navigation, tabulation, retour au mot et suivi OK", flush=True)

    page.locator("#go").click()
    panneau(page, True)
    assert page.locator("#sb .grid").is_visible()
    page.keyboard.press("ArrowLeft")
    page.keyboard.press("ArrowRight")
    assert position(page) == initial
    page.locator("#scrim").click(position={"x":10,"y":10})
    verifier_retour(page, "#go", initial, stock)
    print("Grille : flèches bloquées, fermeture extérieure et suivi OK", flush=True)

    charger(page, "002-al-baqara", 17)
    initial, stock = position(page), page.evaluate(STOCK)
    page.locator("#repere-passage").click()
    panneau(page, True)
    page.locator("#repere-detail h2").click()
    verifier_retour(page, "#repere-passage", initial, stock)
    page.locator("#repere-passage").click()
    panneau(page, True)
    page.keyboard.press("ArrowLeft")
    page.keyboard.press("Escape")
    verifier_retour(page, "#repere-passage", initial, stock)
    assert page.locator("#repere-passage").get_attribute("aria-expanded") == "false"
    print("Repère : fermeture au toucher, retour au déclencheur et suivi OK", flush=True)

    page.locator("#lampe").click()
    panneau(page, True)
    page.keyboard.press("ArrowLeft")
    page.locator("#sx").click()
    verifier_retour(page, "#lampe", initial, stock)
    print("Perspective : flèches bloquées, retour et suivi OK", flush=True)

    page.locator("#ligne .vs").click();page.locator("[data-outil=atlas-verset]").click()
    panneau(page, True)
    page.locator("#atlas-tiroir-vue").wait_for(state="visible")
    page.locator("#sx").click()
    verifier_retour(page, "#atlas-verset", initial, stock)
    assert page.locator("#atlas-verset").get_attribute("aria-expanded") == "false"
    print("Atlas : retour et suivi OK", flush=True)

    charger(page, "034-saba")
    versets = page.evaluate("Object.keys(CoranLecteurConfig.EXPLICATIONS).map(Number)")
    for largeur in (320, 390, 430, 768):
        page.set_viewport_size({"width":largeur,"height":844})
        for v in versets:
            page.evaluate("v=>go(v-1)", v)
            page.locator("#ligne .vs").click()
            page.wait_for_function("""() => {
              const b=document.querySelector('[data-outil=infoVerset]'),r=b.getBoundingClientRect();
              return b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
            }""")
            collisions = page.evaluate("""() => {
              const boutons=[...document.querySelectorAll('#outils-verset>button,#infos-verset button')]
              .filter(b=>b.checkVisibility()).map(b=>[b.id,b.getBoundingClientRect()]);
              return boutons.flatMap(([id,r],i)=>boutons.slice(i+1).filter(([_,q])=>
                Math.min(r.right,q.right)-Math.max(r.left,q.left)>1&&Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top)>1
              ).map(([nom])=>[id,nom]));
            }""")
            assert not collisions, (largeur,v,collisions)
    print("Saba :",len(versets)*4,"contrôles géométriques sans collision",flush=True)
    page.set_viewport_size({"width":390,"height":844})
    v=versets[0]
    page.evaluate("v=>go(v-1)",v)
    initial, stock = position(page), page.evaluate(STOCK)
    page.locator("#ligne .vs").click();page.locator("[data-outil=infoVerset]").click()
    panneau(page, True)
    assert page.locator("#sheet .fiche-info").is_visible()
    page.keyboard.press("ArrowLeft")
    page.keyboard.press("Escape")
    verifier_retour(page, "#infoVerset", initial, stock)
    print("Saba : explication conservée, aucune navigation involontaire", flush=True)

    page.goto(BASE + "noms-allah.html", wait_until="load")
    stock=page.evaluate(STOCK)
    page.evaluate("CarteCadre.plein({items:[{s:112,v:1}]})")
    page.wait_for_function("document.querySelector('dialog.carte-plein iframe')?.contentWindow?.mesureLecturePrete")
    cadre=page.frame_locator("dialog.carte-plein iframe")
    cadre.locator("#ar .w").first.click()
    cadre.locator("#sheet.open").wait_for(state="visible")
    cadre.locator("#sx").click()
    cadre.locator('#sheet[aria-hidden="true"]').wait_for(state="attached")
    assert page.locator("dialog.carte-plein[open]").count()==1
    cadre.locator("#ligne .maison").click()
    page.locator("dialog.carte-plein").wait_for(state="detached")
    assert page.evaluate(STOCK)==stock
    print("Carte intégrée : fermeture de la fiche distincte du retour au catalogue", flush=True)

    page.goto(BASE + "index.html",wait_until="load")
    stock=page.evaluate(STOCK)
    reglages=page.locator("#reglages")
    reglages.focus()
    reglages.click()
    page.locator("#rg[open]").wait_for(state="visible")
    section=page.locator('#rg [data-ouvrir="lecture"]')
    section.click()
    assert page.locator('#rg [data-rub="lecture"]').is_visible()
    page.keyboard.press("Escape")
    section.wait_for(state="visible")
    assert section.evaluate("b=>document.activeElement===b")
    page.locator("#rg-done").click()
    page.locator("#rg").wait_for(state="hidden")
    assert reglages.evaluate("b=>document.activeElement===b")
    assert page.evaluate(STOCK)==stock
    print("Réglages : retour du sous-menu, fermeture native et suivi OK", flush=True)
    ctx.close()
    browser.close()
