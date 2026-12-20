"""Généralisation réversible aux 111 lecteurs non pilotes."""
import argparse
from mutualiser_navigation_globale import catalogue
from mutualiser_moteur_pilote import PILOTES, modifier, LINK

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--inverse",action="store_true")
    args=parser.parse_args()
    changes=[]
    for page,n,count in catalogue():
        old=page.read_bytes().decode("utf-8")
        if page.stem in PILOTES:
            assert old.count(LINK)==1,page
            assert modifier(modifier(old,n,count,True),n,count,False)==old,page
            continue
        new=modifier(old,n,count,args.inverse)
        assert modifier(new,n,count,not args.inverse)==old,page
        changes.append((page,new))
    assert len(changes)==111
    for page,new in changes:
        page.write_bytes(new.encode("utf-8"))
    print("111 moteurs migrés : inversion exacte ; trois pages pilotes inchangées.")

if __name__=="__main__":
    main()
