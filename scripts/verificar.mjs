#!/usr/bin/env node
/**
 * Sanidade do aplicativo antes de publicar.
 *
 * Pega os estragos que passam despercebidos num upload pelo site do GitHub:
 * manifesto incompleto, ícone faltando, index.html truncado no meio.
 * A coerência entre version.json, service worker e título fica por conta de
 * `scripts/publicar.mjs --check`.
 */

import { readFileSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const problemas = [];
const ok = [];

// ── manifest.webmanifest ────────────────────────────────────────────────────
try {
  const manifesto = JSON.parse(readFileSync(resolve(RAIZ, "manifest.webmanifest"), "utf8"));

  const faltando = ["name", "short_name", "start_url", "scope", "display", "icons"].filter(
    (campo) => !manifesto[campo],
  );
  if (faltando.length) {
    problemas.push(`manifest.webmanifest: faltam os campos ${faltando.join(", ")}.`);
  }

  for (const icone of manifesto.icons ?? []) {
    const caminho = String(icone.src ?? "").replace(/^\.\//, "");
    if (!caminho || !existsSync(resolve(RAIZ, caminho))) {
      problemas.push(`manifest.webmanifest: o ícone "${icone.src}" não existe no repositório.`);
    }
  }

  // Sem um ícone 512 o Android recusa instalar o app na tela inicial.
  const tem512 = (manifesto.icons ?? []).some((i) => String(i.sizes ?? "").includes("512x512"));
  if (!tem512) problemas.push("manifest.webmanifest: nenhum ícone de 512x512.");

  if (!problemas.length) ok.push(`manifest.webmanifest: ${manifesto.icons.length} ícones.`);
} catch (e) {
  problemas.push(`manifest.webmanifest: ${e.message}`);
}

// ── index.html ──────────────────────────────────────────────────────────────
try {
  const html = readFileSync(resolve(RAIZ, "index.html"), "utf8");

  if (html.length < 10_000) {
    problemas.push(`index.html: só ${html.length} bytes — upload provavelmente incompleto.`);
  }
  // Upload interrompido costuma cortar o arquivo no meio de um script.
  if (!/<\/html>\s*$|<\/script>\s*$/.test(html.trimEnd())) {
    problemas.push("index.html: o arquivo não termina em </html> nem em </script> — parece truncado.");
  }

  const abre = (html.match(/<script\b/gi) ?? []).length;
  const fecha = (html.match(/<\/script>/gi) ?? []).length;
  if (abre !== fecha) {
    problemas.push(`index.html: ${abre} tags <script> abertas para ${fecha} fechadas.`);
  }

  // O arquivo do service worker precisa existir com o nome exato que o
  // index.html registra. Renomeá-lo deixa órfãos os aparelhos que já tinham o
  // nome antigo: o navegador recebe 404 ao procurar a atualização e mantém o
  // worker velho vivo, servindo a versão antiga do cache para sempre.
  const mRegistro = /navigator\.serviceWorker\.register\(\s*["'`]([^"'`]+)["'`]/.exec(html);
  if (!mRegistro) {
    problemas.push("index.html: não encontrei a chamada navigator.serviceWorker.register().");
  } else {
    const arquivoSw = mRegistro[1].replace(/^\.\//, "").split("?")[0];
    if (!existsSync(resolve(RAIZ, arquivoSw))) {
      problemas.push(
        `index.html: registra o service worker "${mRegistro[1]}", que não existe no repositório.`,
      );
    } else {
      ok.push(`index.html: registra ${arquivoSw}.`);
    }
  }

  if (!problemas.some((p) => p.startsWith("index.html"))) {
    ok.push(`index.html: ${(html.length / 1024).toFixed(0)} KB, ${abre} scripts.`);
  }
} catch (e) {
  problemas.push(`index.html: ${e.message}`);
}

// ── provas da Elétrica (9 a 18 anos) ───────────────────────────────────────
// A Elétrica é escrita à mão em eletrica/index.html (os outros cursos saem do
// gerador, que já confere isso). De 9 anos para cima, toda pergunta de
// múltipla escolha tem 4 opções, e a certa não pode ser a mais longa em mais
// de 35% das perguntas da faixa, senão dá para acertar no chute.
try {
  const el = readFileSync(resolve(RAIZ, "eletrica/index.html"), "utf8");
  const a = el.indexOf("const CURSOS="), b = el.indexOf("(function(){const todas=");
  if (a < 0 || b < 0) throw new Error("não achei CURSOS ou EXTRA");
  const { CURSOS, F220 } = new Function(
    el.slice(a, b) +
      ';const todas=[...CURSOS["eletrica-9-12"].unidades,...CURSOS["eletrica-13-15"].unidades,F220];' +
      "Object.entries(EXTRA).forEach(([id,qs])=>{for(const u of todas){const l=u.licoes.find(x=>x.id===id);if(l&&l.q){l.q.push(...qs);break}}});" +
      "return {CURSOS,F220};",
  )();
  const vistas = new Set();
  for (const [k, c] of Object.entries(CURSOS)) {
    if (k === "eletrica-6-8") continue;
    let n = 0, longa = 0, poucas = 0;
    for (const u of c.unidades) {
      if (u.soon) continue;
      for (const l of u.licoes ?? []) {
        for (const q of l.q ?? []) {
          if (q[0] !== "mc") continue;
          n++;
          if (q[2].length < 4) poucas++;
          const t = q[2].map((o) => o.length), m = Math.max(...t);
          if (t[q[3]] === m && t.filter((x) => x === m).length === 1) longa++;
        }
      }
    }
    if (poucas) problemas.push(`eletrica/index.html: ${k} tem ${poucas} pergunta(s) com menos de 4 opções.`);
    if (n && longa / n > 0.35) problemas.push(`eletrica/index.html: em ${k}, a certa é a mais longa em ${Math.round((100 * longa) / n)}% das perguntas (máximo 35%).`);
    if (!poucas && !(n && longa / n > 0.35)) ok.push(`eletrica/index.html: ${k}, ${n} perguntas com 4 opções; certa mais longa em ${Math.round((100 * longa) / n)}%.`);
  }
} catch (e) {
  problemas.push(`eletrica/index.html: ${e.message}`);
}

for (const linha of ok) console.log(`  ok: ${linha}`);
for (const p of problemas) console.error(`  ERRO: ${p}`);
process.exit(problemas.length > 0 ? 1 : 0);
