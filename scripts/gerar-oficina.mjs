#!/usr/bin/env node
/**
 * Gera os cursos de oficina (Mecânica, Marcenaria, Metrologia e Desenho
 * técnico), cada um em <chave>/index.html, no mesmo formato do Curso de Elétrica.
 *
 * O "motor" (trilha, quiz, XP, sequência, insígnias, área do pai, cópia de
 * segurança, modo desafio) vem de eletrica/index.html. O conteúdo vem de
 * scripts/cursos/mecanica.mjs e scripts/cursos/marcenaria.mjs. Para mudar uma
 * lição, edite o arquivo do curso e rode:
 *
 *   node scripts/gerar-oficina.mjs
 *
 * A trava da "Fase 220" da elétrica vira aqui a trava das ferramentas
 * elétricas: as unidades marcadas com f220 só abrem quando o pai libera, por
 * aluno, na Área do pai.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { motorParaOutrosCursos } from "./eletrica-template.mjs";

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MOTOR = motorParaOutrosCursos(readFileSync(resolve(RAIZ, "eletrica/index.html"), "utf8"));

// Ícones (viewBox 24). Engrenagem calculada; árvore desenhada à mão.
function engrenagem() {
  const pts = [], n = 8;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 2 * Math.PI, d = Math.PI / n;
    [[a - d * 0.95, 7.6], [a - d * 0.55, 10.6], [a + d * 0.55, 10.6], [a + d * 0.95, 7.6]].forEach(([t, r]) => pts.push([12 + r * Math.cos(t), 12 + r * Math.sin(t)]));
  }
  const p = "M" + pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L") + "Z";
  return `<path fill="currentColor" fill-rule="evenodd" d="${p}M12 8.6a3.4 3.4 0 1 0 0 6.8a3.4 3.4 0 1 0 0-6.8z"/>`;
}
const ICONE = {
  catequese: '<path fill="currentColor" d="M10 2h4v6h6v4h-6v10h-4V12H4V8h6z"/>',
  artes: '<path fill="currentColor" d="M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 0-4h-1a2 2 0 0 1 0-4h5a3 3 0 0 0 3-3c0-4-4-7-9-7z"/><g fill="var(--bg,#fff)"><circle cx="7" cy="10" r="1.5"/><circle cx="11" cy="7" r="1.5"/><circle cx="16" cy="7" r="1.5"/></g>',
  filosofia: '<path fill="currentColor" d="M4 3h7v17H4zm9 0h7v17h-7zM2 21h20v1H2z"/>',
  retorica: '<path fill="currentColor" d="M3 4h18v13H11l-6 4v-4H3zm4 4v2h10V8zm0 4v2h7v-2z"/>',
  logica: '<path fill="currentColor" d="M4 4h16v3H4zm0 6h16v3H4zm0 8h16v3H4z"/><path fill="currentColor" d="M10 14h4v3h-4z"/>',
  geografia: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path fill="currentColor" d="m17 7-3 7-7 3 3-7z"/>',
  historia: '<path fill="currentColor" d="M5 3h14v3h-2v12h2v3H5v-3h2V6H5zm4 3v12h6V6z"/>',
  ciencias: '<path fill="currentColor" d="M11 2h2v8h4l-2 4 5 6H4l5-6-2-4h4z"/>',
  portugues: '<path fill="currentColor" d="M2 4h9v16H2zm11 0h9v16h-9z"/>',
  mecanica: engrenagem(),
  marcenaria: '<path fill="currentColor" d="M12 1.8 4.6 11.4h3.6L4.4 16.8h6.4V22h2.4v-5.2h6.4l-3.8-5.4h3.6z"/>',
  // Régua com marcas de milímetro e centímetro
  metrologia: '<path fill="currentColor" fill-rule="evenodd" d="M1.5 8h21v8h-21zM4 8v3.2h1.2V8zM7.2 8v2h1.2V8zM10.4 8v3.2h1.2V8zM13.6 8v2h1.2V8zM16.8 8v3.2H18V8zM20 8v2h1.2V8z"/>',
  // Esquadro de desenho
  desenho: '<path fill="currentColor" fill-rule="evenodd" d="M3 2.5 21.5 21H3zM6 9.8V18h8.2z"/>',
  // Moeda
  financas: '<path fill="currentColor" fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20zM12 4.5a7.5 7.5 0 1 1 0 15a7.5 7.5 0 1 1 0-15zM11 6.5h2v1.3c1.4.3 2.4 1.2 2.6 2.5h-2c-.2-.5-.7-.8-1.6-.8-1 0-1.5.4-1.5.9 0 .6.6.8 1.9 1.1 2 .4 3.3 1.1 3.3 2.8 0 1.4-1 2.4-2.7 2.7v1.5h-2V16c-1.6-.3-2.7-1.3-2.8-2.8h2c.1.6.7 1 1.8 1 1 0 1.6-.4 1.6-1 0-.6-.5-.8-2-1.1-1.9-.4-3.2-1.1-3.2-2.7 0-1.3 1-2.3 2.6-2.6z"/>',
  // Mais, menos, vezes e dividir
  matematica: '<path fill="currentColor" d="M5 3h2v2h2v2H7v2H5V7H3V5h2zM15 5h6v2h-6zM3.5 16.9L4.9 15.5L6 16.6L7.1 15.5L8.5 16.9L7.4 18L8.5 19.1L7.1 20.5L6 19.4L4.9 20.5L3.5 19.1L4.6 18ZM15 17h6v2h-6zM18 13.9a1.1 1.1 0 1 0 0 2.2a1.1 1.1 0 1 0 0-2.2zM18 19.9a1.1 1.1 0 1 0 0 2.2a1.1 1.1 0 1 0 0-2.2z"/>',
};

const escH = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function gera(C, outros) {
  let s = MOTOR;
  function troca(de, para, todas = false) {
    const n = typeof de === "string" ? s.split(de).length - 1 : (s.match(new RegExp(de.source, de.flags.includes("g") ? de.flags : de.flags + "g")) || []).length;
    if (!n) throw new Error(`[${C.chave}] Trecho não encontrado no motor: ` + String(de).slice(0, 90));
    if (n > 1 && !todas) throw new Error(`[${C.chave}] Trecho aparece ${n} vezes: ` + String(de).slice(0, 90));
    s = todas && typeof de === "string" ? s.split(de).join(para) : s.replace(de, () => para);
  }
  const K = (f) => `${C.chave}-${f}`;
  const cor = C.cores;

  // ── Conteúdo ────────────────────────────────────────────────────────────
  const CURSOS = {};
  for (const [f, c] of Object.entries(C.cursos)) CURSOS[K(f)] = { nome: `${C.nome} ${c.faixa}`, ...c, projetos: C.projetos[f] || [] };
  // Faixas "em breve" não entram na sugestão de subir de faixa.
  const faixas = Object.keys(C.cursos).filter((f) => !C.cursos[f].soon).map(K);
  const PROX = Object.fromEntries(faixas.slice(0, -1).map((k, i) => [k, faixas[i + 1]]));

  // ── Identidade ──────────────────────────────────────────────────────────
  troca(/<title>[^<]*<\/title>/, `<title>${C.titulo} · Academia Clássica Católica</title>`);
  troca('<meta name="theme-color" content="#ff7a00">', `<meta name="theme-color" content="${cor.pri}">`);
  troca("<h1>Faísca</h1><p>Carregando o curso de elétrica…</p>", `<h1>${C.titulo}</h1><p>Carregando…</p>`);
  troca("--blue:#1f4fe0;--blue2:light-dark(#1a43c2,#3d6bff)", `--blue:${cor.pri};--blue2:${cor.pri2}`);
  troca("--yel:#ffc21a", `--yel:${cor.acc}`);
  troca("--bg:light-dark(#ffffff,#0e1117)", `--bg:${cor.bg}`);
  troca("--line:light-dark(#e4e7ee,#262b36);--card:light-dark(#f4f6fb,#171b24)", `--line:${cor.line};--card:${cor.card}`);
  troca("box-shadow:0 4px 0 #0f2f8f", `box-shadow:0 4px 0 ${cor.sombra}`, true);

  troca(/const PHET=[\s\S]*?(?=const XP=)/, `const PHET=${JSON.stringify(C.link.url)};
/* Gerado por scripts/gerar-oficina.mjs a partir de scripts/cursos/${C.chave}.mjs. Não edite à mão. */
const CURSOS=${JSON.stringify(CURSOS)};
/* Faixa já marcada ao criar o aluno: a do link (?faixa=9-12) ou a da idade escolhida na tela inicial. */
const FAIXA_SUG=(function(){const ok=k=>CURSOS[k]&&!CURSOS[k].soon;try{const q=new URLSearchParams(location.search).get("faixa");if(q&&ok("${C.chave}-"+q))return "${C.chave}-"+q;const id=parseInt(localStorage.getItem("escolaCatolica.idade"),10);if(id){const f=Object.keys(CURSOS).find(k=>{const m=/(\\d+)-(\\d+)$/.exec(k);return m&&id>=+m[1]&&id<=+m[2]&&ok(k)});if(f)return f}}catch(e){}return "${K("9-12")}"})();
(function(){/* embaralha as opções de forma fixa, para a certa não ficar sempre em primeiro */
  let sem=7;const rnd=()=>(sem=(sem*9301+49297)%233280)/233280;
  const mistura=q=>{if(q[0]==="mc"){const ok=q[2][q[3]];const o=q[2].slice();for(let i=o.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[o[i],o[j]]=[o[j],o[i]]}q[2]=o;q[3]=o.indexOf(ok)}return q};
  Object.values(CURSOS).forEach(c=>c.unidades.forEach(u=>u.licoes.forEach(l=>{if(l.q)l.q.forEach(mistura)})))})();
