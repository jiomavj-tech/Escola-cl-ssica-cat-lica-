/* As variações específicas do Faísca 6–8 não devem vazar para os geradores de outros cursos. */
const VARIACOES=[
  [
    "function bip(ok){if(!somOn||P_()?.curso===\"eletrica-6-8\")return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const now=actx.currentTime;(ok?[660,880]:[300,220]).forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=f;o.type=ok?\"triangle\":\"sawtooth\";g.gain.setValueAtTime(.0001,now+i*.12);g.gain.exponentialRampToValueAtTime(ok?.2:.08,now+i*.12+.02);g.gain.exponentialRampToValueAtTime(.0001,now+i*.12+.18);o.connect(g).connect(actx.destination);o.start(now+i*.12);o.stop(now+i*.12+.2)})}catch(e){}}",
    "function bip(ok){if(!somOn)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const now=actx.currentTime;(ok?[660,880]:[300,220]).forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=f;o.type=ok?\"triangle\":\"sawtooth\";g.gain.setValueAtTime(.0001,now+i*.12);g.gain.exponentialRampToValueAtTime(ok?.2:.08,now+i*.12+.02);g.gain.exponentialRampToValueAtTime(.0001,now+i*.12+.18);o.connect(g).connect(actx.destination);o.start(now+i*.12);o.stop(now+i*.12+.2)})}catch(e){}}"
  ],
  [
    "  ss.cancel();const v=melhorVoz(lang);const u=new SpeechSynthesisUtterance(txt);u.lang=v?.lang||lang;if(v)u.voice=v;u.rate=(+LS.get(\"voz.vel\")||1)*(lang===\"pt-BR\"?.95:.85);if(P_()?.curso===\"eletrica-6-8\")u.volume=.25;ss.speak(u)}",
    "  ss.cancel();const v=melhorVoz(lang);const u=new SpeechSynthesisUtterance(txt);u.lang=v?.lang||lang;if(v)u.voice=v;u.rate=(+LS.get(\"voz.vel\")||1)*(lang===\"pt-BR\"?.95:.85);ss.speak(u)}"
  ],
  [
    "  return `<section class=\"sec\"><h2>Missões com o pai</h2><p class=\"lead\">${[\"eletrica-6-8\",\"eletrica-9-12\",\"eletrica-13-15\",\"eletrica-16-18\"].includes(p.curso)?\"Só papel ou simulação com adulto. Nenhuma bancada física.\":\"Mão na massa, sempre com o pai do lado.\"} Depois de fazer, peça para ele confirmar com o código. Missão vale ${XP.missao} XP; missão de chefão vale ${XP.chefao} XP.</p>",
    "  return `<section class=\"sec\"><h2>Missões com o pai</h2><p class=\"lead\">Mão na massa, sempre com o pai do lado. Depois de fazer, peça para ele confirmar com o código. Missão vale ${XP.missao} XP; missão de chefão vale ${XP.chefao} XP.</p>"
  ],
  [
    "  <div class=\"card\"><h3>Simulador de circuitos</h3><p>${[\"eletrica-6-8\",\"eletrica-9-12\",\"eletrica-13-15\",\"eletrica-16-18\"].includes(p.curso)?\"Simule somente na tela com adulto; não monte na bancada.\":\"Monte pilha, fio e lâmpada na tela antes de montar na bancada.\"} Grátis e em português.</p><a href=\"${PHET}\" target=\"_blank\" rel=\"noopener\">Abrir o PhET: Kit para Montar Circuito DC</a></div></section>`}",
    "  <div class=\"card\"><h3>Simulador de circuitos</h3><p>Monte pilha, fio e lâmpada na tela antes de montar na bancada. Grátis e em português.</p><a href=\"${PHET}\" target=\"_blank\" rel=\"noopener\">Abrir o PhET: Kit para Montar Circuito DC</a></div></section>`}"
  ],
  [
    "  <div class=\"row\"><button class=\"btn ghost\" data-a=\"trocaPin\">Trocar código</button>${p.curso===\"eletrica-6-8\"?`<span class=\"note\">Bipes desativados nesta faixa.</span>`:`<button class=\"btn ghost\" data-a=\"som\">${somOn?\"Desligar som\":\"Ligar som\"}</button>`}<button class=\"btn red\" data-a=\"zerar\">Apagar progresso</button></div></div>",
    "  <div class=\"row\"><button class=\"btn ghost\" data-a=\"trocaPin\">Trocar código</button><button class=\"btn ghost\" data-a=\"som\">${somOn?\"Desligar som\":\"Ligar som\"}</button><button class=\"btn red\" data-a=\"zerar\">Apagar progresso</button></div></div>"
  ],
  [
    "function formPerfil(){dialog(`<h3>Novo aluno</h3><form id=\"fP\"><label for=\"pNome\"><b>Nome</b></label><input id=\"pNome\" class=\"wide\" maxlength=\"24\" required style=\"margin:6px 0 12px\"><label for=\"pCurso\"><b>Faixa de idade</b></label><select id=\"pCurso\" class=\"wide\" style=\"margin:6px 0 16px\">${Object.entries(CURSOS).map(([k,c])=>`<option value=\"${k}\" ${c.soon?\"disabled\":\"\"} ${k===faixaPedida?\"selected\":\"\"}>${esc(c.faixa)}${c.soon?\" (em breve)\":\"\"}</option>`).join(\"\")}</select><div class=\"row\"><button type=\"button\" class=\"btn ghost\" data-a=\"fechaDlg\" style=\"flex:1\">Cancelar</button><button class=\"btn\" style=\"flex:1\">Criar</button></div></form>`);",
    "function formPerfil(){dialog(`<h3>Novo aluno</h3><form id=\"fP\"><label for=\"pNome\"><b>Nome</b></label><input id=\"pNome\" class=\"wide\" maxlength=\"24\" required style=\"margin:6px 0 12px\"><label for=\"pCurso\"><b>Faixa de idade</b></label><select id=\"pCurso\" class=\"wide\" style=\"margin:6px 0 16px\">${Object.entries(CURSOS).map(([k,c])=>`<option value=\"${k}\" ${c.soon?\"disabled\":\"\"} ${k===\"eletrica-9-12\"?\"selected\":\"\"}>${esc(c.faixa)}${c.soon?\" (em breve)\":\"\"}</option>`).join(\"\")}</select><div class=\"row\"><button type=\"button\" class=\"btn ghost\" data-a=\"fechaDlg\" style=\"flex:1\">Cancelar</button><button class=\"btn\" style=\"flex:1\">Criar</button></div></form>`);"
  ],
  [
    "  <label for=\"nCurso\"><b>Faixa de idade</b></label><select id=\"nCurso\" class=\"wide\" style=\"margin:6px 0 18px\">${Object.entries(CURSOS).map(([k,c])=>`<option value=\"${k}\" ${c.soon?\"disabled\":\"\"} ${k===faixaPedida?\"selected\":\"\"}>${esc(c.faixa)}${c.soon?\" (em breve)\":\"\"}</option>`).join(\"\")}</select>",
    "  <label for=\"nCurso\"><b>Faixa de idade</b></label><select id=\"nCurso\" class=\"wide\" style=\"margin:6px 0 18px\">${Object.entries(CURSOS).map(([k,c])=>`<option value=\"${k}\" ${c.soon?\"disabled\":\"\"} ${k===\"eletrica-9-12\"?\"selected\":\"\"}>${esc(c.faixa)}${c.soon?\" (em breve)\":\"\"}</option>`).join(\"\")}</select>"
  ],
  [
    "  if(P_()?.curso!==\"eletrica-6-8\"&&window.claude?.use&&lang===\"pt-BR\"){try{tts=tts||await claude.use(\"tts\");if(tts){await tts.speak(txt,{language:lang});return}}catch(e){if(e?.code===\"not_granted\"){btn.hidden=true;return}}}",
    "  if(window.claude?.use&&lang===\"pt-BR\"){try{tts=tts||await claude.use(\"tts\");if(tts){await tts.speak(txt,{language:lang});return}}catch(e){if(e?.code===\"not_granted\"){btn.hidden=true;return}}}"
  ],
  [
    "    ${l.fig?l.fig:l.u.n===2?circuito(\"on\",\"Circuito fechado: pilha, fios e lâmpada acesa\"):`<div style=\"color:${l.u.cor};display:grid;place-items:center\">${hexBadge(l.u.cor,\"atom\",120)}</div>`}",
    "    ${l.u.n===2?circuito(\"on\",\"Circuito fechado: pilha, fios e lâmpada acesa\"):`<div style=\"color:${l.u.cor};display:grid;place-items:center\">${hexBadge(l.u.cor,\"atom\",120)}</div>`}"
  ],
  [
    "const faixaPedida=(()=>{const k=\"eletrica-\"+new URLSearchParams(location.search).get(\"faixa\");return Object.hasOwn(CURSOS,k)?k:\"eletrica-9-12\"})();\n",
    ""
  ],
  [
    "${p.curso===\"eletrica-6-8\"?`  <div class=\"card\"><h3>Regras da faixa 6–8</h3><ul class=\"clean\"><li>Todas as missões são feitas em papel ou simulação digital opcional acompanhada por adulto. Não montar circuitos reais.</li><li>Não usar rede 127/220 V, tomadas, fios, pilhas soltas, pilhas botão, ímãs reais, peças pequenas, ferramentas, hélices ou luz piscante.</li><li>Não abrir aparelhos. Fio solto: afaste-se e chame adulto; rede é trabalho de eletricista habilitado.</li><li>Sem som alto nem luz forte. A narração voluntária deve ficar em volume confortável, com adulto supervisionando. Em caso de desconforto, interromper. Bipes automáticos desativados nesta faixa.</li><li>Suspeita de ingestão de ímã ou pilha botão: avisar adulto imediatamente e buscar serviço de emergência, mesmo sem sintomas.</li></ul></div>\n  <div class=\"card\"><h3>Referências 6–8</h3><p class=\"note\">Material: apenas papel e lápis; links opcionais com responsável. Não há montagem física, reprodução sonora nem luz piscante.</p><ul class=\"clean\"><li><a href=\"https://phet.colorado.edu/pt_BR/simulations/magnet-and-compass\" target=\"_blank\" rel=\"noopener\">PhET — Ímã e Bússola</a></li><li><a href=\"https://openstax.org/books/college-physics/pages/22-1-magnets\" target=\"_blank\" rel=\"noopener\">OpenStax — Ímãs, §22.1</a></li><li><a href=\"https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=339\" target=\"_blank\" rel=\"noopener\">BNCC — EF03CI01–03, som e luz</a></li><li><a href=\"https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Magnets\" target=\"_blank\" rel=\"noopener\">CPSC — risco de ingestão de ímãs</a></li><li><a href=\"https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Button-Cell-Coin-Battery-Information-Center\" target=\"_blank\" rel=\"noopener\">CPSC — segurança de pilhas botão</a></li><li><a href=\"https://saude.sc.gov.br/index.php/pt/component/content/article/presentes-de-natal-cuidados-na-escolha-dos-brinquedos-ajudam-a-prevenir-acidentes-com-criancas?Itemid=101&amp;catid=139\" target=\"_blank\" rel=\"noopener\">SES/SC — segurança infantil com brinquedos</a></li><li><a href=\"https://www.who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss-safe-listening\" target=\"_blank\" rel=\"noopener\">OMS — escuta segura</a></li></ul></div>\n`:p.curso===\"eletrica-9-12\"?`<div class=\"card\"><h3>Regras da faixa 9–12</h3><p>As 32 missões de unidades 1–8 e 16 projetos são exclusivamente em papel ou simulação digital acompanhada. Todos os cenários de perguntas são imaginários; não testar fisicamente. Não usar rede ou fontes elétricas, pilhas soltas, água com eletricidade, ferramentas, ímãs, peças pequenas, motores, hélices, solda ou instalações. Não fazer testes no corpo ou em outras pessoas. Em caso de acidente, manter distância e avisar adulto para buscar ajuda. Nenhum selo ou diploma é habilitação profissional.</p><ul class=\"clean\"><li><a href=\"https://phet.colorado.edu/pt_BR/simulations/circuit-construction-kit-dc/about\" target=\"_blank\" rel=\"noopener\">PhET — Kit para Montar Circuito DC</a></li><li><a href=\"https://saude.sc.gov.br/index.php/pt/component/content/article/presentes-de-natal-cuidados-na-escolha-dos-brinquedos-ajudam-a-prevenir-acidentes-com-criancas?Itemid=101&catid=139\" target=\"_blank\" rel=\"noopener\">SES/SC — prevenção de acidentes infantis</a></li><li><a href=\"https://www.gov.br/aneel/pt-br/assuntos/geracao-distribuida\" target=\"_blank\" rel=\"noopener\">ANEEL — geração distribuída e compensação</a></li><li><a href=\"https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/norma-regulamentadora-no-12-nr-12\" target=\"_blank\" rel=\"noopener\">MTE — NR-12, proteção de máquinas</a></li></ul></div>`:p.curso===\"eletrica-13-15\"?`<div class=\"card\"><h3>Regras da faixa 13–15</h3><p>As 16 missões de unidades 1–4 são somente papel ou simulação digital acompanhada, sem equipamento conectado. Todos os dados são fictícios ou leituras teóricas; nenhum teste corporal, curto, ligação, fonte, bateria, motor, solda, quadro, instalação, sistema fotovoltaico ou acesso a telhado. A unidade F220 também é exclusivamente teórica. Nenhuma conquista constitui certificação, treinamento ou autorização de trabalho.</p><ul class=\"clean\"><li><a href=\"https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits\" target=\"_blank\" rel=\"noopener\">OpenStax — Lei de Ohm, §20.2</a></li><li><a href=\"https://phet.colorado.edu/pt_BR/simulations/circuit-construction-kit-dc/about\" target=\"_blank\" rel=\"noopener\">PhET — Kit DC</a></li><li><a href=\"https://www.energy.gov/cmei/systems/solar-photovoltaic-cell-basics\" target=\"_blank\" rel=\"noopener\">DOE — células fotovoltaicas</a></li><li><a href=\"https://www.energy.gov/cmei/systems/solar-photovoltaic-performance-and-efficiency-basics\" target=\"_blank\" rel=\"noopener\">DOE — desempenho fotovoltaico</a></li><li><a href=\"https://www.gov.br/aneel/pt-br/assuntos/geracao-distribuida\" target=\"_blank\" rel=\"noopener\">ANEEL — geração distribuída</a></li><li><a href=\"https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/norma-regulamentadora-no-12-nr-12\" target=\"_blank\" rel=\"noopener\">MTE — NR-12</a></li></ul></div>`:p.curso===\"eletrica-16-18\"?`<div class=\"card\"><h3>Regras da faixa 16–18</h3><p>Unidades 1–3: 12 missões de teoria e cálculos idealizados, exclusivamente papel ou simulação sem equipamento. Unidade 4 (CLP) e Fase 220 seguem regras exclusivamente teóricas, descritas acima. Não abrir ou acessar quadros, redes, fontes, baterias, módulos solares, telhados, relés, motores ou máquinas; não selecionar proteções, dimensionar strings, montar, medir, testar ou energizar equipamentos. Exemplos não são projeto, manual de instalação, capacitação NR-10/NR-12 ou certificação de segurança. Instalações reais requerem profissional qualificado e avaliação técnica com normas aplicáveis.</p><ul class=\"clean\"><li><a href=\"https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits\" target=\"_blank\" rel=\"noopener\">OpenStax — Lei de Ohm</a></li><li><a href=\"https://www.abntcatalogo.com.br/default.aspx?O=3\" target=\"_blank\" rel=\"noopener\">ABNT — catálogo oficial de normas</a> (consulta à edição aplicável, sem cópia)</li><li><a href=\"https://www.energy.gov/cmei/systems/solar-photovoltaic-performance-and-efficiency-basics\" target=\"_blank\" rel=\"noopener\">DOE — desempenho fotovoltaico</a></li><li><a href=\"https://www.gov.br/aneel/pt-br/assuntos/geracao-distribuida\" target=\"_blank\" rel=\"noopener\">ANEEL — geração distribuída</a></li><li><a href=\"https://planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14300.htm\" target=\"_blank\" rel=\"noopener\">Planalto — Lei 14.300/2022</a></li></ul></div>`:`  <div class=\"card\"><h3>Regras fixas de segurança</h3><ul class=\"clean\">\n  <li>Nada ligado à rede 127/220 V: tomada, extensão, carregador aberto.</li>\n  <li>Unidades 1 a 5: pilhas AA alcalinas (até 4 em série, 6 V) e bateria 9 V alcalina.</li>\n  <li>Nunca ligar os dois polos da pilha direto com um fio (curto-circuito).</li>\n  <li>LED sempre com resistor em série: 100 Ω com 3 V, 150 Ω com 4,5 V, 470 Ω com 9 V.</li>\n  <li>Nada de bateria de lítio ou de celular. Pilha com vazamento não se toca com a mão.</li>\n  <li>Unidade 6 (12/24 V): fonte com limite de corrente (0,5 A para sinaleiro e relé, 1 A para fita LED) ou fusível de 1 A na saída; borneira CA coberta; só o pai mexe no lado da rede.</li>\n  <li>No fim da missão, tirar as pilhas ou desligar a fonte.</li></ul>\n  <p class=\"note\">Base: NBR 5410:2004, 5.1.2.5 (SELV e PELV até 50 V CA ou 120 V CC sem ondulação, p. 46), e IEC 62115 (brinquedos elétricos, até 24 V).</p></div>\n  <div class=\"card\"><h3>Notas para o pai</h3>${comConteudo(p).filter(l=>l.pai).map(l=>`<p><b>${l.id}:</b> ${esc(l.pai)}</p>`).join(\"\")}\n  <p class=\"note\">Material das Unidades 1 e 2: 8 pilhas AA, suportes de 2 e 4 pilhas, 10 garras jacaré, protoboard, 3 lâmpadas 3 V com soquete E10, LEDs 5 mm (vermelho, verde, azul, branco), resistores 100 Ω e 150 Ω, tachinhas, clipes, papelão, rolo de papel-toalha, 2 balões, garrafa PET.</p></div>\n`}\n",
    "  <div class=\"card\"><h3>Regras fixas de segurança</h3><ul class=\"clean\">\n  <li>Nada ligado à rede 127/220 V: tomada, extensão, carregador aberto.</li>\n  <li>Unidades 1 a 5: pilhas AA alcalinas (até 4 em série, 6 V) e bateria 9 V alcalina.</li>\n  <li>Nunca ligar os dois polos da pilha direto com um fio (curto-circuito).</li>\n  <li>LED sempre com resistor em série: 100 Ω com 3 V, 150 Ω com 4,5 V, 470 Ω com 9 V.</li>\n  <li>Nada de bateria de lítio ou de celular. Pilha com vazamento não se toca com a mão.</li>\n  <li>Unidade 6 (12/24 V): fonte com limite de corrente (0,5 A para sinaleiro e relé, 1 A para fita LED) ou fusível de 1 A na saída; borneira CA coberta; só o pai mexe no lado da rede.</li>\n  <li>No fim da missão, tirar as pilhas ou desligar a fonte.</li></ul>\n  <p class=\"note\">Base: NBR 5410:2004, 5.1.2.5 (SELV e PELV até 50 V CA ou 120 V CC sem ondulação, p. 46), e IEC 62115 (brinquedos elétricos, até 24 V).</p></div>\n  <div class=\"card\"><h3>Notas para o pai</h3>${comConteudo(p).filter(l=>l.pai).map(l=>`<p><b>${l.id}:</b> ${esc(l.pai)}</p>`).join(\"\")}\n  <p class=\"note\">Material das Unidades 1 e 2: 8 pilhas AA, suportes de 2 e 4 pilhas, 10 garras jacaré, protoboard, 3 lâmpadas 3 V com soquete E10, LEDs 5 mm (vermelho, verde, azul, branco), resistores 100 Ω e 150 Ω, tachinhas, clipes, papelão, rolo de papel-toalha, 2 balões, garrafa PET.</p></div>\n"
  ],
  [
    "${p.curso===\"eletrica-16-18\"?`<div class=\"card\"><h3>Automação e CLP: somente simulação</h3><p class=\"note\">Unidade 4: exemplo de lógica virtual, assim como as demais atividades desta faixa. Apenas papel ou simulação sem equipamento. Não conectar CLP, sensores, relés, motores, máquinas ou qualquer tensão. O exercício não substitui dispositivos de segurança, análise de riscos ou projeto profissional.</p><ul class=\"clean\"><li><a href=\"https://webstore.iec.ch/en/publication/68533\" target=\"_blank\" rel=\"noopener\">IEC 61131-3:2025 — descrição pública das linguagens</a></li><li><a href=\"https://content.helpme-codesys.com/en/CODESYS%20LD%20FBD/_cds_ld_element_contact.html\" target=\"_blank\" rel=\"noopener\">CODESYS — contatos LD</a></li><li><a href=\"https://content.helpme-codesys.com/en/libs/Standard/3.5.22.0/Timer/TON.html\" target=\"_blank\" rel=\"noopener\">CODESYS — TON</a></li><li><a href=\"https://content.helpme-codesys.com/en/libs/Standard/3.5.22.0/Counter/CTU.html\" target=\"_blank\" rel=\"noopener\">CODESYS — CTU</a></li><li><a href=\"https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/norma-regulamentadora-no-12-nr-12/\" target=\"_blank\" rel=\"noopener\">MTE — NR-12, segurança em máquinas</a></li></ul><p class=\"note\">Links para consulta teórica pelo responsável; não seguir tutoriais de instalação, não executar programas em equipamento.</p></div>`:\"\"}\n",
    ""
  ],
  [
    "Fase 220: relatório teórico de riscos confirmado pelo responsável (sem instalação)",
    "Fase 220: tomada na tábua com cores certas e continuidade sem curto, confirmada pelo pai"
  ],
  [
    "Segurança elétrica: só papel ou simulação, sem instalação",
    "Rede elétrica, sempre desligada e com o pai"
  ],
  [
    "Trancada: responsável libera somente o estudo teórico",
    "Trancada: só o pai libera, quando o aluno estiver pronto"
  ],
  [
    "<b>Fase 220 (segurança e teoria)</b>",
    "<b>Fase 220 (rede elétrica)</b>"
  ],
  [
    "Somente teoria e papel; nenhuma montagem ou energização.",
    "Toda prática é desligada; quem energiza é o pai."
  ],
  [
    "Trancada. Libere quando ${esc(p.nome)} estiver pronto apenas para o estudo teórico. Não é autorização para trabalho.",
    "Trancada. Libere só quando ${esc(p.nome)} estiver pronto: teoria primeiro, prática sempre desligada e com você."
  ],
  [
    "Você confirma que a unidade é só teoria e papel, sem abrir quadro, montar, medir ou energizar instalações. Serviços reais são de profissionais autorizados.",
    "Você confirma que vai supervisionar toda prática, sempre com o circuito desligado, travado e testado, e que só você energiza."
  ],
  [
    "${p.curso!==\"eletrica-6-8\"?`<div class=\"card\"><h3>Fase 220: segurança e teoria</h3><p>As quatro lições da Fase 220 são exclusivamente em papel ou simulação, inclusive quando o responsável já liberou a fase em versões anteriores. Não abrir quadros, testar fios, montar tomadas nem energizar equipamentos nesta unidade. O selo Tomada Segura é apenas uma conquista didática, não certificação, capacitação ou autorização profissional.</p><ul class=\"clean\"><li><a href=\"https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/norma-regulamentadora-no-10-nr-10\" target=\"_blank\" rel=\"noopener\">MTE — NR-10 (vigente e transição de 2027)</a></li><li><a href=\"https://www.gov.br/inmetro/pt-br/acesso-a-informacao/perguntas-frequentes/avaliacao-da-conformidade/plugues-e-tomadas/o-que-sao-plugues-e-tomadas-padronizados\" target=\"_blank\" rel=\"noopener\">Inmetro — padrão brasileiro de plugues e tomadas</a></li></ul></div>`:\"\"}\n",
    ""
  ],
  [
    "${[\"eletrica-6-8\",\"eletrica-9-12\",\"eletrica-13-15\",\"eletrica-16-18\"].includes(p.curso)?\"Opcional, só na tela com adulto:\":\"Antes da bancada, dá para testar no\"} <a",
    "Antes da bancada, dá para testar no <a"
  ],
  [
    "<h2 style=\"margin-top:28px\">${p.curso===\"eletrica-9-12\"?\"Projetos no papel (bônus)\":\"Projetos práticos (bônus)\"}</h2><p class=\"lead\">${p.curso===\"eletrica-9-12\"?\"Desenhos e tabelas, sem montagem física.\":\"Montagens maiores, sempre com o pai.\"}",
    "<h2 style=\"margin-top:28px\">Projetos práticos (bônus)</h2><p class=\"lead\">Montagens maiores, sempre com o pai."
  ],
  [
    "${p.curso===\"eletrica-9-12\"?\"24 V: conceito virtual\":\"24 V: só com o pai na bancada\"}",
    "24 V: só com o pai na bancada"
  ],
  [
    "Capítulo 5: diploma escolar de estudo de elétrica, com o responsável confirmando",
    "Capítulo 5: diploma de eletricista júnior, com o pai confirmando"
  ],
  [
    "t:\"Estudo de Conexões\",d:\"Projeto 16:",
    "t:\"Mão de Solda\",d:\"Projeto 16:"
  ],
  [
    "t:\"Estudioso de Automação\",d:\"Capítulo 7:",
    "t:\"Operador de Painel\",d:\"Capítulo 7:"
  ],
  [
    "Projeto 16: estudo de conexões no papel, aprovado pelo responsável",
    "Projeto 16, primeira solda, aprovado pelo pai"
  ],
  [
    "Curso de elétrica com lições curtas, pontos, insígnias e atividades em papel ou simulação com o responsável.",
    "Curso de elétrica com lições curtas, pontos, insígnias e missões práticas com o pai."
  ]
];
export function motorParaOutrosCursos(html){for(const [especial,base] of VARIACOES){if(html.split(especial).length!==2)throw Error("Motor Faísca: variação infantil não encontrada ou ambígua");html=html.replace(especial,base)}return html}
