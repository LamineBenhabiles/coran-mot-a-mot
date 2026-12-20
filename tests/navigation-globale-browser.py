"""Navigation de chaque sourate dans Chromium, avec stockage et cache réels."""
from playwright.sync_api import sync_playwright

BASE = "http://localhost:8765/"
EXCEPTIONS = {19: "maryam", 50: "qaf"}

with sync_playwright() as p:
    browser = p.chromium.launch()
    context = browser.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append((page.url, str(e))))
    page.goto(BASE + "index.html", wait_until="load")
    catalogue = page.evaluate("SOURATES.map(s=>({n:s.n,page:s.page,count:s.versets}))")
    assert [s["n"] for s in catalogue] == list(range(1,115))
    page.wait_for_function("!!navigator.serviceWorker.controller", timeout=90000)
    prefixes = [EXCEPTIONS.get(s["n"], "s"+str(s["n"])) for s in catalogue]
    page.evaluate("""ks=>{
        for(const k of ks){
          localStorage.setItem(k+'-v','2');
          localStorage.setItem(k+'-seen','[1]');
        }
        localStorage.setItem('transitions-lecture','non');
        localStorage.setItem('defilement-adaptatif','non');
        localStorage.setItem('ordre','ar');
        localStorage.setItem('sourates-fav','[1,74]');
    }""",prefixes)

    def pos(key):
        return int(page.evaluate("k=>localStorage.getItem(k+'-v')",key))
    def click(selector):
        page.locator(selector).evaluate("el=>el.click()")
    def mots():
        return page.locator("#ar button.w").evaluate_all("ws=>ws.map(w=>+w.dataset.i)")

    for offline in (False,True):
        context.set_offline(offline)
        for item,key in zip(catalogue,prefixes):
            n, count = item["n"], item["count"]
            url = BASE + item["page"] + ("#lire" if n == 1 else "")
            page.goto(url,wait_until="load")
            page.wait_for_function("self.mesureLecturePrete")
            assert page.evaluate("D.length")==count, item
            assert page.evaluate("typeof self.CoranLecteurNavigation.creer")== "function", item
            assert pos(key)==2, item
            assert page.evaluate("k=>JSON.parse(localStorage.getItem(k+'-seen')).includes(1)",key),item
            page.evaluate("go(-99)")
            assert pos(key)==1 and page.locator("#prev").is_disabled(),item
            first=mots()
            assert first and first[0]==0,item
            click("#next")
            assert pos(key) in (1,2),item
            click("#prev")
            assert pos(key)==1 and mots()==first,item
            page.evaluate("retourner(true)")
            assert page.locator("#fFr").get_attribute("aria-hidden")=="false",item
            page.evaluate("retourner(false)")
            assert page.locator("#fAr").get_attribute("aria-hidden")=="false",item
            click("#go")
            click('#sb button[data-g="1"]')
            assert pos(key)==2,item
            page.evaluate("go(D.length+10,undefined,99)")
            assert pos(key)==count and page.locator("#next").evaluate("el=>el.classList.contains('fin')"),item
            if n==114:
                # Tester la branche native exacte de Khatm, sans toucher aux données personnelles.
                assert page.evaluate("""()=>{
                    const lus=lecture.lus, khatm=lecture.khatm;
                    let appels=0;
                    try{
                        lecture.lus=()=>lecture.total;
                        lecture.khatm=()=>{appels++};
                        document.getElementById('next').onclick();
                        return appels===1;
                    }finally{lecture.lus=lus;lecture.khatm=khatm}
                }"""),item
            page.evaluate("go(1)")
            assert pos(key)==2 and page.evaluate("localStorage.getItem('sourates-fav')")=="[1,74]",item
        print("114/114 navigation, sauvegarde, retournement, grille et bornes", "hors ligne" if offline else "en ligne", "OK")
    context.set_offline(False)
    assert not errors,errors
    context.close()
    browser.close()