`);
  troca(/const NIVEIS=\[[^\n]*\];[^\n]*/, `const NIVEIS=${JSON.stringify(C.niveis)};`);
  // Nota mínima: 7 de 10 até 8 anos (lições k), 8 de 10 a partir dos 9 anos. A elétrica continua com 7 de 10.
  troca("const APROVA=2/3;", 'const APROVA=2/3;const aprovaDe=id=>/^k/.test(String(id||""))?APROVA:0.8;');
  troca("acertos/total>=APROVA", "acertos/total>=aprovaDe(pl.id)", true);
  troca("Math.ceil(APROVA*total)", "Math.ceil(aprovaDe(pl.id)*total)");

  // Pergunta de resposta digitada: ["num", pergunta, "resposta", explicação, "unidade"?].
  // A criança escreve o número; não há opções para chutar. Aceita vírgula ou ponto
  // nos decimais e ponto de milhar ("1.200"); fração ("3/4") é comparada como escrita.
  troca(".opts{display:grid;gap:12px}", ".opts{display:grid;gap:12px}.numq{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.numq input{font:inherit;font-size:28px;font-weight:800;width:min(260px,70vw);padding:12px 16px;border:3px solid var(--line);border-radius:16px;background:var(--card);color:inherit;text-align:center}.numq input:focus{outline:none;border-color:var(--blue)}.numq input.ok{border-color:#14a35a}.numq input.bad{border-color:var(--bad)}.numq span{font-size:22px;font-weight:700}");
  troca("    else corpo+=`<div class=\"opts\">${q[2].map((o,i)=>`<button class=\"opt ${marca(i)}\"",
    "    else if(q[0]===\"num\"){corpo+=`<div class=\"numq\"><input id=\"numIn\" inputmode=\"${/\\//.test(q[2])?\"text\":\"decimal\"}\" autocomplete=\"off\" aria-label=\"Sua resposta\" value=\"${esc(pl.sel??\"\")}\" ${res?`disabled class=\"${res}\"`:\"\"}>${q[4]?`<span>${esc(q[4])}</span>`:\"\"}</div><p class=\"note\">Escreva a resposta${/\\//.test(q[2])?\" como fração, por exemplo 2/3\":\"\"}${q[4]?\" em \"+esc(q[4]):\"\"}. Depois toque em Verificar.</p>`}\n    else corpo+=`<div class=\"opts\">${q[2].map((o,i)=>`<button class=\"opt ${marca(i)}\"");
  troca("const certo=q=>", `const numNorm=t=>{t=String(t??"").replace(/R\\$|\\s/g,"").replace(/[−–]/g,"-").replace(/[a-zA-ZÀ-ÿ°%²³]+\\.?$/,"");if(/\\//.test(t))return t.replace(/^\\+/,"");if(/,/.test(t))t=t.replace(/\\./g,"").replace(",",".");else if(/^-?\\d{1,3}(\\.\\d{3})+$/.test(t))t=t.replace(/\\./g,"");return t};
const numIgual=(a,b)=>{const x=numNorm(a),y=numNorm(b);if(!x)return false;if(/\\//.test(y))return x===y;const n=Number(x),m=Number(y);return x!==""&&!isNaN(n)&&Math.abs(n-m)<1e-9};
const certo=q=>`);
  troca(`const textoCerto=q=>q[0]==="vf"`, `const textoCerto=q=>q[0]==="num"?q[2]+(q[4]?" "+q[4]:""):q[0]==="vf"`);
  troca("ok=pl.sel===certo(item.q);", "ok=item.q[0]===\"num\"?numIgual(pl.sel,item.q[2]):pl.sel===certo(item.q);");
  troca(`const ops=q[0]==="vf"?"Verdadeiro ou falso?"`, `const ops=q[0]==="num"?"Escreva a resposta.":q[0]==="vf"?"Verdadeiro ou falso?"`);
  troca(`document.addEventListener("keydown",e=>{`, `document.addEventListener("input",e=>{if(e.target.id==="numIn"&&player&&!player.res){const v=e.target.value;player.sel=v.trim()?v:null;const b=document.querySelector('[data-a="verificar"]');if(b)b.disabled=!v.trim()}});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="numIn"){e.preventDefault();const b=document.querySelector('[data-a="verificar"]:not([disabled])');if(b)b.click();return}});
{const _dp=drawPlayer;drawPlayer=function(){_dp();const n=document.getElementById("numIn");if(n&&!n.disabled)setTimeout(()=>n.focus(),30)}}
document.addEventListener("keydown",e=>{`);

  // Ícone do curso no lugar do raio (XP, trilha, insígnias) e na meta do dia
  troca(`bolt:'<path fill="currentColor" d="M13.5 2 4 14h7l-1.5 8L20 10h-7z"/>'`, `bolt:'${ICONE[C.chave]}'`);
  troca('u.n===1?"atom":"bulb",48)', '"bolt",48)');
  troca(/\$\{l\.u\.n===2\?circuito\([\s\S]*?hexBadge\(l\.u\.cor,"atom",120\)\}<\/div>`\}/, '<div style="color:${l.u.cor};display:grid;place-items:center">${hexBadge(l.u.cor,"bolt",120)}</div>');
  troca(/function heroLamp\(frac\)\{[\s\S]*?<\/svg>`\}/, `function heroLamp(frac){const f=Math.max(0,Math.min(1,frac));return \`<svg viewBox="0 0 150 150" aria-label="Meta do dia, \${Math.round(f*100)}% cumprida" role="img">
  <circle cx="75" cy="75" r="62" fill="${cor.acc}" opacity="\${(f*0.45).toFixed(2)}"/>
  <g transform="translate(15 15) scale(5)" color="\${f>=1?"#fff":"rgba(255,255,255,.35)"}">\${P.bolt}</g>
  <g transform="translate(15 15) scale(5)" color="${cor.acc}" opacity="\${f>0&&f<1?(0.3+f*0.6).toFixed(2):0}">\${P.bolt}</g>
  </svg>\`}`);
  troca('"Lâmpada acesa!":"Acenda a lâmpada de hoje"', `${JSON.stringify(C.meta[0])}:${JSON.stringify(C.meta[1])}`);
  troca(/<h1>Faísca<\/h1><p>Curso de elétrica com lições curtas[^<]*<\/p>/, `<h1>${C.titulo}</h1><p>${escH(C.subtitulo)}</p>`);

  // Figuras SVG originais do conteúdo versionado; não vêm de dados importados.
  if (C.ilustracoes) troca('<p class="ideia">${esc(l.ideia)}</p>', '<p class="ideia">${esc(l.ideia)}</p>${l.fig?`<div class="card" style="padding:8px">${l.fig}</div>`:""}');
  // ── Insígnias: uma por unidade + extras ──────────────────────────────────
  troca(/const INS=\[[\s\S]*?\n\];/, `const INS=[
{id:"seq7",t:"Sete Dias Seguidos",d:"Sequência de 7 dias",cor:"#e2470b",i:"flame",ok:p=>melhorSeq(p)>=7},
{x:1,id:"primeira",t:"Primeira peça",d:"Termine sua primeira lição",cor:"${cor.acc}",i:"bolt",ok:p=>nFeitas(p)>=1},
{x:1,id:"perfeito",t:"Sem um erro",d:"Acerte tudo de primeira numa lição",cor:"#14a35a",i:"star",ok:p=>Object.values(p.licoes).some(l=>l.melhor>=l.total&&l.total>0)},
{x:1,id:"seq3",t:"Três dias na bancada",d:"Sequência de 3 dias",cor:"#ff7a00",i:"flame",ok:p=>melhorSeq(p)>=3},
{x:1,id:"ajuda3",t:"Ajudante do pai",d:"3 missões confirmadas pelo pai",cor:"${cor.pri}",i:"tool",ok:p=>nMissoes(p)>=3},
{x:1,id:"proj2",t:"Mão na massa",d:"2 projetos confirmados pelo pai",cor:"#8a3d12",i:"tool",ok:p=>Object.keys(p.missoes).filter(k=>/^P\\d+$/.test(k)&&p.missoes[k].st==="ok").length>=2},
{x:1,id:"treino3",t:"Cabeça fresca",d:"Complete 3 treinos",cor:"#0e8c8c",i:"gym",ok:p=>(p.treinos||0)>=3}
];`);
  troca(/function insList\(p\)\{[\s\S]*?\n(?=function checaInsignias)/, `function insList(p){const c=curso(p);
  return c.unidades.map(u=>({id:u.ins.id,t:u.ins.t,d:u.f220?"Ferramentas elétricas"+(u.soon?" (em breve)":": vencer o chefão, com o pai confirmando"):\`Unidade \${u.n}\`+(u.soon?" (em breve)":": vencer o chefão, com o pai confirmando"),cor:u.cor,i:u.f220?"lock":"medal",ok:p=>unidadeOk(p,u.n)})).concat(INS.filter(b=>!b.x))}
`);
  troca(/\$\{insList\(p\)===INS\?`<p class="note">[^<]*<\/p>`:""\}/, "");
  troca('CURSOS["eletrica-9-12"]', `CURSOS["${K("9-12")}"]`, true);
  troca('k==="eletrica-9-12"', "k===FAIXA_SUG", true);
  troca(/const PROX=\{[^\n]*\};/, `const PROX=${JSON.stringify(PROX)};`);

  // ── Armazenamento próprio; código do pai compartilhado com os outros cursos ─
  troca('"faisca.', `"${C.chave}.`, true);
  troca(`const pinConta=()=>Object.values(perfis).map(x=>x.pin).find(Boolean)||"";`,
    `const pinConta=()=>Object.values(perfis).map(x=>x.pin).find(Boolean)||${JSON.stringify(["faisca", "latim", ...outros])}.map(k=>Object.values(LS.get(k+".perfis")||{}).map(x=>x.pin).find(Boolean)).find(Boolean)||"";`);
  troca('app:"faisca"', `app:"${C.chave}"`, true);
  troca('d.app!=="faisca"', `d.app!=="${C.chave}"`);
  troca('"faisca-copia-"', `"${C.chave}-copia-"`);
  troca("cópia do Faísca", `cópia do ${C.titulo}`);

  // ── Trava das ferramentas elétricas (no lugar da Fase 220) ───────────────
  troca('${u.f220?"Fase 220":"Unidade "+u.n}', '${u.f220?"Ferramentas elétricas":"Unidade "+u.n}');
  troca('${l.u.f220?"Fase 220":"Unidade "+l.u.n}', '${l.u.f220?"Ferramentas elétricas":"Unidade "+l.u.n}');
  troca('(p.fase220?"Rede elétrica, sempre desligada e com o pai":"Trancada: só o pai libera, quando o aluno estiver pronto")', '(p.fase220?esc(u.t)+" · sempre com o pai":"Trancada: só o pai libera, quando o aluno estiver pronto")');
  troca("<b>Fase 220 (rede elétrica)</b>", "<b>Ferramentas elétricas</b>");
  troca("Toda prática é desligada; quem energiza é o pai.", "Toda prática é com você do lado, peça presa, óculos e protetor auricular.");
  troca("teoria primeiro, prática sempre desligada e com você.", "teoria primeiro, depois a prática sempre com você. Serra de bancada, tupia, torno e esmeril de bancada ficam fora em todas as idades.");
  troca(">Liberar Fase 220<", ">Liberar ferramentas elétricas<");
  troca(/confirma\(`Liberar a Fase 220 para \$\{p\.nome\}\?[^`]*`/, "confirma(`Liberar as ferramentas elétricas para ${p.nome}? Você confirma que vai estar do lado em toda prática, com a peça presa, óculos e protetor auricular, e que a ferramenta fica guardada fora do alcance quando você não estiver.`");
  troca('toast("Fase 220 liberada")', 'toast("Ferramentas elétricas liberadas")');
  troca("24 V: só com o pai na bancada", "Só com o pai na bancada");
  if (C.fTeoria) {
    troca('(p.fase220?esc(u.t)+" · sempre com o pai":"Trancada: só o pai libera, quando o aluno estiver pronto")', '(p.fase220?esc(u.t)+" · somente papel ou simulação":"Trancada: responsável libera apenas o estudo teórico")');
    troca("<b>Ferramentas elétricas</b>", "<b>Ferramentas elétricas: estudo teórico</b>");
    troca("Toda prática é com você do lado, peça presa, óculos e protetor auricular.", "Somente estudo em papel ou simulação. Não operar ou demonstrar ferramentas reais.");
    troca("teoria primeiro, depois a prática sempre com você. Serra de bancada, tupia, torno e esmeril de bancada ficam fora em todas as idades.", "somente para estudar conceitos. Não é autorização de operação ou certificação.");
    troca(">Liberar ferramentas elétricas<", ">Liberar estudo teórico<");
    troca(/confirma\(`Liberar as ferramentas elétricas para \$\{p\.nome\}\?[^`]*`/, "confirma(`Liberar o estudo teórico para ${p.nome}? Você confirma: só papel ou simulação, sem operar, ajustar, montar, testar ou demonstrar ferramentas reais. Não é autorização de uso.`");
    troca('toast("Ferramentas elétricas liberadas")', 'toast("Estudo teórico liberado")');
  }


  // ── Área do pai e treino ─────────────────────────────────────────────────
  troca(/<div class="card"><h3>Simulador de circuitos<\/h3>[\s\S]*?<\/a><\/div>/, `<div class="card"><h3>${escH(C.link.t)}</h3><p>${escH(C.link.txt)}</p><a href="\${PHET}" target="_blank" rel="noopener">${escH(C.link.a)}</a></div>`);
  troca(/<div class="card"><h3>Regras fixas de segurança<\/h3>[\s\S]*?(?=<div class="card"><h3>Notas para o pai<\/h3>)/,
    `<div class="card"><h3>${escH(C.regrasTitulo||"Regras fixas de segurança")}</h3><ul class="clean">\n${C.regras.map((r) => `  <li>${escH(r)}</li>`).join("\n")}</ul>\n  <p class="note">${escH(C.base)}</p></div>\n  `);
  if (C.fontes?.length) troca('<div class="card"><h3>Notas para o pai</h3>', '<div class="card"><h3>' + escH(C.fontesTitulo||"Referências da trilha avançada") + '</h3><p class="note">Consulte on-line as fontes originais. Os exemplos da trilha são didáticos.</p><ul class="clean">' + C.fontes.map(f => '<li><a href="' + escH(f.url) + '" target="_blank" rel="noopener">' + escH(f.t) + '</a></li>').join("") + '</ul></div><div class="card"><h3>Notas para o pai</h3>');
  troca(/<p class="note">Material das Unidades 1 e 2:[^<]*<\/p>/, `<p class="note">${escH(C.material)}</p>`);

  if (C.papelFaixas?.length) {
    const papel = JSON.stringify(C.papelFaixas.map(K))+".includes(p.curso)";
    troca("Mão na massa, sempre com o pai do lado.", '${'+papel+'?"Somente papel ou simulação acompanhada; nenhuma ferramenta real.":"Mão na massa, sempre com o pai do lado."}');
    troca("Antes da bancada, dá para testar no", '${'+papel+'?"Apenas na tela, com responsável:":"Antes da bancada, dá para testar no"}');
    troca("Projetos práticos (bônus)", '${'+papel+'?"Projetos no papel (bônus)":"Projetos práticos (bônus)"}');
    troca("Montagens maiores, sempre com o pai.", '${'+papel+'?"Desenhos e modelos estáticos sem montagem.":"Montagens maiores, sempre com o pai."}');
    troca(">Só com o pai na bancada<", '>${'+papel+'?"Somente papel":"Só com o pai na bancada"}<');
    const card = '<div class="card"><h3>'+escH(C.regrasTitulo||"Regras fixas de segurança")+'</h3><ul class="clean">\n'+C.regras.map(r=>'  <li>'+escH(r)+'</li>').join("\n")+'</ul>\n  <p class="note">'+escH(C.base)+'</p></div>\n  ';
    const safe = '<div class="card"><h3>Regras da faixa: somente papel</h3><p>Atividades, missões e projetos da faixa selecionada são somente papel e lápis, ou simulação estática acompanhada. Não usar ferramentas, pregos, partes pequenas, ímãs, elásticos, molas, máquinas, tinta/cola, materiais cortantes, carga ou força física. Não observar demonstração perigosa. Se encontrar objeto de risco, não toque e avise o responsável. Conquistas e confirmações não constituem certificação.</p></div>';
    troca(card, '${'+papel+'?`'+safe+'`:`'+card+'`}');
    const mat = '<p class="note">'+escH(C.material)+'</p>';
    troca(mat,'${'+papel+'?`<p class="note">Material: papel e lápis. Nenhuma compra ou equipamento necessário.</p>`:`'+mat+'`}');
    const treino = '<div class="card"><h3>'+escH(C.link.t)+'</h3><p>'+escH(C.link.txt)+'</p><a href="${PHET}" target="_blank" rel="noopener">'+escH(C.link.a)+'</a></div>';
    troca(treino,'${'+papel+'?`<div class="card"><h3>Estudo no papel</h3><p>As atividades funcionam sem ferramentas, compras ou links externos.</p></div>`:`'+treino+'`}');
  }

  return s;
}

