import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";
const source=readFileSync(new URL("../service-worker.js",import.meta.url),"utf8");
const scope="https://example.test/academia/";
const handlers=new Map(), stores=new Map();
const normalize=p=>new URL(typeof p==="string"?p:p.url,scope).href;
const caches={
 keys:async()=>[...stores.keys()],
 delete:async k=>stores.delete(k),
 open:async k=>{
   if(!stores.has(k))stores.set(k,new Map());
   const m=stores.get(k);
   return {addAll:async ps=>{for(const p of ps)m.set(normalize(p),new Response(p));},
    match:async p=>m.get(normalize(p))?.clone(),put:async(p,r)=>m.set(normalize(p),r)};
 }
};
let offline=false;
const self={registration:{scope},skipWaiting(){},clients:{claim:async()=>{}},addEventListener:(n,f)=>handlers.set(n,f)};
vm.runInNewContext(source,{self,caches,URL,fetch:async()=>{if(offline)throw new Error("offline");return new Response("online");}});
async function lifecycle(name){let promise;handlers.get(name)({waitUntil:p=>promise=p});await promise;}
function request(path,mode="navigate"){let response;handlers.get("fetch")({request:{url:normalize(path),method:"GET",mode},respondWith:p=>response=p});return response;}
await caches.open("outro-app-v7");await caches.open("academia-classica-v123");
await lifecycle("install");await lifecycle("activate");
assert(stores.has("outro-app-v7"));assert(!stores.has("academia-classica-v123"));
offline=true;
assert.equal(await (await request("./")).text(),"./index.html");
for(const course of ["eletrica","latim","mecanica","marcenaria","metrologia","desenho","financas","matematica","portugues","ciencias","historia","geografia","logica","retorica","filosofia","artes","catequese"]){
 assert.equal(await (await request(course+"/?offline=1")).text(),"./"+course+"/index.html");
}
assert.equal(await (await request("version.json","cors")).text(),"./version.json");
assert.equal(request("https://example.test/outro/"),undefined);
assert.equal(request("inexistente/"),undefined);
assert.equal(request("https://other.example.test/"),undefined);
console.log("  ok: cache isolado, dezessete cursos offline, URLs com consulta, sem fallback incorreto.");
