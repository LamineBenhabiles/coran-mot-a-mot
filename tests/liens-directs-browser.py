"""Liens directs vers les versets, retours entre pages et hors ligne (version 16).

Un verset ouvert depuis une autre page (Racines, Thèmes, Favoris…) s'affiche
sans déplacer la position « Reprendre » ; le retour retrouve la page d'origine,
son défilement et ses sections ouvertes, en ligne comme hors ligne.
"""
import os
from playwright.sync_api import sync_playwright

BASE = "http://localhost:8765/"
RACINE = "racine.html?r=%D8%B1%D8%AD%D9%85"  # ر ح م
POSITION = """() => Object.fromEntries(['s2-v','s2-seen','maryam-v','qaf-v','s114-v','dernier','favoris']
  .map(k => [k, localStorage[k] ?? null]))"""
INITIAL = """() => {
  localStorage.setItem('s2-v','120'); localStorage.setItem('s2-seen','[1,2,3,120]');
  localStorage.setItem('maryam-v','7'); localStorage.setItem('qaf-v','3'); localStorage.setItem('s114-v','2');
  localStorage.setItem('dernier','2:120'); localStorage.setItem('favoris','["2:30"]');
}"""
controles = 0


def ok(condition, message):
    global controles
    assert condition, message
    controles += 1


def ouvrir_depuis_racine(page):
    page.goto(BASE + RACINE, wait_until="load")
    page.wait_for_selector(".oc", state="attached")
    page.locator("#c details").nth(1).locator("summary").click()
    bouton = page.locator("#c details").nth(1).locator(".oc").nth(2)
    bouton.scroll_into_view_if_needed()
    y, v = page.evaluate("scrollY"), bouton.get_attribute("data-v")
    ok(y > 200, f"défilement de départ insuffisant : {y}")
    bouton.click()
    page.wait_for_url("**/sourates/002-al-baqara.html?v=" + v)
    page.wait_for_selector("#vn", state="attached")
    page.wait_for_timeout(300)
    return y, v


def retour(page, y, nom="Racines"):
    lien = page.locator("#ligne .maison")
    ok(lien.get_attribute("aria-label") == "Retour · " + nom, lien.get_attribute("aria-label"))
    lien.click()
    page.wait_for_url("**/" + RACINE)
    page.wait_for_function("document.querySelectorAll('#c details[open]').length>0")
    page.wait_for_timeout(300)
    ok(abs(page.evaluate("scrollY") - y) <= 2, (page.evaluate("scrollY"), y))
    ok(page.evaluate("[...document.querySelectorAll('#c details')].map((d,i)=>d.open?i:-1).filter(i=>i>=0)") == [1],
       "sections ouvertes perdues")


