"""Interactions des séries Apprendre, Parcours et Tesbih dans Chromium.
Gestes synthétiques TouchEvent : vérifient les vrais gestionnaires, pas Safari iOS.
"""
from playwright.sync_api import sync_playwright

BASE = "http://localhost:8765/"
SWIPE = """(el, [dx,dy]) => {
 const {left,top,width,height}=el.getBoundingClientRect(), x=left+width/2,y=top+height/2;
 const touch=(a,b)=>new Touch({identifier:17,target:el,clientX:a,clientY:b});
 for(const [type,touches,changedTouches] of [['touchstart',[touch(x,y)],[touch(x,y)]],['touchmove',[touch(x+dx,y+dy)],[touch(x+dx,y+dy)]],['touchend',[],[touch(x+dx,y+dy)]]])
  el.dispatchEvent(new TouchEvent(type,{touches,changedTouches,bubbles:true,cancelable:true}));
}"""
COMPTE_ANIM = """() => {
 window.__navAnimations=0;
 if(window.__navAnimateInstrumente)return;
 window.__navAnimateInstrumente=true;
 const original=Element.prototype.animate;
 Element.prototype.animate=function(...args){window.__navAnimations++;return original.apply(this,args)};
}"""
NAV_KEYS = ("vocab-connus", "vocab-revoir", "mots-revus", "familles-sens-revision-v1", "lus", "favoris")

def stock(page):
    return page.evaluate("ks=>Object.fromEntries(ks.map(k=>[k,localStorage.getItem(k)]))",NAV_KEYS)

def geste(locator, mode, delta):
    locator.evaluate(SWIPE,[delta*90,0] if mode=="horizontal" else [0,-delta*90])

def pos(locator):
    return int(locator.text_content().split('/')[0].strip())

def animations(page):
    return page.evaluate("window.__navAnimations")

def contexte(browser,mode):
    c=browser.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,service_workers="block")
    c.add_init_script(f"localStorage.setItem('navigation-cartes-v1','{mode}');localStorage.setItem('defilement-adaptatif','non')")
    return c

