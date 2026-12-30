const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict"),path=require("node:path");
const root=path.resolve(__dirname,".."),read=p=>fs.readFileSync(path.join(root,p),"utf8"),ix=JSON.parse(read("connaissances/index.json"));
async function run(index){
 const requests=[];let install,done,skip=false;
 const context={URL,Set,Request:class{constructor(url){this.url=url}},fetch:async()=>({ok:true,json:async()=>index}),importScripts:()=>{},self:{SOURATES:[],registration:{scope:"https://example.test/"},addEventListener:(t,fn)=>{if(t==="install")install=fn},skipWaiting:()=>{skip=true}},caches:{open:async()=>({addAll:async arr=>requests.push(...arr.map(x=>x.url))})}};
 vm.createContext(context);vm.runInContext(read("sw.js"),context);install({waitUntil:p=>done=p});
 try{await done;return {requests,skip}}catch(e){return {requests,skip,error:e.message}}
}
(async()=>{let r=await run(ix);assert(r.skip);for(const p of new Set(Object.values(ix.concepts)))assert(r.requests.includes(p));assert(r.requests.includes("connaissances/concepts/allah.json"));assert(r.requests.includes("connaissances/index.json"));assert(r.requests.includes("atlas.html"));assert.equal(r.requests.length,new Set(r.requests).size);
 let wrong=await run({...ix,concepts:{x:"../outside.json"}});assert(!wrong.skip);assert(wrong.error);console.log("Simulation service worker : index dynamique, tous les concepts, rejet des chemins invalides : OK");
})().catch(e=>{console.error(e);process.exitCode=1});