def scenario_en_ligne(context):
    page = context.new_page()
    erreurs = []
    page.on("pageerror", lambda e: erreurs.append(str(e)))
    page.goto(BASE + "index.html", wait_until="load")
    page.evaluate(INITIAL)
    avant = page.evaluate(POSITION)

    # 1. Consultation : le verset s'affiche, la position « Reprendre » ne bouge pas.
    y, v = ouvrir_depuis_racine(page)
    ok(page.locator("#vn").inner_text().startswith("Verset " + v), page.locator("#vn").inner_text())
    ok(page.evaluate(POSITION) == avant, ("position de lecture modifiée par une consultation", avant, page.evaluate(POSITION)))
    page.reload(wait_until="load")
    page.wait_for_timeout(300)
    ok(page.locator("#vn").inner_text().startswith("Verset " + v), "verset perdu au rechargement")
    retour(page, y)

    # 2. Lire plus loin depuis le verset consulté : la lecture reprend son suivi normal.
    y, v = ouvrir_depuis_racine(page)
    page.locator("#next").evaluate("b=>b.click()")
    page.wait_for_timeout(300)
    suivant = int(v) + 1
    ok(page.url == BASE + "sourates/002-al-baqara.html", "le lien direct reste dans l'adresse : " + page.url)
    etat = page.evaluate(POSITION)
    ok(etat["s2-v"] == str(suivant) and etat["dernier"] == f"2:{suivant}", etat)
    ok(etat["favoris"] == avant["favoris"], "favoris modifiés")
    retour(page, y)
    page.go_forward()
    page.wait_for_timeout(400)
    ok(page.locator("#vn").inner_text().startswith(f"Verset {suivant}"), "avance de l'historique")

    # 3. Liens directs partageables, préfixes historiques compris.
    page.evaluate(INITIAL)
    avant = page.evaluate(POSITION)
    for chemin, attendu in [("001-al-fatiha.html?v=5#lire", 5), ("019-maryam.html?v=40", 40),
                            ("050-qaf.html?v=16", 16), ("114-an-nas.html?v=6", 6)]:
        page.goto(BASE + "sourates/" + chemin, wait_until="load")
        page.wait_for_timeout(250)
        ok(page.locator("#vn").inner_text().startswith(f"Verset {attendu}"), (chemin, page.locator("#vn").inner_text()))
        ok(not page.evaluate("document.body.classList.contains('dec')"), chemin)
    ok(page.evaluate(POSITION) == avant, ("un lien direct a déplacé une position de lecture", avant, page.evaluate(POSITION)))
    # Numéro invalide : ouverture ordinaire à la position enregistrée.
    for chemin, attendu in [("002-al-baqara.html?v=999", 120), ("019-maryam.html?v=0", 7)]:
        page.goto(BASE + "sourates/" + chemin, wait_until="load")
        page.wait_for_timeout(250)
        ok(page.locator("#vn").inner_text().startswith(f"Verset {attendu}"), (chemin, page.locator("#vn").inner_text()))

    # 4. « Reprendre » explicite (Activité, Continuer…) : la position est bien déplacée
    #    et le retour revient à la page de départ.
    page.goto(BASE + RACINE, wait_until="load")
    page.wait_for_selector(".oc", state="attached")
    page.evaluate("lecture.ouvrir(2,45,SOURATES.find(s=>s.n===2).page)")
    page.wait_for_url("**/sourates/002-al-baqara.html")
    page.wait_for_timeout(300)
    ok(page.locator("#vn").inner_text().startswith("Verset 45"), "reprise explicite")
    ok(page.evaluate("localStorage.getItem('s2-v')") == "45", "reprise explicite non enregistrée")
    ok(page.locator("#ligne .maison").get_attribute("aria-label") == "Retour · Racines", "origine de la reprise")
    ok(not [e for e in erreurs if "update" not in e], erreurs)
    page.close()


def scenario_hors_ligne(browser):
    context = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    page = context.new_page()
    page.goto(BASE + "index.html", wait_until="load")
    page.wait_for_function("navigator.serviceWorker.controller!==null", timeout=180000)
    page.goto(BASE + RACINE, wait_until="load")
    page.wait_for_selector(".oc", state="attached")
    page.evaluate(INITIAL)
    avant = page.evaluate(POSITION)
    context.set_offline(True)
    y, v = ouvrir_depuis_racine(page)
    ok(page.locator("#vn").inner_text().startswith("Verset " + v), "verset hors ligne")
    ok(page.evaluate(POSITION) == avant, "position modifiée hors ligne")
    retour(page, y)
    page.goto(BASE + "sourates/036-ya-sin.html?v=12", wait_until="load")
    page.wait_for_timeout(300)
    ok(page.locator("#vn").inner_text().startswith("Verset 12"), "lien direct hors ligne")
    page.goto(BASE + "racine.html?r=%D9%83%D8%AA%D8%A8", wait_until="load")
    page.wait_for_function("document.querySelector('#c .idee')")
    ok("hors ligne" in page.locator("#c").inner_text(), "message hors ligne d'une racine non gardée")
    context.close()


with sync_playwright() as p:
    chemin = os.environ.get("CHROMIUM")
    browser = p.chromium.launch(executable_path=chemin) if chemin else p.chromium.launch()
    context = browser.new_context(viewport={"width": 390, "height": 844},
                                  is_mobile=True, has_touch=True, service_workers="block")
    scenario_en_ligne(context)
    print("Liens directs et retours en ligne : vérifiés", flush=True)
    context.close()
    scenario_hors_ligne(browser)
    print("Liens directs et retours hors ligne : vérifiés", flush=True)
    browser.close()
print(f"{controles} contrôles réussis")
