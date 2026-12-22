// Arbre de la basmala : une place par verset, quatre versets au plus par pas, passerelles hors de la branche, texte arabe du lecteur.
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
for(const [r,n] of enfants)assert(n<=4,r+' : '+n);
let ponts=0;
for(const p of d.passages){
 const n=(enfants.get(p.r)||0)+p.e.length;assert(n>=2&&n<=4,'choix : '+p.r+' '+n);assert.equal(new Set(p.e).size,p.e.length,p.r);ponts+=p.e.length;
 const branche=new Set();for(let x=p;x;x=refs.get(x.p))branche.add(x.r);
 for(const e of p.e){assert(refs.has(e),p.r+' : '+e);assert(!branche.has(e)&&refs.get(e).p!==p.r,'passerelle dans la branche : '+p.r+' '+e)}
}
assert.equal(versets.size,635);
console.log(`${versets.size} versets, ${d.passages.length} passages, ${ponts} passerelles : arbre conforme`);
