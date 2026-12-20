"""Migration stricte et réversible des trois lecteurs pilotes uniquement."""
from pathlib import Path
import argparse

ROOT = Path(__file__).resolve().parents[1]
PILOTES = {"001-al-fatiha": (1,7), "002-al-baqara": (2,286), "074-al-muddaththir": (74,56)}
LINK = '<script src="../assets/lecteur-navigation.js"></script>\n'
MARKER = '<script src="../assets/lecteur-utilitaires.js"></script>\n'

def substitutions(n, count):
    return [
        (MARKER, MARKER+LINK),
        (f'function save(){{try{{localStorage.setItem("s{n}-v",cur+1);localStorage.setItem("s{n}-seen",JSON.stringify([...seen]))}}catch(e){{}}}}',
         f'function save(){{self.CoranLecteurNavigation.sauvegarder("s{n}",cur,seen)}}'),
        ('function retourner(x){const f=$("flip"),inv=x??!f.classList.contains("inv");f.classList.toggle("inv",inv);$("fFr").setAttribute("aria-hidden",!inv);$("fAr").setAttribute("aria-hidden",inv);if(x==null){const r=$("page").getBoundingClientRect();if(r.top<0)window.scrollTo({top:scrollY+r.top-12,behavior:"smooth"})}}',
         'function retourner(x){self.CoranLecteurNavigation.retourner(x)}'),
        (f'function go(i,w,p){{part=p??0;self.lecture&&lecture.stop();retourner(!!(self.frDabord&&frDabord()));cur=Math.max(0,Math.min({count-1},i));sel=w??-1;render();window.scrollTo({{top:0}});if(w!=null)word(w);}}',
         '\n'.join([
             'const navigation=self.CoranLecteurNavigation.creer({',
             ' etat:{get part(){return part},set part(v){part=v},get NM(){return NM},',
             '       get cur(){return cur},set cur(v){cur=v},set sel(v){sel=v}},',
             f' max:{count-1},render,word,grid,terminer:()=>{{location.href="../"}}',
             '});',
             'function go(i,w,p){navigation.go(i,w,p)}',
         ])),
        ('$("prev").onclick=()=>{if(part>0){part--;sel=-1;retourner(!!(self.frDabord&&frDabord()));render();window.scrollTo({top:0})}else go(cur-1,undefined,99)};$("next").onclick=()=>{if($("next").classList.contains("fin"))location.href="../";else if(part<NM-1){part++;sel=-1;retourner(!!(self.frDabord&&frDabord()));render();window.scrollTo({top:0})}else go(cur+1)};$("go").onclick=grid;',
         'navigation.installer();'),
    ]

def modifier(source,n,count,inverse=False):
    paires=substitutions(n,count)
    if inverse: paires=[(b,a) for a,b in reversed(paires)]
    for avant,apres in paires:
        assert source.count(avant)==1,(n,avant)
        source=source.replace(avant,apres,1)
    return source

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--inverse",action="store_true",help="Rétablir exactement les trois lecteurs HTML")
    args=parser.parse_args()
    changements=[]
    for nom,(n,count) in PILOTES.items():
        path=ROOT/"sourates"/(nom+".html")
        avant=path.read_bytes().decode("utf-8")
        apres=modifier(avant,n,count,args.inverse)
        assert modifier(apres,n,count,not args.inverse)==avant
        changements.append((path,apres))
    for path,apres in changements:
        path.write_bytes(apres.encode("utf-8"))
    print("3 lecteurs pilotes : transformation inverse vérifiée à l’octet.")

if __name__=="__main__":
    main()
