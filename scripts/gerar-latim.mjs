#!/usr/bin/env node
/**
 * Gera latim/index.html: o Curso de Latim no mesmo formato do Curso de Elétrica.
 *
 * O "motor" (trilha, quiz, XP, sequência, insígnias, área do pai, cópia de
 * segurança) vem de eletrica/index.html. O conteúdo vem do CURSO_LATIM que já
 * existe no index.html da Academia. Assim, uma melhoria no app de elétrica ou
 * uma lição nova no latim antigo chega ao latim novo rodando:
 *
 *   node scripts/gerar-latim.mjs
 *
 * Cada lição antiga (L01, L02...) vira uma unidade com 5 lições curtas:
 *   1 Palavras novas · 2 Gramática · 3 Exercícios (escrever) · 4 Frases · 5 Lectio (chefão)
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import LEITURA from "./latim-leitura.mjs";

import { motorParaOutrosCursos } from "./eletrica-template.mjs";

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
// Quantas unidades (lições antigas) ficam abertas. As demais aparecem como "em breve".
const LIBERADAS = Number(process.env.LATIM_UNIDADES || 22);

const academia = readFileSync(resolve(RAIZ, "index.html"), "utf8");
const m = academia.match(/const CURSO_LATIM = (\{.*?\});\n/s);
if (!m) throw new Error("Não achei CURSO_LATIM no index.html");
const CL = JSON.parse(m[1]);

let s = motorParaOutrosCursos(readFileSync(resolve(RAIZ, "eletrica/index.html"), "utf8"));

function troca(de, para, todas = false) {
  const n = typeof de === "string" ? s.split(de).length - 1 : (s.match(new RegExp(de.source, de.flags.includes("g") ? de.flags : de.flags + "g")) || []).length;
  if (!n) throw new Error("Trecho não encontrado no motor: " + String(de).slice(0, 90));
  if (n > 1 && !todas) throw new Error(`Trecho aparece ${n} vezes: ` + String(de).slice(0, 90));
  s = todas && typeof de === "string" ? s.split(de).join(para) : s.replace(de, para);
}
const semTags = (h) => String(h || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const escH = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Embaralhamento fixo (o mesmo a cada geração), para a resposta certa não ficar sempre no mesmo lugar.
function rnd(seed) { let x = seed * 9301 + 49297; return () => ((x = (x * 9301 + 49297) % 233280) / 233280); }
function embaralha(arr, seed) { const r = rnd(seed), a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const palavra = (v) => v.split(/[,(]/)[0].trim();

const CORES = ["#6f1d1b", "#a1661c", "#2f5d50", "#3b3f8f", "#8a3d12", "#5a2a6e", "#1f5f7a", "#7a5a12", "#99332e", "#2e4a2a"];

function mcDe(t) { return ["mc", t.q, t.o, t.c, t.e]; }

function unidade(l, i) {
  const n = i + 1, cor = CORES[i % CORES.length];
  const ins = { id: "la" + n, t: l.titulo };
  if (n > LIBERADAS) {
    return { n, t: l.titulo, cor, ins, soon: true, licoes: ["Palavras novas", "Gramática", "Exercícios", "Frases", "Lectio"].map((t, k) => ({ id: `${n}.${k + 1}`, t, ...(k === 4 ? { boss: true } : {}) })) };
  }
  // 1 · Palavras novas
  const voc = l.vocab;
  const qVoc = voc.slice(0, 5).map((v, k) => {
    const latParaPt = k < 3;
    const forma = x => n <= 10 ? palavra(x[0]) : x[0];
    const certo = latParaPt ? v[1] : forma(v);
    const outros = voc.filter((x) => x !== v).map((x) => (latParaPt ? x[1] : forma(x))).filter((x, j, a) => x !== certo && a.indexOf(x) === j);
    const ops = embaralha([certo, ...embaralha(outros, n * 31 + k).slice(0, n <= 10 ? 2 : 3)], n * 17 + k);
    return ["mc", latParaPt ? `O que significa “${forma(v)}”?` : `Como se diz “${v[1]}” em latim?`, ops, ops.indexOf(certo), `${v[0]}: ${v[1]}.`];
  });
  const tabVoc = `<table><tr><th>Latim</th><th>Português</th></tr>${voc.map((v) => `<tr><td><i>${escH(v[0])}</i></td><td>${escH(v[1])}</td></tr>`).join("")}</table>`;
  // 4 · Frases: tradução (múltipla escolha) e uma pergunta de análise (escrever)
  const qFr = [];
  (l.frases || []).forEach((f) => {
    qFr.push(["mc", `Traduza: ${f.lat}`, f.o, f.c, f.e]);
    if (f.an && f.an[0]) qFr.push(["txt", `${f.lat} — ${f.an[0].p}`, f.an[0].ac, f.an[0].e]);
  });
  const lec = l.lectio;
  return {
    n, t: l.titulo, cor, ins,
    licoes: [
      { id: `${n}.1`, t: "Palavras novas", html: `<p>${escH(l.subtitulo)}. Leia as palavras em voz alta antes do quiz.</p>${tabVoc}`,
        ideia: "Palavras novas. " + voc.map((v) => `${v[0]}: ${v[1]}`).join(". "), lat: voc.map((v) => palavra(v[0])).join(". "), q: qVoc },
      { id: `${n}.2`, t: "Gramática", html: l.gramatica, ideia: semTags(l.gramatica), q: l.teste.slice(0, 5).map(mcDe) },
      { id: `${n}.3`, t: "Exercícios", html: `<p>Agora é com você: escreva cada forma. Acentos e maiúsculas não contam.</p><details><summary>Rever a gramática</summary>${l.gramatica}</details>`,
        ideia: "Agora é com você: escreva cada forma.", q: l.exercicios.map((x) => ["txt", x.q, x.aceitas, x.e]) },
      { id: `${n}.4`, t: "Frases", html: `<p>Frases inteiras: primeiro traduza, depois responda sobre a frase.</p>`, ideia: "Frases inteiras: primeiro traduza, depois responda sobre a frase.", q: qFr },
      { id: `${n}.5`, t: "Lectio", boss: true,
        html: `<p class="verso">${escH(lec.latim)}</p><p class="note">${escH(lec.ref)}</p><p><b>Tradução:</b> ${escH(lec.traducao)}</p>${lec.analise}`,
        ideia: `${lec.ref}. Tradução: ${lec.traducao}. ${semTags(lec.analise)}`, lat: lec.latim, q: l.teste.slice(5).map(mcDe),
        m: { t: "Lectio em voz alta", txt: `Ler em voz alta, para o pai ou o professor, o texto “${lec.latim}” (${lec.ref}). Depois dizer a tradução e apontar o sujeito e o verbo.`, mat: "O texto na tela ou copiado no caderno" } },
    ],
  };
}

const CURSOS = { "latim-1": { nome: "Curso de Latim", faixa: "10 a 14 anos", unidades: CL.licoes.map(unidade) }, "latim-2": {nome:"Leitura de Latim",faixa:"15 a 18 anos",unidades:LEITURA} };

// ── Identidade ────────────────────────────────────────────────────────────
troca(/<title>[^<]*<\/title>/, "<title>Curso de Latim · Academia Clássica Católica</title>");
troca('<meta name="theme-color" content="#ff7a00">', '<meta name="theme-color" content="#6f1d1b">');
troca("<h1>Faísca</h1><p>Carregando o curso de elétrica…</p>", "<h1>Curso de Latim</h1><p>Carregando…</p>");
troca("--blue:#1f4fe0;--blue2:light-dark(#1a43c2,#3d6bff)", "--blue:#6f1d1b;--blue2:light-dark(#7a2420,#e8a08f)");
// Cores próprias do latim (vinho e dourado sobre pergaminho), para não parecer a elétrica
troca("--yel:#ffc21a", "--yel:#d4a72c");
troca("--bg:light-dark(#ffffff,#0e1117)", "--bg:light-dark(#fbf7f0,#140f0e)");
troca("--line:light-dark(#e4e7ee,#262b36);--card:light-dark(#f4f6fb,#171b24)", "--line:light-dark(#e6dccb,#352a28);--card:light-dark(#f3ebde,#221a18)");
troca("box-shadow:0 4px 0 #0f2f8f", "box-shadow:0 4px 0 #4a1211", true);
troca("</style>", `.ideia.cl{font-size:18px}.cl table{border-collapse:collapse;width:100%;margin:.6em 0;font-size:.95em}.cl th,.cl td{border:2px solid var(--line);padding:6px 8px;text-align:left}.cl th{background:var(--card)}.cl h4{margin:1em 0 .3em}.cl .verso{font-size:1.35em;font-style:italic;text-align:center;padding:12px 6px;color:var(--blue2)}.cl details{margin:.6em 0}
.txtq{font-size:20px;width:100%;padding:14px;border-width:3px}.txtq.ok{border-color:var(--ok);background:var(--okbg)}.txtq.bad{border-color:var(--bad);background:var(--badbg)}
</style>`);

// ── Conteúdo ──────────────────────────────────────────────────────────────
troca(/const PHET=[\s\S]*?(?=const XP=)/, `const PHET="";\n/* Gerado por scripts/gerar-latim.mjs a partir do CURSO_LATIM da Academia. Não edite à mão. */\nconst CURSOS=${JSON.stringify(CURSOS)};\nconst FAIXA_SUG=(function(){try{const q=new URLSearchParams(location.search).get("faixa");if(q==="15-18")return "latim-2";if(q==="10-14")return "latim-1";const idade=parseInt(localStorage.getItem("escolaCatolica.idade"),10);if(idade>=15&&idade<=18)return "latim-2"}catch(e){}return "latim-1"})();\n`);
troca(/const NIVEIS=\[[^\n]*\];/, 'const NIVEIS=[[0,"Discípulo"],[600,"Leitor"],[1400,"Gramático"],[2400,"Mestre"]];');
troca(/const APROVA=[^\n]*/, "const APROVA=0.8; /* a mesma regra do latim antigo: 80% */");
troca(/const INS=\[[\s\S]*?\n\];/, `const INS=[
{id:"seq7",t:"Sete Dias Seguidos",d:"Sequência de 7 dias",cor:"#e2470b",i:"flame",ok:p=>melhorSeq(p)>=7},
{x:1,id:"prima",t:"Prima lectio",d:"Termine sua primeira lição",cor:"#a1661c",i:"star",ok:p=>nFeitas(p)>=1},
{x:1,id:"perfeito",t:"Sem um erro",d:"Acerte tudo de primeira numa lição",cor:"#14a35a",i:"star",ok:p=>Object.values(p.licoes).some(l=>l.melhor>=l.total&&l.total>0)},
{x:1,id:"seq3",t:"Três dias seguidos",d:"Sequência de 3 dias",cor:"#ff7a00",i:"flame",ok:p=>melhorSeq(p)>=3},
{x:1,id:"lector3",t:"Leitor em voz alta",d:"3 Lectiones confirmadas pelo pai ou professor",cor:"#6f1d1b",i:"tool",ok:p=>nMissoes(p)>=3},
{x:1,id:"treino3",t:"Memória firme",d:"Complete 3 treinos",cor:"#0e8c8c",i:"gym",ok:p=>(p.treinos||0)>=3}];`);
troca(/function insList\(p\)\{[\s\S]*?\n(?=function checaInsignias)/, 'function insList(p){return curso(p).unidades.map(u=>({id:u.ins.id,t:u.ins.t,d:"Unidade "+u.n+(u.soon?" (em breve)":": vencer a Lectio, com o pai ou o professor confirmando"),cor:u.cor,i:"medal",ok:p=>unidadeOk(p,u.n)})).concat(INS)}\n');
troca(/\$\{insList\(p\)===INS\?`<p class="note">[^<]*<\/p>`:""\}/, "");
troca('CURSOS["eletrica-9-12"]', 'CURSOS["latim-1"]', true);
troca('k==="eletrica-9-12"', 'k===FAIXA_SUG', true);

troca(/const PROX=\{[^\n]*\};/, "const PROX={};");

// ── Armazenamento próprio, código do pai compartilhado com a elétrica ───────
troca('"faisca.', '"latim.', true);
troca('const pinConta=()=>Object.values(perfis).map(x=>x.pin).find(Boolean)||"";',
  'const pinConta=()=>Object.values(perfis).map(x=>x.pin).find(Boolean)||Object.values(LS.get("faisca.perfis")||{}).map(x=>x.pin).find(Boolean)||"";');
troca('app:"faisca"', 'app:"latim"', true);
troca('d.app!=="faisca"', 'd.app!=="latim"');
troca('"faisca-copia-"', '"latim-copia-"');
troca("cópia do Faísca", "cópia do Curso de Latim");

// Alunos e lições aprovadas do latim antigo e da elétrica entram sozinhos.
troca("const novoPerfil=(nome,curso)=>(", "const novoPerfil0=(nome,curso)=>(");
troca("const P_=()=>perfis[ativo];", `const chaveNome=n=>String(n||"").normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").toLowerCase().replace(/\\s+/g," ").trim();
function latimAntigo(){try{return JSON.parse(localStorage.getItem("classica_curso_latim")||"null")?.alunos||{}}catch(e){return {}}}
function importaAntigo(np){if(np.curso!=="latim-1")return np;const al=latimAntigo();const k=Object.keys(al).find(x=>chaveNome(x)===chaveNome(np.nome));if(!k)return np;
  Object.entries(al[k].licoes||{}).forEach(([id,r])=>{const n=parseInt(String(id).replace(/\\D/g,""),10);const u=CURSOS["latim-1"].unidades.find(x=>x.n===n&&!x.soon);if(!r||!r.aprovado||!u)return;
    u.licoes.forEach(l=>{if(l.q)np.licoes[l.id]={total:l.q.length,melhor:l.q.length,vezes:0,aprovado:true,em:Date.now(),importado:true}})});
  np.importado=k;return np}
