from pathlib import Path
root=Path(__file__).resolve().parents[1]
common=(root/'assets/lecteur-utilitaires.js').read_bytes()
pages=sorted((root/'sourates').glob('[0-9][0-9][0-9]-*.html'))
assert len(pages)==114
changes=[]
for p in pages:
    old=p.read_bytes()
    assert old.count(common)==1,p
    marker=('<script src="../donnees/'+p.stem+'.js"></script>').encode()
    assert old.count(marker)==1,p
    link=b'<script src="../assets/lecteur-utilitaires.js"></script>\n'
    new=old.replace(common,b'',1).replace(marker,link+marker,1)
    assert new.replace(link,b'',1)==old.replace(common,b'',1),p
    changes.append((p,new))
for p,new in changes:
    p.write_bytes(new)
print('114 lecteurs : utilitaires identiques mutualisés')
