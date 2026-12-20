"""Comparer toutes les cartes et une fiche par verset, sur quatre lots équilibrés."""
import argparse
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright
from moteur_snapshot import SNAPSHOT

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/"scripts"))
from mutualiser_navigation_globale import catalogue

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument("--lot",type=int,choices=range(4),required=True)
args=parser.parse_args()
sites=["http://localhost:8766/","http://localhost:8767/"]
lots=[[] for _ in range(4)]
totaux=[0]*4
for path,n,count in sorted(catalogue(),key=lambda item:-item[2]):
    i=min(range(4),key=totaux.__getitem__)
    lots[i].append((n,path.stem,count))
    totaux[i]+=count
assert sum(totaux)==6236 and sum(map(len,lots))==114
items=sorted(lots[args.lot])
with sync_playwright() as p:
    browser=p.chromium.launch()
    sessions=[]
    for base in sites:
        context=browser.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
        page=context.new_page()
        errors=[]
        page.on("pageerror",lambda e,errors=errors:errors.append(str(e)))
        page.goto(base+"index.html",wait_until="load")
        page.evaluate("""()=>{
            localStorage.setItem('transitions-lecture','non');
            localStorage.setItem('defilement-adaptatif','non');
            localStorage.setItem('ordre','ar');
        }""")
        sessions.append((base,context,page,errors))
    comparaisons=0
    for numero,nom,count in items:
        snapshots=[]
        for base,context,page,errors in sessions:
            url=base+"sourates/"+nom+".html"+("#lire" if numero==1 else "")
            page.goto(url,wait_until="load")
            page.wait_for_function("self.mesureLecturePrete")
            assert page.evaluate("D.length")==count,nom
            assert page.evaluate("typeof go")=="function",nom
            if base==sites[1]:
                assert page.locator('script[src="../assets/lecteur-moteur.js"]').count()==1,nom
            snapshots.append(page.evaluate(SNAPSHOT))
            assert not errors,(nom,base,errors)
        assert len(snapshots[0])==len(snapshots[1]),nom
        for old,new in zip(*snapshots):
            assert old==new,(nom,old["i"],old.get("p","fiche"))
        comparaisons+=len(snapshots[0])
        print(nom,count,"versets :",len(snapshots[0]),"comparaisons DOM identiques",flush=True)
    for _,context,_,_ in sessions: context.close()
    browser.close()
print(f"Lot {args.lot} : {len(items)} sourates, {totaux[args.lot]} versets, {comparaisons} comparaisons DOM identiques.",flush=True)
