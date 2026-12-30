// Contrôle structurel des parcours thématiques, sans validation exégétique implicite.
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),vm=require("node:vm");
const root=path.resolve(__dirname,".."),read=p=>fs.readFileSync(path.join(root,p),"utf8"),json=p=>JSON.parse(read(p));
const scope={self:{}};vm.runInNewContext(read("sourates.js"),scope);
const meta=new Map(scope.self.SOURATES.map(s=>[s.n,s]));
const groups=json("themes/index.json"),data=json("themes/progression.json"),ids=groups.flatMap(g=>g.t.map(t=>t.id));
assert.equal(ids.length,112);assert.deepEqual(Object.keys(data.paths).sort(),ids.sort());assert.equal(data.status,"exploratoire");
const corpus=new Map();
function ref(r){const m=/^(\d+):(\d+)(?:-(\d+))?$/.exec(r);assert(m,r);const s=+m[1],a=+m[2],b=+(m[3]||m[2]);assert(meta.has(s)&&a>=1&&b>=a&&b<=meta.get(s).versets,r);
 if(!corpus.has(s)){const file=meta.get(s).page.replace(/^sourates\//,"donnees/").replace(/\.html$/,".js");const rows=new Function(read(file)+";return D;")();assert.equal(rows.length,meta.get(s).versets);corpus.set(s,rows)}
 for(let i=a;i<=b;i++)assert.equal(corpus.get(s)[i-1].n,i,r)
}
const roles=new Set(["f","r","e","p","a","s","c"]);let count=0;
for(const [id,steps] of Object.entries(data.paths)){assert(steps.length>=2,id);assert.equal(steps[0].type,"f",id);for(const x of steps){ref(x.ref);assert(roles.has(x.type)&&x.fr&&x.ar,id);count++}}
for(const b of data.bridges){ref(b.ref);assert(b.fr&&b.ar&&b.themes.length>=2);assert.equal(new Set(b.themes).size,b.themes.length);for(const id of b.themes)assert(data.paths[id],id)}
assert.equal(data.paths.lettres.filter(s=>s.type==="s").length,0);
const html=read("atlas.html"),sw=read("sw.js");for(const p of ["assets/atlas-progression.js","assets/atlas-progression.css","themes/progression.json"]){assert(sw.includes('"'+p+'"'),p);if(!p.endsWith(".json"))assert(html.includes(p),p)}
assert(html.includes('href="atlas.html?progression=1"'));assert(read("assets/arbre-basmala.js").includes('!new URLSearchParams(location.search).has("progression")'));
console.log(`${ids.length} thèmes, ${count} étapes, ${data.bridges.length} carrefours, ${corpus.size} sourates référencées : structure et références conformes`);
