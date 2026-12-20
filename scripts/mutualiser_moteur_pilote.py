"""Extraction réversible du moteur des trois lecteurs pilotes uniquement."""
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
NOUVEAU = re.compile(r'<script>\nconst CoranLecteurConfig=\{numeroSourate:(\d+),nombre:(\d+),prefixe:"(s\d+)",RM:(\{[^\n]*\})\};\n</script>\n'+re.escape(LINK))

def concretiser(engine, n, count, rm):
    prefixe = f"s{n}"
    assert engine.startswith('{\n'+IDENT+'\n') and engine.endswith(FIN+'\n')
    engine = engine.removesuffix('\n')
    # La section de découverte appartient exclusivement à Al-Fâtiha.
    i=engine.index(DEBUT)
    j=engine.rindex(FIN)
    engine=engine[:i]+(engine[i+len(DEBUT):j]+'\n' if n==1 else '')+'render();\n}'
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
        a,b,prefixe,rm=m.groups()
        assert (int(a),int(b),prefixe)==(n,count,f"s{n}")
        remplacement=concretiser(engine,n,count,rm)
    else:
        rm=m.group(1)
        assert concretiser(engine,n,count,rm)==m.group(0), n
        remplacement=(f'<script>\nconst CoranLecteurConfig={{numeroSourate:{n},nombre:{count},prefixe:"s{n}",RM:{rm}}};\n</script>\n'+LINK)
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
