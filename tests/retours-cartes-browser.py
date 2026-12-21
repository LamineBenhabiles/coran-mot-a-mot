"""Fermetures réelles et remplacement de lecteur intégré dans Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = "http://localhost:8765/"
DIALOG = "dialog.carte-plein"
CADRE = DIALOG + " iframe"
STOCK = """() => Object.fromEntries(Object.keys(localStorage).filter(k=>
 /^(?:s\\d+|maryam|qaf)-(?:v|seen)$/.test(k)||['lus','dernier','favoris','sourates-fav'].includes(k)
).sort().map(k=>[k,localStorage.getItem(k)]))"""


def ouvrir_depuis(bouton):
    bouton.evaluate("""b=>{b.scrollIntoView({block:'center',behavior:'instant'});
    b.focus({preventScroll:true})}""")
    y = bouton.page.evaluate("scrollY")
    assert y > 100, y
    bouton.click()
    bouton.page.locator(DIALOG + "[open]").wait_for(state="visible")
    return y


def attendre_carte(page):
    page.wait_for_function(
        """sel=>{const f=document.querySelector(sel);
        return f?.contentWindow?.mesureLecturePrete&&f.contentDocument.querySelector('#page')}""", arg=CADRE)
    return page.frame_locator(CADRE)


def ferme(page, bouton, y, initial):
    page.locator(DIALOG).wait_for(state="detached")
    page.wait_for_function("!document.body.classList.contains('carte-plein-fige')")
    page.wait_for_function("window.cadreEtat()===null")
    assert abs(page.evaluate("scrollY") - y) <= 2, (page.evaluate("scrollY"), y)
    assert bouton.evaluate("b=>document.activeElement===b"), "focus perdu"
    assert page.evaluate(STOCK) == initial, "progression de lecture modifiée"


# Une page sans juz.js peut écraser l’état de lecture avant même d’ouvrir une carte.
for fichier in Path(".").glob("*.html"):
    contenu = fichier.read_text(encoding="utf-8")
    if 'assets/lecture.js' in contenu:
        assert 'assets/juz.js' in contenu and contenu.index('assets/juz.js') < contenu.index('assets/lecture.js'), fichier
print("Dépendance du suivi : toutes les pages racines vérifiées", flush=True)

with sync_playwright() as p:
    browser = p.chromium.launch()
    context = browser.new_context(viewport={"width": 390, "height": 844},
                                  is_mobile=True, has_touch=True, service_workers="block")
    page = context.new_page()
    page.goto(BASE + "noms-allah.html", wait_until="load")
    bouton = page.locator("#liste-noms button").nth(38)
    page.evaluate("""() => {
        localStorage.setItem('s112-v','2');
        localStorage.setItem('s112-seen','[1]');
        const lus=Array(6236).fill('0');
        lus[0]=lus[VC.slice(0,111).reduce((a,b)=>a+b,0)]='1';
        localStorage.setItem('lus',lus.join(''));
        localStorage.setItem('dernier','112:1');
        document.body.style.top='7px';
    }""")
    initial = page.evaluate(STOCK)
    y = ouvrir_depuis(bouton)
    attendre_carte(page).locator("#ligne .maison").click()
    ferme(page, bouton, y, initial)
    assert page.evaluate("document.body.style.top") == "7px"
    print("Noms d’Allah : maison, position, focus et progression conservés", flush=True)

    # Au dernier verset, balayer encore doit fermer la liste d'un seul verset.
    page.evaluate("""() => {
      window.__fermetures=0;
      window.__ouvrir=()=>CarteCadre.plein({items:[{s:112,v:1}],apres:()=>__fermetures++});
    }""")
    bouton.evaluate("b=>{b.focus({preventScroll:true});window.__ouvrir()}")
    carte = attendre_carte(page)
    carte.locator("#next.fin").wait_for(state="attached")
    carte.locator("#ar").evaluate("""e=>{const f=(n,x,z)=>{const t=new Touch({identifier:1,target:e,clientX:x,clientY:300});
      e.dispatchEvent(new TouchEvent(n,{bubbles:true,cancelable:true,touches:z?[]:[t],changedTouches:[t]}))};
      setTimeout(()=>{f("touchstart",80);f("touchmove",140);f("touchmove",220);f("touchend",220,1)},50)}""")
    ferme(page, bouton, y, initial)
    assert page.evaluate("__fermetures") == 1
    print("Balayage de fin : retour et callback unique", flush=True)

    # Deux appels dans le même tour JS : aucun panneau vide ni gel orphelin.
    bouton.evaluate("""b=>{b.focus({preventScroll:true});__ouvrir();
       CarteCadre.plein({items:[{s:114,v:1}],apres:()=>__fermetures++})}""")
    assert page.locator(DIALOG).count() == 1
    assert page.evaluate("__fermetures") == 2
    attendre_carte(page).locator("#ligne .maison").click()
    ferme(page, bouton, y, initial)
    assert page.evaluate("__fermetures") == 3
    print("Remplacement synchrone : un panneau, deux callbacks, dégel complet", flush=True)

    # Fermeture native au clavier depuis le document hôte.
    bouton.evaluate("b=>{b.focus({preventScroll:true});__ouvrir()}")
    page.locator(DIALOG).evaluate("d=>d.focus()")
    page.keyboard.press("Escape")
    ferme(page, bouton, y, initial)
    assert page.evaluate("__fermetures") == 4
    print("Échap depuis le panneau : retour et callback unique", flush=True)

    # Une vraie modification de fragment referme le lecteur ; aucune entrée historique ajoutée.
    bouton.evaluate("b=>{b.focus({preventScroll:true});__ouvrir()}")
    page.evaluate("location.hash='test-retour'")
    page.locator(DIALOG).wait_for(state="detached")
    assert page.evaluate("__fermetures") == 5
    assert page.evaluate("!document.body.classList.contains('carte-plein-fige')")
    assert page.evaluate(STOCK) == initial
    print("Changement de fragment : lecteur fermé sans progression", flush=True)

    # Un autre vrai module, avec commandes personnalisées et fermeture native.
    initial = page.evaluate(STOCK)
    for nom in ("vie.html", "questions.html"):
        page.goto(BASE + nom, wait_until="load")
        assert page.evaluate(STOCK) == initial, (nom, "progression écrasée au chargement")
        assert page.evaluate("VC.length===114&&VC.reduce((a,b)=>a+b,0)===6236")
        print(nom, ": ouverture sans perte de progression", flush=True)
    bouton = page.locator("[data-parcours=saqar-pourquoi]")
    bouton.evaluate("b=>b.closest('details').open=true")
    initial = page.evaluate(STOCK)
    y = ouvrir_depuis(bouton)
    attendre_carte(page)
    page.locator(".dialogue-commandes button").first.click()
    ferme(page, bouton, y, initial)
    print("Questions : bouton Fermer, contexte et progression conservés", flush=True)
    context.close()
    browser.close()
