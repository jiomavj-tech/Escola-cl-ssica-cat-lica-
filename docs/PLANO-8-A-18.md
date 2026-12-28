# Plano: Academia Clássica Católica de 8 a 18 anos

Escrito em 22/12/2026, sobre a versão V118. Este arquivo é o mapa: o que o app tem hoje, o que falta para cobrir de 8 a 18 anos em todas as matérias, e em que ordem fazer, um pull request por vez, cada um aprovado pelo pai antes de ir para o `main`.

## 1. O que existe hoje (V118)

| Curso | Faixas abertas | Situação |
| --- | --- | --- |
| Elétrica | 6 a 18 | Completo, menos 2 unidades "em breve" (6 a 8: Ímãs e som; 16 a 18: Automação e CLP). |
| Mecânica | 6 a 18 | Completo. De 13 a 18, 238 das 340 perguntas têm só 2 opções: dá para passar no chute. |
| Marcenaria | 6 a 18 | Completo. De 13 a 18, 233 das 340 perguntas têm só 2 opções. |
| Latim (novo) | 10 a 14 | 10 de 22 unidades prontas; 12 "em breve". Sem faixa de 15 a 18. |
| Latim (antigo) e ferramentas | sem faixa | Banco com 106 perguntas, leitura, treino, revisão espaçada, diagnóstico. |
| Matemática | sem faixa | Só 40 perguntas, em 4 temas (prova dos nove, fatoração, MMC, MDC). |
| Português, História, Geografia, Ciências, Filosofia, Retórica, Dialética, Artes | sem faixa | 695 perguntas no banco, **escondidas** (`MATERIAS_ATIVAS` só liga Latim e Matemática). |
| Metrologia, Desenho técnico | — | Não existiam. Entram neste pull request (9 a 12 anos). |

Problemas de uso que a criança sente:

1. A tela inicial não pergunta a idade, e cada curso pede a faixa de novo no cadastro.
2. O menu de Latim tinha 10 botões, com dois cursos de Latim ("novo" e "antigo") lado a lado.
3. As matérias da escola estão escondidas e não têm trilha por idade.
4. Cada curso tem o seu cadastro de aluno: o filho é cadastrado 5 vezes.
5. As provas de 13 a 18 de Mecânica e Marcenaria são fáceis de chutar.

## 2. Princípios de uso (UX) para criança de 8 anos em diante

- **Uma decisão por tela.** Idade uma vez na tela inicial; depois só "qual curso".
- **Botões grandes, poucos e com rótulo.** No máximo 3 botões principais por tela; o resto em "Mais opções", que é do pai.
- **O app escolhe a faixa.** A faixa de idade vem marcada; o pai muda se quiser.
- **Progresso visível.** Trilha com lições, chefão, insígnias, meta do dia (já existe no motor da Elétrica e é reaproveitado em todos os cursos novos).
- **Prova que não passa no chute.** 4 opções nas perguntas de múltipla escolha a partir de 9 anos, nota mínima 8 de 10, e a certa embaralhada.
- **Bancada com o pai.** Toda lição termina numa missão prática que o pai confirma.

## 3. Mapa de matérias por faixa

Referências: BNCC (anos iniciais, anos finais e ensino médio), currículos clássicos católicos (Kolbe Academy: gramática até o 5º ano, lógica do 6º ao 8º, retórica no ensino médio; latim a partir do 5º ano), Senai e IFSC para a parte técnica.

| Matéria | 8 a 12 | 13 a 15 | 16 a 18 |
| --- | --- | --- | --- |
| Latim | Casos, 1ª e 2ª declinações, presente e imperfeito (pronto, 10 a 14) | Unidades 11 a 22 (futuro, perfeito, passiva, particípios) | Leitura: Vulgata, orações da Missa, trechos do Catecismo |
| Português | Ortografia, classes de palavras, leitura em voz alta | Sintaxe, redação narrativa e descritiva | Argumentação, redação dissertativa, literatura |
| Matemática | Operações, frações, prova dos nove, MMC/MDC, medidas | Equações, proporção, porcentagem, geometria plana | Funções, trigonometria, estatística, matemática financeira |
| Ciências | Corpo humano, plantas, água, energia | Química básica, física (força, calor, luz) | Física e química aplicadas à oficina |
| História e Geografia | Brasil, Santa Catarina, mapas e escala | História da Igreja e do Ocidente, cartografia | Brasil República, economia e trabalho |
| Lógica, Retórica, Filosofia | — | Dialética (silogismo, falácias) | Retórica, filosofia tomista (banco já existe) |
| Elétrica | Pronto | Pronto | Falta a unidade de Automação e CLP |
| Mecânica, Marcenaria | Pronto | Provas a refazer (4 opções) | Provas a refazer (4 opções) |
| **Metrologia** | **Neste PR**: régua, trena, erros, paquímetro, polegada, tolerância, laudo | Micrômetro, relógio comparador, ajustes ISO, ângulos | Tolerância geométrica, rugosidade, calibração e incerteza, qualidade |
| **Desenho técnico** | **Neste PR**: folha, linhas, letra, escala, vistas no 1º diedro, cotas, isométrica, croqui | Cortes e hachuras, cotagem completa, desenho de móvel, esquemas elétricos | Desenho de conjunto, tolerâncias no desenho, planta de casa, CAD gratuito |
| Ideias novas | — | Refrigeração básica | Energia solar, serralheria e solda (teoria) |

