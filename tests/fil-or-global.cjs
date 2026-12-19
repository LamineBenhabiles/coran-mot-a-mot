const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const path=require('node:path');const root=path.resolve(__dirname,'..')+'/';
function load(c,f){vm.runInContext(fs.readFileSync(root+f,'utf8'),c,{filename:f})}
async function test(lang,embedded=false,query='',home=false){
 let ctx,called,focus;
 class E{
 constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.hidden=false;this.className='';this.textContent=''}
 append(...x){this.children.push(...x);for(let e of x)if(e.tag==='script'){load(ctx,e.src);e.onload()}}
 replaceChildren(...x){this.children=[];this.append(...x)}
 setAttribute(k,v){this.attrs[k]=v}
 focus(){focus=this}
 scrollIntoView(){}
 querySelectorAll(sel){return this.children.flatMap(c=>[...(c.className?.split(' ').includes(sel.slice(1))?[c]:[]),...c.querySelectorAll(sel)])}
 }
 let ids=Object.fromEntries(['atlas-fil-nav','atlas-fil','atlas-echoes','atlas-fil-view','atlas-fil-tab','atlas-echo-tab'].map(x=>[x,new E('div')]));
 if(home){ids['home-fil-tab']=new E('button');ids.vues=new E('div')}
 let loc=new URL('https://test/'+(home?'index.html':'atlas.html')+query), window={scrollY:0,scrollTo(){}};
 ctx=vm.createContext({self:null,window,top:embedded?{}:window,document:{documentElement:{dataset:{langue:lang}},createElement:t=>new E(t),getElementById:id=>ids[id],head:new E('head')},location:loc,URL,URLSearchParams,history:{replaceState(_s,_t,u){loc.href=u.href}},CarteCadre:{plein:args=>called=args},console});ctx.self=ctx;
 load(ctx,'sourates.js');if(home)load(ctx,'assets/transitions.js');load(ctx,'assets/atlas-fil-or.js');
 if(embedded){assert.equal(ids['atlas-fil-tab'].onclick,undefined);return}
 const view=ids['atlas-fil-view'];
 if(home)ctx.FilOrGlobalUI.ouvrir();else if(!query)ids['atlas-fil-tab'].onclick();
 await new Promise(r=>setImmediate(r));
 if(query){assert.equal(view.querySelectorAll('.fil-step').length,24);return}
 let rows=view.querySelectorAll('.fil-row');assert.equal(rows.length,7);
 let seen=[]; let liaisonCount=0;
 for(let i=0;i<7;i++){
 rows[i].onclick();
 let steps=view.querySelectorAll('.fil-step');assert.equal(steps.length,[12,13,16,16,16,24,17][i]);
 liaisonCount+=steps.length-1; let refs=view.querySelectorAll('.fil-ref');assert.equal(refs.length,steps.length);
 const g=ctx.filOrGlobal[i];seen.push(...g.steps.map(s=>s.n));
 for(let j=0;j<refs.length;j++){
 refs[j].onclick();const exp=(j?[g.steps[j-1],g.steps[j]]:[g.steps[j]]).flatMap(s=>Array.from({length:s.b-s.a+1},(_,v)=>s.n+':'+(s.a+v)));
 assert.equal(called.items.map(x=>x.s+':'+x.v).join(),exp.join());assert.equal(called.query,home?'&atlas=1&fil-accueil=1':'&atlas=1');called.apres();assert.equal(focus,refs[j]);
 }
 view.querySelectorAll('.fil-start')[0].onclick();assert.equal(called.items.length,g.steps.reduce((n,s)=>n+ctx.SOURATES.find(x=>x.n===s.n).versets,0));
 view.querySelectorAll('.fil-back')[0].onclick();rows=view.querySelectorAll('.fil-row');
 }
 assert.equal(liaisonCount,107);assert.equal(seen.length,114);assert.equal(new Set(seen).size,114);if(home){ctx.FilOrGlobalUI.fermer();assert.equal(loc.search,'');ctx.FilOrGlobalUI.ouvrir();await new Promise(r=>setImmediate(r));assert.equal(view.querySelectorAll('.fil-row').length,7);ctx.FilOrGlobalUI.fermer()}else ids['atlas-echo-tab'].onclick();assert.equal(ids['atlas-fil'].hidden,true);assert.equal(ids['atlas-echoes'].hidden,false);console.log(lang,'7 familles, 114 sourates, 114 boutons de références, 7 lectures intégrales OK')
}
(async()=>{for(let l of ['fr','ar','deux']){await test(l);await test(l,false,'',true)}await test('fr',false,'?fil=6',true);await test('fr',true,'?embed=1');await test('ar',false,'?fil=6');console.log('Accès embarqué et lien direct OK')})().catch(e=>{console.error(e);process.exit(1)})
