# Academia Clássica Católica

Aplicativo de estudo e preparação para provas. É um PWA de um arquivo só
(`index.html`), publicado pelo GitHub Pages em
**https://jiomavj-tech.github.io/Escola-cl-ssica-cat-lica-/**

## Como publicar uma versão nova

Basta subir o arquivo. Pelo site do GitHub: **Add file › Upload files** no
`main`, arrasta o `index.html` novo e confirma. O resto é automático.

A cada envio para o `main`, a automação:

1. confere se o `index.html` chegou inteiro e se manifesto e ícones estão no lugar;
2. numera a versão (`v94` → `v95`) e carimba a data de hoje em `version.json`;
3. troca o `CACHE_NAME` do `service-worker.js` — **é isto que faz o celular de
   cada aluno baixar a versão nova em vez de continuar servindo o cache antigo**;
4. atualiza o `Vnn` do `<title>` do `index.html`;
5. comita, cria a tag `v95` e uma release com esse nome;
6. espera o GitHub Pages publicar e confere se o site no ar já responde com a
   versão nova — se em 10 minutos não responder, o workflow falha e avisa.

O commit da automação leva `[skip ci]`, então ele não dispara o processo de novo.

### Escrevendo a descrição da versão

O texto do campo `build` é o que aparece para o aluno no aviso de atualização.
Por padrão a automação usa o assunto do commit; quando o envio vem pelo site do
GitHub (mensagem "Add files via upload"), ela grava "Atualização do aplicativo".

Quando a versão vem de um pull request mesclado, o assunto do commit é
"Merge pull request #N from ..." — que não descreve nada. Nesse caso a
automação pula essa linha e usa o corpo do commit, que traz o título do pull
request.

Para escrever um texto próprio, use **Actions › Publicar nova versão › Run
workflow** e preencha a descrição — e, se quiser, um número de versão fixo.

### Definindo a versão à mão

Se você mesmo editar o `version.json` e enviar, a automação respeita o número
que você escolheu e só alinha o service worker e o título a ele.

## Rodando localmente

Precisa só do Node 20+, sem instalar nada:

```bash
node scripts/publicar.mjs --check     # confere sem alterar nada
node scripts/verificar.mjs            # confere manifesto, ícones e index.html
node scripts/testar.mjs               # testa as regras de publicação
node scripts/publicar.mjs --sync      # alinha service worker e título ao version.json
node scripts/publicar.mjs --bump      # numera a versão seguinte e sincroniza tudo
```

Opções do `--bump`: `--versao=95`, `--descricao="texto"`, `--data=2026-09-16`,
`--commit="mensagem"` (deriva a descrição de uma mensagem de commit).

Para abrir o app na sua máquina (um `file://` não registra service worker):

```bash
python3 -m http.server 8000   # depois abra http://localhost:8000
```

## Arquivos

