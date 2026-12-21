"""Navigation compacte : la partition, les tris et la progression restent natifs."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = "http://localhost:8765/"
COUNTS = [14, 11, 13, 18, 19, 21, 17]
parser = argparse.ArgumentParser()
parser.add_argument("--browser", choices=("chromium", "webkit"), required=True)
args = parser.parse_args()
captures = Path("captures-fatiha") / args.browser
captures.mkdir(parents=True, exist_ok=True)

def photo(page, name):
    page.evaluate("document.fonts.ready")
    page.screenshot(path=str(captures / (name + ".png")), animations="disabled")

def actif(page, i):
    panel = page.locator(f"#famille-{i}")
    panel.wait_for(state="visible")
    page.wait_for_function("(i) => location.hash === '#famille-' + i", arg=i)
    assert page.locator("#fa-famille-tabs a[aria-current=page]").get_attribute("href") == f"#famille-{i}"
    assert page.locator("section.f-panel:not([hidden])").count() == 1
    assert panel.locator(".fo-sourate").count() == COUNTS[i-1]
    assert panel.locator(".fa-tri-exp").is_hidden()
    return panel

def ids(panel):
    return panel.locator(".fo-sourate").evaluate_all("(xs) => xs.map(x=>+x.dataset.n)")

with sync_playwright() as p:
    navigateur = getattr(p,args.browser).launch()
    for width, height, theme, langue in [
        (320,640,"dark","deux"),(390,844,"dark","fr"),
        (430,932,"djohra","ar"),(390,844,"kaaba","deux"),
        (390,844,"soir","ar"),(390,844,"kenzy","fr"),
        (844,390,"light","deux"),(1280,800,"light","fr")
    ]:
        ctx = navigateur.new_context(
            viewport={"width":width,"height":height},
            is_mobile=width<1000,has_touch=width<1000,service_workers="block")
        ctx.route("**/*",lambda route:route.continue_() if route.request.url.startswith(BASE) else route.abort())
        ctx.add_init_script("""(() => {
            if(sessionStorage.getItem('fatiha-compact-test'))return;
            sessionStorage.setItem('fatiha-compact-test','1');
            localStorage.setItem('theme',%r);localStorage.setItem('langue',%r);
            localStorage.setItem('sourates-fav','[1,74]');
            localStorage.setItem('navigation-cartes-v1','vertical');
            localStorage.setItem('dernier','74:2');
            localStorage.setItem('lus','0'.repeat(6236));
        })()""" % (theme,langue))
        page=ctx.new_page()
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(BASE+"fatiha.html#famille-1",wait_until="load")
        page.locator("body > .raccourcis-accueil").wait_for(state="attached")
        panel=actif(page,1)
        page.evaluate("document.fonts.ready")
        # Lecture d'une sourate complète et d'une portion d'une deuxième.
        expected=page.evaluate("""() => {
          let off=0;const segments=[];
          for(const s of [...SOURATES].sort((a,b)=>a.n-b.n)){
            segments.push([s.n,off,s.versets]);off+=s.versets;
          }
          const bits=Array(off).fill('0'),m=new Map(segments.map(([n,o,v])=>[n,[o,v]]));
          const [a,x]=m.get(42),[b,y]=m.get(53);
          bits.fill('1',a,a+x);bits.fill('1',b,b+Math.floor(y/2));
          localStorage.setItem('lus',bits.join(''));
          dispatchEvent(new StorageEvent('storage',{key:'lus'}));
          const total=[...document.querySelectorAll('#famille-1 .fo-sourate')].reduce((t,e)=>t+m.get(+e.dataset.n)[1],0);
          return Math.floor((x+Math.floor(y/2))*100/total);
        }""")
        assert panel.locator(".fo-suivi").get_attribute("data-progression")==str(expected)
        assert panel.locator(".fa-count-full").text_content().startswith("1/14")
        avant=page.evaluate("""() => ['lus','sourates-fav','dernier','navigation-cartes-v1'].map(k=>localStorage.getItem(k))""")
        # Mesures dans le viewport utile, hors barre du bas.
        geom=page.evaluate("""() => {
          const rect=e=>e.getBoundingClientRect();
          const liste=[...document.querySelectorAll('#fa-famille-tabs a')].map(rect);
          const gear=document.querySelector('#reglages');
          const r=gear?rect(gear):null;
          const barre=rect(document.querySelector('body > .raccourcis-accueil'));
          const rows=[...document.querySelectorAll('#famille-1 .fo-sourate')].map(rect);
          const meta=rect(document.querySelector('#famille-1 .fa-compact-meta'));
          const tabs=rect(document.querySelector('#fa-famille-tabs'));
          const verset=rect(document.querySelector('#famille-1 .fo-h'));
          const traduction=document.querySelector('#famille-1 .fo-desc');
          const tr=rect(traduction);
          return {overflow:document.documentElement.scrollWidth>innerWidth+1,
            tabs:liste.length,fit:liste.every(t=>t.left>=0&&t.right<=innerWidth+1&&t.height>=44),
            gearOverlap:r?liste.some(t=>t.left<r.right&&t.right>r.left&&t.top<r.bottom&&t.bottom>r.top):false,
            rows:rows.filter(t=>t.top>=tabs.bottom-1&&t.bottom<=barre.top+1).length,
            meta:meta.height,top:tabs.top,versetVisible:verset.top>=tabs.bottom-1&&verset.bottom<=barre.top,
            traductionVisible:getComputedStyle(traduction).display==='none'||(tr.top>=tabs.bottom-1&&tr.bottom<=barre.top),barre:barre.top};
        }""")
        assert not geom["overflow"] and geom["tabs"]==7 and geom["fit"] and not geom["gearOverlap"],(width,theme,langue,geom)
        if height>=640:
            assert geom["versetVisible"] and geom["traductionVisible"],(width,theme,langue,geom)
            assert geom["rows"] >= (4 if width==320 else 5),(width,theme,langue,geom)
        photo(page,f"{width}-{theme}-{langue}-famille1")
        # Le texte d'orientation est sous le bouton info, pas supprimé.
        info=panel.locator(".fa-tri-info")
        info.click()
        assert panel.locator(".fa-tri-exp .fo-orient").is_visible()
        assert info.get_attribute("aria-expanded")=="true"
        photo(page,f"{width}-{theme}-{langue}-info")
        info.click()
        assert panel.locator(".fa-tri-exp").is_hidden()
        # L'ordre est conservé et les sourates restent les mêmes dans les trois tris.
        initial=ids(panel)
        assert initial[:5]==[42,53,97,41,15]
        for mode in ["textuel","roles","conceptuel"]:
            panel.locator(".fa-tri-open").click()
            page.locator("#faTriChoix[open] [data-tri='"+mode+"']").click()
            page.wait_for_function("(mode)=>JSON.parse(localStorage.getItem('fatiha-ordre-v1'))[1]===mode", arg=mode)
            assert sorted(ids(panel))==sorted(initial)
            assert panel.locator(".fa-tri-exp").is_hidden()
            assert panel.locator(".fo-suivi").get_attribute("data-progression")==str(expected)
        assert ids(panel)==initial
        # Aperçu natif, fermeture et commandes.
        premier=panel.locator(".fo-sourate").first
        premier.click()
        apercu=panel.locator(".fa-apercu").first
        apercu.wait_for(state="visible")
        assert premier.get_attribute("aria-expanded")=="true"
        assert apercu.locator(".fa-lecture-actions [data-v]").count()>=1
        premier.click()
        apercu.wait_for(state="hidden")
        # Défilement : onglets toujours accessibles.
        page.evaluate("scrollTo(0,Math.min(300,document.documentElement.scrollHeight-innerHeight))")
        page.wait_for_timeout(180)
        if height>=640:
            assert page.locator("#fa-famille-tabs").bounding_box()["y"]<=2
        # Chaque onglet mène à sa famille sans repasser par le sommaire.
        partition=set()
        for i in [2,3,4,5,6,7,1]:
            page.locator(f"#fa-famille-tabs a[href='#famille-{i}']").click()
            panel=actif(page,i)
            nums=ids(panel)
            assert len(set(nums))==len(nums) and partition.isdisjoint(nums)
            partition.update(nums)
            if i==7:photo(page,f"{width}-{theme}-{langue}-famille7")
        assert partition==set(range(2,115))
        # Les anciens liens de navigation et la route de sommaire sont préservés.
        panel.locator(".fil-suite .suiv").click()
        panel=actif(page,2)
        panel.locator(".fa-summary-link").click()
        page.locator("#familles").wait_for(state="visible")
        assert page.locator("#fa-famille-tabs").is_hidden()
        page.go_back()
        actif(page,2)
        assert page.evaluate("""() => ['lus','sourates-fav','dernier','navigation-cartes-v1'].map(k=>localStorage.getItem(k))""")==avant
        assert not errors,(width,theme,langue,errors)
        print(args.browser,width,height,theme,langue,"OK ; lignes visibles :",geom["rows"],flush=True)
        ctx.close()
    navigateur.close()
