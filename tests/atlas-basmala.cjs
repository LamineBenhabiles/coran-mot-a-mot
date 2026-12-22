// Arbre de la basmala : une place par verset, au moins cinq versets par nœud ouvert, texte arabe du lecteur.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),d=JSON.parse(fs.readFileSync(root+'/arbre/basmala.json','utf8'));
const lecteur=new Map();
for(const f of fs.readdirSync(root+'/donnees')){const m=/^(\d{3})-.*\.js$/.exec(f);if(m)lecteur.set(+m[1],new Function(fs.readFileSync(root+'/donnees/'+f,'utf8')+';return typeof D!=="undefined"?D:self.D')())}
const refs=new Map(d.passages.map(p=>[p.r,p])),enfants=new Map(),versets=new Set();
assert.equal(refs.size,d.passages.length);
for(const p of d.passages){
 const s=+p.r.split(':')[0];
 assert(p.p===''||refs.has(p.p),p.r);enfants.set(p.p,(enfants.get(p.p)||0)+1);
 for(const v of p.v){
  assert(!versets.has(s+':'+v.n),'deux places : '+s+':'+v.n);versets.add(s+':'+v.n);
  assert.equal(v.a.join(' '),lecteur.get(s).find(x=>x.n===v.n).w.map(w=>w.a).join(' '),s+':'+v.n);
 }
 for(let x=p,k=0;x.p;x=refs.get(x.p))assert(++k<20,'boucle : '+p.r);
}
for(const [r,n] of enfants)assert(n>=5,r+' : '+n);
assert.equal(versets.size,635);
console.log(`${versets.size} versets, ${d.passages.length} passages, ${enfants.size-1} nœuds ouverts : arbre conforme`);
