import etapa2 from "./logica-expansao.mjs";
/** Dialética e lógica clássica elementar, com introdução formal moderna. Questões originais. */
const Q=(q,a,b,c,d,e)=>["mc",q,[a,b,c,d],0,e];
const V=(q,a,e)=>["vf",q,a,e];
const L=(id,t,ideia,q,txt,boss=false)=>({id,t,ideia,q,boss,m:{t:"Oficina de argumentos",txt,mat:"Papel, lápis e fichas",seg:"Use personagens e situações fictícias. Critique a inferência, não as pessoas; não divulgue conversas pessoais."}});
const U=(id,t,licoes)=>({n:1,t,cor:"#6d28d9",ins:{id,t:"Aprendiz da dialética"},licoes});
const a=U("loa1","Proposições, inferências e falácias",[
L("loa1.1","Termo, proposição e argumento","Um termo expressa um conceito; uma proposição afirma ou nega algo que pode ser verdadeiro ou falso. Uma oração interrogativa pode ter estrutura gramatical, mas não afirma algo por si. Um argumento oferece premissas como razões para uma conclusão. A verdade diz respeito à proposição; a validade dedutiva, ao vínculo entre premissas e conclusão.",[
Q("Qual expressão é uma proposição?","Alguns pássaros não voam.","Qual pássaro?","Leia o livro!","Pássaros","A primeira afirma algo que pode ser verdadeiro ou falso."),
Q("Em lógica, uma proposição pode ser:","verdadeira ou falsa","alta ou baixa","longa ou curta apenas","sempre verdadeira","Seu conteúdo é afirmado ou negado."),
Q("Em ‘A praça é pública’, qual é o predicado lógico?","ser pública","a praça","é uma pergunta","a vírgula","O predicado atribui algo à praça."),
Q("‘Todos os quadrados têm quatro lados. Esta figura é um quadrado. Logo, tem quatro lados.’ A conclusão é:","esta figura tem quatro lados","todos são círculos","esta figura é um quadrado","quatro lados são um argumento","O marcador ‘logo’ anuncia o resultado."),
Q("No argumento anterior, a primeira afirmação é:","premissa","conclusão","ordem","pergunta","Ela fornece uma razão para a conclusão."),
V("Toda pergunta é por si só uma proposição declarativa.",false,"Perguntas solicitam informação, não fazem necessariamente afirmação."),
Q("Qual é um termo sem afirmação completa?","árvore","A árvore cresceu.","Uma árvore caiu.","Há árvores.","A palavra isolada designa um conceito."),
Q("‘Não há maçãs na cesta’ é:","proposição negativa","proposição imperativa","pergunta","termo isolado","Nega a presença de maçãs."),
Q("O que pode conter um argumento sem premissas explicitadas?","premissa implícita","somente gritos","apenas uma verdade matemática","nenhuma conclusão","Razões podem estar subentendidas e devem ser explicitadas."),
V("Uma proposição não se torna verdadeira só por ser repetida.",true,"Repetição não comprova conteúdo.")
],"Escreva quatro proposições: duas verdadeiras, uma falsa e uma a verificar. Identifique termo, predicado e duas premissas em argumento próprio."),
L("loa1.2","Quantidade, negação e contradição","Na lógica categórica, A: todo S é P; E: nenhum S é P; I: algum S é P; O: algum S não é P. Na leitura quantificada adotada aqui, ‘algum’ significa pelo menos um; não supomos que toda classe esteja habitada. A e O, E e I são contraditórias. A e E podem ser ambas verdadeiras se S não tiver membros, por isso não usamos subalternação automática.",[
Q("‘Todo livro da caixa é azul’ tem forma:","A (universal afirmativa)","E (universal negativa)","I (particular afirmativa)","O (particular negativa)","Afirma P de todos S."),
Q("‘Nenhum lápis é vermelho’ tem forma:","E (universal negativa)","A (universal afirmativa)","I (particular afirmativa)","O (particular negativa)","Nega P de toda a classe."),
Q("‘Algumas flores são amarelas’ tem forma:","I","A","E","O","Algum S é P é I."),
Q("‘Algumas caixas não são vazias’ tem forma:","O","I","E","A","Algum S não é P é O."),
Q("Negação de ‘todos os cartões são verdes’:","algum cartão não é verde","nenhum cartão é verde","todos os cartões são vermelhos","algum cartão é verde","Basta um contraexemplo à universal."),
Q("Negação de ‘nenhum estudante trouxe lápis’:","algum estudante trouxe lápis","todo estudante trouxe lápis","ninguém trouxe livro","algum estudante não trouxe lápis","E e I são contraditórias."),
Q("Na leitura quantificada, ‘algum’ significa:","pelo menos um","exatamente um","mais da metade","todos sem exceção","Não limita o máximo nem exige maioria."),
V("‘Algum S não é P’ pode ser a negação de ‘Todo S é P’.",true,"É a contraditória da universal afirmativa."),
Q("Se uma caixa não tem cartões, ‘Todo cartão da caixa é azul’, na leitura formal, é:","verdadeira por vacuidade","falsa necessariamente","uma ordem","semanticamente idêntica a há um cartão azul","Não há contraexemplo; não afirma existência."),
V("De ‘Todo S é P’ sempre se deduz que existe algum S, sem outra premissa.",false,"Na leitura moderna, pode não existir nenhum S.")
],"Faça os quatro tipos A/E/I/O para uma classe fictícia de fichas. Use caixa vazia como caso-limite e explique as contraditórias."),
L("loa1.3","Silogismo e contraexemplo","Um silogismo categórico liga três termos por duas premissas. A conclusão relaciona o termo menor (sujeito) e o maior (predicado); o termo médio liga as premissas e não aparece na conclusão. Um argumento dedutivo válido não admite situação em que todas as premissas sejam verdadeiras e a conclusão falsa. Argumento sólido: válido, com premissas verdadeiras.",[
Q("Todos os triângulos são polígonos. Todos os equiláteros são triângulos. Logo:","todos os equiláteros são polígonos","todos os polígonos são equiláteros","nenhum equilátero é polígono","algum polígono não tem lados","A inclusão de classes é transitiva."),
Q("No silogismo acima, qual é o termo médio?","triângulos","polígonos","equiláteros","todos","Conecta as duas premissas."),
Q("Todos os gatos são mamíferos; todos os cães são mamíferos; logo, todos os cães são gatos. O argumento é:","inválido","válido e sólido","uma pergunta","uma definição","Compartilhar classe ampla não identifica as subclasses."),
Q("Nenhum réptil é mamífero; todas as cobras são répteis; logo:","nenhuma cobra é mamífero","todas as cobras são mamíferos","alguns mamíferos são cobras","todos os répteis são cobras","A exclusão da classe vale para a subclasse."),
Q("Qual teste refuta a validade dedutiva?","premissas verdadeiras e conclusão falsa num caso","uma premissa falsa isolada","uma conclusão verdadeira","um argumento longo","Esse caso é contraexemplo à validade."),
Q("Um argumento sólido é:","válido e com premissas verdadeiras","inválido com conclusão verdadeira","válido mas com premissa falsa","qualquer opinião sincera","Solidez reúne forma e conteúdo verdadeiros."),
V("Um argumento válido pode ter premissa falsa.",true,"A validade não garante a verdade efetiva das premissas."),
Q("‘Todo círculo é quadrado; todo quadrado é figura; logo todo círculo é figura.’ É:","válido, mas não sólido","inválido só pela conclusão","sólido, premissas verdadeiras","sem conclusão","Forma correta, primeira premissa falsa."),
Q("O termo que aparece nas premissas e não na conclusão é:","médio","maior","menor","predicado da conclusão","Ele faz a mediação entre os extremos."),
V("Uma conclusão verdadeira, sozinha, não prova a validade do raciocínio.",true,"Há argumentos inválidos que chegam a verdades por acaso.")
],"Desenhe círculos de classes para dois silogismos válidos. Construa outro inválido e encontre contraexemplo."),
L("loa1.4","Falácias e diálogo honesto","Uma falácia é um erro de raciocínio, não um mero desacordo. Em contexto, ataque pessoal desvia da tese; espantalho troca a tese por uma versão mais fraca; falso dilema omite alternativas; generalização apressada extrapola evidência pequena; petição de princípio pressupõe a própria tese. A tradição cristã pede verdade e respeito: corrigir sem humilhar.",[
Q("‘A ideia é falsa, pois seu autor tem roupas antigas.’ Qual erro?","ataque pessoal irrelevante","demonstração formal","analogia adequada","definição correta","A roupa não refuta a tese."),
Q("‘Você propôs reduzir o horário; portanto quer fechar a biblioteca.’ É:","espantalho","dilema válido","contraexemplo","modus ponens","Deturpa a proposta para atacá-la."),
Q("‘Ou usamos meu método, ou jamais aprenderemos.’ Sem excluir alternativas, é:","falso dilema","indução cuidadosa","silogismo sólido","descrição neutra","Outras possibilidades foram omitidas."),
Q("‘Vi dois livros caros; todos os livros são caros.’ É:","generalização apressada","dedução válida","regra universal demonstrada","negação lógica","Dois casos não sustentam o universal."),
Q("‘A regra é justa porque é uma regra justa.’ É:","petição de princípio","evidência independente","contraexemplo","modus tollens","Repete a tese em vez de oferecer suporte."),
Q("‘Mil pessoas acreditam nisso, logo é necessariamente verdade.’ É:","apelo à popularidade","medida de validade","prova matemática","negação do antecedente","Número de adeptos não demonstra a verdade."),
V("Discordar de alguém já é uma falácia.",false,"É possível discordar com boas razões."),
Q("Qual é a atitude mais honesta antes de responder?","reformular a tese sem deturpar","imputar má intenção","ignorar evidência contrária","mudar de assunto","Confirma o sentido e permite crítica justa."),
Q("Após descobrir erro na própria premissa, devemos:","corrigir e reavaliar a conclusão","ocultar o erro","culpar o interlocutor","repetir o argumento","A investigação busca verdade, não vitória."),
V("Reconhecer uma objeção válida pode melhorar o próprio argumento.",true,"A análise crítica permite revisão fundamentada.")
],"Faça uma disputa sobre horário fictício da biblioteca: escreva tese, duas razões, objeção em versão justa e resposta. Não use nomes reais.",true)
]);
const s=U("los1","Lógica formal e argumentação crítica",[
L("los1.1","Conectivos e interpretação","Na lógica proposicional clássica, P e Q representam proposições. ¬P inverte P; P ∧ Q exige ambas verdadeiras; P ∨ Q usa ou inclusivo (ao menos uma); P → Q é falsa só se P verdadeira e Q falsa; P ↔ Q é verdadeira quando têm o mesmo valor. A condicional material não representa toda causalidade ou promessa cotidiana.",[
Q("Se P=V e Q=F, ¬P é:","F","V","P ∧ Q","indefinido","A negação inverte o valor."),
Q("Se P=V e Q=F, P ∧ Q é:","F","V","não se decide","igual a P","Conjunção exige ambas verdadeiras."),
Q("Se P=V e Q=V, P ∨ Q inclusivo é:","V","F","indefinido","contradição","Basta uma verdadeira, e ambas podem ser."),
Q("Se P=V e Q=F, P → Q é:","F","V","igual a ¬Q","indefinido","É o único tipo de linha falsa."),
Q("Se P=F e Q=V, P → Q é:","V","F","contradição","igual a P","O antecedente falso torna a condicional material verdadeira."),
Q("Se P=F e Q=F, P ↔ Q é:","V","F","indefinido","¬P ∧ Q","Os valores coincidem."),
V("A verdade de P → Q basta para provar que P causa Q.",false,"A semântica material não afirma causalidade."),
Q("‘Não (P e Q)’ se escreve:","¬(P ∧ Q)","¬P ∧ Q","P ∨ Q","P ↔ Q","O parêntese determina o escopo da negação."),
Q("Qual fórmula significa ‘P e não Q’?","P ∧ ¬Q","¬P ∨ Q","P → Q","¬(P ∧ Q)","Negação só atinge Q."),
V("O ou inclusivo é verdadeiro quando ambas as proposições são verdadeiras.",true,"É a disjunção usual da lógica proposicional.")
],"Construa tabela com quatro linhas para P e Q e calcule os cinco conectivos. Explique a diferença entre condicional formal e causalidade."),
L("los1.2","Tabelas-verdade e validade","Com n proposições atômicas independentes, a tabela tem 2ⁿ valorações. Tautologia é verdadeira em todas; contradição, falsa em todas; contingência varia. Para verificar validade de argumento proposicional, procure linha em que todas as premissas sejam V e conclusão F. Um único contraexemplo refuta validade.",[
Q("Quantas linhas para duas átomicas independentes?","4","2","6","8","2²=4."),
Q("Quantas linhas para três átomicas independentes?","8","3","6","9","2³=8."),
Q("P ∨ ¬P é, na lógica clássica:","tautologia","contradição","contingência","premissa necessariamente falsa","P ou sua negação sempre é verdadeira."),
Q("P ∧ ¬P é:","contradição","tautologia","contingência","definição de implicação","Não podem ser simultaneamente verdadeiras."),
Q("P ∧ Q, com P/Q independentes, é:","contingência","contradição","tautologia","quantificador universal","É V na linha VV e F nas outras."),
Q("¬(P ∧ Q) é equivalente a:","¬P ∨ ¬Q","¬P ∧ ¬Q","P ∨ Q","¬(P ∨ Q)","Lei de De Morgan."),
Q("¬(P ∨ Q) é equivalente a:","¬P ∧ ¬Q","¬P ∨ ¬Q","P ∧ Q","P → Q","Negar o ou exige negar ambos."),
V("Uma tabela pode provar a validade sem verificar verdade efetiva das premissas.",true,"Validade é relação formal, não investigação factual."),
Q("Uma linha VV nas premissas e F na conclusão mostra:","invalidade","solidez","tautologia de cada premissa","verdade efetiva da conclusão","É contraexemplo formal."),
V("Se não há linha com todas as premissas V e conclusão F, o argumento proposicional é válido.",true,"Esse é o critério semântico.")
],"Construa tabelas das leis de De Morgan e de P ∧ Q. Assinale linhas de contraexemplo na comparação entre inferências."),
L("los1.3","Regras de inferência e erros formais","Modus ponens: P→Q, P, logo Q. Modus tollens: P→Q, ¬Q, logo ¬P. Afirmar o consequente (P→Q, Q, logo P) e negar o antecedente (P→Q, ¬P, logo ¬Q) não são formas válidas. O silogismo hipotético P→Q, Q→R, logo P→R é válido. Use exemplos independentes do tema.",[
Q("P→Q; P. Conclusão válida por modus ponens:","Q","¬Q","¬P","P ∧ ¬Q","A condição e antecedente permitem o consequente."),
Q("P→Q; ¬Q. Conclusão válida por modus tollens:","¬P","P","Q","P ∧ Q","Se P fosse V, Q não poderia ser F."),
Q("P→Q; Q; logo P. Qual falácia?","afirmação do consequente","negação do antecedente","modus ponens","silogismo hipotético","Q pode ser verdadeira por outra condição."),
Q("P→Q; ¬P; logo ¬Q. Qual falácia?","negação do antecedente","modus tollens","modus ponens","conjunção","Q pode ser V mesmo quando P é F."),
Q("P→Q; Q→R. Segue-se:","P→R","R→P","P ∧ R","¬P→¬R","Encadeia as condicionais."),
Q("P∨Q; ¬P. Segue-se:","Q","¬Q","P","P ∧ Q","P falsa exige Q verdadeira na disjunção."),
Q("P∧Q. Segue-se:","P","¬P","¬Q","P→¬Q","Eliminação de conjunção."),
Q("Contraexemplo de P→Q, Q, logo P:","P=F, Q=V","P=V, Q=V","P=V, Q=F","P=F, Q=F","As duas premissas são V e P é F."),
V("Negar o antecedente é sempre forma válida.",false,"A condicional não garante a inversa."),
Q("De P→Q, a forma logicamente equivalente é:","¬Q→¬P","Q→P","¬P→¬Q","P→¬Q","Contraposição na lógica clássica.")
],"Formalize quatro raciocínios cotidianos fictícios. Para os dois inválidos, produza linha contraexemplo."),
L("los1.4","Quantificadores, argumentos e objeções","Para uma classe S e predicado P, ‘todo S é P’ pode ser escrito ∀x(S(x)→P(x)); ‘algum S é P’ usa ∃x(S(x)∧P(x)). ¬∀x P(x) equivale a ∃x ¬P(x). Uma argumentação bem conduzida distingue dedução de indução, explicita pressupostos, avalia evidências e acolhe objeções. A dialética do Trivium não é autorização para manipular pessoas.",[
Q("Qual símbolo representa ‘para todo’?","∀","∃","¬","∧","Quantificador universal."),
Q("Qual símbolo representa ‘existe pelo menos um’?","∃","∀","∨","→","Quantificador existencial."),
Q("Todo S é P representa-se por:","∀x(S(x)→P(x))","∃x(S(x)∧P(x))","∀x(S(x)∧P(x))","¬∃x S(x)","O condicional restringe a classe S."),
Q("Algum S é P representa-se por:","∃x(S(x)∧P(x))","∀x(S(x)→P(x))","∃x(S(x)→P(x))","∀x¬P(x)","Há ao menos um membro de ambas classes."),
Q("Negação de ∀x P(x) é:","∃x ¬P(x)","∀x ¬P(x)","∃x P(x)","¬∃x P(x)","Há pelo menos um contraexemplo."),
Q("Uma indução a partir de amostra representativa fornece, em geral:","suporte ampliativo, não garantia dedutiva","necessidade lógica absoluta","conclusão sem evidência","uma única tautologia","A força é graduada e depende da amostra."),
V("Um argumento deve deixar explícitos os pressupostos relevantes quando são contestados.",true,"Isso permite avaliar a relação e a evidência."),
Q("Ao citar testemunho especializado, avalie:","competência, fonte e domínio","apenas número de seguidores","apenas tom de voz","somente fama","A evidência testimonial depende de pertinência e confiabilidade."),
Q("Em uma disputatio, a objeção deve ser:","apresentada de forma justa","caricaturada antes da resposta","omitida sempre","atribuída a pessoa real sem autorização","Responder à versão forte melhora investigação."),
V("Dignidade do interlocutor e validade de seu argumento são questões distintas.",true,"Respeite a pessoa ainda ao refutar a inferência.")
],"Elabore uma disputatio fictícia sobre organização da biblioteca: questão, tese, duas objeções, resposta fundamentada e revisão. Rotule dedução, indução e pressupostos.",true)
]);
const P=(lib,t,obj,pas)=>({n:1,lib,t,obj,mat:"Papel, lápis e fichas",pas,seg:"Use situações fictícias, critique ideias sem ataque pessoal.",des:"Reveja premissas, validade, verdade e objeções."});
export default{
 chave:"logica",nome:"Lógica e Dialética",titulo:"Curso de Lógica e Dialética",subtitulo:"Trivium: conceitos, proposições, silogismos, validade, lógica formal e falácias.",
 cores:{pri:"#6d28d9",pri2:"light-dark(#5b21b6,#c4b5fd)",sombra:"#4c1d95",acc:"#eab308",bg:"light-dark(#f5f3ff,#181425)",line:"light-dark(#ddd6fe,#42345c)",card:"light-dark(#ede9fe,#2a223c)"},
 niveis:[[0,"Aprendiz"],[1200,"Dialético"],[2800,"Analista"],[4800,"Argumentador"]],meta:["Meta cumprida!","Exercite a razão hoje"],
 link:{t:"Aristóteles — Organon, Analíticos Anteriores",txt:"Tradução histórica de A. J. Jenkinson, livro I. Leitura opcional com orientador; exercícios e explicações são próprios.",url:"https://classics.mit.edu/Aristotle/prior.1.i.html",a:"Consultar fonte clássica"},
 regrasTitulo:"Regras de estudo da Lógica",fontesTitulo:"Referências de Lógica",
 regras:["Distinguir termos, proposições e argumentos; verdade de proposições e validade dedutiva de inferências.","Na leitura categórica adotada, universais não afirmam existência; o ou é inclusivo.","Procurar contraexemplos, explicitar premissas, separar dedução e indução.","Corrigir erro com honestidade; criticar ideias, não pessoas. Não confundir fé com uma premissa formal universalmente aceita."],
 base:"Trivium e Organon de Aristóteles; introdução formal moderna conforme forall x: Calgary; BNCC/MEC EM13CHS103 e EM13LP05 como referências de argumentação; Catecismo §§2464–2478 sobre verdade e respeito. Questões próprias, trilha inicial sem pretensão de esgotar currículo.",
 material:"Papel, lápis e fichas; não precisa acessar fonte externa para praticar.",
 fontes:[
 {t:"Aristóteles — Da interpretação, tradução E. M. Edghill",url:"https://classics.mit.edu/Aristotle/interpretation.1.1.html"},
 {t:"Aristóteles — Analíticos Anteriores I, tradução A. J. Jenkinson",url:"https://classics.mit.edu/Aristotle/prior.1.i.html"},
 {t:"Aristóteles — Refutações sofísticas, tradução W. A. Pickard-Cambridge",url:"https://classics.mit.edu/Aristotle/sophist_refut.1.1.html"},
 {t:"Open Logic Project — forall x: Calgary (lógica formal, CC BY 4.0)",url:"https://forallx.openlogicproject.org/html/"},
 {t:"Open Logic Project — regras básicas de dedução",url:"https://forallx.openlogicproject.org/bookml/Ch17.html"},
 {t:"BNCC — Ciências Humanas e Sociais Aplicadas",url:"https://www.gov.br/mec/pt-br/cne/bncc_ensino_medio.pdf#page=134"},
 {t:"Aristóteles — Analíticos anteriores II",url:"https://classics.mit.edu/Aristotle/prior.2.ii.html"},
 {t:"Aristóteles — Analíticos posteriores I",url:"https://classics.mit.edu/Aristotle/posterior.1.i.html"},
 {t:"OpenStax — tipos de inferência",url:"https://openstax.org/books/introduction-philosophy/pages/5-4-types-of-inferences"},
 {t:"OpenStax — falácias informais",url:"https://openstax.org/books/introduction-philosophy/pages/5-5-informal-fallacies"},
 {t:"Catecismo — verdade e respeito, §§2464–2478",url:"https://www.vatican.va/archive/cathechism_po/index_new/p3s2cap2_2196-2557_po.html"}
 ],
 cursos:{"13-15":{faixa:"13 a 15 anos",unidades:[a,etapa2.unidades["13-15"]]},"16-18":{faixa:"16 a 18 anos",unidades:[s,etapa2.unidades["16-18"]]}},
 projetos:{"13-15":[P("loa1.4","Pequena disputa dialética","Distinguir verdade e validade; identificar falácias.",["Escrever tese e proposições.","Formar silogismo.","Buscar contraexemplo.","Responder objeção com respeito."]),...etapa2.projetos["13-15"]],"16-18":[P("los1.4","Caderno de raciocínio formal","Formalizar e avaliar argumentos com evidência.",["Montar tabela-verdade.","Demonstrar inferência válida.","Construir contraexemplo.","Realizar disputa e revisar tese."]),...etapa2.projetos["16-18"]]}
};
