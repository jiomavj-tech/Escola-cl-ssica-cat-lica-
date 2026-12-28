#!/usr/bin/env node
/** Testes das partes com regra de negócio própria. Roda com `node scripts/testar.mjs`. */

import { descricaoDeCommit } from "./descricao.mjs";

let falhas = 0;
function conferir(descricao, obtido, esperado) {
  if (obtido === esperado) {
    console.log(`  ok: ${descricao}`);
  } else {
    falhas++;
    console.error(`  FALHOU: ${descricao}\n    esperado: ${JSON.stringify(esperado)}\n    obtido:   ${JSON.stringify(obtido)}`);
  }
}

console.log("descricaoDeCommit:");

conferir(
  "merge de pull request usa o corpo, não o assunto",
  descricaoDeCommit("Merge pull request #4 from jiomavj-tech/claude/algo\n\nTela inicial mais curta"),
  "Tela inicial mais curta",
);
conferir(
  "merge de branch também usa o corpo",
  descricaoDeCommit("Merge branch 'main' into correcao\n\nResolve conflito no índice"),
  "Resolve conflito no índice",
);
conferir(
  "merge sem corpo cai no texto padrão",
  descricaoDeCommit("Merge pull request #7 from jiomavj-tech/claude/x"),
  "Atualização do aplicativo",
);
conferir(
  "commit comum usa a primeira linha",
  descricaoDeCommit("Corrige alternativas ilegíveis\n\nDetalhes longos aqui."),
  "Corrige alternativas ilegíveis",
);
conferir(
  "merge com squash já vem pronto",
  descricaoDeCommit("Tela de avaliação mais curta (#3)"),
  "Tela de avaliação mais curta (#3)",
);
conferir(
  "envio pelo site do GitHub vira o texto padrão",
  descricaoDeCommit("Add files via upload"),
  "Atualização do aplicativo",
);
conferir("mensagem vazia vira o texto padrão", descricaoDeCommit(""), "Atualização do aplicativo");
conferir("mensagem ausente vira o texto padrão", descricaoDeCommit(undefined), "Atualização do aplicativo");
conferir(
  "[skip ci] não vaza para a descrição",
  descricaoDeCommit("Publica V99 [skip ci]"),
  "Publica V99",
);
conferir(
  "título muito longo é encurtado",
  descricaoDeCommit("x".repeat(200)),
  "x".repeat(119) + "…",
);
conferir(
  "linhas em branco antes do texto não atrapalham",
  descricaoDeCommit("\n\n  Ajuste pontual  \n"),
  "Ajuste pontual",
);

console.log(falhas ? `\n${falhas} teste(s) falharam.` : "\nTodos os testes passaram.");
await import("./testar-cache.mjs");

