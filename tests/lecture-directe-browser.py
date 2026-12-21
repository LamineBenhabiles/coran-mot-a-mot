"""Ce pilote utilise le vrai lecteur, et ne s'active que sur ?direct=1."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = "http://localhost:8765/"
p = argparse.ArgumentParser()
p.add_argument("--browser", choices=("chromium", "webkit"), required=True)
a = p.parse_args()
captures = Path("captures-lecture-directe") / a.browser
captures.mkdir(parents=True, exist_ok=True)

def ouvrir(ctx, path, errs):
    page = ctx.new_page()
    page.on("pageerror",lambda e:errs.append(str(e)))
    page.goto(BASE + path, wait_until="load")
    page.wait_for_function("self.mesureLecturePrete")
    return page

def photo(page, name):
    page.evaluate("document.fonts.ready")
    page.screenshot(path=str(captures / (name + ".png")),animations="disabled")

with sync_playwright() as p:
    browser = getattr(p,a.browser).launch()
    for largeur, hauteur, theme, langue in [(320,640,"light","fr"),(390,844,"dark","deux"),(430,932,"djohra","ar"),(1280,800,"light","deux")]:
        ctx = browser.new_context(viewport={"width":largeur,"height":hauteur},is_mobile=largeur<1000,has_touch=largeur<1000,service_workers="block")
        ctx.route("**/*",lambda r:r.continue_() if r.request.url.startswith(BASE) else r.abort())
        ctx.add_init_script("""(()=>{
          if(sessionStorage.getItem("directe-test"))return;
          sessionStorage.setItem("directe-test","1");
          localStorage.setItem("dernier","74:2");
          localStorage.setItem("s74-v","2");
          localStorage.setItem("sourates-fav","[1,74]");
          localStorage.setItem("navigation-cartes-v1","vertical");
          localStorage.setItem("transitions-lecture","non");
          localStorage.setItem("ordre","ar");
          localStorage.setItem("theme",%r);
          localStorage.setItem("langue",%r);
        })()""" % (theme,langue))
        errs=[]
        page=ouvrir(ctx,"lecture-directe.html",errs)
        page.locator("html[data-lecture-directe='1']").wait_for(state="attached")
        assert "074-al-muddaththir.html?direct=1" in page.url,page.url
        assert page.locator("#ligne .vs b").inner_text()=="2"
        assert page.locator("#direct-catalogue").is_visible()
        assert page.locator("#page").is_visible()
        # En mode pilote, la barre ajoutée et la carte sont utilisables sans chevauchement.
        top=page.locator(".direct-top").bounding_box()
        carte=page.locator("#page").bounding_box()
        nav=page.locator("nav.bar").bounding_box()
        assert top and carte and nav and top["y"]+top["height"]<=carte["y"]+3,(top,carte,nav)
        assert carte["height"]>=250,(largeur,carte)
        assert carte["y"]+carte["height"]<=nav["y"]+8,(largeur,carte,nav)
        photo(page,f"{theme}-{largeur}-lecture")
        avant=page.evaluate("localStorage.getItem('lus')")
        page.locator("#direct-catalogue").click()
        page.locator("#direct-drawer[open]").wait_for()
        assert page.locator("#direct-drawer a[data-sourate]").count()==114
        photo(page,f"{theme}-{largeur}-catalogue")
        page.locator("#direct-search").fill("بقرة")
        page.locator("#direct-search").press("ArrowLeft")
        assert page.locator("#ligne .vs b").inner_text()=="2"
        assert page.locator("#direct-drawer a[data-sourate='2']").count()==1
        assert page.locator("#direct-drawer a[data-sourate]").count()==1
        page.locator("#direct-search").fill("114")
        assert page.locator("#direct-drawer a[data-sourate='114']").count()==1
        page.locator("#direct-drawer [data-mode=parcours]").click()
        assert page.locator("#direct-drawer a[href$='fatiha.html']").is_visible()
        assert page.locator("#direct-drawer a[href$='fil-or.html']").is_visible()
        page.locator("#direct-drawer [data-mode=activites]").click()
        assert page.locator("#direct-drawer a[href$='tesbih.html']").is_visible()
        page.locator("#direct-drawer .direct-head button").click()
        assert page.evaluate("localStorage.getItem('lus')")==avant
        # Fiche native du mot et progression sans quitter le verset.
        page.locator("#ar button.w").first.click()
        page.locator("#sheet.open").wait_for()
        page.locator("#sx").click()
        page.locator("#direct-progression").click()
        page.locator("#direct-stats[open]").wait_for()
        assert page.locator("#direct-stats .direct-metrics strong").count()==3
        photo(page,f"{theme}-{largeur}-progression")
        page.locator("#direct-stats .direct-head button").click()
        page.locator("#direct-settings").click()
        page.locator("#direct-preferences[open]").wait_for()
        assert page.locator("#direct-preferences select").count()==3
        page.locator("#direct-preferences .direct-head button").click()
        # Une autre sourate garde le pilote ; la carte et le geste restent natifs.
        page.locator("#direct-catalogue").click()
        page.locator("#direct-search").fill("1")
        page.locator("#direct-drawer a[data-sourate='1']").click()
        page.locator("html[data-lecture-directe='1']").wait_for(state="attached")
        page.wait_for_function("self.mesureLecturePrete")
        assert "001-al-fatiha.html?direct=1#lire" in page.url,page.url
        page.locator("#next").click()
        assert page.locator("#ligne .vs b").inner_text()=="2"
        assert page.evaluate("localStorage.getItem('dernier')")=="1:2"
        assert page.evaluate("localStorage.getItem('sourates-fav')")=="[1,74]"
        page.locator("#direct-settings").click()
        page.locator("#direct-preferences a").last.click()
        page.wait_for_function("!new URLSearchParams(location.search).has('direct')")
        page.wait_for_function("self.mesureLecturePrete")
        assert page.locator(".direct-top").count()==0
        assert page.locator("#page").is_visible()
        assert page.locator("#ligne .vs b").inner_text()=="2"
        assert not errs,(largeur,errs)
        print(a.browser,largeur,theme,langue,"OK — reprise, 114 sourates, panneaux natifs, navigation, progression, sortie",flush=True)
        ctx.close()
    browser.close()
