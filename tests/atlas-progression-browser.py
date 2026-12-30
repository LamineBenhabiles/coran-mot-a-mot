from playwright.sync_api import sync_playwright, expect

BASE = "http://localhost:8765/"
ATLAS = BASE + "atlas.html"

with sync_playwright() as p:
    browser = p.chromium.launch()
    for width, lang in [(390, "deux"), (1280, "fr"), (390, "ar")]:
        context = browser.new_context(viewport={"width":width,"height":844})
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        page.add_init_script(f"localStorage.setItem('langue', {lang!r})")
        page.goto(BASE+"index.html")
        page.evaluate("navigator.serviceWorker.ready")
        page.goto(ATLAS)
        expect(page.locator("#ab-v1")).to_be_visible(timeout=15000)
        expect(page.locator("#ap-entree")).to_be_visible()
        page.locator("#ap-entree").click()
        expect(page.locator(".ap-list a")).to_have_count(112)
        page.locator(".ap-search").fill("guidance")
        expect(page.locator(".ap-list a")).to_have_count(1)
        page.locator(".ap-list a").first.click()
        expect(page.locator(".ap-step")).to_have_count(5)
        expect(page.locator(".ap-reference").first).to_have_attribute("href", BASE+"sourates/087-al-ala.html?v=2")
        assert page.locator(".ap-bridge-links a").count() > 0
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        expect(page.locator("#ab-vue")).to_be_hidden()
        page.locator(".ap-reference").first.click()
        page.wait_for_url("**/087-al-ala.html?v=2")
        page.go_back()
        expect(page.locator(".ap-step")).to_have_count(5)
        page.locator(".ap-bridge-links a[href$='progression=jeune']").first.click()
        expect(page.locator(".ap-step")).to_have_count(3)
        context.set_offline(True)
        page.goto(ATLAS+"?progression=guidance", wait_until="load")
        expect(page.locator(".ap-step")).to_have_count(5, timeout=15000)
        context.set_offline(False)
        page.goto(ATLAS+"?progression=lettres")
        expect(page.locator(".ap-step")).to_have_count(5)
        assert not errors, errors
        print(f"Atlas progression : {width}px, {lang}, navigation et hors ligne OK")
        context.close()
    browser.close()