| Arquivo | Para que serve |
| --- | --- |
| `index.html` | O aplicativo inteiro: conteúdo, banco de questões e código. |
| `version.json` | Versão publicada. O app compara com a que está no aparelho para avisar de atualização. |
| `service-worker.js` | Cache offline. O `CACHE_NAME` precisa mudar a cada versão. |
| `manifest.webmanifest` | Nome, cores e ícones da instalação na tela inicial. |
| `icon-*.png` | Ícones do app. |
| `latim/index.html` | Curso de Latim em lições curtas (formato da elétrica). **Gerado** por `node scripts/gerar-latim.mjs` a partir do `CURSO_LATIM` do `index.html` e do motor de `eletrica/index.html`: não edite à mão, rode o script de novo. |
| `eletrica/index.html` | Para atualizar com o app do Claude: copie o index.html do artifact para cá, rode `python3 scripts/adaptar-eletrica.py eletrica/index.html` e depois `node scripts/gerar-latim.mjs`. Curso de Elétrica "Faísca" (6 a 18 anos), app à parte aberto pelo botão ⚡ do menu. Progresso em `localStorage` (`faisca.*`), com cópia de segurança em arquivo na Área do pai. Faixa 6–8: 3 unidades, 12 lições (40 novas em Ímãs e som), missões somente papel/simulação. Fonte de k3 em `scripts/cursos/eletrica-k3.js`, sincronizada no HTML e conferida por teste; `scripts/eletrica-template.mjs` mantém as especializações infantis fora dos geradores de outros cursos. |
| `mecanica/index.html` e `marcenaria/index.html` | Cursos de Mecânica e de Marcenaria (6 a 18 anos). **Gerados** por `node scripts/gerar-oficina.mjs` a partir de `scripts/cursos/mecanica.mjs`, `scripts/cursos/marcenaria.mjs` e do motor de `eletrica/index.html`: para mudar uma lição, edite o arquivo do curso e rode o script de novo. Todas as faixas trabalham exclusivamente em papel e lápis ou simulação estática; nenhuma operação, ajuste, reparo ou demonstração de ferramentas reais. A unidade F é estudo teórico, liberado na Área do pai sem autorização de uso. |
| `metrologia/index.html` e `desenho/index.html` | Cursos de Metrologia (9–18, 48 lições, 480 questões, 8 projetos) e Desenho técnico (9–18, 48 lições, 480 questões e 8 projetos). Desenho avançado: conjuntos, tolerâncias, plantas/cortes e CAD opcional em estudos de papel com diagramas originais; não são projetos executivos. Metrologia avançada: simulações em papel, tolerância geométrica, rugosidade, calibração, incerteza e qualidade, sem laudos reais. **Gerados** por `node scripts/gerar-oficina.mjs` a partir de `scripts/cursos/metrologia.mjs` e `scripts/cursos/desenho.mjs` (as unidades de 13 a 15 ficam em `metrologia-u1..u4.mjs` e `desenho-u1..u4.mjs`). Todo `scripts/cursos/<nome>.mjs` vira um curso novo, na pasta `<nome>/`. |
| `financas/index.html` | Curso de Educação financeira (6 a 18 anos, 4 faixas, 64 lições, 640 perguntas, 8 projetos), com a fé católica onde cabe (trabalho, dízimo, generosidade, honestidade). **Gerado** por `node scripts/gerar-oficina.mjs` a partir de `scripts/cursos/financas.mjs` e das unidades `financas-uk1..4` (6 a 8), `-uj1..4` (9 a 12), `-ua1..5` (13 a 15) e `-us1..5` (16 a 18). Valores que mudam todo ano (INSS, imposto de renda, limite do MEI, salário mínimo) estão com o ano de 2026 escrito e pedem "confira o valor do ano". |
| `catequese/index.html` | Catequese Católica 6–18: 8 unidades, 32 lições, 320 questões, 32 missões e 8 projetos; 35 fontes oficiais, fé, sacramentos, vida cristã, oração, Escritura, doutrina social e fé/razão, não substitui paróquia. |
| `artes/index.html` | Artes 6–18: 8 unidades, 32 lições, 320 questões, 32 missões, 8 projetos, 6 SVGs próprios; visual, teoria musical, teatro, história, patrimônio e nova unidade com narrativa, design, manuscritos, iconografia e curadoria; legado preservado. |
| `filosofia/index.html` | Filosofia e Tomismo 16 a 18: 3 unidades, 12 lições, 120 questões, 12 missões e 3 projetos; métodos, essência/esse, ato/potência, quatro causas, cinco vias, virtudes, lei e disputatio, conhecimento, pessoa, ato humano e prudência; duas unidades anteriores preservadas. |
| `retorica/index.html` | Retórica 16 a 18, 3 unidades, 12 lições, 120 questões, 12 missões e 3 projetos; três gêneros clássicos, ethos/pathos/logos, cinco cânones, evidência, refutação, apresentação e rubrica, exemplos, entimema, organização e revisão honesta; duas unidades anteriores preservadas. |
| `logica/index.html` | Lógica e Dialética 13 a 18, 4 unidades, 16 lições, 160 questões, 16 missões e 4 projetos; silogismos, falácias, conectivos, tabelas-verdade, classes, condições, inferências, dedução natural, quantificadores e contra-modelos; unidade inicial preservada. |
| `geografia/index.html` | Trilhas 6 a 18: 8 unidades, 32 lições, 320 perguntas, 32 missões, 8 projetos e dez SVGs próprios; cartografia, paisagem, território, biomas, água, demografia, redes, indicadores e nova unidade de SC/Florianópolis, camadas espaciais, fluxos econômicos e mobilidade, clima, usos da água, PIB per capita e riscos com dados fictícios. |
| `historia/index.html` | Trilhas de História por idade (6 a 18): 8 unidades, 32 lições, 320 perguntas, 32 missões e 8 projetos. Memória, patrimônio, Antiguidade, cristianismo, povos originários e colonização, Independência/Império/República, crítica de fontes e instituições. Segunda unidade: calendários e acervos, cidades medievais, Tomás de Aquino, Jikji e Gutenberg, imprensa brasileira, independências, urbanização, direitos políticos, Rerum Novarum e Dignitatis Humanae contextualizadas. Fontes primárias e acervos públicos, textos originais, banco e histórico legados preservados. |
| `ciencias/index.html` | Trilhas por idade (6 a 18): 8 unidades, 32 lições, 320 perguntas, 32 missões e 8 projetos originais. Além da unidade inicial, sentidos, luz e som, sistemas do corpo, misturas, forças, ondas, tabela periódica, biodiversidade, óptica, contagem simbólica e evidência quantitativa. Método, responsabilidade e distinção entre ciência empírica, filosofia e fé preservados. Fontes oficiais e acadêmicas; atividades novas só em papel, com valores fictícios. Banco e histórico antigos preservados. |
| `portugues/index.html` | Trilha por idade (6 a 18): 8 unidades, 32 lições, 320 perguntas, 32 missões e 8 projetos originais. Gramática, leitura, sintaxe, gêneros, lógica, retórica, ortografia, formação e flexão de palavras, coesão, miniconto e revisão com rubrica. Gerada de `scripts/cursos/portugues.mjs` e `scripts/cursos/portugues-expansao.mjs`. Unidade inicial e histórico legados preservados. |
| `matematica/index.html` | Curso de Matemática por faixa (6 a 8, 9 a 12, 13 a 15 e 16 a 18 anos abertos): 84 lições, 840 perguntas, 14 projetos, com habilidades selecionadas da BNCC e aritmética clássica; atividades legadas 6–12 revistas para privacidade e segurança, sem mudar questões ou progresso. **Gerado** por `node scripts/gerar-oficina.mjs` a partir de `scripts/cursos/matematica.mjs` e das unidades `matematica-uk1..4`, `-uj1..7` `-ua1..5` e `-us1..5`. Tem o tipo de pergunta `["num", pergunta, "resposta", explicação, "unidade"]`, em que a criança digita a resposta (aceita vírgula ou ponto, ponto de milhar, unidade explícita correta (ou só o número) e fração como `3/4` conforme forma pedida, sem aceitar unidade incorreta ou texto arbitrário). O banco antigo de Matemática (40 perguntas de prova dos nove, fatoração, MMC e MDC) continua no menu antigo e foi reaproveitado na Unidade 3 de 9 a 12. |
| `docs/PLANO-8-A-18.md` | Plano de ampliação do app para 8 a 18 anos: o que existe, o que falta e a ordem dos próximos pull requests. |
| `sw.js` | **Não apague.** Resgata os aparelhos presos numa versão antiga — veja abaixo. |
| `scripts/` | Publicação, verificação e testes — usados pelos workflows e à mão. |
| `.github/workflows/` | `publicar.yml` (no `main`) e `verificar.yml` (nas demais branches). |

