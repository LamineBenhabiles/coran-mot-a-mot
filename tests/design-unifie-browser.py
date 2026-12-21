"""Contrôle des modèles de catalogue et sous-écrans, sans changer la lecture."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = "http://localhost:8765/"
PAGES = (
    "index.html", "index.html#sourates", "explorer.html", "pratiquer.html",
    "espace.html", "vocabulaire.html", "vocabulaire.html#apprendre",
    "vocabulaire.html#familles", "vocabulaire.html#progression",
    "fatiha.html", "fatiha.html#famille-1", "fil-or.html", "atlas.html",
    "themes.html", "questions.html", "annonces.html", "paraboles.html",
    "personnages.html", "prophetes.html", "sira.html", "vie.html",
    "tesbih.html", "noms-allah.html", "activite.html", "favoris.html",
    "khatm.html", "transfert.html", "recherche.html", "racine.html?r=رحم",
    "salons.html", "spotify.html",
)
THEMES = ("light", "dark", "soir", "kenzy", "djohra", "kaaba")
LANGUES = ("fr", "ar", "deux")
FAVORIS = "[1,74]"
LUS = "1" + "0" * 6235

def contexte(browser, theme, langue, width, height):
    ctx = browser.new_context(
        viewport={"width": width, "height": height},
        is_mobile=width < 1000, has_touch=width < 1000,
        service_workers="block",
    )
    # Aucun appel aux services externes (notamment le salon Firebase).
    ctx.route("**/*", lambda route: route.continue_()
              if route.request.url.startswith(BASE) else route.abort())
    ctx.add_init_script("""(() => {
        if (sessionStorage.getItem('design-test')) return;
        sessionStorage.setItem('design-test','1');
        localStorage.setItem('theme', %r);
        localStorage.setItem('langue', %r);
        localStorage.setItem('navigation-cartes-v1','vertical');
        localStorage.setItem('sourates-fav',%r);
        localStorage.setItem('lus',%r);
    })()""" % (theme, langue, FAVORIS, LUS))
    return ctx

def ouvrir(page, url):
    page.goto(BASE + url, wait_until="load")
    page.evaluate("document.fonts.ready")
    if not url.startswith("spotify"):
        page.locator("body > .raccourcis-accueil").wait_for(state="attached")
    page.wait_for_timeout(150)

def donnees(page):
    return page.evaluate("""() => ({
        favoris:localStorage.getItem('sourates-fav'),
        navigation:localStorage.getItem('navigation-cartes-v1'),
        lus:localStorage.getItem('lus')
    })""")

def enveloppe(page, url):
    m = page.evaluate("""() => {
        const main=document.querySelector('main'), css=getComputedStyle(main);
        return {
            type:document.documentElement.dataset.uiShell,
            nav:document.querySelectorAll('body > .raccourcis-accueil').length,
            oldnav:document.querySelectorAll('nav.onglets').length,
            width:main.getBoundingClientRect().width,
            max:parseFloat(css.maxWidth), viewport:document.documentElement.clientWidth
        };
    }""")
    assert m["type"] == ("outil" if url.startswith("spotify") else "page"), (url, m)
    assert m["nav"] == (0 if url.startswith("spotify") else 1), (url, m)
    assert m["oldnav"] == 0, (url, m)
    assert m["width"] <= min(660, m["viewport"]) + 1, (url, m)
    assert m["max"] == 660, (url, m)
    assert donnees(page) == {"favoris": FAVORIS, "navigation": "vertical", "lus": LUS}, url

def liste(page, selector):
    root = page.locator(selector).first
    root.wait_for(state="visible")
    row = root.locator(":scope > button").first
    row.wait_for(state="visible")
    r = root.evaluate("""e => {
        const b=[...e.querySelectorAll(':scope > button')];
        const style=getComputedStyle(e);
        return {cols:style.gridTemplateColumns, radius:style.borderTopLeftRadius,
                rows:b.map(x=>{const c=getComputedStyle(x),r=x.getBoundingClientRect();
                     return {height:r.height,width:r.width,top:r.top,bottom:r.bottom,
                       bg:c.backgroundImage, radius:c.borderTopLeftRadius};})};
    }""")
    assert len(r["rows"]) >= 2 and len(r["cols"].split()) == 1, (selector, r)
    assert float(r["radius"].removesuffix("px")) >= 12, (selector, r)
    for i, row in enumerate(r["rows"]):
        assert row["height"] >= 63 and row["width"] > 44 and row["bg"] == "none", (selector, row)
        assert row["radius"] == "0px", (selector, row)
        if i: assert abs(r["rows"][i-1]["bottom"] - row["top"]) < 2, (selector, r)
    return root

def interactions(page, dossier, suffix):
    ouvrir(page, "vie.html")
    group = liste(page, "#situations .choix")
    page.screenshot(path=str(dossier / f"vie-{suffix}.png"))
    group.locator("button").first.click()
    page.locator("#situation .tete h1").wait_for(state="visible")
    assert page.locator("#retour-vie").bounding_box()["height"] >= 44
    page.locator("#retour-vie").click()
    page.locator("#situations").wait_for(state="visible")

    ouvrir(page, "annonces.html")
    page.wait_for_function("document.querySelector('#n-bn')?.textContent.includes('621') || document.querySelector('#n-bn')?.textContent.trim().length > 0")
    group = liste(page, ".ui-choice-list")
    page.screenshot(path=str(dossier / f"annonces-{suffix}.png"))
    group.locator("button").first.click()
    page.locator("#lect .carte").wait_for(state="visible")
    assert group.locator("button").first.get_attribute("aria-pressed") == "true"
    page.locator("#retour-annonce").click()
    assert group.locator("button").first.get_attribute("aria-pressed") == "false"

    ouvrir(page, "tesbih.html")
    group = liste(page, ".tb-journey")
    page.screenshot(path=str(dossier / f"tesbih-{suffix}.png"))
    group.locator("button").first.click()
    page.locator("#tb-choice-title").wait_for(state="visible")
    assert page.locator("main > h1.ui-title").is_hidden()
    assert page.locator("#tb-back").bounding_box()["height"] >= 44
    page.screenshot(path=str(dossier / f"tesbih-detail-{suffix}.png"))
    page.locator("#tb-back").click()
    page.locator("#tb-home").wait_for(state="visible")

    ouvrir(page, "questions.html")
    question = page.locator("main>section>details[id^='question-']").first
    second = page.locator("main>section>details[id^='question-']").nth(1)
    assert abs(question.bounding_box()["y"]+question.bounding_box()["height"]-second.bounding_box()["y"]) < 2
    page.screenshot(path=str(dossier / f"questions-{suffix}.png"))
    question.locator("summary").click()
    assert question.get_attribute("open") is not None
    assert donnees(page) == {"favoris": FAVORIS, "navigation": "vertical", "lus": LUS}

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--theme", choices=THEMES, required=True)
    parser.add_argument("--browser", choices=("chromium", "webkit"), default="chromium")
    args = parser.parse_args()
    theme = args.theme
    dossier = Path("captures-design") / theme
    dossier.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = getattr(p, args.browser).launch()
        langue = LANGUES[THEMES.index(theme) % len(LANGUES)]
        c = contexte(browser, theme, langue, 390, 844)
        page = c.new_page()
        for url in PAGES:
            ouvrir(page, url)
            enveloppe(page, url)
            print(theme, langue, url, "enveloppe conforme", flush=True)
        c.close()
        # Chaque thème voit les trois langues et les extrêmes de largeur.
        for i, (w, h) in enumerate(((320, 640), (390, 844), (430, 932), (844, 390), (1280, 800))):
            l = LANGUES[(i+THEMES.index(theme)) % len(LANGUES)]
            c = contexte(browser, theme, l, w, h)
            interactions(c.new_page(), dossier, f"{l}-{w}")
            print(theme, l, w, "choix et retours conformes", flush=True)
            c.close()
        browser.close()

if __name__ == "__main__":
    main()