const novoPerfil=(nome,curso)=>importaAntigo(novoPerfil0(nome,curso));
function nomesConhecidos(){const ja=new Set(Object.values(perfis).map(x=>chaveNome(x.nome)));const out=[];
  [...Object.values(LS.get("faisca.perfis")||{}).map(x=>x.nome),...Object.keys(latimAntigo())].forEach(n=>{const c=chaveNome(n);if(n&&!ja.has(c)){ja.add(c);out.push(n)}});return out}
const P_=()=>perfis[ativo];`);
troca("const np=novoPerfil(p.nome,p.curso);np.id=p.id;", "const np=novoPerfil0(p.nome,p.curso);np.id=p.id;");

// ── Telas ─────────────────────────────────────────────────────────────────
troca(/<h1>Faísca<\/h1><p>Curso de elétrica com lições curtas[^<]*<\/p>/, "<h1>Curso de Latim</h1><p>Lições curtas para 10–14 anos e leitura avançada para 15–18: Bíblia, liturgia e roteiro do Catecismo. Progresso por aluno.</p>");
troca(/<h2>Quem vai estudar\?<\/h2><p class="lead">Cadastre o primeiro aluno\.[^<]*<\/p>/, '<h2>Quem vai estudar?</h2>${nomesConhecidos().length?`<p class="lead">Toque no seu nome para começar. Na faixa 10–14, o histórico aprovado do curso antigo pode ser importado; 15–18 tem progresso próprio.</p><div class="opts" style="margin-bottom:22px">${nomesConhecidos().map(n=>`<button type="button" class="opt row" data-nome="${esc(n)}" style="justify-content:flex-start;gap:14px"><span class="av" style="width:48px;height:48px;font-size:24px">${esc(n.slice(0,1).toUpperCase())}</span><b style="font:800 22px \\\'Baloo 2\\\',sans-serif;flex:1;text-align:left">${esc(n)}</b><span aria-hidden="true">›</span></button>`).join("")}</div><h3 style="margin:0 0 8px">Ou cadastre um aluno novo</h3>`:`<p class="lead">Cadastre o primeiro aluno. Depois é só tocar em “Adicionar aluno” para cadastrar irmãos: cada um tem o seu progresso.</p>`}');
troca(/<input id="pNome"([^>]*)>/, '<input id="pNome"$1>${nomesConhecidos().length?`<p class="note" style="margin:0 0 10px">Já estudam aqui: ${nomesConhecidos().map(n=>`<button type="button" class="chip" data-nome="${esc(n)}" data-alvo="pNome" style="min-height:36px;margin:2px">${esc(n)}</button>`).join(" ")}</p>`:""}');
troca('"Lâmpada acesa!":"Acenda a lâmpada de hoje"', '"Meta cumprida!":"Sua lição de hoje"');
troca("Mão na massa, sempre com o pai do lado. Depois de fazer, peça para ele confirmar com o código.", "Ao fim de cada unidade, leia a Lectio em voz alta para o pai ou o professor. Depois, peça para ele confirmar com o código.");
troca("<h2>Missões com o pai</h2>", "<h2>Leituras em voz alta</h2>");
troca("${u.licoes.map(l=>{const m=p.missoes[l.id],lib=liberada(p,l.id);", "${u.licoes.filter(l=>l.m).map(l=>{const m=p.missoes[l.id],lib=liberada(p,l.id);");
troca("${l&&aprov?`<div class=\"card\" style=\"border:3px solid ${l.u.cor}\">", "${l&&aprov&&l.m?`<div class=\"card\" style=\"border:3px solid ${l.u.cor}\">");
troca("<br><b>Segurança:</b> ${esc(l.m.seg)}", '${l.m.seg?`<br><b>Segurança:</b> ${esc(l.m.seg)}`:""}', true);
troca(/<div class="card"><h3>Simulador de circuitos<\/h3>[\s\S]*?<\/a><\/div>/, "");
troca(/<div class="card"><h3>Regras fixas de segurança<\/h3>[\s\S]*?(?=<div class="card"><h3>Cópia de segurança<\/h3>)/,
  `<div class="card"><h3>Como funciona</h3><ul class="clean"><li>Cada unidade tem 5 lições. Na faixa 10–14: vocabulário, gramática, escrita, frases e Lectio. Na faixa 15–18: leitura, análise de formas, sintaxe, contexto e Lectio. Escolha a faixa com o pai, respeitando a preparação do aluno.</li><li>A próxima lição abre com 80% de acertos de primeira, a mesma regra do latim antigo.</li><li>Na Lectio, o aluno lê o texto em voz alta para você. Você confirma com o código e ele ganha ${"$"}{XP.chefao} XP e a insígnia da unidade.</li><li>O botão “Ouvir em latim” usa voz italiana do aparelho como aproximação didática da pronúncia eclesiástica, não uma gravação humana validada. Se não estiver disponível, usa a voz do aparelho.</li><li>O código do pai é o mesmo do Curso de Elétrica quando os dois estão no mesmo aparelho.</li></ul></div>
  `);