## Por que existe um `sw.js` que não faz nada

Até a V79 o service worker se chamava `sw.js` e era *cache-first* para tudo,
inclusive para a navegação. Quando o arquivo foi renomeado para
`service-worker.js`, os aparelhos que já tinham o nome antigo registrado
ficaram presos: o navegador procura `sw.js` para atualizar, recebe 404 e por
isso mantém o worker velho vivo indefinidamente, servindo do cache o
`index.html` da V76 — com um manifesto que aponta para ícones que já não
existem. É por isso que nesses aparelhos o Chrome oferece um atalho genérico
em vez de instalar o app.

O `sw.js` de hoje devolve 200 nesse endereço só para que o navegador consiga
finalmente atualizar. Ele não serve nada: limpa os caches, se desregistra e
recarrega a página, devolvendo o aparelho ao `service-worker.js` atual. O
histórico do aluno não é afetado — fica em `localStorage`, que `caches.delete()`
não toca.

**Ele precisa continuar no repositório.** Se for apagado, volta a dar 404 e
qualquer aparelho ainda não resgatado fica preso outra vez.

Para não repetir o problema, `scripts/verificar.mjs` falha se o `index.html`
registrar um service worker cujo arquivo não exista no repositório.

A trilha de Matemática de 13 a 15 anos segue os temas previstos no plano: números inteiros/racionais, potências e notação científica, expressões e equações, proporção, porcentagens, Pitágoras, círculo, volume, produtos notáveis, fatoração, equações quadráticas e problemas de área. São exercícios e projetos originais com habilidades selecionadas da [BNCC do 8º e 9º ano](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=315), não uma cobertura integral da BNCC.

