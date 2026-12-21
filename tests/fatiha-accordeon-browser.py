"""Al-Fâtiha en accordéon (V25) : une seule page, une famille ouverte sous son verset,
cellules communes de « Toutes les sourates », tris, aperçus, progression et anciennes adresses."""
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
CLES = "['lus','sourates-fav','dernier','navigation-cartes-v1','fatiha-ordre-v1']"

def photo(page, name):
    page.evaluate("document.fonts.ready")
    page.screenshot(path=str(captures / (name + ".png")), animations="disabled")

def ouverte(page, i):
    """La famille i est la seule ouverte, juste sous son verset, avec ses sourates."""
    panel = page.locator(f"#fa-famille-{i}")
    panel.wait_for(state="visible")
    page.wait_for_function("(i) => location.hash === '#famille-' + i", arg=i)
    assert page.locator("section.f-panel:not([hidden])").count() == 1
    assert page.locator(".fo-entree[aria-expanded=true]").count() == 1
    assert page.locator(f"#fa-v{i}").get_attribute("aria-expanded") == "true"
    assert page.evaluate("(i)=>document.getElementById('fa-v'+i).nextElementSibling.id==='fa-famille-'+i", i)
    assert panel.locator(".fil-step > a.s").count() == COUNTS[i-1]
    assert panel.locator(".fa-tri-exp").is_hidden()
    return panel

def ids(panel):
    return panel.locator(".fil-step > a.s").evaluate_all("(xs) => xs.map(x=>+x.dataset.n)")

