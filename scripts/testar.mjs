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
if(pn!==160||pids.size!==16)throw Error("Português: total inicial divergente");
console.log("  ok: Português, 160 questões distintas, 16 lições, 4 alternativas por MC e projetos válidos.");
process.exit(falhas ? 1 : 0);