Metrologia segue o sumário do livro de Metrologia do Senai-SP e a apostila do IFSC (resolução do nônio, micrômetro de 0,01 mm, temperatura de referência de 20 °C). Desenho técnico segue as normas ABNT vigentes: NBR 16752:2020 (folhas), NBR 16861:2020 (linhas e escrita) e NBR 17006:2021 (métodos de projeção).

## 4. Ordem dos pull requests

1. **Feito (V119, PR 20).** Tela inicial com a idade; faixa marcada sozinha nos cursos de oficina; menu de Latim com 3 botões e "Mais opções"; cursos novos de Metrologia e Desenho técnico, 9 a 12 anos (32 lições, 320 perguntas, 4 projetos); gerador de cursos aceita qualquer curso novo em `scripts/cursos/`.
2. **Provas de 13 a 18 de Mecânica e Marcenaria** com 4 opções: 471 perguntas de 2 opções e 70 de 3 opções passam a ter 4, e a resposta certa deixa de ser quase sempre a mais longa (de 57% para 25%, o mesmo que o acaso). O gerador agora recusa múltipla escolha de 2 opções a partir dos 9 anos e uma faixa em que a certa seja a mais longa em mais de 35% das perguntas.
3. **Metrologia e Desenho técnico de 13 a 15.** Metrologia: micrômetro, relógio comparador, tolerâncias e ajustes (ISO 286 / NBR 6158) e ângulos. Desenho: cortes e hachuras (NBR 17067:2022), cotagem completa e roscas (NBR 17068:2022), desenho de marcenaria e esquemas (elétrico pela IEC 60617, unifilar, comando de motor e hidráulico pela NBR 5626 e NBR 8160). 32 lições, 320 perguntas com 4 opções, 4 projetos.
   Antes, no PR 22: **provas da Elétrica de 9 a 18** com 4 opções (480 perguntas; a certa deixou de ser a mais longa em 54% a 73% das perguntas e ficou entre 21% e 25%).
4. **Matemática por faixa, 6 a 12 anos** (o pai disse sim em 27/12/2026). 11 unidades, 44 lições, 440 perguntas, 5 projetos. 6 a 8: números até 1000, somar e tirar, vezes e dividir, formas, horas e medidas. 9 a 12: números grandes e romanos, as quatro operações com prova real e prova dos nove, múltiplos, primos, MMC e MDC (com o banco antigo), frações, decimais e porcentagem, geometria (ângulos, área, planta do quarto em escala) e dados e chances. Novo tipo de pergunta em que a criança **digita a resposta** (251 das 440 perguntas): não há opção para chutar. Nas múltiplas escolhas que sobraram, a certa é a mais longa em 17%. 13 a 18 ficam "em breve" (equações, proporção, Pitágoras; funções, trigonometria, estatística).
5. **Latim**: unidades 11 a 22 e uma faixa de leitura de 15 a 18.
6. **Matérias escondidas de volta**, já em trilhas por idade: Português, Ciências, História e Geografia primeiro.
7. **Um cadastro só**: o aluno criado uma vez vale em todos os cursos, e a Área do pai mostra todos.
8. **Elétrica**: unidade de Automação e CLP (16 a 18) e Ímãs e som (6 a 8).
9. Metrologia e Desenho técnico de 16 a 18; Lógica e Retórica em trilha.
10. **Educação financeira, 6 a 18 anos** (pedido do pai em 27/12/2026, fora da ordem). 4 faixas e 16 unidades, uma lição-prova por unidade, 64 lições, 640 perguntas (4 opções de 9 a 18; a certa é a mais longa em 16% a 23%), 8 projetos. Roteiro pela Matriz de Competências do programa Aprender Valor, do Banco Central: 6 a 8, dinheiro e trabalho, três potes, comprar com cuidado, bondade; 9 a 12, preço e troco, orçamento, poupar e repartir, golpes e negócio; 13 a 15, juros e inflação, crédito e dívidas, trabalho e MEI, golpes, seguros e apostas; 16 a 18, renda fixa, FGC e impostos, bolsa e pirâmides, holerite e imposto de renda, morar, e dinheiro, fé e vocação. Fé: trabalho (Gn 2,15), formiga (Pr 6,6-8), talentos (Mt 25), viúva (Mc 12), 2Cor 9,7, Zaqueu (Lc 19,8), Catecismo 2402-2463 e 2240, dízimo como a CNBB explica no Documento 106 (sem valor fixo).

## 5. Projetos abertos do GitHub usados como referência

