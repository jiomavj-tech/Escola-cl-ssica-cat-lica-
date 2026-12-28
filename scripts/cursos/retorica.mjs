import etapa3 from "./retorica-expansao.mjs";
/** Retórica clássica 16–18: explicações e atividades próprias com fontes primárias. */
const Q=(q,a,b,c,d,e)=>["mc",q,[a,b,c,d],0,e];
const V=(q,a,e)=>["vf",q,a,e];
const L=(id,t,ideia,q,txt,boss=false)=>({id,t,ideia,q,boss,m:{t:"Oficina de expressão",txt,mat:"Papel, lápis e cronômetro opcional",seg:"Simule situações escolares. Não publique nomes, imagens, vozes ou dados pessoais; respeite o interlocutor."}});
const U=(n,id,t,ins,licoes)=>({n,t,cor:n===1?"#9d174d":"#be185d",ins:{id,t:ins},licoes});
const u1=U(1,"rt1","Clareza, persuasão e estrutura","Orador aprendiz",[
L("rt1.1","Retórica e finalidade do discurso","Retórica, no Trivium, pratica a comunicação persuasiva adequada à situação. Gramática favorece expressão correta; dialética examina ideias e inferências; retórica comunica razões de modo inteligível. Persuadir não implica provar. Aristóteles distingue o discurso deliberativo (ação futura), judicial (julgar atos passados) e epidítico (elogio ou censura, ocasião presente); são gêneros históricos, não classificação exaustiva de toda comunicação atual.",[
Q("No Trivium, retórica enfatiza:","comunicação adequada e persuasiva","apenas ortografia","cálculo geométrico","análise e classificação de palavras como fim principal","Gramática e dialética fornecem bases à expressão."),
Q("Discutir se a biblioteca deve abrir sábado é exemplo principalmente:","deliberativo","judicial","epidítico","métrico","A questão é uma ação futura."),
Q("Examinar uma conduta passada com acusação e defesa é gênero clássico:","judicial","deliberativo","epidítico","lexicográfico","Analisa responsabilidade por atos anteriores."),
Q("Discurso de homenagem à pessoa premiada é sobretudo:","epidítico","judicial","deliberativo","científico experimental","Elogio ou censura em ocasião cerimonial."),
Q("O objetivo principal de uma explicação sobre eclipse a crianças é:","tornar fenômeno compreensível","induzir compra","expor todas as fórmulas possíveis","condenar uma pessoa","Adequação ao público e finalidade informativa."),
V("Uma fala pode persuadir sem demonstrar a verdade da tese.",true,"A persuasão é efeito no ouvinte; prova exige fundamento."),
Q("Antes de escrever, convém identificar:","público, objetivo e ocasião","só o número de páginas","apenas palavras raras","um adversário a ridicularizar","A situação molda conteúdo, tom e formato."),
Q("Uma afirmação desmentida por evidência deve ser:","corrigida, mesmo que persuasiva","mantida por beleza","repetida em voz alta","mantida na fala e transferida para nota que ninguém consulta","Verdade tem prioridade sobre aparência."),
Q("Qual distinção entre dialética e retórica é adequada?","examinar razões e comunicá-las respectivamente","uma usa verdade, outra dispensa","uma se restringe à escrita, outra exclusivamente à fala","são sinônimos exatos","São artes relacionadas, mas com ênfases próprias."),
V("Os três gêneros clássicos esgotam todo tipo de comunicação atual.",false,"São uma classificação histórica útil, não exaustiva.")
],"Escolha um assunto escolar fictício e escreva três pequenos textos: proposta futura, avaliação de ação passada e elogio. Identifique público e propósito."),
L("rt1.2","Ethos, pathos, logos","Aristóteles descreve persuasão pelo caráter que o orador manifesta no discurso (ethos), pela disposição emocional do público (pathos) e pelo argumento oferecido (logos). Podem coexistir, mas nenhum substitui evidências. Ethos não é fama; pathos não é medo forçado; logos não é apenas quantidade de números. Exemplo fictício: propor leitura em grupo, relatar experiência honesta, considerar quem tem dificuldade e apresentar razões verificáveis.",[
Q("O caráter e a credibilidade manifestados pelo orador correspondem a:","ethos","pathos","logos","metáfora","É a dimensão do caráter percebido."),
Q("Evocar compaixão com uma história pertinente é principalmente:","pathos","ethos","logos","síntese","Refere-se à disposição afetiva."),
Q("Relacionar evidência, inferência e tese é principalmente:","logos","pathos","ethos","anáfora","É argumentação racional."),
Q("Qual exemplo manifesta ethos honesto?","admitir limite da própria experiência","inventar formação acadêmica","esconder possíveis conflitos para transmitir segurança plena","citar celebridade irrelevante","Transparência permite avaliar confiança."),
Q("Qual uso do pathos é ético?","reconhecer dificuldade real sem exagerar","fabricar ameaça inexistente para aumentar a pressão emocional","usar vergonha pública","explorar medo com mentira","Emoção relevante não exclui respeito à verdade."),
Q("Qual uso do logos fortalece uma proposta?","explicar fonte, método e ligação com a tese","empilhar estatísticas sem unidade nem conexão com a proposta","confundir correlação e causa","usar apenas jargão","O argumento precisa conexão e dados pertinentes."),
V("Um orador de grande fama torna sua conclusão automaticamente verdadeira.",false,"Autoridade pertinente pode ser evidência, não garantia."),
Q("Numa fala sobre leitura, dizer ‘não conheço o resultado ainda’ pode fortalecer:","ethos por honestidade","pathos por medo","logos por certeza falsa","demonstração de causalidade","Reconhecer limites evita falsa segurança."),
Q("Qual frase é evidência potencial em vez de mero apelo emocional?","A ficha de empréstimos registra 20 retiradas.","Todos ficarão infelizes!","Só eu conheço a verdade.","Quem discorda desta proposta não tem consideração pela leitura.","Um registro verificável pode apoiar uma tese, com contexto."),
V("Ethos, pathos e logos podem coexistir no mesmo discurso.",true,"A classificação ajuda analisar dimensões, não separar artificialmente.")
],"Escreva proposta de roda de leitura fictícia. Marque E, P e L em trechos; verifique se a evidência sustenta separadamente a tese."),
L("rt1.3","Invenção e disposição","A tradição retórica trabalha com invenção (achar argumentos), disposição (ordená-los), elocução (escolher linguagem), memória (preparar recordação) e pronunciação (voz e presença). Uma estrutura escolar prática: introdução, contexto, tese, argumentos e evidência, objeção/resposta e conclusão. Não é fórmula obrigatória para toda fala. A tese deve ser delimitada, a evidência pertinente e a conclusão proporcional.",[
Q("Buscar razões e exemplos para uma tese é:","invenção","disposição","memória","pronunciação","Inventio seleciona conteúdo e argumentos."),
Q("Organizar tese, razões e conclusão é:","disposição","elocução","memória","pronunciação","Dispositio ordena a matéria."),
Q("Escolher palavras claras e estilo adequado é:","elocução","memória","invenção","disposição apenas","Elocutio trabalha a expressão."),
Q("Preparar fichas para lembrar pontos é exercício de:","memória","invenção","elocução","disposição jurídica","Memoria favorece recordação e fluência."),
Q("Voz, ritmo, pausa e postura pertencem principalmente à:","pronunciação","invenção","memória","sintaxe formal","Actio ou pronuntiatio diz respeito à apresentação."),
Q("O trecho ‘propomos 20 minutos de leitura semanal’ apresenta:","tese delimitada","conclusão sem tema","objeção","fonte bibliográfica","Indica uma proposta específica."),
Q("Uma introdução eficaz deve:","situar a questão e preparar compreensão","apresentar todas as evidências antes de contextualizar a questão","humilhar quem discorda","usar palavras difíceis sem razão","O começo orienta o público."),
V("Uma única estrutura rígida é necessária para todo gênero de discurso.",false,"Estrutura varia com público, finalidade e gênero."),
Q("Uma conclusão bem fundamentada:","retoma a tese na medida apoiada","introduz prova decisiva sem explicar","aumenta certeza sem evidência","repete slogan irrelevante","Deve ser proporcional ao argumento."),
V("A ordem dos argumentos pode mudar a compreensão sem mudar sua validade formal.",true,"Disposição influencia inteligibilidade, não a lógica por si só.")
],"Faça esquema em seis passos para uma fala de dois minutos. Depois mova uma razão para antes da tese e compare clareza."),
L("rt1.4","Evidência e responsabilidade","Uma afirmação factual precisa fonte verificável e adequada; um juízo de valor deve explicitar o critério; uma proposta deve ligar finalidade, meios e consequências. Exemplo simulado: 12 de 20 alunos fictícios preferem leitura após o intervalo (60%); isso descreve a amostra, não todos os estudantes nem prova efeito causal. Distinguir fonte primária, interpretação, opinião, incerteza e dados ausentes protege o público.",[
Q("‘A sala tem 20 cadeiras’ é principalmente:","afirmação factual verificável","ordem sem conteúdo","juízo moral sobre deveres ou virtudes da pessoa","metáfora","Pode-se contar cadeiras."),
Q("‘Convém emprestar livros a todos’ é principalmente:","juízo/proposta normativa","medida física","estatística descritiva","relato de um fato passado confirmado por testemunhas","Defende valor e ação, exige justificação."),
Q("Se 12 de 20 representam uma preferência, a proporção é:","60%","12%","20%","80%","12/20=0,6; amostra fictícia."),
Q("A amostra fictícia de 20 estudantes permite afirmar diretamente:","60% daqueles 20 preferiram a opção","60% de todos os estudantes preferem","leitura causa sucesso","nenhum estudante discorda","A conclusão deve respeitar universo e método."),
Q("Uma fonte secundária normalmente:","analisa ou interpreta registros anteriores","é sempre falsa","prova qualquer tese","dispensa identificar autor, contexto, data e registro de origem","Importa o tipo de fonte, não desprezo automático."),
Q("Para usar uma estatística, verifique:","período, universo, método e unidade","somente a cor escolhida e o desenho decorativo do gráfico","número de palavras","popularidade de quem postou","Contexto torna o dado interpretável."),
V("Correlação entre dois eventos prova, por si só, causalidade.",false,"Pode haver acaso, fator comum ou outras explicações."),
Q("Se uma informação está ausente, a atitude correta é:","declarar ausência e buscar dados","inventar média","tratar toda informação ausente como zero no cálculo","ocultar lacuna","Transparência evita certeza indevida."),
Q("Qual é uma conclusão proporcional?","Os dados sugerem preferência na amostra.","Está demonstrado que todos os estudantes da cidade preferem essa opção.","Não há nenhuma incerteza.","Discordar é ignorância.","O verbo sugere e a delimitação respeitam a evidência."),
V("Distinguir fato, valor e proposta ajuda um debate honesto.",true,"Cada tipo de alegação pede justificação adequada.")
],"Use os dados simulados de 12 em 20 e escreva um parágrafo com tese, dado, limite e proposta de verificação. Declare que os números são fictícios.",true)
]);
const u2=U(2,"rt2","Estilo, diálogo e apresentação","Orador responsável",[
L("rt2.1","Clareza e figuras de linguagem","Elocução inclui clareza, precisão e expressividade. Metáfora aproxima sentidos sem ‘como’; comparação explicita semelhança; anáfora retoma palavra ou expressão no início de segmentos; antítese contrapõe ideias. Figuras podem iluminar uma razão, mas não prová-la. Um termo ambíguo exige definição; evite eufemismo que esconda dano ou hipérbole tomada como dado literal.",[
Q("‘O livro é uma janela para outras vidas’ é:","metáfora","comparação explícita","anáfora","estatística","Transfere sentido por analogia."),
Q("‘O leitor avança como explorador’ é:","comparação","antítese","definição exata","dedução","‘Como’ marca semelhança."),
Q("‘Ler para conhecer. Ler para compreender. Ler para dialogar.’ usa:","anáfora","metáfora apenas","contradição formal","eufemismo","Repetição no início dos segmentos."),
Q("‘Muita fala, pouca escuta’ apresenta:","antítese","hipótese estatística","comparação explícita","silogismo","Contrapõe duas ideias."),
Q("A expressão ‘todo mundo leu’ em sentido hiperbólico:","não deve ser tratada como dado literal","é equivalente a um censo completo dos participantes","prova maioria","dispensa contexto","Hipérbole exagera para efeito expressivo."),
Q("Ao escrever ‘qualidade’, sem definir critério, convém:","explicitar o que significa no contexto","repetir a palavra","substituir por jargão","atribuir-lhe um número inventado para dar aparência de precisão","Definição reduz ambiguidade."),
V("Uma metáfora bela é, sozinha, prova lógica da tese.",false,"Pode ilustrar sem demonstrar a inferência."),
Q("Qual frase é mais precisa?","A equipe propõe duas sessões por semana.","Todo mundo quer muitas sessões em todas as semanas do semestre.","É excelente de todas as formas.","A melhoria será gigantesca.","Quantidade e ação delimitadas tornam a proposta clara."),
Q("Qual revisão remove exagero sem perder o ponto?","Alguns participantes pediram mais tempo.","Todos os participantes imploraram por horas infinitas de apresentação.","Sempre foi um desastre.","Ninguém jamais ajudou.","Não generaliza além do conhecimento."),
V("O estilo pode ser expressivo e ainda preservar precisão factual.",true,"A beleza não exige distorção.")
],"Reescreva três frases vagas com dados simulados e critérios definidos. Crie uma metáfora e uma anáfora, marcando-as como figuras."),
L("rt2.2","Refutação e caridade intelectual","Refutar é mostrar por que uma objeção, premissa ou inferência não se sustenta; não é derrotar a pessoa. Antes de responder, reformule a posição contrária fielmente e reconheça pontos válidos. Distinga concessão parcial de concordância total. Uma objeção pode revelar premissa omitida, falta de evidência ou consequência não considerada. O Catecismo §§2477–2478 e 2488–2489 vincula verdade, respeito e discrição.",[
Q("Antes de refutar, o primeiro passo útil é:","reformular fielmente a objeção","atribuir motivo secreto","inventar uma posição mais fraca e atribuí-la ao interlocutor","atacar reputação","Compreensão precede resposta."),
Q("‘Concordo que há custo, mas a alternativa também custa’ é:","concessão parcial e resposta","abandono total da tese","ataque pessoal","prova de que a proposta e a alternativa não têm nenhum custo","Aceita ponto válido e continua argumentação."),
Q("Qual refutação trata uma inferência?","Esse exemplo não sustenta a regra universal.","A pessoa que formulou a regra não merece participar de nenhuma discussão.","O adversário usa roupa velha.","Não quero ouvir.","Aponta a relação insuficiente entre dado e conclusão."),
Q("Responder a tese alterada para versão mais fraca é:","espantalho","concessão","correção de fonte","contraexemplo válido","Distorce a posição alheia."),
Q("‘Nós dois queremos leitura acessível, discordamos só do horário.’ Identifica:","terreno comum","contradição necessária","ameaça","voto obrigatório","Reconhece finalidade compartilhada."),
Q("Diante da informação de que a premissa está errada, deve-se:","corrigir e reconsiderar a conclusão","encobrir o erro","culpar quem corrigiu","insistir na tese inicial para manter uma imagem de autoridade","Revisar é dever de honestidade."),
V("Refutar a posição de alguém implica diminuir sua dignidade.",false,"A crítica pode ser firme e respeitosa."),
Q("Para responder objeção sem evidência disponível, convém:","reconhecer limite e propor verificação","inventar fonte","atacar pessoa","mudar de tema para que ninguém perceba a ausência de evidência","Não alegue certeza sem fundamento."),
Q("Qual atitude atende verdade e discrição?","não expor segredo pessoal para vencer debate","publicar mensagem privada","compartilhar dados pessoais de terceiros sem nenhuma autorização","revelar identidade irrelevante","Respeito à pessoa limita divulgação indevida."),
V("A caridade intelectual pode exigir reformular a própria tese.",true,"Reconhecer razão alheia é parte da busca da verdade.")
],"Simule objeções ao horário de estudo: escreva tese, versão forte da objeção, concessão, resposta e condição que faria você mudar de opinião."),
L("rt2.3","Voz, ritmo, memória e escuta","Apresentação oral exige ritmo inteligível, pausas úteis, entonação e postura confortável. Fichas com palavras-chave ajudam memória sem substituir preparação. Escuta ativa consiste em deixar concluir, perguntar, verificar compreensão e responder à questão. Não é preciso gravar, publicar voz ou expor imagem; o adulto pode acompanhar treino presencial. Clareza não é gritar nem falar rápido.",[
Q("Uma pausa após a tese serve principalmente para:","permitir compreensão e transição","demonstrar verdade automaticamente","ameaçar o público","ocultar conteúdo","A pausa organiza a escuta."),
Q("Uma ficha de apoio deve conter de preferência:","palavras-chave e ordem das razões","texto ilegível completo","informações pessoais de terceiros que possam render exemplos","somente enfeites","Ajuda memória sem sobrecarga."),
Q("Se o ouvinte pede esclarecimento, é melhor:","reformular com exemplo","aumentar volume sem explicar","ridicularizar","mudar de assunto","Clareza responde à necessidade."),
Q("Qual prática é escuta ativa?","deixar concluir e confirmar entendimento","interromper para vencer","preparar ataque sem ouvir","atribuir ao interlocutor uma opinião que ele não expressou","Escutar precede resposta."),
Q("Se ficar nervoso em treino, uma estratégia simples é:","pausar, consultar ficha e recomeçar","forçar corrida da fala","prometer certeza total","desistir de toda apresentação assim que perceber algum nervosismo","Pausa e apoio reduzem carga de memória."),
Q("Para uma fala de dois minutos, convém:","ensaio cronometrado e ajuste de conteúdo","incluir todos os detalhes pesquisados mesmo que o limite de tempo seja excedido","falar tão depressa quanto possível","omitir tese","Adequação ao tempo melhora compreensão."),
V("Falar mais alto torna uma inferência formalmente válida.",false,"Volume não altera validade."),
Q("Uma resposta adequada a pergunta ambígua começa com:","pedido de esclarecimento","resposta a tema inventado","acusação de má intenção","repetir slogan","Entender a pergunta evita erro."),
Q("Treinar oralmente sem divulgar informações privadas pode ser feito:","em simulação presencial ou leitura individual","apenas por meio de uma transmissão pública aberta a desconhecidos","com dados reais de terceiros","somente publicando vídeo","Não é necessário registrar ou compartilhar."),
V("Pode haver boa expressão oral sem gravação de áudio ou vídeo.",true,"Prática e retorno presencial bastam.")
],"Apresente oralmente dois minutos de tema fictício a um adulto de confiança ou leia sozinho. Use ficha e pausa; avalie clareza com critérios, sem gravar."),
L("rt2.4","Discurso completo e avaliação","Prepare uma proposta a conselho escolar fictício: delimite público e finalidade, escreva tese, dê duas razões com dados explicitamente simulados, apresente objeção forte, responda com concessão e limite, conclua e indique como verificar. A rubrica do projeto avalia precisão, estrutura, evidência, honestidade na refutação e expressão. Santo Agostinho, em De doctrina christiana IV, coloca eloquência a serviço da verdade: ensinar, despertar interesse e mover para o bem, não manipular.",[
Q("Qual tese é delimitada para proposta escolar?","Testar uma roda de leitura semanal por um mês.","Todos os estudantes da escola precisam concordar comigo incondicionalmente.","Tudo deve mudar agora.","Livros são sempre solução total.","Ação, frequência e prazo são verificáveis."),
Q("Dados simulados devem ser apresentados como:","exemplo fictício, não levantamento real","resultado oficial confirmado de uma pesquisa estatística representativa","verdade universal","dado que pode ocultar fonte","Declarar a simulação preserva honestidade."),
Q("Uma objeção forte à proposta seria:","Como evitar conflito com estudo individual?","Livros jamais existem.","Quem propõe essa atividade não merece ser ouvido em nenhuma reunião.","Não gosto de palavras.","Trata consequência plausível e relevante."),
Q("Qual resposta é mais equilibrada?","Testar por um mês e avaliar horários e participação.","Proibir qualquer crítica.","Garantir o sucesso da proposta em todas as turmas sem verificar nenhum dado.","Dizer que todo aluno quer participar.","Propõe teste proporcional e critério de revisão."),
Q("Qual item distingue fonte de interpretação?","O dado registra X; proponho Y por estas razões.","X registra Y sem contexto.","Toda interpretação é fato.","Não é necessário citar o registro original se a interpretação for convincente.","Separar dado de inferência facilita avaliação."),
Q("Qual critério avalia logos?","pertinência da evidência e inferência","número de aplausos e intensidade do entusiasmo de quem ouve","fama pessoal","tom mais dramático","A força depende do raciocínio."),
V("Uma rubrica de boa retórica deve premiar mentira persuasiva.",false,"Persuasão ética exige verdade."),
Q("A finalidade cristã da eloquência em Agostinho favorece:","servir à verdade e ao bem","vencer por qualquer meio","usar confidências pessoais como instrumento para vencer a discussão","dispensar razão","A palavra deve servir fins verdadeiros e bons."),
Q("No final da fala, boa próxima ação é:","indicar teste e critério de avaliação","cobrar aceitação incondicional de todos sem permitir avaliação","inventar resultado final","omitir limites importantes","A proposta torna-se verificável."),
V("Uma audiência pode discordar respeitosamente de discurso bem estruturado.",true,"Boa retórica não elimina liberdade de juízo.")
],"Escreva e apresente um discurso de dois minutos com tese, razões, fonte/dados simulados, objeção justa, resposta e conclusão. Avalie cada critério de 0 a 2: precisão, organização, evidência, caridade e expressão; máximo 10. Revise uma fraqueza.",true)
]);
const P=(n,lib,t,obj,pas)=>({n,lib,t,obj,mat:"Papel, lápis e cronômetro opcional",pas,seg:"Somente simulação escolar; não gravar nem publicar dados ou imagem de terceiros.",des:"Rubrica de 0 a 2 por critério: precisão, estrutura, evidência, caridade e expressão; máximo 10. Registre uma melhoria."});
export default{
 chave:"retorica",nome:"Retórica",titulo:"Curso de Retórica",subtitulo:"Trivium: comunicar a verdade com clareza, razões, respeito e expressão.",
 cores:{pri:"#9d174d",pri2:"light-dark(#831843,#f9a8d4)",sombra:"#831843",acc:"#f59e0b",bg:"light-dark(#fdf2f8,#1f131b)",line:"light-dark(#fbcfe8,#553047)",card:"light-dark(#fce7f3,#321c2a)"},
 niveis:[[0,"Aprendiz"],[1200,"Orador"],[2800,"Argumentador"],[4800,"Mestre de expressão"]],meta:["Meta cumprida!","Pratique uma fala clara hoje"],
 link:{t:"Aristóteles — Retórica",txt:"Livro I, tradução histórica de W. Rhys Roberts, leitura opcional. Exercícios escolares próprios.",url:"https://classics.mit.edu/Aristotle/rhetoric.1.i.html",a:"Consultar fonte clássica"},
 regrasTitulo:"Regras de expressão responsável",fontesTitulo:"Referências de Retórica",
 regras:["Distinguir persuasão de demonstração; não esconder incertezas.","Apresentar fato, avaliação e proposta com critérios e fontes; marcar dados fictícios.","Escutar, reformular objeção justa, conceder o que é válido e corrigir erro.","Evitar exposição de dados e imagens pessoais. Eloquência a serviço da verdade, não manipulação."],
 base:"Trivium, Aristóteles Retórica livros I e III; Quintiliano Institutio oratoria III.3; Agostinho De doctrina christiana IV; Catecismo §§2464–2489 e Compêndio, oitavo mandamento; BNCC ensino médio EM13LP05–07 e EM13CHS103 como referências de argumentação. Curso inicial de Retórica, não cobertura integral.",
 material:"Papel, lápis e cronômetro opcional; apresentações privadas e simuladas.",
 fontes:[
 {t:"Aristóteles — Retórica I, tr. W. Rhys Roberts (1924)",url:"https://classics.mit.edu/Aristotle/rhetoric.1.i.html"},
 {t:"Aristóteles — Retórica III, disposição e estilo",url:"https://classics.mit.edu/Aristotle/rhetoric.3.iii.html"},
 {t:"Quintiliano — Institutio oratoria III.3.15 (tr. H. E. Butler)",url:"https://beta.perseus.tufts.edu/urn%3Acts%3AlatinLit%3Aphi1002.phi001.perseus-eng2/section%3A3.3.15/"},
 {t:"Santo Agostinho — De doctrina christiana IV (latim)",url:"https://www.augustinus.it/latino/dottrina_cristiana/dottrina_cristiana_4_libro.htm"},
 {t:"Santo Agostinho — De doctrina christiana IV (espanhol, referência)",url:"https://www.augustinus.it/spagnolo/dottrina_cristiana/dottrina_cristiana_4_libro.htm"},
 {t:"Catecismo — verdade, respeito e discrição",url:"https://www.vatican.va/archive/cathechism_po/index_new/p3s2cap2_2196-2557_po.html"},
 {t:"Catecismo §§2488–2491 — respeito à verdade e discrição",url:"https://www.vatican.va/content/catechism/en/part_three/section_two/chapter_two/article_8/iv_respect_for_the_truth.html"},
 {t:"Compêndio do Catecismo — oitavo mandamento",url:"https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_po.html"},
 {t:"BNCC — Linguagens no Ensino Médio",url:"https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=509"},
 {t:"BNCC — Ciências Humanas no Ensino Médio",url:"https://www.gov.br/mec/pt-br/cne/bncc_ensino_medio.pdf#page=134"}
 ],
 cursos:{"16-18":{faixa:"16 a 18 anos",unidades:[u1,u2,etapa3.unidade]}},
 projetos:{"16-18":[P(1,"rt1.4","Projeto: razões e evidência","Planejar proposta fundamentada.",["Delimitar tese e público.","Organizar ethos, pathos, logos.","Usar dado fictício marcado e limite.","Revisar clareza e fontes."]),P(2,"rt2.4","Projeto: discurso e refutação","Apresentar discurso de dois minutos e revisar com rubrica.",["Escrever duas razões pertinentes.","Apresentar objeção justa/concessão.","Preparar ficha e ensaiar.","Avaliar cinco critérios, revisar e apresentar novamente."]),etapa3.projeto]}
};
