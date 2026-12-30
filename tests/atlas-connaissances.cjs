const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,".."),read=p=>fs.readFileSync(path.join(root,p),"utf8"),json=p=>JSON.parse(read(p));
class Node{
 constructor(tag){this.tagName=tag;this.children=[];this.attrs={};this.hidden=false;this.textContent="";this.listeners={};this.className="";this.classList={add:x=>this.className+=" "+x}}
 append(...xs){this.children.push(...xs)}
 replaceChildren(...xs){this.children=xs}
 setAttribute(k,v){this.attrs[k]=v}
 addEventListener(k,fn){this.listeners[k]=fn}
}
const flat=n=>[n,...n.children.flatMap(flat)], cls=(n,c)=>flat(n).filter(x=>x.className.split(" ").includes(c));
async function run(query,lang="fr",hash=""){
 const ids=Object.fromEntries(["ac-vue","ac-entree","ap-vue","ap-entree","ab-vue","ab-bilan","ab-texte"].map(x=>[x,new Node("div")]));
 for(const k of ["ac-entree","ap-entree","ac-vue","ap-vue"])ids[k].hidden=true;
 const doc={documentElement:{dataset:{langue:lang}},getElementById:k=>ids[k],createElement:k=>new Node(k)};
 let location=new URL("https://test.invalid/atlas.html"+query+hash),calls=[];
 const scope={document:doc,location,URLSearchParams,URL,addEventListener:()=>{},self:{},lecture:{consulter:(...a)=>calls.push(a)},fetch:async p=>({ok:true,json:async()=>json(p)})};
 vm.createContext(scope);vm.runInContext(read("sourates.js"),scope);scope.SOURATES=scope.self.SOURATES;vm.runInContext(read("assets/atlas-connaissances.js"),scope);
 await new Promise(resolve=>setImmediate(resolve));return {ids,calls};
}
(async()=>{
 let a=(await run("")).ids;assert(!a["ac-entree"].hidden);assert(a["ac-vue"].hidden);
 a=(await run("?progression=1")).ids;assert(a["ac-entree"].hidden);
 a=(await run("","fr","#liste")).ids;assert(a["ac-entree"].hidden);
 a=(await run("?connaissances=1")).ids;assert(a["ab-vue"].hidden);assert(a["ap-vue"].hidden);assert.equal(cls(a["ac-vue"],"ac-group").length,7);assert.equal(cls(a["ac-vue"],"ac-node").length,15);
 a=(await run("?connaissances=nom")).ids;assert.equal(cls(a["ac-vue"],"ac-deep")[0].children.length,6);assert.equal(cls(a["ac-vue"],"ac-proof").length,6);
 const b=await run("?connaissances=nom-rites","ar");assert.equal(cls(b.ids["ac-vue"],"ac-proof").length,3);
 const link=cls(b.ids["ac-vue"],"ac-ref")[0];assert(link.href.endsWith("?v=27"));link.listeners.click({button:0,preventDefault(){}});assert.deepEqual(b.calls[0],[22,27,"sourates/022-al-hajj.html"]);
 a=(await run("?connaissances=allah","ar")).ids;assert.equal(cls(a["ac-vue"],"ac-deep")[0].children.length,8);assert.equal(cls(a["ac-vue"],"ac-proof").length,6);
 a=(await run("?connaissances=ar-rahman","ar")).ids;assert.equal(cls(a["ac-vue"],"ac-deep")[0].children.length,8);assert.equal(cls(a["ac-vue"],"ac-proof").length,12);
 a=(await run("?connaissances=ar-rahim","ar")).ids;assert.equal(cls(a["ac-vue"],"ac-deep")[0].children.length,8);assert.equal(cls(a["ac-vue"],"ac-proof").length,12);
 a=(await run("?connaissances=rahim-refrain")).ids;assert.equal(cls(a["ac-vue"],"ac-proof").length,9);
 a=(await run("?connaissances=hamd","ar")).ids;assert.equal(cls(a["ac-vue"],"ac-deep")[0].children.length,7);assert.equal(cls(a["ac-vue"],"ac-root-ref")[0].textContent,"1:2");assert.equal(cls(a["ac-vue"],"ac-proof").length,10);
 a=(await run("?connaissances=rabb-alamin")).ids;assert.equal(cls(a["ac-vue"],"ac-deep")[0].children.length,7);assert.equal(cls(a["ac-vue"],"ac-root-ref")[0].textContent,"1:2");
 a=(await run("?connaissances=misericorde","ar")).ids;assert.equal(cls(a["ac-vue"],"ac-deep")[0].children.length,9);assert.equal(cls(a["ac-vue"],"ac-root-ref")[0].textContent,"1:3");assert.equal(cls(a["ac-vue"],"ac-proof").length,9);
 a=(await run("?connaissances=rahma-caverne")).ids;assert.equal(cls(a["ac-vue"],"ac-proof").length,4);
 a=(await run("?connaissances=jugement","ar")).ids;assert.equal(cls(a["ac-vue"],"ac-deep")[0].children.length,10);assert.equal(cls(a["ac-vue"],"ac-root-ref")[0].textContent,"1:4");assert.equal(cls(a["ac-vue"],"ac-proof").length,9);
 a=(await run("?connaissances=jugement-registre")).ids;assert.equal(cls(a["ac-vue"],"ac-proof").length,6);
 a=(await run("?connaissances=adoration","ar")).ids;assert.equal(cls(a["ac-vue"],"ac-deep")[0].children.length,4);assert.equal(cls(a["ac-vue"],"ac-proof").length,7);
 a=(await run("?connaissances=secours","ar")).ids;assert.equal(cls(a["ac-vue"],"ac-deep")[0].children.length,7);assert.equal(cls(a["ac-vue"],"ac-proof").length,7);assert.equal(cls(a["ac-vue"],"ac-root-ref")[0].textContent,"1:5");
 a=(await run("?connaissances=guidance-source","ar")).ids;assert.equal(cls(a["ac-vue"],"ac-deep")[0].children.length,6);assert.equal(cls(a["ac-vue"],"ac-proof").length,7);assert.equal(cls(a["ac-vue"],"ac-root-ref")[0].textContent,"1:6");
 a=(await run("?connaissances=chemin")).ids;assert.equal(cls(a["ac-vue"],"ac-deep")[0].children.length,5);assert.equal(cls(a["ac-vue"],"ac-proof").length,7);
 a=(await run("?connaissances=favorises","ar")).ids;assert.equal(cls(a["ac-vue"],"ac-deep")[0].children.length,6);assert.equal(cls(a["ac-vue"],"ac-proof").length,6);assert.equal(cls(a["ac-vue"],"ac-root-ref")[0].textContent,"1:7");
 a=(await run("?connaissances=colere")).ids;assert.equal(cls(a["ac-vue"],"ac-deep")[0].children.length,6);assert.equal(cls(a["ac-vue"],"ac-proof").length,7);
 a=(await run("?connaissances=egarement","ar")).ids;assert.equal(cls(a["ac-vue"],"ac-deep")[0].children.length,6);assert.equal(cls(a["ac-vue"],"ac-proof").length,7);
 a=(await run("?connaissances=ibrahim","ar")).ids;assert.equal(cls(a["ac-vue"],"ac-deep")[0].children.length,14);assert.equal(cls(a["ac-vue"],"ac-proof").length,4);
 a=(await run("?connaissances=ibrahim-pere","ar")).ids;assert.equal(cls(a["ac-vue"],"ac-proof").length,6);
 a=(await run("?connaissances=moussa","ar")).ids;assert.equal(cls(a["ac-vue"],"ac-deep")[0].children.length,20);assert.equal(cls(a["ac-vue"],"ac-proof").length,5);
 a=(await run("?connaissances=moussa-appel","ar")).ids;assert.equal(cls(a["ac-vue"],"ac-proof").length,6);
 a=(await run("?connaissances=noe","ar")).ids;assert.equal(cls(a["ac-vue"],"ac-deep")[0].children.length,16);assert.equal(cls(a["ac-vue"],"ac-proof").length,4);
 a=(await run("?connaissances=noe-famille","ar")).ids;assert.equal(cls(a["ac-vue"],"ac-proof").length,4);
 a=(await run("?connaissances=absent")).ids;assert.equal(cls(a["ac-vue"],"ac-back").length,1);
 console.log("Simulation DOM : 7 racines, 15 branches visibles, sous-branches récursives, liens au lecteur, arabe, mode ancien et identifiant invalide : OK");
})().catch(e=>{console.error(e);process.exitCode=1})