const cursos = {};
const carrega = async (arq) => (await import(pathToFileURL(resolve(RAIZ, `scripts/cursos/${arq}`)).href)).default;
// Todo scripts/cursos/<chave>.mjs vira um curso; <chave>-u<N>.mjs são unidades extras dele.
const CHAVES = readdirSync(resolve(RAIZ, "scripts/cursos")).filter((f) => /^[a-z]+\.mjs$/.test(f)).map((f) => f.replace(/\.mjs$/, "")).sort();
for (const k of CHAVES) {
  const C = (cursos[k] = await carrega(`${k}.mjs`));
  // Unidades escritas depois ficam em <curso>-u<N>.mjs e substituem a unidade "em breve" de mesmo número.
  const extras = readdirSync(resolve(RAIZ, "scripts/cursos")).filter((f) => new RegExp(`^${k}-u\\w+\\.mjs$`).test(f)).sort();
  for (const f of extras) {
    const X = await carrega(f);
    for (const [faixa, u] of Object.entries(X.unidades || {})) {
      const lista = C.cursos[faixa].unidades, i = lista.findIndex((x) => x.n === u.n);
      if (i < 0) throw new Error(`${f}: a faixa ${faixa} não tem unidade ${u.n}`);
      lista[i] = u;
    }
    for (const [faixa, ps] of Object.entries(X.projetos || {})) C.projetos[faixa] = [...(C.projetos[faixa] || []), ...ps];
  }
}
for (const [k, C] of Object.entries(cursos)) {
  const html = gera(C, CHAVES.filter((x) => x !== k));
  mkdirSync(resolve(RAIZ, k), { recursive: true });
  writeFileSync(resolve(RAIZ, `${k}/index.html`), html);
  const us = Object.values(C.cursos).flatMap((c) => c.unidades.filter((u) => !u.soon));
  const ls = us.flatMap((u) => u.licoes);
  const nq = ls.reduce((a, l) => a + l.q.length, 0);
  const curtas = ls.filter((l) => l.q.length !== 10).map((l) => l.id);
  if (curtas.length) throw new Error(`[${k}] lições sem 10 perguntas: ${curtas.join(", ")}`);
  // Prova que não passa no chute: a partir dos 9 anos (lições fora do "k"), nenhuma
  // múltipla escolha com só 2 opções, e a certa não pode ser a mais longa em mais de 35%
  // das perguntas da faixa (a pista que a criança aprende a seguir).
  const duas = ls.filter((l) => !/^k/.test(l.id)).flatMap((l) => l.q.map((q, i) => [l.id, i, q])).filter(([, , q]) => q[0] === "mc" && q[2].length < 3).map(([id, i]) => `${id}#${i + 1}`);
  if (duas.length) throw new Error(`[${k}] múltipla escolha com só 2 opções a partir dos 9 anos: ${duas.join(", ")}`);
  for (const [f, c] of Object.entries(C.cursos)) {
    const mcs = c.unidades.filter((u) => !u.soon).flatMap((u) => u.licoes).filter((l) => !/^k/.test(l.id)).flatMap((l) => l.q).filter((q) => q[0] === "mc");
    if (!mcs.length) continue;
    const longa = mcs.filter((q) => { const L = q[2].map((o) => o.length), m = Math.max(...L); return L[q[3]] === m && L.filter((x) => x === m).length === 1; }).length;
    const pct = Math.round((100 * longa) / mcs.length);
    if (pct > 35) throw new Error(`[${k} ${f}] a resposta certa é a mais longa em ${pct}% das perguntas (limite 35%)`);
  }
  console.log(`${k}/index.html: ${Object.keys(C.cursos).length} faixas, ${us.length} unidades abertas, ${ls.length} lições, ${nq} perguntas, ${Object.values(C.projetos).flat().length} projetos.`);
}
