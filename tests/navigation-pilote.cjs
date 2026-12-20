// Exécute le composant réel avec un DOM et un stockage minimaux.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const classes = () => {
  const s = new Set();
  return {contains:k=>s.has(k),toggle:(k,on)=>on?s.add(k):s.delete(k)};
};
const nodes = Object.fromEntries(["flip","fFr","fAr","page","prev","next","go"].map(k=>[k,{
  classList:classes(),attributes:{},
  setAttribute(k,v){this.attributes[k]=String(v)},
  getBoundingClientRect(){return {top:-20}}
}]));
const journal=[];
let fr=false,blocked=false;
const storage = new Map([["s1-seen","[1]"]]);
const sandbox = {
  document:{getElementById:k=>nodes[k]},
  localStorage:{setItem(k,v){if(blocked)throw Error("quota");storage.set(k,String(v))}},
  lecture:{stop:()=>journal.push("stop")},
  frDabord:()=>fr,scrollY:100,window:{scrollTo:o=>journal.push(["scroll",o.top,o.behavior])}
};
sandbox.self=sandbox;
vm.runInNewContext(fs.readFileSync("assets/lecteur-navigation.js","utf8"),sandbox);
const api=sandbox.CoranLecteurNavigation;
for(const [n,max] of [[1,6],[2,285],[74,55]]){
  const etat={cur:0,part:0,NM:1,sel:-1};
  const render=()=>{etat.NM=etat.cur===2?3:1;etat.part=Math.max(0,Math.min(etat.NM-1,etat.part));journal.push("render")};
  const nav=api.creer({etat,max,render,word:i=>journal.push(["word",i]),grid:()=>journal.push("grid"),terminer:()=>journal.push("fin")});
  nav.installer();
  journal.length=0;
  nav.go(2,1,0);
  assert.deepEqual(etat,{cur:2,part:0,NM:3,sel:1});
  assert.deepEqual(journal,["stop","render",["scroll",0,undefined],["word",1]]);
  journal.length=0;
  nodes.next.onclick();
  assert.equal(etat.part,1);assert.equal(etat.sel,-1);
  assert.deepEqual(journal,["render",["scroll",0,undefined]]);
  nodes.next.onclick();assert.equal(etat.part,2);
  nodes.next.onclick();assert.equal(etat.cur,3);assert.equal(etat.part,0);
  nodes.prev.onclick();assert.equal(etat.cur,2);assert.equal(etat.part,2);
  nodes.prev.onclick();assert.equal(etat.part,1);
  nav.go(-99);assert.equal(etat.cur,0);
  nav.go(max+99);assert.equal(etat.cur,max);
  fr=true;nav.go(1);assert.equal(nodes.flip.classList.contains("inv"),true);
  assert.equal(nodes.fFr.attributes["aria-hidden"],"false");
  api.retourner();assert.equal(nodes.flip.classList.contains("inv"),false);
  assert.equal(nodes.fAr.attributes["aria-hidden"],"false");
  assert.deepEqual(journal.at(-1),["scroll",68,"smooth"]);
  fr=false;
  nodes.go.onclick();assert.equal(journal.at(-1),"grid");
  nodes.next.classList.toggle("fin",true);nodes.next.onclick();assert.equal(journal.at(-1),"fin");
  nodes.next.classList.toggle("fin",false);
  api.sauvegarder("s"+n,2,new Set([1,2,3]));
  assert.equal(storage.get("s"+n+"-v"),"3");
  assert.equal(storage.get("s"+n+"-seen"),"[1,2,3]");
  blocked=true;assert.doesNotThrow(()=>api.sauvegarder("s"+n,2,new Set()));blocked=false;
}
console.log("3 pilotes : bornes, fragments, sens, sélection, ordre des effets, fin et stockage OK.");
