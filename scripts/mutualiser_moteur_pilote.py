"""Transformations exactes du moteur natif ; commande destinée aux trois pilotes."""
from pathlib import Path
import argparse
import re

ROOT = Path(__file__).resolve().parents[1]
PILOTES = {"001-al-fatiha": (1,7), "002-al-baqara": (2,286), "074-al-muddaththir": (74,56)}
ASSET = ROOT / "assets/lecteur-moteur.js"
IDENT = 'const {numeroSourate,nombre,prefixe,RM}=CoranLecteurConfig;'
LINK = '<script src="../assets/lecteur-moteur.js"></script>'
DEBUT = 'if(numeroSourate===1){\n'
FIN = '\n}\nrender();\n}'
ANCIEN = re.compile(r'<script>\n\{\nconst RM=(\{[^\n]*\});\n(.*?)\n\}\n</script>', re.S)
NOUVEAU = re.compile(r'<script>\nconst CoranLecteurConfig=\{numeroSourate:(\d+),nombre:(\d+),prefixe:"([a-z0-9]+)",RM:(\{[^\n]*\})(?:,\nEXPLICATIONS:(\{.*?\}))?\};\n</script>\n'+re.escape(LINK), re.S)

PREFIXES = {19:"maryam",50:"qaf"}
SOURCES_VERSET = {7,9,10,11,12}
EXPL = re.compile(r"const EXPLICATIONS=(\{\n.*?\});\nfunction render",re.S)

def concretiser(engine, n, count, rm, explications=None):
    prefixe = PREFIXES.get(n,f"s{n}")
    assert (explications is not None)==(n==34), n
    assert engine.startswith('{\n'+IDENT+'\n') and engine.endswith(FIN+'\n')
    engine = engine.removesuffix('\n')
    # La section de découverte appartient exclusivement à Al-Fâtiha.
    i=engine.index(DEBUT)
    j=engine.rindex(FIN)
    engine=engine[:i]+(engine[i+len(DEBUT):j]+'\n' if n==1 else '')+'render();\n}'
    # Neutraliser les options globales pour reconstruire exactement chaque moteur local.
    lignes=engine.splitlines(keepends=True)
    for i,line in enumerate(lignes):
        if line.startswith("if(numeroSourate===34){") or line.startswith(" if(numeroSourate===34){"):
            indent=" " if line.startswith(" ") else ""
            assert line.endswith("}\n")
            lignes[i]=indent+line.strip()[len("if(numeroSourate===34){"):-1]+"\n" if n==34 else ""
    engine="".join(lignes)
    source='$("trl").href=[7,9,10,11,12].includes(numeroSourate)?"https://quran.com/"+numeroSourate+"/"+v.n:"https://quranenc.com/fr/browse/french_hameedullah";'
    ancienne_source=f'$("trl").href="https://quran.com/{n}/"+v.n;' if n in SOURCES_VERSET else '$("trl").href="https://quranenc.com/fr/browse/french_hameedullah";'
    fin='terminer:()=>{if(numeroSourate===114&&self.lecture&&lecture.lus()>=lecture.total){lecture.khatm()}else{location.href="../"}}'
    ancienne_fin='terminer:()=>{if(self.lecture&&lecture.lus()>=lecture.total){lecture.khatm()}else{location.href="../"}}' if n==114 else 'terminer:()=>{location.href="../"}'
    for a,b in [
        ('const EXPLICATIONS=CoranLecteurConfig.EXPLICATIONS;\n',f'const EXPLICATIONS={explications};\n' if n==34 else ''),
        (source,ancienne_source),(fin,ancienne_fin)
    ]:
        assert engine.count(a)==1,(n,a)
        engine=engine.replace(a,b,1)
    for a,b in [
        (IDENT, f"const RM={rm};"),
        ('prefixe+"-v"', f'"{prefixe}-v"'),
        ('prefixe+"-seen"', f'"{prefixe}-seen"'),
        ('s<=nombre', f's<={count}'),
        ('sauvegarder(prefixe,', f'sauvegarder("{prefixe}",'),
        ('lecture.vu(numeroSourate,', f'lecture.vu({n},'),
        ('v.n+" / "+nombre', f'v.n+" / {count}"'),
        ('cur===nombre-1&&last', f'cur==={count-1}&&last'),
        ('max:nombre-1,', f'max:{count-1},'),
        ('lecture.ecouter(numeroSourate,', f'lecture.ecouter({n},'),
    ]:
        assert engine.count(a)==1, (n,a)
        engine=engine.replace(a,b,1)
    return '<script>\n'+engine+'\n</script>'

def modifier(source,n,count,inverse=False):
    engine=ASSET.read_bytes().decode("utf-8")
    pattern=NOUVEAU if inverse else ANCIEN
    matchs=list(pattern.finditer(source))
    assert len(matchs)==1,(n,len(matchs))
    m=matchs[0]
    if inverse:
        a,b,prefixe,rm,explications=m.groups()
        assert (int(a),int(b),prefixe)==(n,count,PREFIXES.get(n,f"s{n}"))
        remplacement=concretiser(engine,n,count,rm,explications)
    else:
        rm=m.group(1)
        explications=EXPL.search(m.group(2)).group(1) if n==34 else None
        assert concretiser(engine,n,count,rm,explications)==m.group(0), n
        prefixe=PREFIXES.get(n,f"s{n}")
        option=",\nEXPLICATIONS:"+explications if explications is not None else ""
        remplacement=(f'<script>\nconst CoranLecteurConfig={{numeroSourate:{n},nombre:{count},prefixe:"{prefixe}",RM:{rm}{option}}};\n</script>\n'+LINK)
    return source[:m.start()]+remplacement+source[m.end():]

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--inverse",action="store_true")
    args=parser.parse_args()
    changes=[]
    for nom,(n,count) in PILOTES.items():
        p=ROOT/"sourates"/(nom+".html")
        old=p.read_bytes().decode("utf-8")
        new=modifier(old,n,count,args.inverse)
        assert modifier(new,n,count,not args.inverse)==old, nom
        changes.append((p,new))
    for p,new in changes:
        p.write_bytes(new.encode("utf-8"))
    print("3 moteurs : reconstruction exacte de l’intégralité des pages.")

if __name__=="__main__":
    main()
