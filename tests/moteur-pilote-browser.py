"""Comparer le DOM du lecteur avant et après sur chaque carte et fiche des pilotes."""
from playwright.sync_api import sync_playwright

PILOTES = [(1,"001-al-fatiha",7),(2,"002-al-baqara",286),(74,"074-al-muddaththir",56)]
SITES = ["http://localhost:8766/","http://localhost:8767/"]
from moteur_snapshot import SNAPSHOT

with sync_playwright() as p:
    browser=p.chromium.launch()
    for numero, nom, count in PILOTES:
        snapshots=[]
        for base in SITES:
            context=browser.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
            page=context.new_page()
            errors=[]
            page.on("pageerror",lambda e:errors.append(str(e)))
            url=base+"sourates/"+nom+".html"+("#lire" if numero==1 else "")
            page.goto(url,wait_until="load")
            page.evaluate("""()=>{
                localStorage.setItem('transitions-lecture','non');
                localStorage.setItem('defilement-adaptatif','non');
                localStorage.setItem('ordre','ar');
            }""")
            page.reload(wait_until="load")
            page.wait_for_function("self.mesureLecturePrete")
            assert page.evaluate("D.length")==count,nom
            assert page.evaluate("typeof go")== "function",nom
            assert page.evaluate("typeof render")== "function",nom
            if base==SITES[1]:
                assert page.locator('script[src="../assets/lecteur-moteur.js"]').count()==1
            snapshots.append(page.evaluate(SNAPSHOT))
            assert not errors,(nom,base,errors)
            context.close()
        assert len(snapshots[0])==len(snapshots[1]),nom
        for old,new in zip(*snapshots):
            assert old==new, (nom,old["i"],old.get("p","fiche"))
        print(nom, count, "versets : DOM cartes/fragments/fiches identique avant/après",len(snapshots[0]),"comparaisons")
    browser.close()