// A lâmpada da meta vira uma vela.
troca(/function heroLamp\(frac\)\{[\s\S]*?<\/svg>`\}/, `function heroLamp(frac){const f=Math.max(0,Math.min(1,frac));return \`<svg viewBox="0 0 150 150" aria-label="Vela da meta do dia, \${Math.round(f*100)}% acesa" role="img">
  <circle cx="75" cy="46" r="40" fill="#ffc21a" opacity="\${(f*0.45).toFixed(2)}"/>
  <path d="M75 \${f>0?18:40} C\${f>0?88:80} 38 84 54 75 58 C66 54 \${f>0?62:70} 38 75 \${f>0?18:40}z" fill="\${f>0?"#ffd23f":"rgba(255,255,255,.25)"}" stroke="#fff" stroke-width="2"/>
  <path d="M75 58 V66" stroke="#fff" stroke-width="3"/>
  <rect x="58" y="66" width="34" height="62" rx="5" fill="#fff6e6" stroke="#fff" stroke-width="2"/>
  <rect x="44" y="126" width="62" height="10" rx="5" fill="#e8c27a"/>
  </svg>\`}`);

troca('u.n===1?"atom":"bulb",48)', '"medal",48)');
troca('["missoes","Missões","tool"]', '["missoes","Leituras","tool"]');
// ── Lição: texto rico, voz em latim, resposta escrita ──────────────────────
troca(/\$\{l\.u\.n===2\?circuito\([\s\S]*?hexBadge\(l\.u\.cor,"atom",120\)\}<\/div>`\}/, "");
troca('<p class="ideia">${esc(l.ideia)}</p><button class="btn ${curso(p).leitor?"y":"ghost"}" data-a="ouvir" style="align-self:flex-start">${ic("sound")} Ouvir</button>',
  '${l.html?`<div class="ideia cl">${l.html}</div>`:`<p class="ideia">${esc(l.ideia)}</p>`}<div class="row"><button class="btn ghost" data-a="ouvir">${ic("sound")} Ouvir</button>${l.lat?`<button class="btn y" data-a="ouvirLat">${ic("sound")} Ouvir em latim</button>`:""}</div>');
// falar(txt,btn,lang) já vem do motor da elétrica, com a melhor voz do aparelho para cada idioma
troca('case "ouvirTxt":falar(b.dataset.txt,b);break;', `case "ouvirTxt":falar(b.dataset.txt,b);break;
    case "ouvirLat":{const l=comConteudo(p).find(x=>x.id===player.id);falar(l.lat,b,"it-IT");break}`);
troca('const ops=q[0]==="vf"?"Verdadeiro ou falso?":', 'const ops=q[0]==="txt"?"Escreva a resposta.":q[0]==="vf"?"Verdadeiro ou falso?":');
troca('else corpo+=`<div class="opts">${q[2].map((o,i)=>`<button class="opt ${marca(i)}"',
  'else if(q[0]==="txt"){corpo+=`<input id="txtResp" class="txtq ${res||""}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Escreva aqui" value="${esc(pl.sel||"")}" ${res?"disabled":""} aria-label="Sua resposta">`;if(!res)setTimeout(()=>document.getElementById("txtResp")?.focus(),30)}\n    else corpo+=`<div class="opts">${q[2].map((o,i)=>`<button class="opt ${marca(i)}"');
troca('const textoCerto=q=>q[0]==="vf"', 'const normResp=t=>String(t||"").normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").toLowerCase().replace(/[.,;:!?¿¡"“”«»()\\[\\]]/g," ").replace(/\\s+/g," ").trim();\nconst aceita=(dado,ac)=>ac.some(a=>normResp(a)===normResp(dado));\nconst textoCerto=q=>q[0]==="txt"?q[2][0]:q[0]==="vf"');
troca("ok=pl.sel===certo(item.q);", 'ok=item.q[0]==="txt"?aceita(pl.sel,item.q[2]):pl.sel===certo(item.q);');
troca('document.addEventListener("keydown",e=>{', `document.addEventListener("input",e=>{if(e.target.id==="txtResp"&&player){player.sel=e.target.value.trim()||null;const v=document.querySelector('[data-a="verificar"]');if(v)v.disabled=!player.sel}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-nome]");if(!b)return;const i=document.getElementById(b.dataset.alvo||"nNome");if(!i)return;i.value=b.dataset.nome;if(!b.dataset.alvo)document.getElementById("fNovo")?.requestSubmit();else i.focus()});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="txtResp"&&player&&player.sel&&!player.res){e.preventDefault();verificar();return}`);
troca(/<a href="\.\.\/"([^>]*)>\\u2190 Academia Clássica Católica<\/a>/, '<a href="../"$1>\\u2190 Academia Clássica Católica</a>');

mkdirSync(resolve(RAIZ, "latim"), { recursive: true });
writeFileSync(resolve(RAIZ, "latim/index.html"), s);
const abertas = Object.values(CURSOS).flatMap(c=>c.unidades.filter(u=>!u.soon));
console.log(`latim/index.html: ${abertas.length} unidades abertas, ${abertas.reduce((a, u) => a + u.licoes.length, 0)} lições, ${abertas.reduce((a, u) => a + u.licoes.reduce((b, l) => b + l.q.length, 0), 0)} perguntas; ${Object.values(CURSOS).flatMap(c=>c.unidades).length - abertas.length} unidades em breve.`);
