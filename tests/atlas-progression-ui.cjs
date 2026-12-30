// Simulation DOM minimale : navigation, filtre, mode existant et rendu bilingue.
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,".."),read=p=>fs.readFileSync(path.join(root,p),"utf8"),json=p=>JSON.parse(read(p));
class Node{
 constructor(tag){this.tagName=tag;this.children=[];this.attrs={};this.hidden=false;this.textContent="";this.listeners={};this.value=""}
 append(...xs){this.children.push(...xs)}
 replaceChildren(...xs){this.children=xs}
 get firstChild(){return this.children[0]}
 setAttribute(k,v){this.attrs[k]=v}
 addEventListener(k,fn){this.listeners[k]=fn}
}
const flat=n=>[n,...n.children.flatMap(flat)];
const cls=(n,c)=>flat(n).filter(x=>(x.className||"").split(" ").includes(c));
async function run(query,lang="fr",hash=""){
 const ids=Object.fromEntries(["ap-vue","ap-entree","ab-vue","ab-bilan","ab-texte"].map(x=>[x,new Node("div")]));
 ids["ap-entree"].hidden=true;ids["ap-vue"].hidden=true;
 const doc={documentElement:{dataset:{langue:lang}},getElementById:k=>ids[k],createElement:k=>new Node(k)};
 let location=new URL("https://test.invalid/atlas.html"+query+hash);
 const scope={document:doc,location,URLSearchParams,URL,addEventListener:()=>{},self:{},fetch:async p=>({ok:true,json:async()=>json(p)})};
 vm.createContext(scope);vm.runInContext(read("sourates.js"),scope);scope.SOURATES=scope.self.SOURATES;vm.runInContext(read("assets/atlas-progression.js"),scope);
 await new Promise(resolve=>setImmediate(resolve));
 return ids;
}
(async()=>{
 let a=await run("");assert.equal(a["ap-entree"].hidden,false);assert.equal(a["ap-vue"].hidden,true);assert.equal(a["ab-vue"].hidden,false);
 a=await run("","fr","#liste");assert.equal(a["ap-entree"].hidden,true);
 a=await run("?progression=1");assert.equal(a["ab-vue"].hidden,true);assert.equal(cls(a["ap-vue"],"ap-list").flatMap(x=>x.children).length,112);
 const input=cls(a["ap-vue"],"ap-search")[0];input.value="guidance";input.listeners.input();assert.equal(cls(a["ap-vue"],"ap-list").flatMap(x=>x.children).length,1);
 input.value="absentzzzz";input.listeners.input();assert.equal(cls(a["ap-vue"],"ap-list").length,0);
 a=await run("?progression=guidance");assert.equal(cls(a["ap-vue"],"ap-step").length,5);assert(cls(a["ap-vue"],"ap-reference")[0].href.includes("087-al-ala.html?v=2"));assert(cls(a["ap-vue"],"ap-theme").some(x=>x.href.includes("progression=jeune")));
 a=await run("?progression=lettres","ar");assert.equal(a["ap-vue"].attrs["aria-label"],"تدرّج المعاني");assert.equal(cls(a["ap-vue"],"ap-step").length,5);
 a=await run("?progression=absent");assert.equal(cls(a["ap-vue"],"ap-list").flatMap(x=>x.children).length,112);
 console.log("Simulation DOM : Basmala conservée, catalogue, recherche, liens, carrefours, arabe et thème invalide : OK");
})().catch(e=>{console.error(e);process.exitCode=1});