def toucher(page, loc):
    """Toucher simple (geste commun : l’aperçu s’ouvre après le délai du double toucher)."""
    loc.click()
    page.wait_for_timeout(380)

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
            if(sessionStorage.getItem('fatiha-accordeon-test'))return;
            sessionStorage.setItem('fatiha-accordeon-test','1');
            localStorage.setItem('theme',%r);localStorage.setItem('langue',%r);
            localStorage.setItem('sourates-fav','[1,74]');
            localStorage.setItem('navigation-cartes-v1','vertical');
            localStorage.setItem('dernier','74:2');
            localStorage.setItem('lus','0'.repeat(6236));
        })()""" % (theme,langue))
        page=ctx.new_page()
        errors=[]
        # Seules les erreurs de la page Al-Fâtiha comptent (le lecteur, sans service worker en test, est hors champ).
        page.on("pageerror",lambda e:errors.append(str(e)) if "fatiha.html" in page.url else None)
        # 1. Page d’accueil de la rubrique : les sept versets, aucune famille ouverte, aucun onglet.
        page.goto(BASE+"fatiha.html",wait_until="load")
        page.locator("body > .raccourcis-accueil").wait_for(state="attached")
        assert page.locator(".fo-entree").count()==7
        assert page.locator("section.f-panel:not([hidden])").count()==0
        assert page.locator("#fa-famille-tabs,.fa-summary-link,.fil-suite,.fil-voisin").count()==0
        assert page.evaluate("location.hash")==""
        photo(page,f"{width}-{theme}-{langue}-sommaire")
        n_hist=page.evaluate("history.length")
        # 2. Ouvrir, refermer, passer d’une famille à l’autre sans changer de page.
        page.locator("#fa-v1").click()
        panel=ouverte(page,1)
        page.locator("#fa-v1").click()
        page.locator("#fa-famille-1").wait_for(state="hidden")
        assert page.locator(".fo-entree[aria-expanded=true]").count()==0
        assert page.evaluate("location.hash")==""
        page.locator("#fa-v1").click()
        panel=ouverte(page,1)
        # Le verset suivant touché reste à sa place à l’écran (pas de saut).
        page.locator("#fa-v2").scroll_into_view_if_needed()
        avant=page.locator("#fa-v2").bounding_box()["y"]
        page.locator("#fa-v2").click()
        ouverte(page,2)
        page.wait_for_timeout(600)
        apres=page.locator("#fa-v2").bounding_box()["y"]
        assert apres<=avant+2 and apres>=-2,(avant,apres)
        assert page.evaluate("history.length")==n_hist,"aucune entrée d’historique"
        assert page.evaluate("location.pathname").endswith("/fatiha.html")
        page.locator("#fa-v1").click()
        panel=ouverte(page,1)
        # 3. Cellules communes : même composant que « Toutes les sourates ».
        cel=panel.locator(".fil-step > a.s").first
        assert cel.locator(".num").count()==1 and cel.locator(".l1 b").count()==1 and cel.locator(".nom-sourate-ar").count()==1
        assert cel.locator(".tg.ay b").count()==1 and cel.locator(".tg.li").count()==1 and cel.locator(".etf").count()==1
        # V37 : plus de symbole de rôle ni de pastille de progression dans la cellule (demande de Lamine).
        assert panel.locator(".fil-step > a.s .tg.fo-role, .legende-roles").count()==0
        # Progression : une sourate lue en entier, une à moitié.
        expected=page.evaluate("""() => {
          let off=0;const segments=[];
          for(const s of [...SOURATES].sort((a,b)=>a.n-b.n)){segments.push([s.n,off,s.versets]);off+=s.versets;}
          const bits=Array(off).fill('0'),m=new Map(segments.map(([n,o,v])=>[n,[o,v]]));
          const [a,x]=m.get(42),[b,y]=m.get(53);
          bits.fill('1',a,a+x);bits.fill('1',b,b+Math.floor(y/2));
          localStorage.setItem('lus',bits.join(''));
          dispatchEvent(new StorageEvent('storage',{key:'lus'}));
          const total=[...document.querySelectorAll('#fa-famille-1 .fil-step>a.s')].reduce((t,e)=>t+m.get(+e.dataset.n)[1],0);
          return Math.floor((x+Math.floor(y/2))*100/total);
        }""")
        assert panel.locator(".fo-suivi").get_attribute("data-progression")==str(expected)
        assert panel.locator(".fa-count-full").text_content().startswith("1/14")
        sauve=page.evaluate("() => "+CLES+".map(k=>localStorage.getItem(k))")
        geom=page.evaluate("""() => {
          const barre=document.querySelector('body > .raccourcis-accueil').getBoundingClientRect();
          return {overflow:document.documentElement.scrollWidth>innerWidth+1,
            cibles:[...document.querySelectorAll('#fa-famille-1 :is(.fa-tri-open,.fa-tri-info), .fo-entree')].every(e=>e.getBoundingClientRect().height>=44),barre:barre.top};
        }""")
        assert not geom["overflow"] and geom["cibles"],(width,theme,langue,geom)
        photo(page,f"{width}-{theme}-{langue}-famille1")
        # 4. Informations pédagogiques sous le bouton info.
        info=panel.locator(".fa-tri-info")
        info.click()
        assert panel.locator(".fa-tri-exp .fo-orient").is_visible()
        info.click()
        assert panel.locator(".fa-tri-exp").is_hidden()
        # 5. Tri : même composant que l’accueil, sourates identiques dans les trois ordres.
        assert panel.locator(".fa-tri-open").evaluate("b=>getComputedStyle(b).minHeight")=="44px"
        initial=ids(panel)
        assert initial[:5]==[42,53,97,41,15]
        for mode in ["textuel","roles","conceptuel"]:
            panel.locator(".fa-tri-open").click()
            page.locator("#faTriChoix[open] [data-tri='"+mode+"']").click()
            page.wait_for_function("(mode)=>JSON.parse(localStorage.getItem('fatiha-ordre-v1'))[1]===mode", arg=mode)
            panel=ouverte(page,1)
            assert sorted(ids(panel))==sorted(initial)
            assert panel.locator(".fo-suivi").get_attribute("data-progression")==str(expected)
            if mode=="textuel":
                assert panel.locator(".fa-echo").count()>=1
        assert ids(panel)==initial
        # 6. Aperçu (V33) : le bouton (i) ouvre, un second toucher referme ; commandes de lecture présentes.
        premier=panel.locator(".fil-step > a.s").first
        toucher(page,premier.locator(".ifs"))
        apercu=panel.locator(".fa-apercu").first
        apercu.wait_for(state="visible")
        assert premier.get_attribute("aria-expanded")=="true"
        assert apercu.locator(".fa-lecture-actions [data-v]").count()>=1
        photo(page,f"{width}-{theme}-{langue}-apercu")
        toucher(page,premier.locator(".ifs"))
        apercu.wait_for(state="hidden")
        # 7. Partition : 7 familles, 113 sourates distinctes (2 à 114).
        partition=set()
        for i in [2,3,4,5,6,7]:
            page.locator(f"#fa-v{i}").click()
            panel=ouverte(page,i)
            nums=ids(panel)
            assert len(set(nums))==len(nums) and partition.isdisjoint(nums)
            partition.update(nums)
            if i in (5,7):
                assert panel.locator(".fo-partie").count()==(2 if i==5 else 3)
            if i==6:
                assert panel.locator(".fo-section").count()>=1
            if i==7:photo(page,f"{width}-{theme}-{langue}-famille7")
        page.locator("#fa-v1").click()
        partition.update(ids(ouverte(page,1)))
        assert partition==set(range(2,115)),len(partition)
        # 8. Anciennes adresses #famille-1 à #famille-7 : la famille s’ouvre automatiquement.
        for i in range(1,8):
            page.goto(BASE+f"fatiha.html#famille-{i}",wait_until="load")
            ouverte(page,i)
            assert page.locator(f"#fa-v{i}").bounding_box()["y"]>=-2
        # Lien interne vers une autre famille (connexions) : même page.
        page.evaluate("location.hash='#famille-3'")
        ouverte(page,3)
        # 9. Lecture d’une sourate puis retour : famille et fiche rouvertes.
        page.goto(BASE+"fatiha.html#famille-2",wait_until="load")
        panel=ouverte(page,2)
        c=panel.locator(".fil-step > a.s").nth(1)
        n=int(c.get_attribute("data-n"))
        toucher(page,c.locator(".ifs"))
        panel.locator(f"#fa-apercu-{n} .fa-lecture-actions [data-v='1']").click()
        page.wait_for_url("**/sourates/**")
        page.go_back(wait_until="load")
        panel=ouverte(page,2)
        page.locator(f"#fa-apercu-{n}").wait_for(state="visible")
        assert page.evaluate("() => "+CLES+".slice(1,4).map(k=>localStorage.getItem(k))")[0]==sauve[1]
        assert not errors,(width,theme,langue,errors)
        print(args.browser,width,height,theme,langue,"OK",flush=True)
        ctx.close()
    navigateur.close()
