"""Régression navigateur des trois lecteurs avec les données et le service worker réels."""
from playwright.sync_api import sync_playwright

BASE = "http://localhost:8765/"
PILOTES = [(1, "001-al-fatiha", 7), (2, "002-al-baqara", 286), (74, "074-al-muddaththir", 56)]

with sync_playwright() as p:
    browser = p.chromium.launch()
    for n, nom, nombre in PILOTES:
        context = browser.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        url = BASE + "sourates/" + nom + ".html" + ("#lire" if n == 1 else "")
        page.goto(url, wait_until="load")
        page.evaluate("""n=>{
            localStorage.setItem('s'+n+'-v','2');
            localStorage.setItem('s'+n+'-seen','[1]');
            localStorage.setItem('transitions-lecture','non');
            localStorage.setItem('defilement-adaptatif','non');
            localStorage.setItem('ordre','ar');
            localStorage.setItem('sourates-fav','[1,74]');
        }""",n)
        page.reload(wait_until="load")
        page.wait_for_function("self.mesureLecturePrete")
        page.wait_for_function("!!navigator.serviceWorker.controller",timeout=90000)
        assert page.evaluate("D.length")==nombre
        assert page.evaluate("typeof go")== "function"
        def pos():
            return int(page.evaluate("n=>localStorage.getItem('s'+n+'-v')",n))
        def click(selector):
            page.locator(selector).evaluate("el=>el.click()")
        def mots():
            return page.locator("#ar button.w").evaluate_all("ws=>ws.map(w=>+w.dataset.i)")
        assert pos()==2
        assert page.evaluate("n=>JSON.parse(localStorage.getItem('s'+n+'-seen')).includes(1)",n)
        for offline in (False, True):
            context.set_offline(offline)
            page.reload(wait_until="load")
            page.wait_for_function("self.mesureLecturePrete")
            assert page.evaluate("D.length")==nombre
            assert page.evaluate("typeof self.CoranLecteurNavigation.creer")== "function"
            assert pos()==2
            page.evaluate("go(0)")
            assert pos()==1 and page.locator("#prev").is_disabled()
            initial=mots()
            assert initial and initial[0]==0
            click("#next")
            assert pos() in (1,2)
            click("#prev")
            assert pos()==1 and mots()==initial
            # Retourner la face, choisir un mot puis fermer sa fiche.
            page.evaluate("retourner(true)")
            assert page.locator("#fFr").get_attribute("aria-hidden")=="false"
            page.evaluate("retourner(false)")
            assert page.locator("#fAr").get_attribute("aria-hidden")=="false"
            click("#ar button.w:first-child")
            assert page.locator("#sheet").evaluate("el=>el.classList.contains('open')")
            click("#sx")
            assert not page.locator("#sheet").evaluate("el=>el.classList.contains('open')")
            # Grille et navigation aux bornes ; aucun clic de fin automatique.
            click("#go")
            click('#sb button[data-g="1"]')
            assert pos()==2
            page.evaluate("go(D.length+10,undefined,99)")
            assert pos()==nombre
            assert page.locator("#next").evaluate("el=>el.classList.contains('fin')")
            if n==2:
                # Verset fragmenté: les mêmes indices reviennent en sens inverse.
                i=page.evaluate("D.findIndex(v=>morceaux(v.w).length>1)")
                assert i>=0
                page.evaluate("i=>go(i)",i)
                first=mots()
                click("#next")
                assert pos()==i+1 and mots()[0]==first[-1]+1
                click("#prev")
                assert pos()==i+1 and mots()==first
            page.evaluate("go(1)")
            assert pos()==2 and page.evaluate("localStorage.getItem('sourates-fav')")=="[1,74]"
            print(nom, "hors ligne" if offline else "en ligne", "OK")
        context.set_offline(False)
        # Le réglage des transitions reste actif après une nouvelle ouverture.
        page.evaluate("""n=>{
            localStorage.setItem('s'+n+'-v','1');
            localStorage.setItem('transitions-lecture','oui');
        }""",n)
        page.reload(wait_until="load")
        page.wait_for_function("self.mesureLecturePrete")
        page.locator("#transition-lecture").wait_for(state="attached",timeout=15000)
        assert pos()==1
        click("#next")
        assert page.locator("#transition-lecture").count()==0 and pos()==1
        assert not errors, (nom,errors)
        context.close()
    browser.close()
