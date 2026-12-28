import fs from "node:fs";
import {resolve} from "node:path";
import assert from "node:assert/strict";
import {numIgual} from "./resposta-numerica.mjs";
const q=(res,uni,pergunta="Calcule.")=>["num",pergunta,res,"explicação",uni];
for(const[a,r,u,want,p]of [
 ["10 kg","10","cm",false],["10abc","10","cm",false],["10 cm","10","cm",true],["10","10","cm",true],
 ["0x10","16",undefined,false],["1e3","1000",undefined,true],["1.234","1234",undefined,true],
 ["0.125","0,125",undefined,true],["1,234","1,234",undefined,true],["1.234","1,234",undefined,true],
 ["3/4","3/4",undefined,true,"Simplifique."],["6/8","3/4",undefined,false,"Simplifique."],
 ["6/8","3/4",undefined,true,"Que fração?"],["0,75","3/4",undefined,false,"Que fração?"],
 ["1/4","0,25",undefined,true],["1/4","0,25",undefined,false,"Responda em decimal."],
 ["50%","50","%",true],["50%","50","cm",false],["1 200","1200",undefined,true],["1 2","12",undefined,false],
 ["R$ 1.234,50","1234,5","reais",true],["2 m²","2","m²",true],["2 m2","2","m²",true],["2 m³","2","m²",false],
 ["5 km/h","5","km/h",true],["5 µm","5","µm",true],["5 μm","5","µm",true],["5 µm","5","mm",false],
 ["0","0",undefined,true],[" ","0",undefined,false],["3/0","0",undefined,false],
 ["1","1","sem unidade",true],["1 sem unidade","1","sem unidade",true],["1 m","1","sem unidade",false],
 ["NaN","0",undefined,false],["Infinity","0",undefined,false],["--5","-5",undefined,false],["1,,2","1,2",undefined,false]
]){
 assert.equal(numIgual(a,q(r,u,p)),want,JSON.stringify({a,r,u,p}));
}
assert.equal(numIgual("1".repeat(10000)+" cm",q("1","cm")),false);
const base=resolve(import.meta.dirname,"..");let total=0,comUnidade=0;
for(const entry of fs.readdirSync(base,{withFileTypes:true})){
 const file=resolve(base,entry.name,"index.html");if(!entry.isDirectory()||!fs.existsSync(file))continue;
 const h=fs.readFileSync(file,"utf8");if(!h.includes("const CURSOS=")||!h.includes("const unidadeNorm ="))continue;
 const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")));
 for(const v of Object.values(c))for(const l of v.unidades.flatMap(u=>u.licoes))for(const item of l.q??[])if(item[0]==="num"){
  total++;assert.equal(numIgual(item[2],item),true,entry.name+" "+l.id+" "+item[1]);
  if(item[4]){
   comUnidade++;assert.equal(numIgual(item[2]+" "+item[4],item),true,entry.name+" "+l.id+" "+item[4]);
   const outra=item[4]==="kg"?"cm":"kg";assert.equal(numIgual(item[2]+" "+outra,item),false,entry.name+" "+l.id+" unidade incorreta");
  }
 }
}
assert(total>=790 && comUnidade>0);
console.log("  ok: avaliador numérico — "+total+" gabaritos numéricos literais, "+comUnidade+" unidades explícitas, entradas inválidas e frações.");