A faixa de 16 a 18 segue as habilidades selecionadas do [Ensino Médio da BNCC, MEC](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=538): funções, trigonometria, contagem, probabilidade, estatística, geometria, escalas e modelagem. Quatro unidades e 16 lições originais; não representa toda a BNCC nem autoriza projeto técnico, obra ou investimento.

Latim: novo motor abre as 22 unidades existentes (110 lições, 616 perguntas). As doze unidades finais foram revisadas com referências de gramática e liturgia; ver [revisão de Latim](docs/REVISAO-LATIM.md). O progresso das dez primeiras unidades permanece compatível.

Latim 15–18: faixa de leitura (6 unidades, 30 lições, 150 questões, 6 missões), com João, Magnificat, Salmo 22, Credo, Pai-Nosso e roteiro do Catecismo. Texto bíblico tradicional/domínio público, tradução didática própria, exercícios originais e link do Vaticano. O total de Latim, somadas as duas faixas, é de 28 unidades, 140 lições e 766 questões. A faixa antiga mantém o identificador latim-1 e a nova latim-2, progresso independente.

### Progresso dos cursos: painel local somente leitura
A tela inicial oferece um painel dos 17 cursos, com cadastros separados por curso, faixa, quantidade de lições aprovadas e XP. Homônimos não são fundidos; não há sincronização, cadastro global, gravação, exportação ou restauração. Dados existentes são apenas consultados neste navegador quando o painel é aberto. A leitura parcial ou inválida é indicada e nenhum dado é corrigido automaticamente. Histórico antigo e Latim antigo continuam separados. PIN, erros, respostas e notas de missões não são exibidos.

- Educação financeira 6-8: 16 missões e dois projetos revisados para papel/simulação e valores fictícios, sem conta/aplicação/compra real, dados familiares ou atividades físicas de risco. IDs, tipos e gabaritos preservados.

- Educação financeira 9-12: 16 missões e dois projetos revisados para papel/simulação e valores fictícios, sem conta/aplicação/compra real, dados familiares ou atividades físicas de risco. IDs, tipos e gabaritos preservados.

- Educação financeira 13-15: 16 missões e dois projetos revisados para papel/simulação e valores fictícios, sem conta/aplicação/compra real, dados familiares ou atividades físicas de risco. IDs, tipos e gabaritos preservados.

- Educação financeira 16–18: 16 missões e dois projetos revisados para papel/simulação, sem contas, investimentos ou informação pessoal; risco, liquidez, FGC, tributos de 2026 e moradia em exemplos fictícios, fontes oficiais.