// A trilha de Português tem identidade e chaves próprias, sem colisão de IDs,
// quatro alternativas válidas por questão, e referência a projetos existentes.
const {default: portugues}=await import("./cursos/portugues.mjs");
const pids=new Set(), pq=new Set();
let pn=0;
for(const [f,curso] of Object.entries(portugues.cursos)){
  const ls=curso.unidades.flatMap(u=>u.licoes);
  for(const l of ls){
    if(pids.has(l.id)||l.q.length!==10)throw Error("Português: lição duplicada ou incompleta "+l.id);
    pids.add(l.id);
    for(const q of l.q){
      if(pq.has(q[1]))throw Error("Português: questão repetida "+q[1]);
      pq.add(q[1]);pn++;
      if(q[0]==="mc"&&(q[2].length!==4||new Set(q[2]).size!==4||!Number.isInteger(q[3])||q[3]<0||q[3]>3||!q[4]))throw Error("Português: alternativas inválidas "+q[1]);
      if(q[0]==="vf"&&(typeof q[2]!=="boolean"||!q[3]))throw Error("Português: V/F inválido");
    }
  }
  for(const p of portugues.projetos[f])if(!ls.some(l=>l.id===p.lib))throw Error("Português: projeto sem lição "+p.lib);
}
if(pn!==320||pids.size!==32)throw Error("Português: total divergente");
console.log("  ok: Português, 320 questões distintas, 32 lições, 4 alternativas por MC e projetos válidos.");
const {metrologiaAvancada,projetosMetrologiaAvancada}=await import("./cursos/metrologia-16-18.mjs");
const ms=new Set(), mi=new Set();
let mn=0, mm=0, mv=0;
for(const u of metrologiaAvancada)for(const l of u.licoes){
  if(mi.has(l.id)||l.q.length!==10||!l.m.seg.includes("Somente dados simulados"))throw Error("Metrologia avançada: lição ou segurança inválida "+l.id);
  mi.add(l.id);
  for(const q of l.q){
    if(ms.has(q[1]))throw Error("Metrologia avançada: questão repetida "+q[1]);ms.add(q[1]);
    if(q[0]==="num"){mn++;if(!Number.isFinite(Number(q[2].replace(",",".")))||!q[3]||!q[4])throw Error("Metrologia avançada: número ou unidade inválida");}
    else if(q[0]==="mc"){mm++;if(q[2].length!==4||new Set(q[2]).size!==4||q[3]!==0||!q[4])throw Error("Metrologia avançada: múltipla escolha inválida");}
    else if(q[0]==="vf"){mv++;if(typeof q[2]!=="boolean"||!q[3])throw Error("Metrologia avançada: V/F inválido");}
    else throw Error("Metrologia avançada: tipo desconhecido");
  }
}
for(const p of projetosMetrologiaAvancada)if(!mi.has(p.lib)||!p.seg.includes("Simulação escolar"))throw Error("Metrologia avançada: projeto inválido");
if(ms.size!==160||mi.size!==16||projetosMetrologiaAvancada.length!==4)throw Error("Metrologia avançada: total errado");
console.log("  ok: Metrologia 16–18, "+mn+" numéricas, "+mm+" MC, "+mv+" V/F; IDs distintos, projetos e segurança.");
const {desenhoAvancado,projetosDesenhoAvancado}=await import("./cursos/desenho-16-18.mjs");
const ds=new Set(),di=new Set(),df=new Set();let dn=0,dm=0,dv=0;
for(const u of desenhoAvancado)for(const l of u.licoes){
  if(di.has(l.id)||l.q.length!==10||!l.m.seg.includes("Somente representação escolar fictícia"))throw Error("Desenho avançado: lição ou segurança inválida "+l.id);
  di.add(l.id);
  if(l.fig){if(!l.fig.startsWith("<svg")||!l.fig.includes('role="img"')||!l.fig.includes("aria-label=")||/<script|<foreignObject|on\w+=|https?:/i.test(l.fig))throw Error("Desenho: SVG inválido");df.add(l.fig);}
  for(const q of l.q){
    if(ds.has(q[1]))throw Error("Desenho avançado: questão repetida "+q[1]);ds.add(q[1]);
    if(q[0]==="num"){dn++;if(!Number.isFinite(Number(q[2].replace(",",".")))||!q[3]||!q[4])throw Error("Desenho: número ou unidade inválida");}
    else if(q[0]==="mc"){dm++;if(q[2].length!==4||new Set(q[2]).size!==4||q[3]!==0||!q[4])throw Error("Desenho: múltipla escolha inválida");}
    else if(q[0]==="vf"){dv++;if(typeof q[2]!=="boolean"||!q[3])throw Error("Desenho: V/F inválido");}
    else throw Error("Desenho: tipo desconhecido");
  }
}
for(const p of projetosDesenhoAvancado)if(!di.has(p.lib)||!p.seg.includes("Somente estudo escolar fictício"))throw Error("Desenho: projeto inválido");
if(ds.size!==160||di.size!==16||df.size!==8||projetosDesenhoAvancado.length!==4)throw Error("Desenho avançado: total errado");
console.log("  ok: Desenho 16–18, "+dn+" numéricas, "+dm+" MC, "+dv+" V/F; oito SVGs originais, IDs, projetos e segurança.");
const {default: ciencias}=await import("./cursos/ciencias.mjs");
const cs=new Set(),ci=new Set();let cn=0,cm=0,cv=0;
for(const [f,c] of Object.entries(ciencias.cursos)){
  const ls=c.unidades.flatMap(u=>u.licoes);
  for(const l of ls){
    if(ci.has(l.id)||l.q.length!==10||(!l.m.seg.includes("Sem tomadas")&&!l.m.seg.includes("Somente papel e lápis ou simulação estática")))throw Error("Ciências: lição ou segurança inválida "+l.id);
    ci.add(l.id);
    for(const q of l.q){
      if(cs.has(q[1]))throw Error("Ciências: questão repetida "+q[1]);cs.add(q[1]);
      if(q[0]==="num"){cn++;if(!Number.isFinite(Number(q[2].replace(",",".")))||!q[3]||!q[4])throw Error("Ciências: número ou unidade inválida");}
      else if(q[0]==="mc"){cm++;if(q[2].length!==4||new Set(q[2]).size!==4||q[3]!==0||!q[4])throw Error("Ciências: múltipla escolha inválida");}
      else if(q[0]==="vf"){cv++;if(typeof q[2]!=="boolean"||!q[3])throw Error("Ciências: V/F inválido");}
      else throw Error("Ciências: tipo desconhecido");
    }
  }
  for(const p of ciencias.projetos[f])if(!ls.some(l=>l.id===p.lib)||(!p.seg.includes("Somente estudo seguro")&&!p.seg.includes("Somente papel e lápis ou simulação estática")))throw Error("Ciências: projeto inválido");
}
if(cs.size!==320||ci.size!==32)throw Error("Ciências: total errado");
console.log("  ok: Ciências, "+cn+" numéricas, "+cm+" MC, "+cv+" V/F; 320 questões/32 lições, IDs, projetos e segurança.");
const {default: historia}=await import("./cursos/historia.mjs");
const hs=new Set(),hi=new Set();let hn=0,hm=0,hv=0;
for(const [f,c] of Object.entries(historia.cursos)){
  const ls=c.unidades.flatMap(u=>u.licoes);
  for(const l of ls){
    if(hi.has(l.id)||l.q.length!==10||!l.m.seg.includes("documentos públicos"))throw Error("História: lição ou privacidade inválida "+l.id);
    hi.add(l.id);
    for(const q of l.q){
      if(hs.has(q[1]))throw Error("História: questão repetida "+q[1]);hs.add(q[1]);
      if(q[0]==="num"){hn++;if(!Number.isFinite(Number(q[2].replace(",",".")))||!q[3]||!q[4])throw Error("História: número ou unidade inválida");}
      else if(q[0]==="mc"){hm++;if(q[2].length!==4||new Set(q[2]).size!==4||q[3]!==0||!q[4])throw Error("História: múltipla escolha inválida");}
      else if(q[0]==="vf"){hv++;if(typeof q[2]!=="boolean"||!q[3])throw Error("História: V/F inválido");}
      else throw Error("História: tipo desconhecido");
    }
  }
  for(const p of historia.projetos[f])if(!ls.some(l=>l.id===p.lib)||!p.seg.includes("Não publique dados pessoais"))throw Error("História: projeto inválido");
}
if(hs.size!==320||hi.size!==32)throw Error("História: total errado");
console.log("  ok: História, "+hn+" numéricas, "+hm+" MC, "+hv+" V/F; 320 questões/32 lições, IDs, projetos e privacidade.");
const {default: geografia}=await import("./cursos/geografia.mjs");
const gs=new Set(),gi=new Set(),gf=new Set();let gn=0,gm=0,gv=0;
for(const [f,c] of Object.entries(geografia.cursos)){
  const ls=c.unidades.flatMap(u=>u.licoes);
  for(const l of ls){
    if(gi.has(l.id)||l.q.length!==10||!l.m.seg.includes("não divulgue geolocalização pessoal"))throw Error("Geografia: lição/privacidade inválida "+l.id);
    gi.add(l.id);
    if(l.fig){if(!l.fig.startsWith("<svg")||!l.fig.includes('role="img"')||!l.fig.includes("aria-label=")||/<script|<foreignObject|on\w+=|https?:/i.test(l.fig))throw Error("Geografia: SVG inválido");gf.add(l.fig);}
    for(const q of l.q){
      if(gs.has(q[1]))throw Error("Geografia: questão repetida "+q[1]);gs.add(q[1]);
      if(q[0]==="num"){gn++;if(!Number.isFinite(Number(q[2].replace(",",".")))||!q[3]||!q[4])throw Error("Geografia: número ou unidade inválida");}
      else if(q[0]==="mc"){gm++;if(q[2].length!==4||new Set(q[2]).size!==4||q[3]!==0||!q[4])throw Error("Geografia: múltipla escolha inválida");}
      else if(q[0]==="vf"){gv++;if(typeof q[2]!=="boolean"||!q[3])throw Error("Geografia: V/F inválido");}
      else throw Error("Geografia: tipo desconhecido");
    }
  }
  for(const p of geografia.projetos[f])if(!ls.some(l=>l.id===p.lib)||!p.seg.includes("sem dados pessoais"))throw Error("Geografia: projeto inválido");
}
if(gs.size!==320||gi.size!==32||gf.size!==10||Object.values(geografia.projetos).flat().length!==8)throw Error("Geografia: total errado");
console.log("  ok: Geografia, "+gn+" numéricas, "+gm+" MC, "+gv+" V/F; 320 questões/32 lições, dez SVGs, IDs, projetos e privacidade.");
const {default: logica}=await import("./cursos/logica.mjs");
const lsQ=new Set(),liQ=new Set();let lm=0,lv=0;
for(const [f,c] of Object.entries(logica.cursos)){
 const ls=c.unidades.flatMap(u=>u.licoes);
 for(const l of ls){
  if(liQ.has(l.id)||l.q.length!==10||!l.m.seg.includes("Critique a inferência"))throw Error("Lógica: lição inválida "+l.id);
  liQ.add(l.id);
  for(const q of l.q){
   if(lsQ.has(q[1]))throw Error("Lógica: questão repetida "+q[1]);lsQ.add(q[1]);
   if(q[0]==="mc"){lm++;if(q[2].length!==4||new Set(q[2]).size!==4||q[3]!==0||!q[4])throw Error("Lógica: MC inválida");}
   else if(q[0]==="vf"){lv++;if(typeof q[2]!=="boolean"||!q[3])throw Error("Lógica: VF inválida");}
   else throw Error("Lógica: tipo inesperado");
  }
 }
 for(const p of logica.projetos[f])if(!ls.some(l=>l.id===p.lib)||!p.seg.includes("fictícias"))throw Error("Lógica: projeto inválido");
}
if(lsQ.size!==160||liQ.size!==16||Object.values(logica.projetos).flat().length!==4||Object.keys(logica.cursos).join(",")!=="13-15,16-18")throw Error("Lógica: total/faixas errados");
console.log("  ok: Lógica, "+lm+" MC, "+lv+" VF, 160 questões/16 lições, projetos e privacidade.");
const {default: retorica}=await import("./cursos/retorica.mjs");
const rtQ=new Set(),rtI=new Set();let rtm=0,rtv=0;
for(const [f,c] of Object.entries(retorica.cursos)){
 const ls=c.unidades.flatMap(u=>u.licoes);
 for(const l of ls){
  if(rtI.has(l.id)||l.q.length!==10||!l.m.seg.includes("Não publique nomes"))throw Error("Retórica: lição inválida "+l.id);
  rtI.add(l.id);
  for(const q of l.q){
   if(rtQ.has(q[1]))throw Error("Retórica: questão repetida "+q[1]);rtQ.add(q[1]);
   if(q[0]==="mc"){rtm++;if(q[2].length!==4||new Set(q[2]).size!==4||q[3]!==0||!q[4])throw Error("Retórica: MC inválida");}
   else if(q[0]==="vf"){rtv++;if(typeof q[2]!=="boolean"||!q[3])throw Error("Retórica: VF inválida");}
   else throw Error("Retórica: tipo inesperado");
  }
 }
 for(const p of retorica.projetos[f])if(!ls.some(l=>l.id===p.lib)||!p.seg.includes("simulação escolar")||!p.des.includes("máximo 10"))throw Error("Retórica: projeto inválido");
}
if(rtQ.size!==120||rtI.size!==12||Object.keys(retorica.cursos).join(",")!=="16-18"||retorica.projetos["16-18"].length!==3)throw Error("Retórica: total/faixas errados");
console.log("  ok: Retórica, "+rtm+" MC, "+rtv+" VF, 120 questões/12 lições, projetos, rubrica e privacidade.");
const {default: filosofia}=await import("./cursos/filosofia.mjs");
const fiQ=new Set(),fiI=new Set();let fim=0,fiv=0;
for(const [f,c] of Object.entries(filosofia.cursos)){
 const ls=c.unidades.flatMap(u=>u.licoes);
 for(const l of ls){
  if(fiI.has(l.id)||l.q.length!==10||!l.m.seg.includes("respeite pessoas e crenças"))throw Error("Filosofia: lição inválida "+l.id);
  fiI.add(l.id);
  for(const q of l.q){
   if(fiQ.has(q[1]))throw Error("Filosofia: questão repetida "+q[1]);fiQ.add(q[1]);
   if(q[0]==="mc"){fim++;if(q[2].length!==4||new Set(q[2]).size!==4||q[3]!==0||!q[4])throw Error("Filosofia: MC inválida");}
   else if(q[0]==="vf"){fiv++;if(typeof q[2]!=="boolean"||!q[3])throw Error("Filosofia: VF inválida");}
   else throw Error("Filosofia: tipo inesperado");
  }
 }
 for(const p of filosofia.projetos[f])if(!ls.some(l=>l.id===p.lib)||!p.seg.includes("Casos fictícios")||!p.des.includes("máximo 10"))throw Error("Filosofia: projeto inválido");
}
if(fiQ.size!==120||fiI.size!==12||Object.keys(filosofia.cursos).join(",")!=="16-18"||filosofia.projetos["16-18"].length!==3)throw Error("Filosofia: total/faixas errados");
console.log("  ok: Filosofia, "+fim+" MC, "+fiv+" VF, 120 questões/12 lições, projetos, rubrica e privacidade.");
const {default: artes}=await import("./cursos/artes.mjs");
const arQ=new Set(),arI=new Set(),arF=new Set();let arm=0,arv=0;
for(const [f,c] of Object.entries(artes.cursos)){
 const ls=c.unidades.flatMap(u=>u.licoes);
 for(const l of ls){
  if(arI.has(l.id)||l.q.length!==10||!l.m.seg.includes("não copie música ou imagem protegida"))throw Error("Artes: lição inválida "+l.id);
  arI.add(l.id);
  if(l.fig){if(!l.fig.startsWith("<svg")||!l.fig.includes('role="img"')||!l.fig.includes("aria-label=")||/<script|<foreignObject|on\w+=|https?:/i.test(l.fig))throw Error("Artes: SVG inválido");arF.add(l.fig);}
  for(const q of l.q){
   if(arQ.has(q[1]))throw Error("Artes: questão repetida "+q[1]);arQ.add(q[1]);
   if(q[0]==="mc"){arm++;if(q[2].length!==4||new Set(q[2]).size!==4||q[3]!==0||!q[4])throw Error("Artes: MC inválida");}
   else if(q[0]==="vf"){arv++;if(typeof q[2]!=="boolean"||!q[3])throw Error("Artes: VF inválida");}
   else throw Error("Artes: tipo inesperado");
  }
 }
 for(const p of artes.projetos[f])if(!ls.some(l=>l.id===p.lib)||!p.seg.includes("sem copiar música/imagem protegida"))throw Error("Artes: projeto inválido");
}
if(arQ.size!==320||arI.size!==32||arF.size!==6||Object.values(artes.projetos).flat().length!==8)throw Error("Artes: total/faixas errados");
console.log("  ok: Artes, "+arm+" MC, "+arv+" VF, 320 questões/32 lições, seis SVGs, projetos, direitos e segurança.");
const {default: catequese}=await import("./cursos/catequese.mjs");
const ctQ=new Set(),ctI=new Set();let ctm=0,ctv=0;
for(const [f,c] of Object.entries(catequese.cursos)){
 const ls=c.unidades.flatMap(u=>u.licoes);
 for(const l of ls){
  if(ctI.has(l.id)||l.q.length!==10||!l.m.seg.includes("Não registre pecados, confissões"))throw Error("Catequese: lição/privacidade inválida "+l.id);
  ctI.add(l.id);
  for(const q of l.q){
   if(ctQ.has(q[1]))throw Error("Catequese: questão repetida "+q[1]);ctQ.add(q[1]);
   if(q[0]==="mc"){ctm++;if(q[2].length!==4||new Set(q[2]).size!==4||q[3]!==0||!q[4])throw Error("Catequese: MC inválida");}
   else if(q[0]==="vf"){ctv++;if(typeof q[2]!=="boolean"||!q[3])throw Error("Catequese: VF inválida");}
   else throw Error("Catequese: tipo inesperado");
  }
 }
 for(const p of catequese.projetos[f])if(!ls.some(l=>l.id===p.lib)||!p.seg.includes("não registrar confissão"))throw Error("Catequese: projeto inválido");
}
if(ctQ.size!==320||ctI.size!==32||Object.values(catequese.projetos).flat().length!==8||catequese.fontes.length!==35||catequese.fontes.some(f=>!/^https:\/\/(www|press)\.vatican\.va\//.test(f.url)))throw Error("Catequese: total/faixas/fontes errados");
console.log("  ok: Catequese, "+ctm+" MC, "+ctv+" VF, 320 questões/32 lições, 8 projetos, 35 fontes oficiais e privacidade.");
const {readFileSync}=await import("node:fs");
const eh=readFileSync(new URL("../eletrica/index.html",import.meta.url),"utf8");
const e6=new Function(eh.slice(eh.indexOf("const CURSOS="),eh.indexOf("(function(){const todas="))+"return CURSOS['eletrica-6-8'];")();
const k3=new Function(readFileSync(new URL("./cursos/eletrica-k3.js",import.meta.url),"utf8")+"return K3;")();
if(JSON.stringify(k3)!==JSON.stringify(e6.unidades[2]))throw Error("Elétrica K3: fonte diferente do conteúdo offline");
const sig=e6.unidades.slice(0,2).flatMap(u=>u.licoes.map(l=>[l.id,l.q.map(q=>[q[0],q[0]==="mc"?q[3]:q[0]==="vf"?q[2]:q[2].findIndex(x=>x[1])])]));
const legacySig=[["k1.1",[["vf",true],["mc",0],["vf",false],["mc",0]]],["k1.2",[["mc",1],["vf",true],["mc",0],["vf",false]]],["k1.3",[["peca",0],["vf",false],["peca",1],["mc",0]]],["k1.4",[["vf",true],["mc",0],["peca",0],["vf",false]]],["k2.1",[["vf",true],["mc",0],["mc",0],["vf",false],["mc",0],["vf",true]]],["k2.2",[["vf",true],["mc",0],["vf",false],["mc",0],["mc",0],["vf",true]]],["k2.3",[["mc",0],["mc",0],["vf",true],["mc",0],["vf",false],["mc",0]]],["k2.4",[["vf",true],["mc",0],["mc",0],["vf",false],["mc",0],["mc",0]]]];
if(JSON.stringify(sig)!==JSON.stringify(legacySig))throw Error("Elétrica 6–8: IDs, tipos ou respostas legadas alterados");
const elQ=new Set(),elFig=new Set();
for(const l of e6.unidades.flatMap(u=>u.licoes)){
 if(!l.m.seg.includes("Somente papel ou simulação com adulto")||!/^Papel e lápis/.test(l.m.mat))throw Error("Elétrica 6–8: missão não segura "+l.id);
 if(l.id.startsWith("k3.")){
  if(l.q.length!==10)throw Error("Elétrica K3: total incorreto");
  if(l.fig){if(!l.fig.includes('role="img"')||!l.fig.includes("aria-label=")||/<animate|<script|on\w+=|https?:/i.test(l.fig))throw Error("Elétrica K3 SVG não estático");elFig.add(l.fig);}
  for(const q of l.q){if(elQ.has(q[1]))throw Error("Elétrica K3: duplicada");elQ.add(q[1]);if(q[0]==="mc"&&(q[2].length!==4||new Set(q[2]).size!==4||q[3]!==0))throw Error("Elétrica K3 opções");}
 }
}
if(e6.unidades.some(u=>u.soon)||elQ.size!==40||elFig.size!==3)throw Error("Elétrica K3: total/unidade");
console.log("  ok: Elétrica 6–8, 8 missões antigas no papel, 4 lições/40 questões novas, 3 SVGs estáticos; IDs e gabaritos anteriores preservados.");
const e18=new Function(eh.slice(eh.indexOf("const CURSOS="),eh.indexOf("(function(){const todas="))+"return CURSOS['eletrica-16-18'];")();
const b4=new Function(readFileSync(new URL("./cursos/eletrica-b4.js",import.meta.url),"utf8")+"return B4;")();
if(JSON.stringify(b4)!==JSON.stringify(e18.unidades[3])||b4.soon||b4.ins.id!=="b4"||b4.licoes.map(l=>l.id).join(",")!=="b4.1,b4.2,b4.3,b4.4")throw Error("CLP: fonte, unidade ou IDs");
const clpQ=new Set(),clpFig=new Set();
for(const l of b4.licoes){
 if(l.q.length!==10||l.m.mat!=="Papel e lápis"||!l.m.seg.includes("Exclusivamente papel ou simulação sem equipamento")||!l.m.seg.includes("Não usar este modelo como função de segurança."))throw Error("CLP: missão/total");
 if(!l.fig.includes('role="img"')||!l.fig.includes("aria-label=")||/<animate|<script|on\w+=|https?:/i.test(l.fig))throw Error("CLP: figura não estática");clpFig.add(l.fig);
 for(const q of l.q){if(clpQ.has(q[1]))throw Error("CLP: duplicada");clpQ.add(q[1]);if(q[0]==="mc"&&(q[2].length!==4||new Set(q[2]).size!==4||q[3]!==0))throw Error("CLP: opções");}
}
if(clpQ.size!==40||clpFig.size!==4||!eh.includes('Automação e CLP: somente simulação'))throw Error("CLP: total/aviso");
console.log("  ok: CLP 16–18, quatro lições, 40 questões únicas, quatro figuras estáticas, papel, fontes e IDs.");
const fsrc=new Function(readFileSync(new URL("./cursos/eletrica-f220.js",import.meta.url),"utf8")+"return {F220,F220_EXTRA};")();
const fsapp=new Function(eh.slice(eh.indexOf("const CURSOS="),eh.indexOf("(function(){const todas="))+"return {CURSOS,F220,EXTRA};")();
if(JSON.stringify(fsrc.F220)!==JSON.stringify(fsapp.F220)||!fsapp.F220.f220||fsapp.F220.ins.id!=="f220")throw Error("F220: fonte ou identidade");
for(const k of ["eletrica-9-12","eletrica-13-15","eletrica-16-18"]){if(fsapp.CURSOS[k].unidades.find(u=>u.f220)!==fsapp.F220)throw Error("F220 não compartilhada");}
if(fsapp.CURSOS["eletrica-6-8"].unidades.some(u=>u.f220))throw Error("F220 exposta a 6–8");
const ftypes=["mc,mc,vf,mc,mc,mc,vf,mc,mc,mc","mc,mc,vf,mc,mc,mc,vf,mc,mc,mc","mc,mc,mc,mc,mc,mc,vf,mc,mc,mc","mc,mc,mc,vf,mc,mc,vf,mc,mc,mc"];
const fquestions=new Set();
for(let i=0;i<4;i++){const l=fsapp.F220.licoes[i],id="f."+(i+1);if(l.id!==id||l.q.length!==5||fsapp.EXTRA[id].length!==5||JSON.stringify(fsapp.EXTRA[id])!==JSON.stringify(fsrc.F220_EXTRA[id])||[...l.q,...fsapp.EXTRA[id]].map(q=>q[0]).join(",")!==ftypes[i])throw Error("F220: IDs, tipos ou questões");
if(l.m.mat!=="Papel e lápis"||!l.m.seg.includes("Somente papel ou simulação sem equipamento")||!l.m.seg.includes("Não tocar, abrir, medir, montar ou energizar"))throw Error("F220: missão insegura");
for(const q of [...l.q,...fsapp.EXTRA[id]]){if(fquestions.has(q[1]))throw Error("F220: duplicada");fquestions.add(q[1]);if(q[0]==="mc"&&(q[2].length!==4||new Set(q[2]).size!==4||q[3]!==0))throw Error("F220: alternativas");}}
if(fquestions.size!==40||!eh.includes("Não é autorização para trabalho")||!eh.includes("não certificação, capacitação ou autorização profissional"))throw Error("F220: totais/aviso");
console.log("  ok: F220, mesmas quatro lições/40 posições, três faixas, 4 missões teóricas, desbloqueio e nota de segurança.");
const {SEG9,M9,P9,I9,Q9}=new Function(readFileSync(new URL("./cursos/eletrica-9-12-seg.js",import.meta.url),"utf8")+"return {SEG9,M9,P9,I9,Q9};")();
const j9=fsapp.CURSOS["eletrica-9-12"],ju=j9.unidades.filter(u=>!u.f220),jl=ju.flatMap(u=>u.licoes);
if(jl.length!==32||j9.projetos.length!==16)throw Error("Faísca 9–12: totais");
for(const l of jl){const m=M9[l.id];if(!m||l.m.t!==m[0]||l.m.txt!==m[1]||l.m.seg!==SEG9||l.m.mat!=="Papel e lápis"||(I9[l.id]&&l.ideia!==I9[l.id]))throw Error("Faísca 9–12: missão/ideia "+l.id);}
for(const p of j9.projetos){const v=P9[p.n];if(!v||JSON.stringify([p.t,p.obj,p.pas,p.des])!==JSON.stringify(v)||p.seg!==SEG9||p.mat!=="Papel e lápis")throw Error("Faísca 9–12: projeto "+p.n);}
for(const [key,q] of Object.entries(Q9)){const [id,pool,i]=key.split(":");const arr=pool==="b"?jl.find(l=>l.id===id).q:fsapp.EXTRA[id];if(JSON.stringify(arr[+i])!==JSON.stringify(q))throw Error("Faísca 9–12: revisão "+key);}
const sig9=q=>[q[0],q[0]==="mc"?q[3]:q[0]==="vf"?q[2]:q[2].findIndex(x=>x[1])];
const signature9=[ju.map(u=>[u.n,u.ins.id,u.licoes.map(l=>[l.id,l.boss??null,l.sorteio??null,l.q.map(sig9),(fsapp.EXTRA[l.id]||[]).map(sig9)])]),j9.projetos.map(p=>[p.n,p.lib,p.n4??null])];
const {createHash}=await import("node:crypto");
if(createHash("sha256").update(JSON.stringify(signature9)).digest("hex")!=="1c2d248d292b2e381a9db136c63b238295b2e80864057dace8f6df96e0a9d01e")throw Error("Faísca 9–12: assinatura legado alterada");
console.log("  ok: Faísca 9–12: 32 missões e 16 projetos só papel, "+Object.keys(Q9).length+" questões revisadas, assinatura de IDs, tipos e índices de respostas igual ao legado.");
const {SEG13,M13,I13,Q13}=new Function(readFileSync(new URL("./cursos/eletrica-13-15-seg.js",import.meta.url),"utf8")+"return {SEG13,M13,I13,Q13};")();
const j13=fsapp.CURSOS["eletrica-13-15"],u13=j13.unidades.filter(u=>!u.f220),l13=u13.flatMap(u=>u.licoes);
if(l13.length!==16)throw Error("Faísca 13–15: total");
for(const l of l13){const m=M13[l.id];if(!m||l.m.t!==m[0]||l.m.txt!==m[1]||l.m.seg!==SEG13||l.m.mat!=="Papel e lápis"||l.ideia!==I13[l.id])throw Error("Faísca 13–15: missão/ideia "+l.id);}
for(const [key,q] of Object.entries(Q13)){const [id,pool,i]=key.split(":");const arr=pool==="b"?l13.find(l=>l.id===id).q:fsapp.EXTRA[id];if(JSON.stringify(arr[+i])!==JSON.stringify(q))throw Error("Faísca 13–15: revisão "+key);}
const sig13=u13.map(u=>[u.n,u.ins.id,u.licoes.map(l=>[l.id,l.boss??null,l.sorteio??null,l.q.map(sig9),(fsapp.EXTRA[l.id]||[]).map(sig9)])]);
if(createHash("sha256").update(JSON.stringify(sig13)).digest("hex")!=="448463f72db516163116b6241342e42a577402acf7235dde9e4f0790f8fe09ad")throw Error("Faísca 13–15: assinatura legado alterada");
console.log("  ok: Faísca 13–15: 16 missões só papel, "+Object.keys(Q13).length+" questões revisadas, IDs/tipos/índices do gabarito preservados.");
const {SEG18,M18,I18,Q18}=new Function(readFileSync(new URL("./cursos/eletrica-16-18-seg.js",import.meta.url),"utf8")+"return {SEG18,M18,I18,Q18};")();
const u18=e18.unidades.slice(0,3),l18=u18.flatMap(u=>u.licoes);
if(l18.length!==12)throw Error("Faísca 16–18: total");
for(const l of l18){const m=M18[l.id];if(!m||l.m.t!==m[0]||l.m.txt!==m[1]||l.m.seg!==SEG18||l.m.mat!=="Papel e lápis"||l.ideia!==I18[l.id])throw Error("Faísca 16–18: missão/ideia "+l.id);}
for(const [key,q] of Object.entries(Q18)){const [id,i]=key.split(":");const arr=l18.find(l=>l.id===id).q;if(JSON.stringify(arr[+i])!==JSON.stringify(q))throw Error("Faísca 16–18: revisão "+key);}
const sig18=u18.map(u=>[u.n,u.ins.id,u.licoes.map(l=>[l.id,l.boss??null,l.sorteio??null,l.q.map(sig9),(fsapp.EXTRA[l.id]||[]).map(sig9)])]);
if(createHash("sha256").update(JSON.stringify(sig18)).digest("hex")!=="63eea7d147e3463d10abbbf533796b4393a6ce6c34de04dbd9d54a69b4b66a87")throw Error("Faísca 16–18: assinatura legado alterada");
console.log("  ok: Faísca 16–18: 12 missões legadas só papel, "+Object.keys(Q18).length+" questões revisadas, IDs/tipos/índices do gabarito preservados, CLP e F220 intactos.");
const {SEGF,OF}=new Function(readFileSync(new URL("./cursos/oficina-f-seg.js",import.meta.url),"utf8")+"return {SEGF,OF};")();
const fHashes={marcenaria:"4aeb97464ffa348bf4acc4dcb60c4d952b8674aaba5f347782621a5b2351e578",mecanica:"0fb0c048c08a0ad7d74812c406959ab60225407ec04d7f77cd868bd65bfc4f35"};
for(const k of Object.keys(OF)){
 const src=(await import("./cursos/"+k+"-uF.mjs")).default;
 const html=readFileSync(new URL("../"+k+"/index.html",import.meta.url),"utf8");
 const cs=JSON.parse(html.slice(html.indexOf("const CURSOS=")+13,html.indexOf(";\n/* Faixa")));
 const sig=Object.entries(src.unidades).map(([a,u])=>[a,u.n,u.ins.id,u.f220,u.licoes.map(l=>[l.id,l.boss??null,l.q.map(q=>[q[0],q[0]==="mc"?q[3]:q[2]])])]);
 if(createHash("sha256").update(JSON.stringify(sig)).digest("hex")!==fHashes[k])throw Error(k+": F assinatura antiga alterada");
 for(const [a,u] of Object.entries(src.unidades)){
  if(JSON.stringify(u)!==JSON.stringify(cs[k+"-"+a].unidades.find(u=>u.f220))||u.licoes.length!==5)throw Error(k+" F offline divergente");
  for(const l of u.licoes){const v=OF[k][l.id];if(!v||l.t!==v[0]||l.ideia!==v[1]||l.m.t!==v[2]||l.m.txt!==v[3]||l.m.mat!=="Papel e lápis"||l.m.seg!==SEGF||JSON.stringify(l.q)!==JSON.stringify(v[4]))throw Error(k+" F fonte divergente "+l.id);}
 }
 if(!html.includes("Ferramentas elétricas: estudo teórico")||!html.includes("Não é autorização de uso.")||!html.includes("Decreto 6.481/2008"))throw Error(k+" F interface");
}
console.log("  ok: Oficina F: 20 lições, 200 posições de questões, 20 missões em papel, assinaturas legadas e interface somente teórica.");
const {SEG6,W6,P6}=new Function(readFileSync(new URL("./cursos/oficina-6-8-seg.js",import.meta.url),"utf8")+"return {SEG6,W6,P6};")();
const hash6={marcenaria:"26296cd04fb7f8576392889087aa8e4523087f89ad6a9a50ea28ba11cc78c383",mecanica:"0039f9a1b01006dc4a77ae3b766716d6ed198c238c49794014ac1b72e5b9a224"};
for(const k of Object.keys(W6)){
 const h=readFileSync(new URL("../"+k+"/index.html",import.meta.url),"utf8");
 const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")))[k+"-6-8"];
 const ls=c.unidades.flatMap(u=>u.licoes);
 const sig=[c.unidades.map(u=>[u.n,u.ins.id,u.licoes.map(l=>[l.id,l.boss??null,l.q.map(q=>[q[0],q[0]==="mc"?q[3]:q[2]])])]),c.projetos.map(p=>[p.n,p.lib,p.n4??null])];
 if(createHash("sha256").update(JSON.stringify(sig)).digest("hex")!==hash6[k]||ls.length!==16||c.projetos.length!==5||c.unidades.some(u=>u.f220||u.soon))throw Error(k+" 6–8 assinatura");
 for(const l of ls){let v=W6[k][l.id];if(!v||l.t!==v[0]||l.ideia!==v[1]||l.m.t!==v[2]||l.m.txt!==v[3]||l.m.mat!=="Papel e lápis"||l.m.seg!==SEG6||JSON.stringify(l.q)!==JSON.stringify(v[4]))throw Error(k+" 6–8 fonte "+l.id);}
 for(const p of c.projetos){if(JSON.stringify([p.t,p.obj,p.pas,p.des])!==JSON.stringify(P6[k][p.n])||p.mat!=="Papel e lápis"||p.seg!==SEG6)throw Error(k+" 6–8 projeto "+p.n);}
 if(!h.includes("Regras da faixa: somente papel")||!h.includes("Projetos no papel (bônus)")||!h.includes("SES/SC — prevenção de acidentes com crianças"))throw Error(k+" 6–8 interface");
}
console.log("  ok: Oficina 6–8: 32 lições e 320 questões, 32 missões/10 projetos em papel; assinaturas de IDs, tipos e índices corretos preservadas.");
{
const {SEG9,R9,P9}=new Function(readFileSync(new URL("./cursos/oficina-9-12-seg.js",import.meta.url),"utf8")+"return {SEG9,R9,P9};")();
const hash9={marcenaria:"0e6aa18e3f1a9b1ec7c29bf82c25efc4fa786b0a5936e84bea9c4a45466ec860",mecanica:"84bcb4cab015e16449fc47af8c421a2e047de3954d68f1201390262c6fcf4b7f"};
for(const k of Object.keys(R9)){
 const h=readFileSync(new URL("../"+k+"/index.html",import.meta.url),"utf8");
 const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")))[k+"-9-12"];
 const ls=c.unidades.flatMap(u=>u.licoes);
 const sig=[c.unidades.map(u=>[u.n,u.ins.id,u.licoes.map(l=>[l.id,l.boss??null,l.q.map(q=>[q[0],q[0]==="mc"?q[3]:q[2]])])]),c.projetos.map(p=>[p.n,p.lib,p.n4??null])];
 if(createHash("sha256").update(JSON.stringify(sig)).digest("hex")!==hash9[k]||ls.length!==16||c.projetos.length!==5||c.unidades.some(u=>u.f220||u.soon))throw Error(k+" 9–12 assinatura");
 for(const l of ls){
  const v=R9[k][l.id];
  if(!v||l.t!==v[0]||l.ideia!==v[1]||l.m.t!==v[2]||l.m.txt!==v[3]||l.m.mat!=="Papel e lápis"||l.m.seg!==SEG9)throw Error(k+" 9–12 fonte "+l.id);
  for(const [i,q] of Object.entries(v[4]))if(JSON.stringify(l.q[i])!==JSON.stringify(q))throw Error(k+" 9–12 questão "+l.id+"/"+i);
 }
 for(const p of c.projetos){if(JSON.stringify([p.t,p.obj,p.pas.join("; "),p.des])!==JSON.stringify(P9[k][p.n])||p.mat!=="Papel e lápis"||p.seg!==SEG9)throw Error(k+" 9–12 projeto "+p.n);}
 if(!h.includes(k+"-9-12")||!h.includes("Regras da faixa: somente papel"))throw Error(k+" 9–12 interface");
}
console.log("  ok: Oficina 9–12: 32 lições, 32 missões/10 projetos em papel, 320 posições de questões e assinaturas legadas.");
}
{
const {SEG13,R13,P13}=new Function(readFileSync(new URL("./cursos/oficina-13-15-seg.js",import.meta.url),"utf8")+"return {SEG13,R13,P13};")();
const hashes={marcenaria:"bbe876b5756a81dbf910e8e6501f5c5059543fcda2790968c3e63b2daba2f40f",mecanica:"cf14ee06ca58f3d7ba6d7c98fe6986638162fc2240845d37ecd8261272f4d608"};
for(const k of Object.keys(R13)){
 const h=readFileSync(new URL("../"+k+"/index.html",import.meta.url),"utf8");
 const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")))[k+"-13-15"];
 const ls=c.unidades.filter(u=>!u.f220).flatMap(u=>u.licoes);
 const sig=[c.unidades.map(u=>[u.n,u.ins.id,u.licoes.map(l=>[l.id,l.boss??null,l.q.map(q=>[q[0],q[0]==="mc"?q[3]:q[2]])])]),c.projetos.map(p=>[p.n,p.lib,p.n4??null])];
 if(createHash("sha256").update(JSON.stringify(sig)).digest("hex")!==hashes[k]||ls.length!==12||c.projetos.length!==4||c.unidades.filter(u=>u.f220).length!==1)throw Error(k+" 13–15 assinatura");
 for(const l of ls){const a=R13[k][l.id];if(!a||l.t!==a[0]||l.ideia!==a[1]||l.m.t!==a[2]||l.m.txt!==a[3]||l.m.mat!=="Papel e lápis"||l.m.seg!==SEG13)throw Error("13–15 fonte "+l.id);
  for(const [i,q] of Object.entries(a[4]))if(JSON.stringify(l.q[i])!==JSON.stringify(q))throw Error("13–15 questão "+l.id+"/"+i);}
 for(const p of c.projetos){if(JSON.stringify([p.t,p.obj,p.pas.join("; "),p.des])!==JSON.stringify(P13[k][p.n])||p.mat!=="Papel e lápis"||p.seg!==SEG13)throw Error("13–15 projeto "+p.n);}
}
console.log("  ok: Oficina 13–15: 24 lições, 24 missões/8 projetos só papel; 240 posições de questões, F e gabaritos preservados.");
}
{
const {SEG16,R16,P16}=new Function(readFileSync(new URL("./cursos/oficina-16-18-seg.js",import.meta.url),"utf8")+"return {SEG16,R16,P16};")();
const hashes={marcenaria:"3d4abcf8c740bf6c9f3742bd8be0224b5cd3db1d80e0bab9934f69eb241b2532",mecanica:"ae8f4266444a97b4ba55a082597e604b92a2147cdeb3fa0936bd3e240ef5eaab"};
for(const k of Object.keys(R16)){
 const h=readFileSync(new URL("../"+k+"/index.html",import.meta.url),"utf8");
 const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")))[k+"-16-18"];
 const ls=c.unidades.filter(u=>!u.f220).flatMap(u=>u.licoes);
 const sig=[c.unidades.map(u=>[u.n,u.ins.id,u.licoes.map(l=>[l.id,l.boss??null,l.q.map(q=>[q[0],q[0]==="mc"?q[3]:q[2]])])]),c.projetos.map(p=>[p.n,p.lib,p.n4??null])];
 if(createHash("sha256").update(JSON.stringify(sig)).digest("hex")!==hashes[k]||ls.length!==12||c.projetos.length!==4||c.unidades.filter(u=>u.f220).length!==1)throw Error(k+" 16–18 assinatura");
 for(const l of ls){const a=R16[k][l.id];if(!a||l.t!==a[0]||l.ideia!==a[1]||l.m.t!==a[2]||l.m.txt!==a[3]||l.m.mat!=="Papel e lápis"||l.m.seg!==SEG16)throw Error("16–18 fonte "+l.id);
  for(const [i,q] of Object.entries(a[4]))if(JSON.stringify(l.q[i])!==JSON.stringify(q))throw Error("16–18 questão "+l.id+"/"+i);}
 for(const p of c.projetos){if(JSON.stringify([p.t,p.obj,p.pas.join("; "),p.des])!==JSON.stringify(P16[k][p.n])||p.mat!=="Papel e lápis"||p.seg!==SEG16)throw Error("16–18 projeto "+p.n);}
}
console.log("  ok: Oficina 16–18: 24 lições, 24 missões/8 projetos só papel; 240 posições de questões, F e gabaritos preservados.");
}
// A unidade inicial mantém exatamente conteúdo, IDs e projeto; hash de referência da V151.
{
const baseHashes=JSON.parse(readFileSync(new URL("./portugues-unidade1-hashes.json",import.meta.url),"utf8"));
const h=readFileSync(new URL("../portugues/index.html",import.meta.url),"utf8");
const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")));
for(const [k,v] of Object.entries(c)){
 const old=[v.unidades[0],v.projetos[0]];
 if(v.unidades.length!==2||v.projetos.length!==2||createHash("sha256").update(JSON.stringify(old)).digest("hex")!==baseHashes[k])throw Error("Português: legado ou expansão "+k);
 const u=v.unidades[1];
 if(u.n!==2||u.licoes.length!==4||u.licoes[3].q.some(q=>!q[1].includes(u.licoes[3].ideia.split(". ")[0].replace(/^Leia: |^Texto original: /,"").replace(/^'/,""))))throw Error("Português: contexto de leitura "+k);
}
console.log("  ok: Português unidade 2: 160 questões novas, 16 lições, 16 missões, 4 projetos; unidade 1 literal e contexto de leitura.");
}
{
const baseHashes=JSON.parse(readFileSync(new URL("./ciencias-unidade1-hashes.json",import.meta.url),"utf8"));
const h=readFileSync(new URL("../ciencias/index.html",import.meta.url),"utf8");
const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")));
for(const [k,v] of Object.entries(c)){
 if(v.unidades.length!==2||v.projetos.length!==2||createHash("sha256").update(JSON.stringify([v.unidades[0],v.projetos[0]])).digest("hex")!==baseHashes[k])throw Error("Ciências: legado ou expansão "+k);
 const u=v.unidades[1];
 if(u.n!==2||u.licoes.length!==4||u.licoes.some(l=>l.m.mat!=="Papel e lápis"||!l.m.seg.includes("Não manipular substâncias"))||v.projetos[1].mat!=="Papel e lápis")throw Error("Ciências: segurança da unidade 2 "+k);
}
console.log("  ok: Ciências unidade 2: 160 questões, 16 lições, 16 missões, 4 projetos; unidade 1 literal e dados fictícios.");
}
{
const baseHashes=JSON.parse(readFileSync(new URL("./historia-unidade1-hashes.json",import.meta.url),"utf8"));
const h=readFileSync(new URL("../historia/index.html",import.meta.url),"utf8");
const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")));
for(const [k,v] of Object.entries(c)){
 if(v.unidades.length!==2||v.projetos.length!==2||createHash("sha256").update(JSON.stringify([v.unidades[0],v.projetos[0]])).digest("hex")!==baseHashes[k])throw Error("História: legado ou expansão "+k);
 const u=v.unidades[1];if(u.n!==2||u.licoes.length!==4||u.licoes.some(l=>!l.m.seg.includes("Não invente fonte"))||!v.projetos[1].seg.includes("Não publique dados pessoais"))throw Error("História: fonte e privacidade "+k);
}
if(!h.includes("Rerum Novarum (1891)")||!h.includes("Dignitatis Humanae (1965)")||!h.includes("Jikji, Memória do Mundo"))throw Error("História: referências de unidade 2");
console.log("  ok: História unidade 2: 160 questões, 16 lições, 16 missões e quatro projetos; legado literal e referências.");
}
{
const baseHashes=JSON.parse(readFileSync(new URL("./geografia-unidade1-hashes.json",import.meta.url),"utf8"));
const h=readFileSync(new URL("../geografia/index.html",import.meta.url),"utf8");
const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")));
for(const [k,v] of Object.entries(c)){
 if(v.unidades.length!==2||v.projetos.length!==2||createHash("sha256").update(JSON.stringify([v.unidades[0],v.projetos[0]])).digest("hex")!==baseHashes[k])throw Error("Geografia: legado ou expansão "+k);
 const u=v.unidades[1];if(u.n!==2||u.licoes.length!==4||u.licoes.some(l=>!l.m.seg.includes("não divulgue geolocalização pessoal"))||!v.projetos[1].seg.includes("sem dados pessoais"))throw Error("Geografia: privacidade "+k);
}
console.log("  ok: Geografia unidade 2: 160 questões, 16 lições, 16 missões, quatro projetos e quatro SVGs novos; legado literal.");
}
{
const baseHashes=JSON.parse(readFileSync(new URL("./logica-unidade1-hashes.json",import.meta.url),"utf8"));
const h=readFileSync(new URL("../logica/index.html",import.meta.url),"utf8");
const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")));
for(const [k,v] of Object.entries(c)){
 if(v.unidades.length!==2||v.projetos.length!==2||createHash("sha256").update(JSON.stringify([v.unidades[0],v.projetos[0]])).digest("hex")!==baseHashes[k])throw Error("Lógica: legado ou expansão "+k);
 const u=v.unidades[1];if(u.n!==2||u.licoes.length!==4||u.licoes.some(l=>!l.m.seg.includes("não divulgue conversas pessoais"))||!v.projetos[1].seg.includes("fictícias"))throw Error("Lógica: privacidade "+k);
}
console.log("  ok: Lógica unidade 2: 80 questões, 8 lições, 8 missões, dois projetos; legado literal.");
}
{
const baseHashes=JSON.parse(readFileSync(new URL("./retorica-unidades1-2-hashes.json",import.meta.url),"utf8"));
const h=readFileSync(new URL("../retorica/index.html",import.meta.url),"utf8");
const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")));
for(const [k,v] of Object.entries(c)){
 if(v.unidades.length!==3||v.projetos.length!==3||createHash("sha256").update(JSON.stringify([v.unidades.slice(0,2),v.projetos.slice(0,2)])).digest("hex")!==baseHashes[k])throw Error("Retórica: legado ou expansão "+k);
 const u=v.unidades[2];if(u.n!==3||u.licoes.length!==4||u.licoes.some(l=>!l.m.seg.includes("Não publique nomes"))||!v.projetos[2].des.includes("máximo 10"))throw Error("Retórica: privacidade e rubrica "+k);
}
console.log("  ok: Retórica unidade 3: 40 questões, 4 lições, 4 missões, um projeto; legado literal.");
}
{
const baseHashes=JSON.parse(readFileSync(new URL("./filosofia-unidades1-2-hashes.json",import.meta.url),"utf8"));
const h=readFileSync(new URL("../filosofia/index.html",import.meta.url),"utf8");
const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")));
for(const [k,v] of Object.entries(c)){
 if(v.unidades.length!==3||v.projetos.length!==3||createHash("sha256").update(JSON.stringify([v.unidades.slice(0,2),v.projetos.slice(0,2)])).digest("hex")!==baseHashes[k])throw Error("Filosofia: legado ou expansão "+k);
 const u=v.unidades[2];if(u.n!==3||u.licoes.length!==4||u.licoes.some(l=>!l.m.seg.includes("não julgue pessoas"))||!v.projetos[2].des.includes("máximo 10"))throw Error("Filosofia: privacidade e rubrica "+k);
}
console.log("  ok: Filosofia unidade 3: 40 questões, 4 lições, 4 missões, um projeto; legado literal.");
}
{
const h=readFileSync(new URL("../index.html",import.meta.url),"utf8");
const m=h.match(/<script id="painelProgressoScript">([\s\S]*?)<\/script>/);if(!m)throw Error("Painel: script ausente");
const js=m[1];if(/localStorage\.(setItem|removeItem|clear)|innerHTML|fetch\(|XMLHttpRequest/.test(js))throw Error("Painel: deve ser consulta local e renderização textual");
for(const c of ["latim","faisca","mecanica","marcenaria","metrologia","desenho","financas","catequese","artes","filosofia","retorica","logica","geografia","historia","ciencias","portugues","matematica"])if(!js.includes(c+".perfis"))throw Error("Painel: curso ausente "+c);
const vm=await import("node:vm");let writes=0;
const fake={a:{nome:"Homônimo",curso:"matematica-13-15",licoes:{x:{aprovado:true}},xp:10,pin:"secret"},b:{nome:"Homônimo",curso:"matematica-13-15",licoes:{y:{aprovado:false}},xp:20,missoes:{x:{nota:"secret"}}}};
const ctx=vm.createContext({HOME_CURSOS:{matematica:{aberto:[[13,15]]}},localStorage:{getItem(k){return k==="matematica.perfis"?JSON.stringify(fake):k==="broken"?"nope":null},setItem(){writes++;throw Error("write")},removeItem(){writes++;throw Error("remove")},clear(){writes++;throw Error("clear")}}});vm.runInContext(js,ctx);
const x=vm.runInContext('ppLer("matematica","matematica.perfis")',ctx),bad=vm.runInContext('ppLer("matematica","broken")',ctx),none=vm.runInContext('ppLer("matematica","none")',ctx);
if(x.perfis.length!==2||x.perfis[0].xp!==10||x.perfis[1].xp!==20||x.perfis[0].aprovadas!==1||x.perfis[1].aprovadas!==0||bad.erro!==true||none.erro||writes||JSON.stringify(x).includes("secret"))throw Error("Painel: fixture de consulta falhou");
console.log("  ok: painel central — 17 cursos, somente leitura, DOM textual, sem rede ou escrita.");
}
{
const FIN_SIG=JSON.parse(readFileSync(new URL("./financas-ids-gabaritos.json",import.meta.url),"utf8"));
const h=readFileSync(new URL("../financas/index.html",import.meta.url),"utf8");
const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")));
const sig=v=>[v.unidades.flatMap(u=>u.licoes.map(l=>[l.id,l.q.map(q=>[q[0],q[0]==="mc"?q[3]:q[2]])])),v.projetos.map(p=>[p.n,p.lib])];
for(const[k,v]of Object.entries(c))if(createHash("sha256").update(JSON.stringify(sig(v))).digest("hex")!==FIN_SIG[k])throw Error("Finanças: IDs ou gabaritos legados "+k);
console.log("  ok: Finanças, 64 lições/640 posições de questões e 8 IDs de projeto preservados.");
}
{
const h=readFileSync(new URL("../financas/index.html",import.meta.url),"utf8");
const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")))["financas-6-8"];
const ls=c.unidades.flatMap(u=>u.licoes);if(ls.length!==16||c.projetos.length!==2||ls.some(l=>!l.m.seg.includes("Somente papel ou planilha offline com valores fictícios")||!l.m.mat.includes("Papel"))||c.projetos.some(p=>!p.seg.includes("Somente papel ou planilha offline com valores fictícios")))throw Error("Finanças 6-8: segurança");
console.log("  ok: Finanças 6-8 — 16 missões e dois projetos somente papel/simulação, valores fictícios.");
}
{
const h=readFileSync(new URL("../financas/index.html",import.meta.url),"utf8");
const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")))["financas-9-12"];
const ls=c.unidades.flatMap(u=>u.licoes);if(ls.length!==16||c.projetos.length!==2||ls.some(l=>!l.m.seg.includes("Somente papel ou planilha offline com valores fictícios")||!l.m.mat.includes("Papel"))||c.projetos.some(p=>!p.seg.includes("Somente papel ou planilha offline com valores fictícios")))throw Error("Finanças 9-12: segurança");
console.log("  ok: Finanças 9-12 — 16 missões e dois projetos somente papel/simulação, valores fictícios.");
}
{
const h=readFileSync(new URL("../financas/index.html",import.meta.url),"utf8");
const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")))["financas-13-15"];
const ls=c.unidades.flatMap(u=>u.licoes);if(ls.length!==16||c.projetos.length!==2||ls.some(l=>!l.m.seg.includes("Somente papel ou planilha offline com valores fictícios")||!l.m.mat.includes("Papel"))||c.projetos.some(p=>!p.seg.includes("Somente papel ou planilha offline com valores fictícios")))throw Error("Finanças 13-15: segurança");
console.log("  ok: Finanças 13-15 — 16 missões e dois projetos somente papel/simulação, valores fictícios.");
}
{
const h=readFileSync(new URL("../financas/index.html",import.meta.url),"utf8");
const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")))["financas-16-18"];
const ls=c.unidades.flatMap(u=>u.licoes);if(ls.length!==16||c.projetos.length!==2||ls.some(l=>!l.m.seg.includes("Somente papel ou planilha offline com valores fictícios")||!l.m.mat.includes("Papel"))||c.projetos.some(p=>!p.seg.includes("Somente papel ou planilha offline com valores fictícios")))throw Error("Finanças 16-18: segurança");
console.log("  ok: Finanças 16-18 — 16 missões e dois projetos somente papel/simulação, valores fictícios.");
}
{
const base=JSON.parse(readFileSync(new URL("./artes-unidade1-hashes.json",import.meta.url),"utf8"));
const h=readFileSync(new URL("../artes/index.html",import.meta.url),"utf8");const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")));
for(const[k,v]of Object.entries(c))if(v.unidades.length!==2||v.projetos.length!==2||createHash("sha256").update(JSON.stringify([v.unidades[0],v.projetos[0]])).digest("hex")!==base[k]||v.unidades[1].licoes.some(l=>!l.m.seg.includes("Somente papel e lápis")))throw Error("Artes: legado ou segurança "+k);
console.log("  ok: Artes unidade 2, 160 novas questões, 16 lições, 16 missões, 4 projetos; legado literal.");
}
{
const base=JSON.parse(readFileSync(new URL("./catequese-unidade1-hashes.json",import.meta.url),"utf8"));
const h=readFileSync(new URL("../catequese/index.html",import.meta.url),"utf8");const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")));
for(const[k,v]of Object.entries(c)){
 if(v.unidades.length!==2||v.projetos.length!==2||createHash("sha256").update(JSON.stringify([v.unidades[0],v.projetos[0]])).digest("hex")!==base[k]||v.unidades[1].licoes.some(l=>!l.m.seg.includes("Não registre pecados, confissões"))||!v.projetos[1].seg.includes("não registrar confissão"))throw Error("Catequese U2: preservação/privacidade "+k);
 const q=catequese.cursos[k.replace("catequese-","")].unidades[1].licoes.flatMap(l=>l.q).filter(q=>q[0]==="mc");
 if(q.filter(x=>x[2][0].length>Math.max(...x[2].slice(1).map(y=>y.length))).length>q.length*.35)throw Error("Catequese U2: alternativas "+k);
}
console.log("  ok: Catequese unidade 2, 160 novas questões, 16 lições, 16 missões, 4 projetos; legado literal, privacidade.");
}
{
const base=JSON.parse(readFileSync(new URL("./matematica-ua5-hashes.json",import.meta.url),"utf8"));
const h=readFileSync(new URL("../matematica/index.html",import.meta.url),"utf8");const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")));
for(const[k,v]of Object.entries(c)){
 const b=base[k],delta=(k==="matematica-13-15"||k==="matematica-16-18")?1:0;
 if(v.unidades.length!==b.n+delta||v.projetos.length!==b.p+delta||((k==="matematica-13-15"||k==="matematica-16-18")&&createHash("sha256").update(JSON.stringify([v.unidades.slice(0,b.n),v.projetos.slice(0,b.p)])).digest("hex")!==b.sha))throw Error("Matemática U5: legado "+k);
 if(k==="matematica-13-15"&&(v.unidades[4].licoes.length!==4||v.unidades[4].licoes.some(l=>l.q.length!==10||!l.m.seg.includes("Somente papel"))||!v.projetos[3].seg.includes("Somente gráficos")))throw Error("Matemática U5: conteúdo/segurança");
}
console.log("  ok: Matemática 13–15 U5, 40 novas questões, quatro missões e projeto; legado literal.");
}
{
const base=JSON.parse(readFileSync(new URL("./matematica-us5-hashes.json",import.meta.url),"utf8"));
const h=readFileSync(new URL("../matematica/index.html",import.meta.url),"utf8");const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")));
for(const[k,v]of Object.entries(c)){
 const b=base[k],delta=k==="matematica-16-18"?1:0;
 if(v.unidades.length!==b.n+delta||v.projetos.length!==b.p+delta||((k==="matematica-13-15"||k==="matematica-16-18")&&createHash("sha256").update(JSON.stringify([v.unidades.slice(0,b.n),v.projetos.slice(0,b.p)])).digest("hex")!==b.sha))throw Error("Matemática EM U5: legado "+k);
 if(delta&&(v.unidades[4].licoes.length!==4||v.unidades[4].licoes.some(l=>l.q.length!==10||!l.m.seg.includes("Somente modelos fictícios"))||!v.projetos[4].seg.includes("Dados fictícios")))throw Error("Matemática EM U5: conteúdo/segurança");
}
console.log("  ok: Matemática 16–18 U5, 40 novas questões, quatro missões e projeto; legado literal.");
}
{
const base=JSON.parse(readFileSync(new URL("./matematica-legado-questoes.json",import.meta.url),"utf8"));
const h=readFileSync(new URL("../matematica/index.html",import.meta.url),"utf8");const c=JSON.parse(h.slice(h.indexOf("const CURSOS=")+13,h.indexOf(";\n/* Faixa")));
const alteradas={ "matematica-6-8":["k1.1","k2.1","k2.3","k3.1","k3.3","k3.4","k4.2","k4.4"],"matematica-9-12":["j1.2","j1.3","j1.4","j3.1","j3.2","j3.4","j4.2","j4.4","j5.1","j5.2","j5.3","j5.4","j6.1","j6.2","j6.4","j7.2","j7.4"]};
for(const[k,v]of Object.entries(c)){
 const b=base[k],sig=v.unidades.flatMap(u=>u.licoes.map(l=>[l.id,l.q])).concat(v.projetos.map(p=>[p.n,p.lib]));
 // As 840 questões completas e IDs de projeto ficam intocados; somente atividades da faixa inferior foram revistas.
 if(v.unidades.length!==b.n||v.projetos.length!==b.p||createHash("sha256").update(JSON.stringify(sig)).digest("hex")!==b.sha)throw Error("Matemática legado: questões/IDs "+k);
 for(const id of alteradas[k]||[]){const l=v.unidades.flatMap(u=>u.licoes).find(l=>l.id===id);if(!l||!l.m.seg.startsWith("Somente")||!/(papel|caderno)/i.test(l.m.mat))throw Error("Matemática legado: missão "+id);}
 if(alteradas[k]){
  if(v.projetos.some(p=>!p.seg.startsWith("Somente")))throw Error("Matemática legado: projetos "+k);
  const clean=structuredClone(v);
  for(const u of clean.unidades)for(const l of u.licoes){if(alteradas[k].includes(l.id))delete l.m;if(["k1.1","k4.4","j6.4","j7.4"].includes(l.id))delete l.ideia;}
  clean.projetos=clean.projetos.map(({n,lib,t,n4})=>({n,lib,t,n4}));
  if(createHash("sha256").update(JSON.stringify([clean.unidades,clean.projetos])).digest("hex")!==b.resto)throw Error("Matemática legado: modificações fora da lista "+k);
 }
}
console.log("  ok: Matemática 6–12, 25 missões/5 projetos revisados, 840 questões completas e 14 IDs de projetos intactos.");
}
await import("./testar-resposta-numerica.mjs");
process.exit(falhas ? 1 : 0);
