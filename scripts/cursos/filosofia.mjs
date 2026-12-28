import etapa3 from "./filosofia-expansao.mjs";
/** Introdução à filosofia aristotélico-tomista e à ética; não currículo integral. */
const Q=(q,a,b,c,d,e)=>["mc",q,[a,b,c,d],0,e];
const V=(q,a,e)=>["vf",q,a,e];
const L=(id,t,ideia,q,txt,boss=false)=>({id,t,ideia,q,boss,m:{t:"Caderno de filosofia",txt,mat:"Papel, lápis e leituras opcionais com orientador",seg:"Discuta casos fictícios e respeite pessoas e crenças. Não exponha dados pessoais; não substitua orientação médica, jurídica ou pastoral por exercício."}});
const U=(n,id,t,ins,licoes)=>({n,t,cor:n===1?"#4338ca":"#3730a3",ins:{id,t:ins},licoes});
const u1=U(1,"ft1","Razão, ser e causas","Investigador",[
L("ft1.1","Filosofia, teologia e ciência","Filosofia busca compreender questões fundamentais por investigação racional e argumentação. Teologia católica investiga a fé a partir da Revelação, empregando a razão; ciência empírica examina fenômenos por observação, medição e hipóteses testáveis. Métodos podem dialogar sem serem idênticos. Em Suma Teológica I, q.1, Tomás distingue a doutrina sagrada das disciplinas filosóficas. Fides et ratio reafirma distinção e unidade da verdade.",[
Q("‘O que é o conhecimento?’ é antes de tudo questão:","filosófica","geodésica","estatística","química experimental","Investiga noções fundamentais e suas justificações."),
Q("Uma investigação empírica exige, quando aplicável:","observação e teste","revelação","silogismo isolado","definição sem teste","Evidência observável permite confrontar hipóteses."),
Q("Na teologia católica, o ponto de partida próprio inclui:","Revelação acolhida na fé","experiência pessoal como fonte única","opinião religiosa popular","observação de fenômenos","A razão aprofunda a inteligibilidade do que é revelado."),
Q("Qual questão pode ser investigada empiricamente?","Quanto mede a distância?","O que torna um ato moralmente justo?","Que é a verdade?","Por que há ser?","A distância pode ser medida com método e unidade."),
Q("A relação fé–razão em Fides et ratio propõe:","distinção e diálogo","identidade de método","separação sem diálogo","mera oposição","O documento reconhece domínios e cooperação."),
V("Uma tese filosófica não se torna hipótese empírica apenas por ser chamada científica.",true,"Testabilidade depende do método e objeto."),
Q("Que fonte é primária para saber o que Tomás escreveu?","o texto de sua obra","a biografia moderna do autor","um comentário crítico","uma resenha de edição recente","A própria obra permite verificar o argumento."),
Q("Um argumento filosófico deve permitir:","examinar premissas e inferência","avaliar a fama do autor","proibir contraexemplos","ocultar pressupostos","A avaliação racional explicita a relação entre afirmações."),
Q("A frase ‘Esta água está a 20 °C’ pede:","medição com unidade e condições","explicação conceitual sem medir a amostra","definição de calor","tradição oral","A afirmação tem caráter empírico."),
V("Respeitar a crença de uma pessoa impede examinar argumentos com ela.",false,"Respeito e investigação racional são compatíveis.")
],"Classifique nove perguntas próprias como filosóficas, teológicas ou empíricas; justifique a classificação e anote dois casos de interação entre métodos."),
L("ft1.2","Ser, essência e existência","Na metafísica tomista, ente é aquilo que é; essência responde ao que algo é; ato de ser (esse) diz respeito ao existir. Em De ente et essentia, Tomás distingue conceitualmente e, nas criaturas, metafisicamente o que algo é de seu ato de existir; em Deus, segundo a doutrina tomista, essência e ser se identificam. Não se trata de duas peças físicas, nem de confundir definição com existência real.",[
Q("A pergunta ‘o que é um triângulo?’ diz respeito principalmente à:","essência ou definição","origem do nome","vida útil","distância do objeto","A definição responde ao que é."),
Q("Conhecer uma definição implica que o objeto exista realmente?","não, são questões distintas","sim, porque a existência decorre da definição","sim, desde que seja possível","não, pois não há essências","Uma definição não estabelece existência concreta."),
Q("O termo esse em Tomás designa neste contexto:","ato de ser","tipo de matéria","predicado lógico","ato de medir","É o existir, não uma medida física."),
Q("Em De ente et essentia, Tomás distingue nas criaturas:","essência e ato de ser","gênero e espécie como único contraste","matéria e massa","forma e posição","A distinção é metafísica."),
Q("Na metafísica tomista, essência e esse não são:","duas peças materiais","conceitos técnicos","distinções metafísicas","termos de análise","Não se desmonta uma criatura para achar seu ato de ser."),
V("A mera possibilidade de definir um objeto fictício não comprova sua existência real.",true,"Conceito não é prova de instância existente."),
Q("Segundo Tomás, em Deus a essência e o ser:","identificam-se","separam-se","dependem de matéria","mudam no tempo","É tese tomista de simplicidade, não medição empírica."),
Q("Qual é questão de existência, não apenas definição?","Há triângulos neste desenho?","Qual é a definição formal de polígono?","O que é um lado?","Que é um ângulo reto?","Pergunta se há instância concreta."),
Q("Qual leitura de texto filosófico é mais rigorosa?","verificar termo e contexto","ler só a conclusão","ignorar termos técnicos","seguir apenas comentários","Termos técnicos pedem contexto."),
V("A definição filosófica de esse equivale a energia em joules.",false,"A analogia com grandezas físicas seria erro de categoria.")
],"Descreva figura geométrica e objeto fictício. Separe definição, afirmação de existência e observação que pode confirmar exemplos particulares."),
L("ft1.3","Ato e potência","Aristóteles, Metafísica IX, e Tomás usam ato e potência para compreender mudança. Potência é capacidade real de ser ou agir de determinado modo; ato é realização ou atualidade correspondente. Uma semente viável é potencial planta adulta, mas não qualquer coisa imaginável. Uma capacidade passiva não se atualiza por si no mesmo aspecto sem algo atual. É análise metafísica, não fórmula de energia elétrica nem explicação biológica completa.",[
Q("Em ato e potência, potência significa:","capacidade real de mudança ou ação","possibilidade lógica sem fundamento na coisa","potência em watts","ausência de capacidade","É possibilidade fundada na natureza/capacidade."),
Q("Uma pessoa que aprendeu a ler, lendo agora, exemplifica:","exercício atual de capacidade","mera capacidade ociosa","potência não adquirida","impossibilidade de exercer","A capacidade se exerce no ato."),
Q("Uma semente viável é potencialmente:","planta da sua espécie","qualquer ser vivo","matéria sem limites","outra espécie por definição","A potência tem limites reais."),
Q("Qual exemplo distingue ato e potência corretamente?","argila moldável e vaso moldado","argila e a medida de sua massa em gramas","vaso e seu preço","vaso e seu endereço","Moldabilidade é capacidade; forma realizada é atualidade."),
Q("A passagem de capacidade a realização é:","atualização","possibilidade","abstração","generalização","É tornar atual algo antes potencial."),
V("Ato e potência são sinônimos de energia e potência da engenharia elétrica.",false,"São noções metafísicas; unidades físicas têm outro domínio."),
Q("Um mesmo objeto pode estar em ato e potência:","em aspectos diferentes","no mesmo aspecto contraditório","nunca em conjunto","só em objetos artificiais","Ex.: atualmente frio, potencialmente quente."),
Q("Segundo análise aristotélico-tomista, uma capacidade passiva de receber mudança requer:","algo em ato que a atualize","a simples descrição abstrata da capacidade","condição impossível","potência sem atualizador","O atualizador deve estar em ato no aspecto relevante."),
Q("Uma explicação biológica de germinação exige:","evidência e mecanismos biológicos","apenas uma definição da natureza da semente","somente metafísica","opinião sobre plantas","A análise metafísica não substitui mecanismos empíricos."),
V("Compreender a causa biológica e perguntar pelo sentido metafísico são tarefas distinguíveis.",true,"Podem dialogar sem reduzir uma à outra.")
],"Cite três capacidades reais e suas realizações. Discuta um exemplo impossível e um processo empírico que exige explicação científica própria."),
L("ft1.4","Quatro causas e explicação","Na Física II, Aristóteles diferencia quatro sentidos de causa: material (de que), formal (o que/estrutura), eficiente (origem da mudança ou produção), final (para quê). Exemplo de artefato: madeira, forma da mesa, trabalho do marceneiro, função de apoio. As quatro causas são perspectivas explicativas, não necessariamente quatro eventos. Finalidade em artefatos planejados não autoriza concluir intenção de cada processo natural; mecanismos científicos exigem observação.",[
Q("Num banco de madeira, a madeira é causa:","material","formal","eficiente","final","É aquilo de que o banco é feito."),
Q("A estrutura que define um banco como banco exemplifica causa:","formal","material","eficiente","final","Indica configuração/forma."),
Q("O trabalho do artesão que produziu o banco é causa:","eficiente","formal","material","final","É princípio de produção ou mudança."),
Q("A função de oferecer assento exemplifica causa:","final","formal","eficiente","material","Diz respeito ao fim do artefato."),
Q("As quatro causas aristotélicas são:","sentidos de explicação","eventos exclusivamente sucessivos no tempo","unidades de medida","causas só temporais","Podem complementar-se."),
V("O propósito de um artefato basta por si só para explicar como ele foi produzido.",false,"A causa final não substitui o processo eficiente."),
Q("Qual pergunta procura causa material?","De que é feito?","Para que serve?","Quem produziu?","Qual é a forma?","Busca matéria constitutiva."),
Q("Ao estudar uma planta empiricamente, a finalidade aristotélica:","não substitui mecanismos testáveis","é uma hipótese que descreve, sozinha, todo o mecanismo","dispensa observação","prova intenção consciente","As explicações têm domínios distintos."),
Q("Uma questão sobre causa eficiente de um desenho é:","Qual ação o produziu?","De que é feito?","Para que serve?","Qual é a forma?","Investiga origem da produção."),
V("Duas causas distintas podem explicar a mesma coisa sob aspectos diferentes.",true,"As causas não se excluem automaticamente.")
],"Desenhe uma mesa fictícia e anote as quatro causas. Depois compare com germinação, destacando o que exigiria investigação científica.",true)
]);
const u2=U(2,"ft2","Teologia natural, ética e disputatio","Estudioso do tomismo",[
L("ft2.1","As cinco vias e seus limites","Em Suma Teológica I, q.2, a.3, Tomás articula cinco vias para afirmar a existência de Deus: mudança (ato/potência), causas eficientes, possibilidade/necessidade (contingência), graus de perfeição e ordenação a fins. São argumentos metafísicos com premissas discutíveis racionalmente, não cinco experimentos de laboratório, não uma prova de que cada coisa tem causa e não demonstração de todos os dogmas. A análise introdutória identifica tema, premissas e conclusão, sem pretender esgotar debates.",[
Q("Onde Tomás apresenta as cinco vias na Suma?","I, q.2, a.3","I-II, q.90, a.1","I, q.1, a.1","II-II, q.47, a.1","Referência primária precisa."),
Q("A primeira via parte da:","mudança, ato e potência","ordenação de causas eficientes como tema central","graus de perfeição","ordenação a fins","Movimento no sentido amplo de mudança."),
Q("A segunda via trata de:","causalidade eficiente","distinção entre contingência e necessidade","mudança em ato","ordenação a fins","Discute ordem de causas eficientes."),
Q("A terceira via trata de:","contingência e necessidade","causalidade eficiente","graus de perfeição","ordenação a fins","Parte de possíveis e necessários."),
Q("A quarta via considera:","graus de perfeição","contingência","causalidade eficiente","mudança e potência","Discute graus de ser/bondade/verdade etc."),
Q("A quinta via discute:","ordenação a fins","causas eficientes","graus de perfeição","contingência","Interpreta ordenação natural na metafísica tomista."),
V("As cinco vias constituem experimentos laboratoriais que medem Deus.",false,"São raciocínios filosóficos/metafísicos."),
Q("A conclusão da Suma I, q.2, a.3 não equivale a:","deduzir todos os dogmas","apresentar raciocínios sobre a causalidade metafísica","investigar o ser","propor argumentos","Trindade e outros mistérios exigem Revelação."),
Q("Ao avaliar uma via, convém:","examinar premissas e conclusão","avaliar a fama do autor","contar adesões","aceitar sem examinar","A análise deve representar fielmente o argumento."),
V("Reconhecer que uma via é filosófica não é por si mesmo refutá-la nem comprová-la.",true,"A força argumentativa demanda exame.")
],"Faça cinco fichas, uma por via, com tema, referência, pergunta filosófica e uma dúvida que deseja estudar. Não confundir causas metafísicas com cronologia física."),
L("ft2.2","Bem, finalidade e virtudes","Aristóteles Ética a Nicômaco II relaciona virtude moral a hábitos formados por atos; Tomás I–II q.55–70 desenvolve o tema na perspectiva cristã. Virtude não é mero hábito repetitivo, mas disposição estável para agir bem. Prudência orienta a ação pela razão prática; justiça dá a cada um o devido; fortaleza sustenta o bem diante de dificuldades; temperança modera desejos e prazeres. Na tradição católica, fé, esperança e caridade são virtudes teologais, distintas das cardeais.",[
Q("Virtude moral, na tradição estudada, é:","disposição estável para agir bem","qualquer disposição estável, mesmo voltada a um fim mau","emoção agradável","vantagem pessoal","A virtude aperfeiçoa a ação orientada ao bem."),
Q("Avaliar meios e consequências antes de agir exemplifica:","prudência","justiça distributiva","fortaleza","temperança","A prudência orienta decisão concreta."),
Q("Dar a cada pessoa o que lhe é devido exemplifica:","justiça","fortaleza","temperança","prudência","Justiça ordena relação com os outros."),
Q("Manter-se no bem apesar de dificuldades exemplifica:","fortaleza","justiça","prudência","temperança","Fortaleza sustenta firmeza diante de obstáculos."),
Q("Moderar desejos e prazeres conforme razão exemplifica:","temperança","fortaleza","justiça","prudência","Temperança ordena apetites."),
Q("Quais são virtudes teologais segundo ensino católico?","fé, esperança e caridade","prudência, justiça, fortaleza e temperança","ciência e gramática","retórica e música","Explicitamente distintas das quatro cardeais."),
V("Toda repetição de uma ação, mesmo orientada a dano, é virtude moral.",false,"Hábito e disposição virtuosa não são sinônimos."),
Q("Para Aristóteles, o meio virtuoso é:","adequação orientada pela razão","média aritmética invariável em qualquer situação","ausência de emoção","compromisso sem critério","O meio é relativo à situação, com critério racional."),
Q("A perspectiva católica das virtudes inclui:","graça e vida moral","mera repetição mecânica","desprezo das virtudes humanas","só habilidade retórica","Distingue virtudes humanas e teologais."),
V("Uma atividade escolar fictícia pode ilustrar virtude, mas não julga automaticamente a pessoa real.",true,"A avaliação moral concreta exige contexto e discernimento.")
],"Escreva quatro situações fictícias, uma por virtude cardeal, indicando escolha, motivo e consequência. Distinga cardeais e teologais."),
L("ft2.3","Lei natural, razão e bem comum","Em Suma I–II q.90–94, Tomás considera a lei como ordenação da razão ao bem comum, promulgada por quem cuida da comunidade. Lei natural: participação da lei eterna na criatura racional; a razão prática reconhece princípios do bem e os aplica prudentemente. Distingue lei eterna, natural, humana e divina. Não equivale a lei física, costume de maioria ou Código Civil; exemplos são filosóficos, não aconselhamento jurídico.",[
Q("Em Tomás, a lei se ordena principalmente ao:","bem comum","prazer privado","vontade individual","conveniência de um grupo","Lei compreendida como ordenação racional do bem comum."),
Q("Lei natural tomista refere-se à:","razão prática e bem humano","regularidade física da natureza observada empiricamente","costume majoritário","código civil vigente","É noção de ética filosófica, não lei física."),
Q("Qual classificação aparece na análise tomista da lei?","eterna, natural, humana e divina","causas material, formal, eficiente e final","gêneros retóricos","categorias de proposição","São tipos de lei discutidos nas questões 90–94."),
Q("Uma lei humana concreta requer, na visão de Tomás:","ordenação racional e promulgação","simples vontade privada","fama do legislador","observação física","A lei envolve autoridade competente e bem comum."),
Q("Bem comum não é simplesmente:","soma de interesses egoístas","bem compartilhado","convivência ordenada","finalidade coletiva","Distingue-se da soma de conveniências privadas."),
Q("A lei natural na tradição tomista não substitui:","análise jurídica competente","investigação racional dos princípios da moralidade","prudência prática","discernimento ético","Filosofia escolar não determina norma jurídica aplicável."),
V("Leis físicas e lei natural moral são conceitos idênticos na Suma.",false,"Uma descreve regularidades; outra diz respeito à razão prática."),
Q("Na proposta de regra de biblioteca, considerar acesso de todos é exemplo de:","buscar o bem comum","favorecer um grupo","ignorar usuários","maximizar vantagem própria","A regra pode favorecer uso compartilhado."),
Q("A aplicação de princípio moral a caso concreto requer:","prudência e circunstâncias","cálculo automático","preferências da maioria","regras sem contexto","O discernimento considera contexto."),
V("Uma regra escolhida pela maioria pode ser discutida racionalmente quanto à justiça.",true,"Popularidade não resolve, por si, a questão normativa.")
],"Simule regra de uso comum de biblioteca. Discuta finalidade, pessoas afetadas, autoridade competente, justificações e revisão. Não dê parecer jurídico."),
L("ft2.4","Disputatio e leitura filosófica","O método de muitos artigos da Suma apresenta questões/objeções, argumento em sentido contrário (sed contra), resposta principal (respondeo), e resposta a cada objeção (ad...); nem todo texto filosófico segue essa forma. O exercício escolar deve distinguir citação, paráfrase, interpretação e argumento próprio. Avalie premissa, inferência e objeção; classifique tese de autor, ensinamento de fé ou hipótese empírica. A honestidade intelectual pede respeito, fontes e limites.",[
Q("No formato típico de questão da Suma, respondeo indica:","resposta principal","objeção inicial","argumento contrário","resposta à objeção","Tomás desenvolve sua solução do artigo."),
Q("Sed contra normalmente introduz:","consideração em sentido contrário","resposta principal desenvolvida em seguida às objeções","objeção inicial","resposta a cada objeção","É um contraponto às objeções iniciais."),
Q("Ad primum normalmente introduz:","resposta à primeira objeção","segunda objeção","resposta principal","contraponto inicial","Responde à objeção previamente apresentada."),
Q("Uma paráfrase de autor deve:","indicar fonte e fidelidade","omitir autoria","inventar citações","trocar o sentido","Paráfrase usa palavras próprias e mantém referência."),
Q("Ao encontrar tese divergente, a atitude filosófica é:","representar e examinar razões","ignorar objeções","avaliar reputação","atribuir intenção oculta","Caridade intelectual e rigor caminham juntos."),
Q("Uma afirmação revelada da fé católica e hipótese empírica:","têm critérios distintos","são critérios idênticos","só usam medição","dispensam fundamentos","Métodos e objetos devem ser distinguidos."),
V("Uma conclusão verdadeira torna automaticamente válida qualquer inferência que a anteceda.",false,"Validade é vínculo formal, não só conclusão."),
Q("Antes de concordar com comentário sobre Tomás, verifique:","obra, questão e contexto","fama do comentarista","número de seguidores","beleza do texto","A referência permite conferir."),
Q("Uma resposta caridosa a objeção pode:","conceder ponto válido e revisar tese","transformar o argumento contrário em uma versão mais fraca","negar sem examinar","recusar pontos válidos","Crítica justa busca a verdade."),
V("Dizer ‘não sei’ quando necessário é compatível com investigação filosófica.",true,"Reconhecer limites favorece pesquisa e honestidade.")
],"Produza disputatio fictícia: ‘É prudente revisar uma decisão quando surgem razões novas?’ Escreva duas objeções, sed contra, respondeo e respostas. Marque fonte ou argumento próprio. Avalie clareza, premissas, inferência, objeções e limites (0–2 cada, máximo 10).",true)
]);
const P=(n,lib,t,obj,pas)=>({n,lib,t,obj,mat:"Papel, lápis e links opcionais",pas,seg:"Casos fictícios, respeito a crenças, sem dados pessoais ou orientação profissional.",des:"Rubrica 0–2 em cinco critérios: clareza, premissas, inferência, objeções, limites; máximo 10."});
export default{
 chave:"filosofia",nome:"Filosofia e Tomismo",titulo:"Curso de Filosofia e Tomismo",subtitulo:"Razão, ser, causas, virtudes e leitura orientada de Aristóteles e São Tomás.",
 cores:{pri:"#4338ca",pri2:"light-dark(#3730a3,#a5b4fc)",sombra:"#312e81",acc:"#f59e0b",bg:"light-dark(#eef2ff,#151725)",line:"light-dark(#c7d2fe,#383c5c)",card:"light-dark(#e0e7ff,#262a41)"},
 niveis:[[0,"Aprendiz"],[1200,"Investigador"],[2800,"Estudioso"],[4800,"Filósofo"]],meta:["Meta cumprida!","Questione com rigor hoje"],
 link:{t:"Corpus Thomisticum — Suma Teológica I, q.1",txt:"Texto latino de Tomás de Aquino em edição de consulta acadêmica. Leitura opcional com orientador; atividades próprias.",url:"https://www.corpusthomisticum.org/sth1001.html",a:"Consultar texto primário"},
 regrasTitulo:"Regras de investigação filosófica",fontesTitulo:"Referências de Filosofia e Tomismo",
 regras:["Identificar termos, premissas, conclusões e limites de argumentos.","Distinguir investigação filosófica, teologia católica e teste empírico; respeitar os métodos.","Reconhecer contexto histórico, tese de autor e ensinamento de fé sem caricaturas.","Não usar questões escolares para julgar pessoas ou substituir orientação profissional."],
 base:"Introdução aristotélico-tomista: Aristóteles Metafísica IX, Física II, Ética a Nicômaco II; Tomás de Aquino De ente et essentia e Suma Teológica I q.1–2, I–II q.55–70 e q.90–94; Fides et ratio, Catecismo e BNCC EM13CHS103. Trilha inicial da tradição clássica católica, não apresentação integral de toda a filosofia.",
 material:"Papel e lápis, leitura opcional de fontes legítimas. Sem experimentos físicos ou exposição de dados.",
 fontes:[
 {t:"Aristóteles — Metafísica IX (tr. W. D. Ross)",url:"https://classics.mit.edu/Aristotle/metaphysics.9.ix.html"},
 {t:"Aristóteles — Física II (tr. R. P. Hardie e R. K. Gaye)",url:"https://classics.mit.edu/Aristotle/physics.2.ii.html"},
 {t:"Aristóteles — Ética a Nicômaco II (tr. W. D. Ross)",url:"https://classics.mit.edu/Aristotle/nicomachaen.2.ii.html"},
 {t:"São Tomás — De ente et essentia",url:"https://www.corpusthomisticum.org/oee.html"},
 {t:"São Tomás — Suma I, q.1: doutrina sagrada",url:"https://www.corpusthomisticum.org/sth1001.html"},
 {t:"São Tomás — Suma I, q.2: existência de Deus",url:"https://www.corpusthomisticum.org/sth1002.html"},
 {t:"São Tomás — Suma I, q.2 (tradução inglesa histórica)",url:"https://www.newadvent.org/summa/1002.htm"},
 {t:"São Tomás — Suma I-II, q.55–70: virtudes",url:"https://www.corpusthomisticum.org/sth2055.html"},
 {t:"São Tomás — Suma I-II, q.90–92: lei",url:"https://www.corpusthomisticum.org/sth2090.html"},
 {t:"São Tomás — Suma I-II, q.93: lei eterna",url:"https://www.corpusthomisticum.org/sth2093.html"},
 {t:"São Tomás — Suma I-II, q.94: lei natural",url:"https://www.corpusthomisticum.org/sth2094.html"},
 {t:"São Tomás — Suma I-II, q.95–97: lei humana",url:"https://www.corpusthomisticum.org/sth2095.html"},
 {t:"São Tomás — Suma I, q.3–14: simplicidade e ser",url:"https://www.corpusthomisticum.org/sth1003.html"},
 {t:"São Tomás — Suma I, q.15–27, verdade na q.16",url:"https://www.corpusthomisticum.org/sth1015.html"},
 {t:"São Tomás — Suma I, q.75–76: pessoa e alma",url:"https://www.corpusthomisticum.org/sth1075.html"},
 {t:"São Tomás — Suma I, q.84–89: conhecimento",url:"https://www.corpusthomisticum.org/sth1084.html"},
 {t:"São Tomás — Suma I-II, q.6–21: atos humanos, q.18 moralidade",url:"https://www.corpusthomisticum.org/sth2006.html"},
 {t:"São Tomás — Suma II-II, q.47–56: prudência",url:"https://www.corpusthomisticum.org/sth3047.html"},
 {t:"São João Paulo II — Fides et ratio (1998)",url:"https://www.vatican.va/content/john-paul-ii/pt/encyclicals/documents/hf_jp-ii_enc_14091998_fides-et-ratio.html"},
 {t:"Catecismo — virtudes humanas e teologais",url:"https://www.vatican.va/archive/cathechism_po/index_new/p3s1cap1_1699-1876_po.html"},
 {t:"BNCC — Ciências Humanas no Ensino Médio",url:"https://www.gov.br/mec/pt-br/cne/bncc_ensino_medio.pdf#page=134"}
 ],
 cursos:{"16-18":{faixa:"16 a 18 anos",unidades:[u1,u2,etapa3.unidade]}},
 projetos:{"16-18":[P(1,"ft1.4","Caderno de conceitos","Distinguir noções e explicações filosóficas.",["Classificar questões por método.","Distinguir essência e existência.","Identificar ato e potência.","Aplicar quatro causas a artefato fictício."]),P(2,"ft2.4","Disputatio de iniciação","Investigar questão com rigor e respeito.",["Formular questão e duas objeções.","Consultar fonte primária.","Elaborar resposta e responder objeções.","Aplicar rubrica e indicar limites."]),etapa3.projeto]}
};
