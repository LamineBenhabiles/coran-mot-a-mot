const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const path=require('node:path');const root=path.resolve(__dirname,'..')+'/';
function load(c,f){vm.runInContext(fs.readFileSync(root+f,'utf8'),c,{filename:f})}
async function test(lang,embedded=false,query='',home=false,solo=false){
 let ctx,called,focus;
 class E{
 constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.hidden=false;this.className='';this.textContent=''}
 append(...x){this.children.push(...x);for(let e of x)if(e.tag==='script'){load(ctx,e.src.split('?')[0]);e.onload()}}
 replaceChildren(...x){this.children=[];this.append(...x)}
 setAttribute(k,v){this.attrs[k]=v}
 focus(){focus=this}
 scrollIntoView(){}
 addEventListener(){}
 querySelectorAll(sel){return this.children.flatMap(c=>[...(c.className?.split(' ').includes(sel.slice(1))?[c]:[]),...c.querySelectorAll(sel)])}
 }
 let ids=Object.fromEntries(['atlas-fil-nav','atlas-fil','atlas-echoes','atlas-fil-view','atlas-fil-tab','atlas-echo-tab'].map(x=>[x,new E('div')]));
 if(home){ids['home-fil-tab']=new E('button');ids.vues=new E('div')}if(solo)ids['fil-standalone']=new E('main');
 let loc=new URL('https://test/'+(home?'index.html':'atlas.html')+query), window={scrollY:0,scrollTo(){},addEventListener(){}};
 ctx=vm.createContext({self:null,window,top:embedded?{}:window,document:{documentElement:{dataset:{langue:lang}},createElement:t=>new E(t),getElementById:id=>ids[id],head:new E('head')},location:loc,URL,URLSearchParams,history:{replaceState(_s,_t,u){loc.href=u.href}},CarteCadre:{plein:args=>called=args},console});ctx.self=ctx;
 load(ctx,'sourates.js');if(home)load(ctx,'assets/transitions.js');load(ctx,'assets/atlas-fil-or.js');
 if(embedded){assert.equal(ids['atlas-fil-tab'].onclick,undefined);return}
 const view=ids['atlas-fil-view'];
 if(solo){await new Promise(r=>setImmediate(r));let rows=view.querySelectorAll('.fil-row');assert.equal(rows.length,7);let g=0,m=0,n=0;for(let i=0;i<7;i++){rows[i].onclick();const st=view.querySelectorAll('.fil-step'),heads=view.querySelectorAll('.fo-groupe-tete');n+=st.length;g+=heads.length;m+=view.querySelectorAll('.fo-membres').flatMap(o=>o.querySelectorAll('.fil-step')).length;const grp=ctx.filOrGlobal[i].together[0];heads[0].onclick();assert.equal(called.items[0].s,grp.refs[0].n);called.apres();assert.equal(focus,heads[0]);view.querySelectorAll('.fil-back')[0].onclick();rows=view.querySelectorAll('.fil-row')}assert.equal(n,114);assert.equal(g,29);assert.equal(m,71);console.log(lang,'page autonome : 7 parcours, 114 sourates, 29 groupes, 71 sourates groupées OK');return}
 if(home)ctx.FilOrGlobalUI.ouvrir();else if(!query)ids['atlas-fil-tab'].onclick();
 await new Promise(r=>setImmediate(r));
 if(query){assert.equal(view.querySelectorAll('.fil-step').length,24);assert.equal(view.querySelectorAll('.fil-together').length,0);assert.equal(view.querySelectorAll('.fil-together-marker').length,14);return}
 let rows=view.querySelectorAll('.fil-row');assert.equal(rows.length,7);
 let seen=[]; let liaisonCount=0, groupCount=0, memberCount=0;
 for(let i=0;i<7;i++){
 rows[i].onclick();
 let steps=view.querySelectorAll('.fil-step');assert.equal(steps.length,[12,13,16,16,16,24,17][i]);
 liaisonCount+=steps.length-1; assert.equal(view.querySelectorAll('.fil-resume').length,0);
 const g=ctx.filOrGlobal[i];seen.push(...g.steps.map(s=>s.n));
 const groups=g.together, markers=view.querySelectorAll('.fil-together-marker');
 assert.equal(view.querySelectorAll('.fil-together').length,0);
 groupCount+=groups.length;
 const members=groups.flatMap(p=>p.refs.map(r=>r.n));
 memberCount+=members.length;assert.equal(new Set(members).size,members.length);assert.equal(markers.length,members.length);
 for(let k=0;k<groups.length;k++){
  const p=groups[k];assert(p.refs.length>=2&&p.refs.length<=4);assert(p.fr&&p.ar&&p.why.every(Boolean));
  for(const r of p.refs){assert(g.steps.some(s=>s.n===r.n&&s.a===r.a&&s.b===r.b));assert(r.a>=1&&r.b<=ctx.SOURATES.find(s=>s.n===r.n).versets&&r.a<=r.b)}
  const start=g.steps.findIndex(s=>s.n===p.refs[0].n);
  assert.deepEqual(g.steps.slice(start,start+p.refs.length).map(s=>s.n).join(),p.refs.map(r=>r.n).join());
 }
 const marked=g.steps.filter(s=>members.includes(s.n));
 for(let k=0;k<marked.length;k++){
  const p=groups.find(x=>x.refs.some(r=>r.n===marked[k].n));markers[k].onclick();
  const full=p.refs.flatMap(r=>Array.from({length:ctx.SOURATES.find(s=>s.n===r.n).versets},(_,v)=>r.n+':'+(v+1)));
  assert.equal(called.items.map(x=>x.s+':'+x.v).join(),full.join());
  assert.equal(called.query,home?'&atlas=1&fil-accueil=1':'&atlas=1');
  called.apres();assert.equal(focus,markers[k]);
 }
 assert.equal(steps.filter(s=>s.querySelectorAll('.fil-together-marker').length).length,members.length);

 view.querySelectorAll('.fil-start')[0].onclick();assert.equal(called.items.map(x=>x.s+':'+x.v).join(),g.steps.flatMap(r=>Array.from({length:ctx.SOURATES.find(s=>s.n===r.n).versets},(_,v)=>r.n+':'+(v+1))).join());
 view.querySelectorAll('.fil-back')[0].onclick();rows=view.querySelectorAll('.fil-row');
 }
 assert.equal(groupCount,29);assert.equal(memberCount,71);assert.equal(liaisonCount,107);assert.equal(seen.length,114);assert.equal(new Set(seen).size,114);if(home){ctx.FilOrGlobalUI.fermer();assert.equal(loc.search,'');ctx.FilOrGlobalUI.ouvrir();await new Promise(r=>setImmediate(r));assert.equal(view.querySelectorAll('.fil-row').length,7);ctx.FilOrGlobalUI.fermer()}else ids['atlas-echo-tab'].onclick();assert.equal(ids['atlas-fil'].hidden,true);assert.equal(ids['atlas-echoes'].hidden,false);console.log(lang,'7 familles, 114 sourates, 114 références, 7 lectures intégrales, 29 groupes contigus et 71 repères OK')
}
(async()=>{for(let l of ['fr','ar','deux']){await test(l);await test(l,false,'',true);await test(l,false,'',false,true)}await test('fr',false,'?fil=6',true);await test('fr',true,'?embed=1');await test('ar',false,'?fil=6');console.log('Accès embarqué et lien direct OK')})().catch(e=>{console.error(e);process.exit(1)})