with sync_playwright() as p:
    browser=p.chromium.launch()
    for mode in ("horizontal","vertical"):
        c=contexte(browser,mode);page=c.new_page()
        page.goto(BASE+"vocabulaire.html#apprendre",wait_until="load")
        niveau=page.locator("#niv details[data-k]").first
        niveau.locator("summary").click()
        niveau.locator("button[data-c]").click()
        carte=page.locator("#cf");carte.wait_for(state="visible")
        position=page.locator("#cpos");avant=page.locator("#cprev");apres=page.locator("#cnext")
        avant.wait_for(state="visible");page.evaluate(COMPTE_ANIM);initial=stock(page)
        assert pos(position)==1 and avant.is_disabled(),mode
        geste(carte,mode,-1);assert pos(position)==1 and animations(page)==0,mode
        apres.click();assert pos(position)==2 and not avant.is_disabled(),mode
        avant.click();assert pos(position)==1,mode
        geste(carte,mode,1);assert pos(position)==2 and animations(page)==1, mode
        carte.press("ArrowRight");assert pos(position)==1,mode
        assert stock(page)==initial,(mode,"niveau : progression modifiée par navigation")
        page.locator("#cfin").click();assert page.locator("#cartes").is_hidden()
        print(mode,"Mots : boutons, clavier, swipe, borne et progression OK",flush=True)

        page.goto(BASE+"vocabulaire.html#familles/lumiere",wait_until="load")
        bouton=page.locator(".fs-prime");bouton.click()
        carte=page.locator("#fs-carte");position=page.locator("#fs-pos");dialogue=page.locator("#fs-dialog")
        dialogue.wait_for(state="visible");page.evaluate(COMPTE_ANIM);initial=stock(page)
        assert pos(position)==1
        geste(carte,mode,-1);assert pos(position)==1 and animations(page)==0,mode
        geste(carte,mode,1);assert pos(position)==2 and animations(page)==1,(mode,pos(position),animations(page))
        total=int(position.text_content().split('/')[1])
        for _ in range(2,total):page.locator("#fs-next").click()
        assert pos(position)==total
        a=animations(page);geste(carte,mode,1)
        assert dialogue.is_visible() and pos(position)==total and animations(page)==a,mode
        assert stock(page)==initial,(mode,"famille : progression modifiée par navigation")
        page.locator("#fs-next").click();dialogue.wait_for(state="hidden")
        page.wait_for_function("document.activeElement===document.querySelector('.fs-prime')")
        print(mode,"Familles : bornes, Terminer explicite, focus et progression OK",flush=True)

        # Exercer le composant Parcours réel sur une zone de test isolée, sans faux contenu coranique.
        page.goto(BASE+"favoris.html",wait_until="load")
        page.evaluate("""() => {const z=document.createElement('div');z.id='test-parcours';z.style.minHeight='200px';document.querySelector('main').prepend(z);window.__arreter=Parcours.parcours(z,{nom:'test-gestes',items:[1,2,3],identifiant:x=>x,dessiner:(items)=>{z.textContent=items.join(',')},modeFixe:'cartes'})}""")
        zone=page.locator("#test-parcours");bar=page.locator(".parcours-bar:has(+ #test-parcours)");output=bar.locator("output")
        page.evaluate(COMPTE_ANIM);initial=stock(page)
        assert pos(output)==1
        geste(zone,mode,-1);assert pos(output)==1 and animations(page)==0
        geste(zone,mode,1);assert pos(output)==2 and animations(page)==1
        geste(zone,mode,1);assert pos(output)==3 and animations(page)==2
        geste(zone,mode,1);assert pos(output)==3 and animations(page)==2
        assert stock(page)==initial
        page.evaluate("__arreter();document.getElementById('test-parcours').remove()")
        print(mode,"Parcours : 3 cartes, bornes et progression OK",flush=True)
        c.close()

    # Formule unique en vertical, deux formules en horizontal. Aucun swipe ne ferme la séance.
    for mode,n in (("vertical",1),("horizontal",2)):
        c=contexte(browser,mode);page=c.new_page();page.goto(BASE+"tesbih.html",wait_until="load")
        page.locator("[data-moment=libre]").click()
        page.evaluate("n=>TESBIH.liste.forEach((_,i)=>TESBIH.objectif(i,i===0?2:i===1&&n===2?1:0))",n)
        page.locator("#commencer").click()
        cadre=page.frame_locator("dialog.carte-plein iframe")
        carte=cadre.locator("#page").first
        cadre.locator("#compteur-tesbih").first.wait_for(state="visible")
        assert page.evaluate("TESBIH.compte(0)")==0
        geste(carte,mode,1);assert page.evaluate("TESBIH.compte(0)")==1,(mode,"premier compte")
        geste(carte,mode,1);assert page.evaluate("TESBIH.compte(0)")==2,(mode,"second compte")
        if n==2:
            page.wait_for_function("cadreEtat()?.index===1")
            cadre.locator("#compteur-tesbih").first.wait_for(state="visible")
            page.wait_for_function("(()=>{const w=document.querySelector('dialog.carte-plein iframe')?.contentWindow;return w?.location.pathname.includes('001-al-fatiha')&&w?.mesureLecturePrete&&w?.tesbihLecture?.reste()===1})()")
            geste(carte,mode,1);assert page.evaluate("TESBIH.compte(1)")==1
        geste(carte,mode,1)
        assert page.locator("dialog.carte-plein").is_visible() and page.evaluate("TESBIH.compte(0)")==2
        if n==2:assert page.evaluate("TESBIH.compte(1)")==1
        cadre.locator("#next").first.click();page.locator("dialog.carte-plein").wait_for(state="hidden")
        print(mode,f"Tesbih : {n} formule(s), comptes exacts et Terminer explicite OK",flush=True)
        c.close()
    browser.close()