Só ideias por enquanto; nenhum código foi copiado. Se algum dia entrar código, só de licença permissiva e com crédito no README.

| Projeto | Licença | O que aproveitar |
| --- | --- | --- |
| [Khan/perseus](https://github.com/Khan/perseus) | MIT | Tipos de pergunta além da múltipla escolha (resposta numérica, ordenar passos), que acabam com o chute nas contas. A ideia da resposta numérica entrou no curso de Matemática (código próprio, nada copiado). |
| [pankajladhar/speedy-math](https://github.com/pankajladhar/speedy-math) | MIT | Treino rápido das quatro operações para crianças (ideia para o "Treino" de tabuada). |
| [bon5-ai/omarchy-kids-math](https://github.com/bon5-ai/omarchy-kids-math) | MIT | Prática por níveis de 5 a 12 anos com checagem de habilidade. |
| [open-spaced-repetition/ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) | MIT | Algoritmo de revisão espaçada para o "Revisar hoje" de todos os cursos. |
| [oppia/oppia](https://github.com/oppia/oppia) | Apache-2.0 | Lição como conversa: dica diferente para cada resposta errada. |
| [Templar-Development/Open-Words-TS](https://github.com/Templar-Development/Open-Words-TS) | MIT | Dicionário de latim para tocar numa palavra e ver o significado. |
| [spr93/whitakers_latin_words](https://github.com/spr93/whitakers_latin_words) | BSD-2-Clause | Mesma ideia, base de dados do Whitaker's Words. |
| [FreeCAD/FreeCAD](https://github.com/FreeCAD/FreeCAD) | LGPL-2.1 | Programa gratuito para a unidade de CAD de 16 a 18 anos (usar o programa, não o código). |
| [LibreCAD/LibreCAD](https://github.com/LibreCAD/LibreCAD) | GPL-2.0 | CAD 2D gratuito, mesma unidade. |

Simuladores de paquímetro e de vistas achados no GitHub são pequenos e quase todos sem licença: não servem de base.

Para a Educação financeira, o GitHub tem pouco que sirva: quase todos os projetos de mesada e de jogo de dinheiro para crianças estão sem licença ou em GPL. Usados só como ideia, sem código copiado:

| Projeto | Licença | O que aproveitar |
| --- | --- | --- |
| [thecastrodev/TatuCash](https://github.com/thecastrodev/TatuCash) | MIT | App brasileiro de educação financeira para crianças: metas e cofrinho com progresso visível. |
| [kvrishwanth1800-cmd/Money_Quest](https://github.com/kvrishwanth1800-cmd/Money_Quest) | Apache-2.0 | Missões curtas de dinheiro em forma de jogo. |
| [fernacas-dev/compound-interest-simulator](https://github.com/fernacas-dev/compound-interest-simulator) | MIT | Simulador de juros compostos com depósito mensal (vira o projeto "Simulador de juros na planilha"). |
| [joaokosmala/Investment-Simulator](https://github.com/joaokosmala/Investment-Simulator) | MIT | Comparar investimentos lado a lado. |
| [jakepeg/doocoins-pwa](https://github.com/jakepeg/doocoins-pwa) | GPL-3.0 | Só ideia: tarefas que viram moedas e metas de recompensa. |
| [doug144/allowance-and-chore-tracker](https://github.com/doug144/allowance-and-chore-tracker) | GPL-3.0 | Só ideia: mesada ligada a tarefas de casa. |

O conteúdo veio de fontes oficiais, não do GitHub: Caderno de Educação Financeira do Banco Central, Matriz do Aprender Valor, Tesouro Direto, CVM, Lei 14.690/2023 (teto de juros do rotativo), Lei 14.790/2023 (apostas), Lei 15.270/2025 (isenção do imposto de renda até R$ 5 mil), tabela do INSS de 2026, FGC, Código de Defesa do Consumidor e Lei do Inquilinato.

## 6. Fontes

- Senai-SP Editora, sumário do livro *Metrologia*: https://www.senaispeditora.com.br/downloads/importacao-products/sumario/Metrologia.pdf
- IFSC (antigo CEFET/SC), apostila de metrologia: https://wiki.ifsc.edu.br/images/a/af/Apostila_metrologia.pdf
- ABNT, NBR 16752 e NBR 17006 (catálogo Target): https://www.normas.com.br/visualizar/abnt-nbr-nm/11569/abnt-nbr16752-desenho-tecnico-requisitos-para-apresentacao-em-folhas-de-desenho e https://www.normas.com.br/visualizar/abnt-nbr-nm/13263/abnt-nbr17006-desenho-tecnico-requisitos-para-representacao-dos-metodos-de-projecao
- USP e-Disciplinas, NBR 16861:2020 (linhas e escrita), indicada como norma vigente.
- Kolbe Academy, visão geral do currículo: https://www.kolbe.org/curriculum/overview
- Banco Central, Caderno de Educação Financeira: https://www.bcb.gov.br/pre/pef/port/caderno_cidadania_financeira.pdf
- Banco Central, Matriz de Competências do Aprender Valor: https://www.bcb.gov.br/content/config/aprendervalor/docs_aprender_valor/Matriz%20de%20Compet%C3%AAncias%20Completa.pdf
- CNBB, Documento 106, "O dízimo na comunidade de fé".

## Atualização após V125

- Matemática 13 a 15: 4 unidades, 16 lições, 160 perguntas e 3 projetos originais, preservando as faixas 6 a 12. Conteúdos selecionados: EF08MA01/02/06/07/08/12/13/20/21, EF09MA02/03/04/05/08/13/14/19, sem alegar cobertura integral. Referência: [BNCC, MEC, 8º/9º anos](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=315). 16 a 18 permanece em breve.

## Ampliação após V126

- Matemática 16 a 18: 4 unidades, 16 lições, 160 perguntas e 4 projetos originais. Habilidades selecionadas EM13MAT101/102/103/202/302/304/305/307/308/309/310/311/312/313/314/316/401/402/403/404/406/407/503/504. [Referência oficial do Ensino Médio (MEC)](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=538). Curso de Matemática agora abre todas as quatro faixas do plano; não é cobertura integral da BNCC.

## Latim — unidades 11–22 após V127

- Abrir no motor novo as 12 unidades existentes com revisão gramatical, distinguir textos litúrgicos e bíblicos, 60 lições/336 questões e 12 missões de leitura. O total passa a 22 unidades, 110 lições e 616 questões. As 10 iniciais e seus IDs foram preservados. Faixa de 15 a 18 fica para lote separado.

## Faixa avançada de Latim após V128

- 15–18: seis unidades de leitura, 30 lições, 150 perguntas originais, seis missões; 28 unidades, 140 lições e 766 questões no total das duas faixas. João, Magnificat, salmo, Credo, Pai-Nosso e Catecismo guiado por links. As 22 unidades básicas não foram alteradas; progresso e insígnias da nova faixa separados.

## Português — retorno por idade após V129

- 4 faixas, 4 unidades iniciais, 16 lições, 160 questões com explicações (quatro alternativas nas de múltipla escolha), 16 missões, 4 projetos. Mantém banco V54 e históricos no menu antigo; progresso novo em `portugues.perfis`. A nova trilha não é currículo integral e não importa resultados antigos automaticamente.
- 6–8: sílabas e palavras, sentidos, frases e pontuação, leitura e reconto; 9–12: classes, sujeito e predicado, concordância, gêneros; 13–15: sujeitos/predicados, frase/oração/período x proposição lógica, coordenação/subordinação, coesão e gêneros; 16–18: precisão sintática, argumentação, ethos/pathos/logos, produção textual e disputatio.
- Referências primárias e textos originais: [BNCC — anos iniciais, p. 99](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=101), [anos iniciais p. 117](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=119), [anos finais p. 189](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=191), [Ensino Médio p. 507](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=509), [Acordo Ortográfico, Decreto 6.583/2008](https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6583.htm), [Aristóteles, Retórica I.2, tradução de W. Rhys Roberts (1924)](https://classics.mit.edu/Aristotle/rhetoric.1.i.html). Habilidades selecionadas, não cobertura integral: EF01LP12/14, EF02LP04/08/09/10, EF03LP08/09, EF04LP05, EF05LP06, EF08LP06/08/14/15/16, EF09LP06/07 e EM13LP05/06/07/08/09.
- Próxima expansão de Português: ortografia e formação de palavras, flexão verbal e morfologia, redação com revisão por rubrica e leitura literária original ou em domínio público.

## Metrologia de 16 a 18 anos após V130

- Quatro unidades, 16 lições, 160 questões originais (respostas numéricas, quatro alternativas em múltipla escolha e V/F), 16 missões e 4 projetos: tolerâncias geométricas (forma, orientação, posição, batimento), textura superficial (Ra, Rz, indicação no desenho, comparação), calibração/verificação/ajuste/erro/correção, certificado, rastreabilidade, incerteza e regra de decisão, amostragem, cartas de controle, investigação causal e relatório. Total 12 unidades, 48 lições, 480 questões, 8 projetos, preservadas as duas faixas anteriores.
- Referências primárias: [ISO 1101:2017 (resumo oficial)](https://www.iso.org/standard/66777.html), [ISO 21920-1:2021](https://www.iso.org/standard/72196.html) e [ISO 21920-2:2021](https://www.iso.org/standard/72226.html) (resumos oficiais, não reprodução de normas), [Guia do fabricante Mitutoyo, parâmetros de perfil ISO 21920-2](https://www.mitutoyo.com/webfoo/wp-content/uploads/E11003-Quick-Guide.pdf#page=54), [SI/Inmetro](https://www.gov.br/inmetro/pt-br/assuntos/metrologia-cientifica/documentos-tecnicos-em-metrologia/si_versao_final.pdf), [VIM 2012/Inmetro](https://www.gov.br/inmetro/pt-br/assuntos/metrologia-cientifica/documentos-tecnicos-em-metrologia/vim_2012.pdf) §§ 2.16, 2.26, 2.39, 2.41, 2.44, 3.11; [GUM JCGM 100:2008, capítulos 5–6](https://www.bipm.org/en/doi/10.59161/JCGM100-2008E), [JCGM 106:2012, §§ 5 e 8](https://www.bipm.org/documents/20126/2071204/JCGM_106_2012_E.pdf/fe9537d2-e7d7-e146-5abb-2649c3450b25), [NIST e-Handbook, cartas de controle](https://itl.nist.gov/div898/handbook/pmc/section3/pmc31.htm) e [distinção dos limites](https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm).
- Limites: não são especificações industriais nem procedimentos de certificação, todos os dados e zonas são fictícios, nenhum teste com máquinas, corte ou instalação. Perfil discreto e amplitude pico-vale apenas modelos didáticos, não cálculo normativo de Rz; regra de aceitação integral de intervalo é uma escolha de aula, não regra universal. A combinação quadrática supõe contribuições independentes, aditivas e na unidade do resultado. Sem cópia de tabelas, gráficos ou símbolos protegidos. Materiais: papel, lápis, régua comum e calculadora opcional.

## Desenho técnico 16–18 após V131

- Quatro unidades, 16 lições, 160 questões originais (46 numéricas, 85 MC com quatro alternativas, 29 VF), 16 missões e 4 projetos: projeções e conjunto/detalhe, lista e balões, representação abstrata de elementos, conjunto tipo mancal em papel; tolerância dimensional, ajustes com intervalos fictícios, tolerância geométrica e textura; planta baixa, corte, fachada, mapa conceitual de pontos sem ligação elétrica; CAD paramétrico opcional, sólido geométrico, vistas e cotas e folha de estudo. Oito SVGs originais com descrição acessível e sem cópia de símbolos normativos. Total 12 unidades, 48 lições, 480 questões, 8 projetos.
- Fontes primárias: [ISO 128-1:2020](https://www.iso.org/standard/65296.html), [ISO 128-3:2022](https://www.iso.org/standard/83356.html), [ISO 5456-2:1996](https://www.iso.org/standard/11502.html), [ISO 129-1:2018](https://www.iso.org/standard/64007.html), [ISO 286-1:2010](https://www.iso.org/standard/45975.html), [ISO 1101:2017](https://www.iso.org/standard/66777.html), [ISO 21920-1:2021](https://www.iso.org/standard/72196.html) (resumos oficiais sem reprodução), [guia oficial Ibram de arquitetura, p. 53, referência à NBR 6492:2021](https://www.gov.br/museus/pt-br/centrais-de-conteudo/publicacoes/guias-e-manuais/guia-para-projetos-de-arquitetura-de-museus-2a-edicao.pdf#page=53), [ISO 216:2007](https://www.iso.org/standard/36631.html), [FreeCAD documentação oficial](https://www.freecad.org/docs/), [recursos](https://www.freecad.org/features/) e [tutorial oficial TechDraw](https://www.freecad.org/news/tutorial-getting-started-with-techdraw/). Guias e normas linkados na Área do pai.
- Limites explícitos: simulação em papel, não dimensionamento técnico. Mancal abstrato, sem cargas, torque, seleção de rolamentos ou fabricação; ajuste ISO sem reproduzir valores de tabelas, somente intervalos hipotéticos; planta sem estrutura, obra ou exigências normativas específicas; mapa conceitual com pontos L/S/P, sem conexão, circuito, tensão, corrente, proteção, fiação ou instalação. CAD opcional, não testado localmente; nenhuma peça gerada para fabricação ou impressora 3D, sem usinagem. Exercícios podem ser integralmente feitos em papel. As faixas anteriores mantêm os bancos e IDs, sem migração de dados.

## Ciências — retorno por idade após V132

- Quatro faixas de 6 a 18 anos, 4 unidades iniciais, 16 lições, 160 questões originais (113 MC com quatro alternativas, 32 VF, 15 numéricas), 16 missões e 4 projetos. 6–8 observação, materiais, plantas, dia/noite; 9–12 água, células, ecossistemas, Terra/Lua; 13–15 partículas, transformações, energia, genética/evolução biológica, clima; 16–18 investigação científica, conservação, genética/ecologia, distinção entre ciência empírica, filosofia e teologia católica. Sem alegar cobertura integral da BNCC; próximo lote amplia assuntos.
- Fontes: BNCC oficial MEC [anos iniciais p. 333](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=335), [p. 335](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=337), [anos finais p. 345](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=347), [Matriz MEC 2025 anos finais p. 34](https://avaliacaoaprendizagensanosfinais.mec.gov.br/resources/arquivos/MEC_2025-Matriz_Anos_Finais.pdf#page=34), [Ensino Médio p. 115](https://www.gov.br/mec/pt-br/cne/bncc_ensino_medio.pdf#page=115) e [p. 119](https://www.gov.br/mec/pt-br/cne/bncc_ensino_medio.pdf#page=119). Temas selecionados, entre outros EF01CI01/05/06, EF02CI01/02/06/07, EF05CI02, EF06CI05, EF08CI01/04/12/13, EF09CI01/02/08/09/10, EM13CNT101/105/301/302/303. Referências institucionais: [USGS ciclo da água](https://www.usgs.gov/water-science-school/o-ciclo-da-agua-water-cycle-portuguese), [NASA Terra](https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-earth-grades-k-4/), [NASA Lua](https://science.nasa.gov/moon/moon-phases/), [EPE ABCDEnergia](https://www.epe.gov.br/pt/abcdenergia) e [clima](https://www.epe.gov.br/pt/abcdenergia/clima-e-energia), [NIH genética](https://www.nigms.nih.gov/biobeat/2024/04/what-is-genetics), [NHGRI glossário](https://www.genome.gov/genetics-glossary), OpenStax Biology 2e [células](https://openstax.org/books/biology-2e/pages/4-1-studying-cells), [fluxo de energia](https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems), [populações](https://openstax.org/books/biology-2e/pages/19-1-population-evolution), OpenStax College Physics [conservação](https://openstax.org/books/college-physics/pages/7-introduction-to-work-energy-and-energy-resources). [Catecismo §159](https://www.vatican.va/archive/cathechism_po/index_new/p1s1c3_142-184_po.html), [§§283–284](https://www.vatican.va/content/dam/wss/archive/cathechism_po/index_new/p1s2c1_198-421_po.html) — valor da investigação e diferença das perguntas sobre fundamento/sentido. Sem conflito inventado ou confusão de método empírico com juízo ético/teológico. Todos os textos e as questões são originais; links para leitura.
- Segurança: somente observação e modelos em papel, com adulto; sem rede elétrica, fogo/calor, vidro, misturas químicas, cultivo de micróbios, ingestão de amostras, contato com organismos desconhecidos ou olhar direto ao Sol. Dados de exercícios por definição fictícios não demonstram fatos reais; resultados antigos permanecem no banco legado, progresso novo em ciencias.perfis. Próximo História/Geografia por faixa.

## História — retorno por idade após V133

- Quatro faixas 6–18, 4 unidades iniciais, 16 lições, 160 questões originais (124 MC com quatro opções, 31 VF, 5 numéricas), 16 missões e 4 projetos. 6–8: tempo, memória, objetos, relatos, comunidade, patrimônio; 9–12: Mesopotâmia, Egito, Grécia, Roma, cristianismo antigo e mosteiros; 13–15: povos originários, chegada portuguesa, colonização, trabalho escravizado e resistência, Independência, Império, abolição/República; 16–18: crítica de fontes, constituições 1824/1891/1988, direitos/redemocratização, fato histórico e tradição de fé. Não cobertura integral de currículo; outros temas e regiões são próximos lotes. Banco e histórico legado mantidos; novo progresso em historia.perfis, sem conversão automática.
- BNCC/MEC [anos iniciais p. 407](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=409), [p. 409](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=411), [anos finais p. 421](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=423), [p. 425](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=427), [Ensino Médio p. 134](https://www.gov.br/mec/pt-br/cne/bncc_ensino_medio.pdf#page=134). Habilidades selecionadas EF01HI01/04/06, EF02HI01/04/06/10, EF06HI02/07/10/16, EF08HI11/12/13/14, EM13CHS101/103/104/106/601/602/603.
- Acervos e fontes diretas acessíveis na Área do pai (links apenas, sem reproduzir material protegido): Iphan patrimônio material e imaterial; Arquivo Nacional acervo, resistência e legislação abolicionista; Met Museu catálogo cuneiforme 327384 e cronologias Grécia/Roma; British Museum guia Pedra de Roseta EA24, 196 a.C.; Tucídides II.37, edição e tradução histórica Richard Crawley mostrada pela coleção Perseus (não se reproduz texto); documentos eclesiais Vatican Niceia 325/381 e audiência Bento XVI São Bento 2008 (fonte interpretativa contemporânea); Library of Congress acervos monásticos; IBGE Brasil Indígena e Funai Awapô; Museu da Língua Portuguesa fac-símile Caminha 1500, acervo original Torre do Tombo; BN Digital Independência; Planalto Constituição 1824, Lei 3.353/1888 e texto original Constituição 1988; Senado Decreto 1/1889, Constituição 1891, história constitucional; ONU Declaração Universal de 1948. Leituras e questões próprias, sem transcrição indevida.
- Critérios: separar fato documentado, contexto, perspectiva, inferência e tradição de fé; autor/data/finalidade/acervo; não tomar documento oficial como prova automática de cumprimento. Respeitar povos originários e resistências, evitar atribuir atos históricos a todos de uma religião. A história constitucional tem finalidade histórica e não orientação jurídica. Missões com fontes públicas ou simuladas, sem expor dados pessoais/familiares. Próximo: Geografia por idade.

## Geografia — retorno por idade após V134

- Quatro faixas 6–18, 4 unidades iniciais, 16 lições, 160 questões originais (109 MC, 32 VF, 19 numéricas), 16 missões, 4 projetos e seis esquemas SVG próprios. 6–8: lugar/paisagem, orientação/croqui, campo/cidade; 9–12: Brasil/SC/Florianópolis, grade e escala, bacias e biomas; 13–15: coordenadas, densidade e migração, território/redes, clima e urbanização; 16–18: projeções, escala, indicadores, mobilidade e REGIC, hidrografia e risco. Não cobertura integral; progressão nova em geografia.perfis, legado mantido sem migração automática.
- Referências diretas na Área do pai: BNCC/MEC [anos iniciais](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=373), [anos finais](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=387), [Ensino Médio](https://www.gov.br/mec/pt-br/cne/bncc_ensino_medio.pdf#page=134); IBGE Educa Atlas Escolar, cartografia/mapas, projeções, divisão territorial, biomas, Censo, anamorfose e REGIC, dados SC e Florianópolis; ANA regiões hidrográficas, Atlântico Sul e Uruguai; INMET normais climatológicas; Cemaden Educação. Exemplos, esquemas e exercícios próprios, sem copiar mapas protegidos.
- Segurança e privacidade: somente dados simulados ou públicos, croquis fictícios, sem endereços ou rotas pessoais; não visitar área de risco; mapa escolar não é alerta real nem navegação. Distinguir períodos, métodos, ausência de dados, escalas e limitações. Próximos lotes: lógica/retórica, aprofundamento regional e clima.

## Lógica e Dialética — Trivium após V135

- Faixas 13–15 e 16–18, 2 unidades, 8 lições, 80 questões originais, 8 missões e 2 projetos. 13–15: termos/proposições, premissas/conclusão, A/E/I/O, silogismo, contraexemplo, falácias; 16–18: conectivos, tabelas-verdade, regras de inferência, quantificadores, evidência e disputatio. Distinções explícitas: verdade de proposição versus validade de inferência; solidez exige as duas; universais sem importação existencial na interpretação quantificada moderna, disjunção inclusiva; condicional material não implica causalidade.
- Fontes diretas: Aristóteles, [Da interpretação](https://classics.mit.edu/Aristotle/interpretation.1.1.html) (tr. E. M. Edghill), [Analíticos Anteriores I](https://classics.mit.edu/Aristotle/prior.1.i.html) (tr. A. J. Jenkinson) e [Refutações sofísticas](https://classics.mit.edu/Aristotle/sophist_refut.1.1.html) (tr. W. A. Pickard-Cambridge); [forall x: Calgary, Open Logic Project](https://forallx.openlogicproject.org/html/) e [regras básicas](https://forallx.openlogicproject.org/bookml/Ch17.html), CC BY 4.0; [BNCC EM13CHS103](https://www.gov.br/mec/pt-br/cne/bncc_ensino_medio.pdf#page=134) e [Catecismo §§2464–2478](https://www.vatican.va/archive/cathechism_po/index_new/p3s2cap2_2196-2557_po.html). Questões e atividades próprias; referências por links, sem copiar material protegido. Crítica de argumentos, honestidade e dignidade do interlocutor; não confundir ensino formal com assentimento de fé. Banco legado de Dialética intacto, progresso novo em logica.perfis. Retórica como trilha separada, próxima.

## Retórica — Trivium após V136

- Faixa 16–18 conforme plano: duas unidades, 8 lições, 80 questões originais (64 MC, 16 V/F), 8 missões e 2 projetos. Gêneros deliberativo, judicial e epidítico (classificação histórica, não exaustiva); ethos/pathos/logos; invenção, disposição, elocução, memória e pronunciação; fato/valor/proposta, evidência e limites; figuras de linguagem, refutação caridosa, voz e escuta, discurso completo. Rubrica 0–2 para precisão, estrutura, evidência, caridade e expressão (máximo 10).
- Fontes diretas: [Aristóteles Retórica I](https://classics.mit.edu/Aristotle/rhetoric.1.i.html) e [III](https://classics.mit.edu/Aristotle/rhetoric.3.iii.html), tradução W. Rhys Roberts (1924); [Quintiliano Institutio oratoria III.3.15](https://beta.perseus.tufts.edu/urn%3Acts%3AlatinLit%3Aphi1002.phi001.perseus-eng2/section%3A3.3.15/); [Santo Agostinho De doctrina christiana IV (latim)](https://www.augustinus.it/latino/dottrina_cristiana/dottrina_cristiana_4_libro.htm) e tradução espanhola para consulta; [Catecismo §§2464–2489](https://www.vatican.va/archive/cathechism_po/index_new/p3s2cap2_2196-2557_po.html), [Compêndio](https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_po.html), [BNCC EM13LP05–07](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=509) e [EM13CHS103](https://www.gov.br/mec/pt-br/cne/bncc_ensino_medio.pdf#page=134). Textos e casos próprios, fontes por link, não reproduzidas.
- Persuasão não prova verdade; credibilidade e emoção não substituem evidência; distinguir dados fictícios de reais, respeito a opiniões e privacidade. Simulação em papel/treino presencial sem necessidade de gravação, publicação ou dados pessoais. Retórica separada de Lógica, progresso em retorica.perfis e banco legado intacto; não currículo integral.

## Filosofia e Tomismo — após V137

- Faixa 16–18 conforme plano: 2 unidades, 8 lições, 80 questões originais (64 MC, 16 V/F), 8 missões e 2 projetos. Filosofia/teologia/ciência empírica: métodos distintos e diálogo; ser, essência e esse; ato e potência; quatro causas; cinco vias (metafísicas, não experimentos ou demonstração dos dogmas); virtudes cardeais/teologais; lei natural, eterna, humana e divina e bem comum; leitura de questão escolástica/disputatio, com rubrica de 0–2 em clareza, premissas, inferência, objeções e limites.
- Fontes primárias por links: [Aristóteles Metafísica IX](https://classics.mit.edu/Aristotle/metaphysics.9.ix.html), [Física II](https://classics.mit.edu/Aristotle/physics.2.ii.html), [Ética a Nicômaco II](https://classics.mit.edu/Aristotle/nicomachaen.2.ii.html); [Tomás De ente et essentia](https://www.corpusthomisticum.org/oee.html), [Suma I q.1](https://www.corpusthomisticum.org/sth1001.html), [q.2](https://www.corpusthomisticum.org/sth1002.html), [q.3–14](https://www.corpusthomisticum.org/sth1003.html), [tradução histórica de q.2](https://www.newadvent.org/summa/1002.htm), [I-II q.55–70](https://www.corpusthomisticum.org/sth2055.html), [q.90–92](https://www.corpusthomisticum.org/sth2090.html), [q.93](https://www.corpusthomisticum.org/sth2093.html), [q.94](https://www.corpusthomisticum.org/sth2094.html), [q.95–97](https://www.corpusthomisticum.org/sth2095.html); [Fides et ratio](https://www.vatican.va/content/john-paul-ii/pt/encyclicals/documents/hf_jp-ii_enc_14091998_fides-et-ratio.html), [Catecismo 1699–1876](https://www.vatican.va/archive/cathechism_po/index_new/p3s1cap1_1699-1876_po.html), [BNCC EM13CHS103](https://www.gov.br/mec/pt-br/cne/bncc_ensino_medio.pdf#page=134).
- Atividades introdutórias próprias, sem transcrição indevida, com casos fictícios, respeito a pessoas e crenças e distinção da tese do autor, doutrina católica e hipótese empírica. Não substituir aconselhamento profissional nem julgar a pessoa real. Banco anterior intacto; progresso em filosofia.perfis. Não currículo integral de filosofia.

## Artes — retorno por idade após V138

- 4 faixas, 4 unidades, 16 lições, 160 questões próprias (128 MC, 32 V/F), 16 missões, 4 projetos, 6 SVGs didáticos próprios. 6–8: linhas, formas, cor/textura, pulso e símbolos; 9–12: composição, timbre/duração, pintura/escultura/arquitetura e patrimônio do Brasil; 13–15: perspectiva, arte medieval/Renascimento, teoria de notação e teatro; 16–18: Barroco e patrimônio, canto litúrgico histórico, monodia/polifonia, intervalos e tríades isoladas, curadoria e direitos. Trilha inicial, não cobertura integral; dança, outras matrizes artísticas e ampliação histórica são próximas lacunas.
- Fontes: BNCC [EF15AR02/04](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=203), [EF15AR14/15/16/25](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=205), [EF69AR16/20/22/26/27](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=211), [EM13LGG601–604](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=498); Open Music Theory [tríades](https://viva.pressbooks.pub/openmusictheory/chapter/triads/) e [pauta/claves](https://viva.pressbooks.pub/openmusictheory/chapter/notation-of-notes-clefs-and-ledger-lines/); NGA Giotto Madonna and Child (mídia em domínio público), Met Fra Angelico e vitrais, Iphan/Funarte patrimônio mineiro, Library of Congress [Antiphonarium](https://www.loc.gov/item/2010560509/) e [Breviarium](https://www.loc.gov/item/2010560405/) da coleção medieval de cantos em domínio público, exposição Rome Reborn, Vaticano Sacrosanctum Concilium §§112–116/122–130 e discurso de São João Paulo II de 2001 sobre música sacra. Links diretos, sem reproduzir obras/partituras, gravações ou imagens de terceiros.
- Segurança: papel, lápis, régua, contagem silenciosa e palmas suaves, sem eletricidade, vidro, lâminas, fogo, solventes ou volume alto; sem gravar/publicar pessoas. Harmonia restrita a acordes isolados didáticos e cálculo de oitava, sem progressão, melodia ou cópia musical. Direitos da obra, imagem, edição e gravação distintos; metadados e citação de fonte. Banco anterior intacto e progresso em artes.perfis.
