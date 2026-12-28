import etapa2 from "./portugues-expansao.mjs";
/** Trilha inicial de Português: material original, não substitui currículo escolar. */
const Q=(p,c,d1,d2,d3,e)=>["mc",p,[c,d1,d2,d3],0,e];
const V=(p,c,e)=>["vf",p,c,e];
const L=(id,t,ideia,q,txt,boss=false)=>({id,t,ideia,q,boss,m:{t:"Prática com texto",txt,mat:"Caderno e lápis",seg:"Trabalhe com exemplos fictícios; leia em voz alta se desejar."}});
const U=(id,t,cor,ins,licoes)=>({n:1,t,cor,ins:{id,t:ins},licoes});
const k=U("pk1","Palavras, frases e leitura","#0e7490","Leitor atento",[
L("pk1.1","Letras e sílabas","As letras formam palavras. Uma sílaba é um grupo de sons pronunciado de uma vez: ca-sa tem duas sílabas. Cada sílaba tem som de vogal. Fale devagar e bata palmas para ouvir as partes.",
[
Q("Quantas sílabas tem casa?","2","1","3","4","Ca-sa."),
Q("Separe pato.","pa-to","p-ato","pat-o","p-a-to","Pa e to são duas sílabas."),
Q("Qual começa como bola?","bota","casa","dado","fita","Bo é a sílaba inicial."),
Q("Qual termina como janela?","vela","jogo","pato","mesa","As duas terminam em la."),
Q("Qual palavra tem uma sílaba?","sol","lua","bola","sapato","Sol se fala numa emissão."),
Q("Quantas sílabas tem banana?","3","1","2","4","Ba-na-na."),
V("Flor tem uma sílaba.",true,"Flor não se divide em duas sílabas."),
Q("Qual vogal falta em p_to para formar pato?","a","e","i","u","P-a-t-o."),
Q("Qual começa com a letra M?","mesa","sino","copo","lápis","Mesa se escreve com M."),
Q("Separe boneca.","bo-ne-ca","bon-eca","b-one-ca","bone-ca","São três sílabas: bo-ne-ca.")
],"Escreva cinco nomes de objetos, separe as sílabas e leia para alguém."),
L("pk1.2","Palavras com sentido","As palavras têm funções e sentidos: livro nomeia uma coisa; ler indica uma ação; bonito descreve. Em alguns contextos, duas palavras podem ter sentidos parecidos ou opostos.",
[
Q("Qual nomeia um animal?","gato","pular","azul","longe","Gato é nome de animal."),
Q("Qual indica uma ação?","correr","mesa","verde","escola","Correr é verbo."),
Q("Em 'flor amarela', qual descreve a flor?","amarela","flor","uma","jardim","Amarela indica a cor."),
Q("O contrário de quente é:","frio","morno","alto","macio","Frio contrasta com quente."),
Q("Qual é o contrário de abrir?","fechar","entrar","subir","acordar","Fechar é ação oposta."),
Q("Qual nomeia um lugar?","praça","cantar","triste","rápido","Praça nomeia um local."),
V("'Alegre' e 'contente' podem ter sentidos parecidos.",true,"Nesse contexto, são próximos."),
Q("Qual palavra indica uma qualidade?","limpo","janela","colher","andar","Limpo descreve."),
Q("Em 'Ana lê', o que Ana faz?","lê","Ana","escreve","dorme","A palavra lê indica a ação."),
Q("Qual grupo tem só nomes de coisas?","copo, lápis","correr, flor","azul, mesa","feliz, cantar","Copo e lápis nomeiam objetos.")
],"Escolha três objetos e diga nome, qualidade e o que se pode fazer com cada um."),
L("pk1.3","Frase e pontuação","Uma frase transmite uma mensagem. O ponto final encerra uma afirmação, a interrogação marca pergunta direta e a exclamação pode indicar surpresa, alegria ou ordem enfática. Dê espaço entre as palavras.",
[
Q("Complete: Onde está o lápis__","?","!",".",",","É uma pergunta direta."),
Q("Complete: Eu tenho um caderno__",".","?",";",",","Uma afirmação simples termina em ponto."),
Q("Qual está bem separada?","O gato dorme.","Ogato dorme.","O gatodorme.","Ogatodorme.","Cada palavra fica separada."),
Q("Qual sinal expressa entusiasmo em 'Que dia bonito__'?","!",".",";",":","A exclamação expressa emoção."),
Q("Qual frase é uma pergunta?","Você leu?","Eu já li.","Muito bem!","Leia a história.","A pergunta solicita resposta."),
V("Uma frase pode ter apenas uma palavra, como 'Silêncio!'.",true,"A palavra comunica uma mensagem no contexto."),
Q("Qual começa com maiúscula?","A lua surgiu.","a lua surgiu.","a Lua surgiu.","a lua Surgiu.","O início da frase pede maiúscula."),
Q("Qual final combina com 'Devolvi o livro'?","Devolvi o livro.","Devolvi o livro,","Devolvi o livro:","Devolvi o livro;","Em frase independente afirmativa, use ponto final."),
Q("Quantas palavras há em 'O sino toca'?","3","1","2","4","O, sino, toca."),
Q("Qual frase pede uma resposta?","Quando chega?","Muito obrigado!","O ônibus chegou.","Até amanhã!","Quando inicia a pergunta.")
],"Escreva um bilhete com uma afirmação, uma pergunta e uma exclamação."),
L("pk1.4","Ler, lembrar e contar","Leia: Lia achou uma chave na praça. Levou-a ao porteiro, que guardou a chave para devolvê-la. À tarde, a dona voltou procurando-a. Ler bem é observar o que o texto diz antes de imaginar o que não diz.",
[
Q("Quem achou a chave?","Lia","a dona","o porteiro","a professora","A primeira frase indica Lia."),
Q("Onde a chave foi achada?","na praça","na cozinha","na escola","no ônibus","O texto informa na praça."),
Q("A quem Lia entregou a chave?","ao porteiro","ao colega","à vizinha","à dona imediatamente","Lia a levou ao porteiro."),
Q("Por que o porteiro guardou a chave?","para devolvê-la","para vendê-la","para escondê-la","para pintá-la","O texto informa a finalidade."),
Q("Quando a dona voltou?","à tarde","de manhã","à noite","no dia seguinte","A terceira frase diz à tarde."),
V("O texto diz qual era a cor da chave.",false,"A cor não foi informada."),
Q("Qual é o primeiro fato narrado?","Lia achou a chave.","A dona então voltou.","O porteiro a guardou.","A dona começou a procurar.","O achado inicia a sequência narrada."),
Q("O que 'a' retoma em 'Levou-a ao porteiro'?","a chave","a praça","a dona","a tarde","Lia levou a chave."),
Q("Que título combina com o texto?","A chave perdida","Uma festa na escola","O cachorro da praça","Um passeio de ônibus","O episódio gira em torno da chave."),
V("Podemos afirmar que Lia encontrou a chave sem saber sua cor.",true,"O achado é explícito; a cor não foi dada.")
],"Conte a história com suas palavras e invente um final; diga claramente o que inventou.",true)
]);
const j=U("pj1","Gramática e compreensão","#1d4ed8","Guardião da palavra",[
L("pj1.1","Classes de palavras","Substantivo nomeia seres, objetos, sentimentos ou ideias. Adjetivo modifica substantivos; verbo pode expressar ação, estado ou acontecimento; artigo determina substantivo; pronome pode retomá-lo; advérbio modifica verbo, adjetivo ou outro advérbio. A classe depende do uso na frase.",
[
Q("Em 'A menina curiosa pesquisou', qual é o substantivo?","menina","curiosa","pesquisou","A","Menina nomeia a pessoa."),
Q("Em 'O jardim floresceu', qual é o verbo?","floresceu","jardim","O","flores","Floresceu expressa acontecimento."),
Q("Em 'As velas brancas', qual é o adjetivo?","brancas","velas","As","acendem","Brancas caracteriza velas."),
Q("Em 'Ela trouxe o livro', qual é o pronome pessoal?","Ela","livro","trouxe","o","Ela pode retomar uma pessoa."),
Q("Em 'O sino tocou ontem', qual indica tempo?","ontem","tocou","sino","O","Ontem é advérbio temporal."),
Q("Em 'Um aluno chegou', 'um' é:","artigo indefinido","pronome pessoal","advérbio de modo","conjunção coordenativa","Determina aluno sem identificá-lo."),
Q("Em 'Cantei suavemente', qual é o advérbio?","suavemente","cantei","canto","cantor","Indica o modo de cantar."),
V("Em 'O verde da folha', verde funciona como substantivo.",true,"O artigo introduz a cor como nome."),
Q("Em 'A alegria cresceu', alegria é:","substantivo","verbo de ação","advérbio temporal","pronome demonstrativo","Nomeia um sentimento."),
Q("Em 'Pedro e Ana leem', 'e' é:","conjunção","verbo de ação","artigo definido","adjetivo qualificativo","Liga os dois nomes.")
],"Escolha quatro frases próprias e marque substantivos, verbos, adjetivos e outras classes encontradas."),
L("pj1.2","Sujeito e predicado","Uma oração tem verbo ou locução verbal. Sujeito é o termo de que se declara algo, quando existe; predicado é o que se declara. O núcleo é a palavra central do sujeito, normalmente substantivo ou pronome. A posição do sujeito pode mudar; nem sempre ele pratica ação.",
[
Q("Em 'O sino tocou cedo', qual é o sujeito?","O sino","tocou cedo","cedo","tocou","A declaração refere-se ao sino."),
Q("Em 'A pequena equipe venceu', qual é o núcleo do sujeito?","equipe","pequena","venceu","A","Equipe é o nome central."),
Q("Em 'Os livros chegaram', qual é o predicado?","chegaram","Os livros","livros","Os","Chegaram declara algo dos livros."),
Q("Em 'Chegou o carteiro', qual é o sujeito?","o carteiro","chegou","o","não há sujeito","O verbo concorda com carteiro."),
Q("Em 'O gato e o cão dormem', quantos núcleos há?","2","1","3","4","Gato e cão."),
Q("Em 'Estudamos à tarde', qual sujeito está subentendido?","nós","eles","eu","vós","A forma verbal indica nós."),
V("Em 'A casa foi pintada', a casa é sujeito mesmo sem pintar.",true,"O sujeito recebe a ação na voz passiva."),
Q("Em 'A árvore parece seca', qual é o sujeito?","A árvore","parece seca","seca","parece","A declaração é sobre a árvore."),
Q("Em 'O vento derrubou a folha', qual é o predicado completo?","derrubou a folha","a folha","O vento","vento derrubou","Predicado inclui verbo e complemento."),
Q("Em 'A professora e o aluno chegaram', o sujeito é:","composto","simples com um núcleo","indeterminado pelo verbo","oculto pela desinência","Há dois núcleos.")
],"Transforme três frases com sujeito simples em sujeito composto; ajuste o verbo."),
L("pj1.3","Concordância e pontuação","Na norma-padrão, o verbo geralmente concorda com o sujeito em pessoa e número. Adjetivos e artigos concordam com o substantivo em gênero e número. A vírgula separa elementos de lista, vocativos e certos termos deslocados; não separe sujeito do verbo sem motivo.",
[
Q("Complete: As crianças __ cedo.","chegaram","chegou","cheguei","chegarás","Sujeito plural, verbo plural."),
Q("Complete: Nós __ todos os dias.","lemos","lê","leem","leio","Nós exige a primeira pessoa plural."),
Q("Qual combinação concorda?","casas antigas","casas antigo","casa antigas","casas antiga","Feminino plural em ambos."),
Q("Qual é a forma adequada para chamar alguém?","Ana, venha aqui.","Ana venha, aqui.","Ana venha aqui,","Ana, venha, aqui.","A vírgula separa o vocativo Ana."),
Q("Qual lista está pontuada?","Li livros, cartas e poemas.","Li, livros cartas e poemas.","Li livros cartas, e poemas.","Li livros, cartas, e, poemas.","Separe os itens, mantendo a ligação final."),
Q("Escolha a frase sem erro de concordância.","O aluno e a aluna leram.","O aluno e a aluna leu.","O aluno e a aluna li.","O aluno e a aluna lerá.","Dois núcleos pedem plural nesse caso."),
V("Em 'Os meninos, brincam', a vírgula é desnecessária.",true,"Não separe sujeito e predicado nesse caso."),
Q("Complete: A flor e a folha estão __.","secas","seco","seca","secos","Dois nomes femininos, adjetivo no feminino plural."),
Q("Qual frase pontua corretamente o discurso direto?","Ela disse: — Sim!","Ela, disse — Sim!","Ela disse —: Sim!","Ela disse, Sim!,","Os dois-pontos anunciam a fala."),
Q("Complete: Pedro e eu __ juntos.","estudamos","estudam","estuda","estudo","Pedro e eu equivalem a nós.")
],"Revise um parágrafo de cinco linhas: circule verbos, confira a concordância e pontuação."),
L("pj1.4","Gêneros e evidências","Gênero textual responde a uma situação de comunicação. Um convite informa ocasião, local e data; uma receita orienta etapas; uma notícia relata fatos de interesse; uma narrativa conta acontecimentos. Em qualquer gênero, diferencie o dado explícito da inferência ou opinião.",
[
Q("Qual gênero ensina a preparar um bolo?","receita","poema lírico","notícia jornalística","bilhete de desculpa","Uma receita organiza ingredientes e etapas."),
Q("Em 'Venha à festa sábado às 15h', o gênero mais provável é:","convite","relatório de pesquisa","receita culinária","verbete enciclopédico","Convida para evento."),
Q("Uma notícia deve distinguir principalmente:","fatos e opiniões","sujeito e vogal tônica","receita e ingredientes","verso e rima","Atribua opiniões e identifique fatos."),
Q("Qual trecho é narrativo?","Lia abriu a carta e sorriu.","Misture os três ingredientes.","Vendo uma bicicleta usada.","Entrada somente às 8h.","Há ações encadeadas de personagem."),
Q("Qual dado falta em 'Reunião amanhã às 8h'?","local","horário","tipo de evento","referência ao dia","O local não foi dado."),
Q("Qual finalidade de um verbete de dicionário?","explicar uma palavra","contar toda uma aventura","pedir doação às famílias","anunciar uma promoção","O verbete registra sentidos e usos."),
V("Uma opinião pode estar numa notícia quando é atribuída a quem a expressou.",true,"A atribuição distingue fala de informação verificada."),
Q("Em 'A biblioteca abriu às 9h; foi maravilhoso', qual trecho é opinião?","foi maravilhoso","abriu às 9h","A biblioteca","às 9h","Maravilhoso avalia subjetivamente."),
Q("Qual informação deveria constar em um aviso de prazo?","data limite","nome de toda a família","ingredientes de receita","rima do título","O prazo precisa indicar quando termina."),
Q("Qual reescrita é mais clara para um convite?","Festa domingo, 15h, na praça.","Venha um dia, em algum lugar.","Haverá coisas para ver depois.","Você sabe quando, apareça lá.","Data, hora e lugar explícitos.")
],"Escreva um convite fictício e uma notícia de três frases sobre o mesmo evento; compare finalidades.",true)
]);
const a=U("pa1","Sintaxe do período e gêneros","#7c3aed","Analista de orações",[
L("pa1.1","Sujeitos e predicados","Na gramática tradicional, sujeito simples tem um núcleo, composto admite mais de um, oculto é recuperável, indeterminado não se identifica; há orações sem sujeito. Predicado verbal tem verbo significativo como núcleo; nominal tem predicativo ligado a verbo de ligação; verbo-nominal reúne ação e predicativo. O verbo deve ser analisado em contexto.",
[
Q("Em 'Choveu muito ontem', a oração é:","sem sujeito","de sujeito composto","de sujeito oculto nós","de sujeito simples chuva","Chover, em sentido meteorológico, é impessoal."),
Q("Em 'Chegaram os visitantes', o sujeito é:","simples","indeterminado","oculto na desinência","oração sem sujeito","Visitantes é o único núcleo."),
Q("Em 'Os alunos saíram cansados', o predicado é:","verbo-nominal","nominal sem ação","verbal sem predicativo","oração sem predicado","Saíram exprime ação e cansados descreve os alunos."),
Q("Em 'A turma permaneceu atenta', qual é o núcleo do predicado nominal?","atenta","permaneceu","A turma","turma","Atenta é predicativo do sujeito."),
Q("Em 'Havia dois cadernos', o sujeito é:","inexistente","oculto eles","simples dois cadernos","indeterminado pelo verbo","Haver com sentido de existir é impessoal."),
Q("Em 'Precisa-se de ajudantes', na análise tradicional, o sujeito é:","indeterminado","simples ajudantes","composto de ajudantes","oculto em primeira pessoa","Verbo indireto e se indeterminador."),
Q("Em 'Os alunos organizaram a sala', o predicado é:","verbal","nominal com qualidade","verbo-nominal por estado","inexistente na frase","Organizaram é núcleo significativo sem predicativo."),
V("Em 'Estamos atentos', o sujeito é oculto, nós.",true,"A terminação verbal identifica nós."),
Q("Em 'O pai e a filha leram', o sujeito é:","composto","simples com um núcleo","indeterminado sem agente","oculto em terceira pessoa","Pai e filha são núcleos."),
Q("Em 'Considero o exercício difícil', difícil é:","predicativo do objeto","adjunto adverbial de lugar","verbo de ligação","núcleo do sujeito","Difícil atribui propriedade ao objeto exercício.")
],"Analise sujeito, predicado e núcleos em cinco orações próprias; inclua uma oração impessoal."),
L("pa1.2","Frase, oração, período e proposição","Frase comunica; oração se organiza em torno de verbo ou locução verbal; período é uma frase constituída por uma ou mais orações. Na lógica, proposição é um enunciado declarativo que admite verdade ou falsidade; não se confunde necessariamente com oração gramatical. Em alguns manuais, proposição é usada como sinônimo de oração: declare o sentido adotado.",
[
Q("Qual frase não tem verbo?","Que alegria!","Ela sorriu.","Cheguei cedo.","Vamos estudar.","Que alegria transmite mensagem sem verbo."),
Q("Quantas orações há em 'Lia leu e Paulo escreveu'?","2","1","3","4","Dois verbos em duas orações."),
Q("Qual é um período simples?","A turma vai estudar.","Cheguei e sentei.","Se chover, fico.","Disse que viria.","Vai estudar forma uma locução verbal."),
Q("Qual enunciado é proposição no sentido lógico?","A Terra é um planeta.","Abra o caderno agora!","Você terminou a tarefa?","Que surpresa agradável!","Pode ser avaliado como verdadeiro ou falso."),
Q("Qual período é composto?","Li o livro e fiz anotações.","Lia estava lendo.","O menino vai correr.","A sala ficou limpa.","Há duas orações autônomas coordenadas."),
V("Toda frase tem necessariamente um verbo.",false,"Frases nominais não precisam de verbo."),
Q("Quantas orações há em 'Quando o sino tocar, entraremos'?","2","1","3","4","Tocar e entraremos."),
Q("Qual expressão constitui locução verbal?","estava escrevendo","caderno azul","aluno e mestre","perto de casa","Auxiliar estava e principal escrevendo."),
Q("Em 'Estude, porque amanhã haverá prova', o conectivo é:","porque","estude","amanhã","prova","Porque introduz explicação."),
V("Uma proposição lógica falsa continua sendo proposição.",true,"Ter valor de verdade possível é diferente de ser verdadeira.")
],"Escreva uma frase nominal, um período simples, um composto e uma proposição lógica; explique as diferenças."),
L("pa1.3","Coordenação e subordinação","Orações coordenadas ligam-se sem que uma exerça função sintática dentro da outra; subordinadas desempenham função em relação à oração principal. Substantivas podem funcionar como sujeito ou complemento; adjetivas modificam nome; adverbiais expressam circunstâncias. O conectivo e a estrutura juntos orientam a análise.",
[
Q("Em 'Li, mas não concluí', a segunda oração é:","coordenada adversativa","subordinada substantiva subjetiva","subordinada adverbial temporal","subordinada adjetiva restritiva","Mas expressa oposição entre orações coordenadas."),
Q("Em 'Espero que você venha', a subordinada é:","substantiva objetiva direta","adverbial condicional","adjetiva explicativa","coordenada alternativa","Que você venha completa espero."),
Q("Em 'Quando chegou, sentou-se', a subordinada é:","adverbial temporal","substantiva objetiva indireta","adjetiva restritiva","coordenada conclusiva","Indica o tempo de sentar-se."),
Q("Em 'O livro que comprei sumiu', 'que comprei' é:","adjetiva restritiva","substantiva subjetiva","adverbial concessiva","coordenada aditiva","Identifica a qual livro se refere."),
Q("Em 'Embora chovesse, saímos', a relação é:","concessão","condição necessária","conclusão lógica","finalidade pretendida","Embora marca obstáculo que não impediu a ação."),
Q("Em 'Se estudar, entenderá', a subordinada indica:","condição","oposição adversativa","tempo passado","causa já realizada","Se introduz hipótese condicional."),
Q("Em 'É necessário que todos leiam', a subordinada é:","substantiva subjetiva","adverbial comparativa","coordenada explicativa","adjetiva restritiva","A leitura de todos é o sujeito de é necessário."),
Q("Em 'Ele estuda para que aprenda', a subordinada expressa:","finalidade","concessão inesperada","alternância de opções","tempo simultâneo","Para que indica finalidade."),
V("Em 'Li e escrevi', as duas orações estão coordenadas.",true,"E liga duas ações sem subordinação sintática."),
Q("Em 'Saiu porque estava atrasado', a oração introduzida por porque é:","adverbial causal","adjetiva explicativa","substantiva subjetiva","coordenada alternativa","Explica a causa da saída.")
],"Crie pares de orações conectadas por mas, embora, porque e se; explique o vínculo de cada par."),
L("pa1.4","Gêneros, coesão e análise","Um texto coeso orienta o leitor: pronomes têm referentes identificáveis, conectivos mostram relações e a pontuação organiza sentidos. Uma notícia, artigo de opinião, crônica ou carta de reclamação tem finalidade própria. Um argumento pede evidências; literatura pode criar personagens e acontecimentos imaginários.",
[
Q("Qual trecho sinaliza uma conclusão?","Logo, o plano precisa mudar.","Embora o plano pareça bom…","Por exemplo, no sábado…","Enquanto esperamos a resposta…","Logo introduz conclusão no contexto."),
Q("No artigo de opinião, é essencial:","defender uma tese","listar só ingredientes de receita","usar apenas diálogos inventados","não apresentar razão alguma","Argumentos sustentam uma posição."),
Q("Em 'A mochila estava aberta. Ela caiu', o referente de 'ela' é:","a mochila","uma pessoa não mencionada","o verbo estava","o adjetivo aberta","Retoma o substantivo feminino anterior."),
Q("Qual reescrita elimina dúvida sobre quem estava molhado em 'Vi o cão de Paulo molhado', se era o cão?","O cão de Paulo estava molhado quando o vi.","Vi Paulo com seu cão, molhado.","Molhado, vi o cão de Paulo.","Vi o cão com Paulo molhado.","A primeira oração atribui molhado diretamente a cão."),
Q("Qual gênero costuma solicitar solução formal de um problema?","carta de reclamação","conto de fantasia","poema de amor","receita culinária","Apresenta queixa e pedido."),
Q("Uma crônica pode usar ficção para:","refletir sobre o cotidiano","garantir uma prova científica","substituir qualquer documento oficial","demonstrar que todo relato é factual","É um gênero literário que pode ficcionalizar."),
V("Um relato fictício não se torna fato só por ter data e lugar.",true,"Elementos realistas não são prova de ocorrência."),
Q("Qual frase usa contraste explícito?","O plano era bom, contudo custava caro.","O plano era bom e era barato.","O plano era bom, portanto funcionou.","O plano era bom, por exemplo na escola.","Contudo marca oposição."),
Q("Qual trecho fornece evidência verificável para 'a sala é pequena'?","A sala mede 3 m por 2 m.","A sala é horrivelmente pequena.","Todo mundo acha a sala horrível.","Ninguém gosta da sala mesmo.","Medidas podem ser verificadas."),
Q("Em 'Alguns alunos faltaram; portanto a turma estava incompleta', portanto marca:","conclusão","alternância de fatos","exemplo de exceção","concessão inesperada","A segunda oração decorre da primeira.")
],"Escreva um pequeno artigo de opinião sobre leitura: tese, razão, evidência, possível objeção e conclusão.",true)
]);
const s=U("ps1","Gramática, lógica e retórica","#9a3412","Argumentador prudente",[
L("ps1.1","Sintaxe e precisão","No Trivium, a gramática ajuda a dizer com clareza o que se pensa. A ordem dos termos e a pontuação alteram sentidos; concordância e regência orientam a escrita formal. O português falado admite variedades legítimas: conhecer a norma-padrão amplia as escolhas, não diminui falantes. Analise o papel de cada termo antes de corrigir.",
[
Q("Qual é a forma recomendada na norma-padrão com haver existencial?","Havia indícios.","Haviam indícios.","Havia existiam indícios.","Havíam muitos indícios.","Haver existencial é impessoal, no singular."),
Q("Qual alternativa tem concordância adequada com existir?","Existiam razões.","Existia razões.","Existia as razões.","Existe várias razões.","Existir concorda com razões, sujeito."),
Q("Em 'A professora comunicou aos alunos o resultado', 'aos alunos' é:","objeto indireto","sujeito de comunicou","predicativo do sujeito","adjunto adnominal de resultado","É complemento preposicionado de comunicou."),
Q("Em 'A decisão que tomamos foi justa', que é:","pronome relativo","conjunção coordenativa","advérbio de intensidade","substantivo abstrato","Retoma decisão e exerce função na subordinada."),
Q("Qual escrita formal é adequada ao verbo assistir, no sentido de ver?","Assisti ao debate.","Assisti do debate.","Assisti no debate.","Assisti pelo debate.","A regência tradicional nesse sentido pede a."),
Q("Em 'Os livros foram lidos pelos alunos', 'pelos alunos' é:","agente da passiva","objeto direto do verbo foram","sujeito da oração","predicativo dos livros","Indica quem praticou a ação."),
Q("Em 'As propostas, embora caras, foram aceitas', as vírgulas isolam:","expressão concessiva","objeto direto do verbo","sujeito de foram","agente da voz passiva","Embora caras intercala uma concessão."),
V("Em 'Os alunos que estudaram passaram', a relativa restringe o grupo.",true,"Sem vírgulas, que estudaram delimita quais alunos."),
Q("Qual forma elimina ambiguidade se só alguns alunos faltaram?","Alguns alunos faltaram.","Todos os alunos não vieram.","Os alunos não vieram todos eles.","Não veio aluno nenhum deles.","Alguns explicita alcance parcial."),
Q("Qual frase respeita concordância do particípio na voz passiva?","Foram aceitas as propostas.","Foi aceitas as propostas.","Foram aceito as propostas.","Era aceitado as propostas.","O particípio concorda com propostas.")
],"Escolha um texto próprio, identifique duas construções ambíguas e explique as reescritas."),
L("ps1.2","Argumentos: tese, razões e evidências","Uma tese é uma posição defendida. Uma razão explica por que aceitá-la; evidência sustenta a razão. Uma conclusão não fica verdadeira só porque soa elegante. Separe afirmações verificáveis, julgamentos de valor e inferências; testar a ligação entre premissas e conclusão é tarefa da lógica.",
[
Q("Em 'Deveríamos ampliar a leitura diária, pois a prática desenvolve fluência', qual é a tese?","Ampliar a leitura diária.","A prática desenvolve fluência.","Fluência é uma palavra.","Ler é um verbo regular.","O primeiro segmento defende uma proposta."),
Q("Qual evidência é mais relevante para comparar preços?","Duas notas da mesma data.","Um palpite de alguém famoso.","Uma frase bonita sobre economia.","Uma lembrança sem valor registrado.","Notas comparáveis permitem verificar os preços."),
Q("Qual termo geralmente anuncia uma razão?","porque","portanto","por fim","apesar disso","Porque pode introduzir justificativa."),
Q("Qual termo geralmente anuncia conclusão?","portanto","embora","enquanto","caso","Portanto marca consequência inferida."),
Q("Qual afirmação é verificável por medição?","O trajeto tem 2 km.","O trajeto é o melhor de todos.","O trajeto é perfeitamente agradável.","O trajeto deveria ser mais admirado.","Distância pode ser medida."),
Q("Qual conclusão segue de 'Todo quadrado é retângulo; esta figura é quadrado'?","Esta figura é retângulo.","Todo retângulo é quadrado.","Esta figura é a maior existente.","Nenhum quadrado é retângulo.","A conclusão aplica a premissa geral."),
V("Uma opinião sincera pode estar equivocada.",true,"Sinceridade e verdade são propriedades distintas."),
Q("Qual é uma generalização indevida?","Dois atrasaram; todos chegam sempre atrasados.","Dois alunos chegaram atrasados.","Alguns alunos talvez se atrasem.","Não sabemos a frequência dos atrasos.","Dois casos não provam regra universal."),
Q("Qual é um exemplo de ataque pessoal em vez de refutação?","Ele é antipático, logo está errado.","O número citado não confere.","A premissa contraria o registro.","A conclusão não decorre da premissa.","A personalidade não refuta o argumento."),
Q("Qual reação é adequada diante de dados insuficientes?","Suspender o juízo.","Inventar uma certeza conveniente.","Escolher o relato que mais agrada.","Acusar sem verificar fonte.","A falta de evidência justifica não concluir.")
],"Construa uma tese e duas razões; para cada razão, escreva qual evidência seria necessária."),
L("ps1.3","Retórica e honestidade intelectual","A retórica é a arte de comunicar de modo adequado ao público, ao propósito e à situação. A tradição distingue ethos (credibilidade do orador), pathos (afetos do público) e logos (argumentação). Nenhum deles autoriza enganar. Uma objeção justa deve representar a posição contrária com fidelidade antes de respondê-la.",
[
Q("A credibilidade demonstrada pelo orador relaciona-se a:","ethos","pathos emotivo","logos demonstrativo","hipérbato sintático","Ethos é o caráter percebido do orador."),
Q("Apelar à compaixão relaciona-se sobretudo a:","pathos","ethos do autor","logos formal","concordância nominal","Pathos procura mobilizar afetos."),
Q("Oferecer evidência e raciocínio relaciona-se a:","logos","pathos","ethos","metáfora","Logos é a dimensão argumentativa."),
Q("Qual resposta representa de modo fiel a objeção?","Você teme o custo; vejamos o orçamento.","Você odeia livros, por isso discorda.","Só um tolo discutiria a proposta.","Nunca houve preocupação com custo.","A primeira reconhece a razão da discordância."),
Q("Qual exemplo contém apelo emocional sem prova?","Se você gosta dos filhos, aceite este preço.","O preço é R$ 100 segundo a nota.","Duas propostas têm o mesmo prazo.","A garantia consta do contrato.","Afeto não demonstra que um preço seja adequado."),
Q("Qual escolha é adequada a uma carta formal?","Solicito a revisão do prazo.","Bora mudar esse troço logo.","Muda isso aí sem papo nenhum.","Mano, dá um jeito nisso aí.","O registro formal é adequado à situação."),
V("A credibilidade de um orador dispensa examinar suas evidências.",false,"Uma pessoa confiável também pode errar."),
Q("Qual técnica aumenta clareza sem enganar?","Definir termos ambíguos.","Omitir dados que enfraquecem a tese.","Alterar citações do interlocutor.","Apresentar boato como fato confirmado.","Definições ajudam o leitor a verificar a tese."),
Q("Qual expressão é uma modalização de incerteza?","É possível que…","É absolutamente indiscutível que…","Confirma-se sem exceção que…","Todos sabem com certeza que…","Possível explicita falta de certeza."),
Q("Qual procedimento é adequado quando uma citação foi corrigida?","Atualizar o texto e indicar o erro.","Ocultar a correção do leitor.","Trocar o sentido da frase citada.","Atribuir a outro autor sem verificar.","A honestidade intelectual pede correção.")
],"Prepare uma fala de um minuto sobre cuidado com livros. Marque ethos, pathos e logos; revise uma afirmação imprecisa."),
L("ps1.4","Ler criticamente e escrever","Leia a composição didática original: A biblioteca da escola recebeu quarenta livros. Alguns alunos propuseram ampliar o horário de empréstimo, porque muitos estudam pela manhã. Outros advertiram que a equipe é pequena. Um bom texto argumentativo registra dados, ressalvas e propostas concretas; não inventa consensos. Revise tese, progressão, fontes e coerência.",
[
Q("Qual informação o texto dá em número?","quarenta livros","quarenta funcionários","quarenta leitores inscritos","quarenta horários disponíveis","O número refere-se aos livros recebidos."),
Q("Qual proposta é registrada?","ampliar o horário","fechar a biblioteca definitivamente","vender todos os livros novos","reduzir o empréstimo a um dia","Alguns alunos defendem ampliar o empréstimo."),
Q("Qual objeção aparece no texto?","equipe pequena","ausência total de leitores","quarenta livros danificados","falta de espaço comprovada","A equipe pequena é expressamente mencionada."),
Q("Qual conclusão seria precipitada?","Todos os alunos apoiaram a proposta.","A biblioteca recebeu livros.","Houve uma proposta de ampliação.","Houve preocupação com a equipe.","Alguns não permite concluir todos."),
Q("Qual dado ajudaria a decidir a mudança?","escala de funcionários","cor da capa de cada livro","marca do lápis de um aluno","nome do autor mais admirado","A escala informa disponibilidade."),
Q("Qual formulação preserva a ressalva?","Testar novo horário se houver equipe.","Ampliar sem conferir os recursos.","A equipe pequena não existe.","Todos aceitaram e não há problema.","A condição considera a objeção."),
V("A expressão 'outros advertiram' indica outra posição, não sua veracidade automática.",true,"Registra uma fala que pode ser investigada."),
Q("Qual trecho descreve um movimento argumentativo de refutação com evidência?","A escala permite mais uma hora, segundo o registro.","Quem discorda não gosta de leitura.","Todo plano de biblioteca é perfeito.","Não preciso justificar o que digo.","O registro pode sustentar resposta à objeção."),
Q("Qual resumo distingue adequadamente dado e proposta?","Chegaram 40 livros; sugeriu-se ampliar o horário.","Chegaram 40 leitores; o horário já mudou.","Todos aprovaram uma reforma dos prédios.","A biblioteca recebeu funcionários e encerrou empréstimos.","Mantém fato e proposta sem inventar resultado."),
Q("Qual é o melhor próximo passo para revisar uma tese?","Conferir fontes e relação entre razões.","Eliminar toda objeção sem ler.","Aumentar adjetivos para parecer certo.","Repetir a tese sem apresentar dados.","A revisão testa clareza e sustentação.")
],"Produza uma carta argumentativa fictícia à biblioteca: tese, dois dados claramente indicados, objeção, resposta e proposta. Não apresente dados inventados como reais.",true)
]);
const P=(lib,t,obj,pas)=>({n:1,lib,t,obj,mat:"Caderno, lápis e textos próprios",pas,seg:"Use situações fictícias ou públicas; não exponha dados pessoais.",des:"Releia para alguém, ouça sugestões e faça uma segunda versão."});
for(const [u,p] of [[k,"Lia achou uma chave na praça. Levou-a ao porteiro, que guardou a chave para devolvê-la. À tarde, a dona voltou procurando-a."],[s,"A biblioteca da escola recebeu quarenta livros. Alguns alunos propuseram ampliar o horário de empréstimo, porque muitos estudam pela manhã. Outros advertiram que a equipe é pequena."]]) for(const q of u.licoes[3].q) q[1]=p+" "+q[1];
export default {
 chave:"portugues",nome:"Português",titulo:"Curso de Português",subtitulo:"Gramática, leitura, lógica e retórica em trilhas por idade: aprender a dizer com clareza, ouvir com atenção e argumentar com honestidade.",
 cores:{pri:"#0e7490",pri2:"light-dark(#155e75,#67e8f9)",sombra:"#164e63",acc:"#eab308",bg:"light-dark(#f0f9ff,#0c1821)",line:"light-dark(#d1e5ed,#253642)",card:"light-dark(#e6f2f6,#172b35)"},
 niveis:[[0,"Aprendiz"],[1200,"Leitor"],[2800,"Gramático"],[4800,"Argumentador"]],
 meta:["Meta cumprida!","Leia e pratique hoje"],link:{t:"BNCC — Língua Portuguesa",txt:"Referência curricular oficial do MEC. As trilhas trabalham habilidades selecionadas; os exemplos e as questões são originais.",url:"https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf",a:"Consultar a BNCC (PDF)"},
 fontesTitulo:"Fontes de língua e escrita",fontes:[{t:"MEC — BNCC Língua Portuguesa",url:"https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf"},{t:"Planalto — Acordo Ortográfico, Decreto 6.583/2008",url:"https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6583.htm"},{t:"Academia Brasileira de Letras — VOLP",url:"https://www.academia.org.br/nossa-lingua/vocabulario-ortografico"}],
 regrasTitulo:"Regras de estudo",regras:["Leia o enunciado com calma; diga por que escolheu a resposta.","Respeite outras formas de falar e aprenda também a norma-padrão para situações formais.","Ao citar outra pessoa, não mude o sentido de suas palavras.","Diferencie fatos, opiniões e hipóteses; corrija erros encontrados."],
 base:"Referência: BNCC/MEC, Língua Portuguesa, anos iniciais (p. 99–119), anos finais (p. 189–191) e Ensino Médio (p. 507); Acordo Ortográfico, Decreto 6.583/2008. O Trivium orienta a progressão de gramática, lógica e retórica; Aristóteles, Retórica I.2, fundamenta ethos, pathos e logos. Exemplos, textos e questões de elaboração didática original; nenhuma cobertura curricular integral é alegada.",
 material:"Caderno, lápis, textos próprios, livros da família e, quando possível, leitura compartilhada.",
 cursos:{"6-8":{faixa:"6 a 8 anos",leitor:true,unidades:[k,etapa2.unidades["6-8"]]},"9-12":{faixa:"9 a 12 anos",unidades:[j,etapa2.unidades["9-12"]]},"13-15":{faixa:"13 a 15 anos",unidades:[a,etapa2.unidades["13-15"]]},"16-18":{faixa:"16 a 18 anos",unidades:[s,etapa2.unidades["16-18"]]}},
 projetos:{"6-8":[P("pk1.4","Minilivro de frases","Criar quatro páginas de texto e desenho.",["Escolher personagem e lugar.","Escrever três frases e uma pergunta.","Desenhar o que aconteceu.","Ler o minilivro em voz alta."]),...etapa2.projetos["6-8"]],"9-12":[P("pj1.4","Jornal da família fictícia","Distinguir notícia e opinião.",["Inventar um acontecimento fictício.","Redigir notícia com data e local fictícios.","Marcar sujeitos e verbos.","Redigir uma opinião separada."]),...etapa2.projetos["9-12"]],"13-15":[P("pa1.4","Laboratório de sintaxe","Analisar e reescrever períodos.",["Escrever seis orações.","Classificar sujeitos e predicados.","Unir duas por coordenação e duas por subordinação.","Justificar pontuação e revisar."]),...etapa2.projetos["13-15"]],"16-18":[P("ps1.4","Disputatio escrita","Praticar tese, objeção e resposta honesta.",["Escolher tema cotidiano.","Formular tese e duas razões verificáveis.","Representar a objeção com suas melhores razões.","Responder e concluir com limites explícitos."]),...etapa2.projetos["16-18"]]}
};
