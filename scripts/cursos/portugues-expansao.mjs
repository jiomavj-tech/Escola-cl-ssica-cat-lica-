/** Segunda trilha de Português: ortografia, morfologia, leitura e revisão. Material original. */
const Q=(p,c,d1,d2,d3,e)=>["mc",p,[c,d1,d2,d3],0,e];
const V=(p,c,e)=>["vf",p,c,e];
const L=(id,t,ideia,q,txt,boss=false)=>({id,t,ideia,q,boss,m:{t:"Prática escrita",txt,mat:"Caderno e lápis",seg:"Use palavras e situações fictícias. Não publique dados pessoais; leia em voz alta se desejar."}});
const U=(id,t,cor,ins,licoes)=>({n:2,t,cor,ins:{id,t:ins},licoes});
const k=U("pk2","Sons, escrita e pequenas histórias","#0e7490","Escritor cuidadoso",[
L("pk2.1","Sons parecidos e letras","Letras diferentes podem representar sons próximos. P e B, T e D, F e V são pares que ajudam a observar a escrita. Ouça, compare e leia as palavras sem debochar da fala de ninguém.",[
Q("Qual palavra começa com P?","pipa","bola","dado","fada","Pipa começa por p."),
Q("Complete: _ola, brinquedo redondo.","b","p","d","t","Bola começa por b."),
Q("Qual palavra começa com D?","dente","teto","vela","foca","Dente tem d."),
Q("Complete: _oca, animal marinho.","f","v","b","p","Foca começa por f."),
Q("Qual par muda a letra inicial P/B?","pote, bote","faca, vaca","tela, dela","casa, mesa","As primeiras letras são p e b."),
V("B e P são letras diferentes.",true,"Compare as formas e os sons."),
Q("Qual está escrita corretamente para o objeto que ilumina?","vela","fela","pela","bela","Vela se escreve com v."),
Q("Qual palavra começa com T?","tatu","dado","vaca","fita","Tatu tem t."),
Q("Qual par muda a primeira letra F/V?","faca, vaca","toca, doca","pato, bato","mala, sala","F e v iniciam palavras diferentes."),
Q("Complete: O _ado caiu na mesa.","d","t","v","p","O objeto dado tem d.")
],"Escreva seis palavras, agrupando pares P/B, T/D e F/V. Leia ou mostre a alguém."),
L("pk2.2","Nasais, M e N","Na escrita, m antes de p e b pode marcar som nasal; em outras situações, encontramos n, til ou outras grafias. Observe exemplos como tampa, campo, vento e mão. Não é preciso falar todos os sons do mesmo jeito.",[
Q("Complete ta__pa.","m","n","l","r","Tampa tem m antes de p."),
Q("Qual está escrita corretamente?","tambor","tanbor","talbor","tarbor","M aparece antes de b."),
Q("Complete ve__to.","n","m","l","s","Vento contém n."),
Q("Qual palavra tem til?","mão","mesa","mato","mola","O til está sobre a."),
Q("Complete ca__po.","m","n","r","s","Campo tem m antes de p."),
V("Escrevemos 'canpo' para nomear um campo.",false,"A forma correta é campo."),
Q("Qual grupo tem m antes de p ou b?","tampa, bambu","canto, vento","mão, pão","casa, mesa","Tampa e bambu."),
Q("Complete po__te.","n","m","r","l","Ponte tem n antes de t."),
Q("Qual palavra tem grafia correta?","sombra","sonbra","solbra","sorbra","M antes de b."),
Q("Qual palavra rima com mão?","pão","pato","mesa","vento","Mão e pão terminam com som nasal.")
],"Faça duas colunas de cinco exemplos: m antes de p/b e n em outras posições. Desenhe três exemplos."),
L("pk2.3","Famílias e aumentativos","Palavras da mesma família podem partilhar uma parte e um sentido. Flor, florista e floreira têm relação; florzinha é diminutivo. Aumentativo e diminutivo podem expressar tamanho ou afeto, dependendo do contexto.",[
Q("Qual palavra pertence à família de flor?","florista","floco","fator","flauta","Florista tem relação com flor."),
Q("Qual é um diminutivo de casa?","casinha","casarão","caseiro","casamento","Casinha."),
Q("Qual é um aumentativo de livro?","livrão","livrinho","livrete","livraria","Livrão."),
Q("Qual palavra se relaciona a sapato?","sapateiro","sapo","sala","sacola","Sapateiro trabalha com sapatos."),
Q("Qual é a palavra-base de pedrinha?","pedra","pedreiro","pedregulho","pedaço","Pedra."),
V("Diminutivo pode expressar carinho.",true,"Depende do contexto."),
Q("Qual é aumentativo de copo?","copão","copinho","copo","copista","Copão."),
Q("Qual pertence à família de jardim?","jardineiro","janela","jarra","jantar","Jardineiro."),
Q("Qual é diminutivo de gato?","gatinho","gatão","gateria","gateiro","Gatinho."),
Q("Qual grupo é uma família de palavras?","pão, padeiro, padaria","mesa, meta, mês","bola, bolso, bolha","sino, sina, sinal","Há relação de sentido entre pão, padeiro e padaria.")
],"Escolha duas palavras-base e escreva outras da mesma família. Faça uma frase com uma delas."),
L("pk2.4","Uma história em sequência","Leia: Rui encontrou uma folha dourada no caminho. Guardou a folha dentro do caderno. Ao chegar à escola, mostrou-a aos colegas. Eles decidiram desenhar as folhas de árvores imaginárias. Uma narrativa tem acontecimentos ligados por ordem e sentido.",[
Q("Quem encontrou a folha?","Rui","a professora","os colegas","a árvore","O início nomeia Rui."),
Q("Onde Rui guardou a folha?","no caderno","na mochila","no bolso","na janela","O texto diz caderno."),
Q("Quando Rui mostrou a folha?","ao chegar à escola","antes de achá-la","ao sair de casa","na manhã seguinte","O texto informa ao chegar."),
Q("O que os colegas decidiram?","desenhar folhas","pintar a escola","comprar livros","plantar árvores","O texto fala de desenho."),
Q("Qual palavra indica sequência temporal?","ao chegar","dourada","folha","imaginárias","Marca momento de uma ação."),
V("O texto diz o nome da árvore da folha.",false,"Não informa a espécie."),
Q("Qual acontecimento veio primeiro?","Rui achou uma folha.","Rui a mostrou.","Os colegas desenharam.","Rui chegou à escola.","O achado inicia a sequência."),
Q("Qual título combina com o texto?","Uma folha no caderno","Uma viagem de trem","O sino da praça","Um dia de chuva","O tema é a folha."),
Q("Qual trecho acrescenta a cor?","folha dourada","no caminho","ao chegar","os colegas","Dourada é descrição da folha."),
V("Um final que inventamos não foi informado pelo texto original.",true,"Identifique o que criou.")
],"Escreva história de três acontecimentos fictícios. Use primeiro, depois e por fim; releia e corrija dois pontos.",true)
]);
const j=U("pj2","Ortografia, formação e flexão","#1d4ed8","Revisor de palavras",[
L("pj2.1","Sílaba tônica e acentos","A sílaba tônica é a mais forte. Oxítona: última; paroxítona: penúltima; proparoxítona: antepenúltima. Na escrita padrão, todas as proparoxítonas são acentuadas; outras seguem regras específicas. Acento gráfico não é a mesma coisa que tonicidade.",[
Q("Qual é oxítona?","café","mesa","lâmpada","livro","Café: última sílaba."),
Q("Qual é paroxítona?","janela","sabiá","médico","cipó","Ja-ne-la: penúltima."),
Q("Qual é proparoxítona?","pássaro","papel","sofá","parede","Pás-sa-ro: antepenúltima."),
Q("Qual grafia do objeto que ilumina está correta?","lâmpada","lampada","làmpada","lampáda","É proparoxítona."),
Q("Qual sílaba é tônica em 'caderno'?","der","ca","no","nenhuma","Ca-DER-no."),
V("Toda palavra tônica precisa de acento gráfico.",false,"Há palavras tônicas sem acento, como papel."),
Q("Qual palavra tem acento circunflexo?","avô","avó","café","saída","Avô tem ô."),
Q("Qual grafia está correta segundo o acordo ortográfico?","ideia","idéia","idêia","ideía","Ditongo aberto em paroxítona não leva esse acento."),
Q("Qual palavra é acentuada por ser proparoxítona?","música","café","lápis","avó","Mú-si-ca."),
Q("Qual é a grafia correta do animal?","tucano","túcano","tucâno","tucanó","Tu-ca-no, paroxítona terminada em o.")
],"Classifique dez palavras em oxítonas, paroxítonas e proparoxítonas. Marque sílaba tônica; confira grafia."),
L("pj2.2","Prefixos e sufixos","Prefixo vem antes da base e sufixo, depois. Derivação cria palavras com sentidos ou funções novos. Nem toda palavra com letras iniciais iguais tem o mesmo prefixo: observe a estrutura e o sentido.",[
Q("Em 'infeliz', qual prefixo expressa negação?","in-","-feliz","-iz","fe-","In- altera o sentido."),
Q("Em 'livraria', o sufixo é:","-aria","livr-","li-","-vro","A parte final participa da derivação."),
Q("Qual palavra foi formada com re- indicando repetição?","reler","relógio","rede","regra","Reler significa ler novamente."),
Q("Qual significa 'sem cuidado'?","descuidado","cuidadoso","cuidar","cuidado","Des- modifica o sentido."),
Q("Qual palavra deriva de 'arte'?","artista","arado","arco","areia","Artista tem relação de sentido."),
V("Palavras que começam com as mesmas letras sempre têm o mesmo prefixo.",false,"Pode ser coincidência gráfica."),
Q("Qual palavra tem sufixo -mente?","calmamente","mentira","comente","mente","Calmamente deriva de calma."),
Q("Qual par mantém relação de família?","pedra, pedreiro","pato, patamar","mesa, mês","gato, garfo","Pedreiro se relaciona a pedra."),
Q("Qual palavra é composta por dois elementos lexicais?","guarda-chuva","reler","infeliz","livraria","Guarda e chuva."),
Q("Qual alteração cria uma nova palavra com sentido de possibilidade?","lavar → lavável","lavar → lavei","lavar → lavaram","lavar → lavando","-ável forma adjetivo.")
],"Escreva seis palavras derivadas, destaque prefixos/sufixos e faça uma frase que mostre o sentido."),
L("pj2.3","Flexão verbal na narrativa","Flexões verbais expressam pessoa, número, tempo e modo. Presente pode indicar hábito; pretérito perfeito apresenta fato concluído; futuro indica acontecimento posterior. O contexto pode mudar a interpretação.",[
Q("Em 'Nós cantamos agora', qual a pessoa?","primeira plural","terceira singular","segunda singular","terceira plural","Nós."),
Q("Qual forma está no pretérito perfeito?","estudei","estudarei","estudo","estudava","Estudei apresenta ação concluída."),
Q("Qual forma está no futuro do presente?","viajarei","viajei","viajo","viajava","Viajarei indica futuro."),
Q("Complete: Eles __ ontem.","chegaram","chegarei","chego","chegarás","Sujeito terceira plural, passado."),
Q("Qual indica hábito no passado?","Eu lia todos os dias.","Eu lerei amanhã.","Eu leio agora.","Eu li uma vez.","Imperfeito: lia."),
V("A forma verbal deve ser interpretada no contexto.",true,"Cantamos pode ser presente ou passado."),
Q("Qual é a forma adequada com 'nós' na norma-padrão?","nós escrevemos","nós escreve","nós escrevi","nós escrevem","Primeira pessoa plural."),
Q("Qual forma é infinitivo?","aprender","aprendi","aprende","aprenderam","Infinitivo não flexionado."),
Q("Qual indica pedido dirigido a alguém?","Leia a página.","Li a página.","Lemos a página.","Lerei a página.","É ordem/pedido."),
Q("Em 'Se eu pudesse, leria mais', 'leria' está no:","futuro do pretérito","pretérito perfeito","presente","infinitivo","Expressa resultado condicionado.")
],"Escreva três acontecimentos: ontem, hoje e amanhã. Troque a pessoa do singular para plural e ajuste os verbos."),
L("pj2.4","Resumo e revisão de parágrafo","Leia: Uma turma organizou uma feira de livros. Primeiro separou títulos por assunto. Depois escreveu etiquetas. A feira foi pequena, mas recebeu muitos visitantes. Um resumo mantém informações essenciais, sem inventar detalhes; a revisão melhora clareza, coesão e ortografia.",[
Q("Qual é o assunto central?","feira de livros","jogo de futebol","mudança de escola","viagem de férias","O texto descreve a feira."),
Q("Qual ação veio primeiro?","separar títulos","escrever etiquetas","receber visitantes","encerrar a feira","Primeiro indica ordem."),
Q("Qual conectivo indica contraste?","mas","depois","primeiro","por","Mas opõe pequena feira e muitos visitantes."),
Q("Qual resumo mantém os dados?","A turma organizou uma feira de livros e recebeu visitantes.","A turma vendeu todos os livros.","A feira foi a maior do país.","Nenhum visitante compareceu.","Não inventa vendas ou dimensão."),
Q("Qual dado não foi informado?","número de visitantes","tema da feira","existência de etiquetas","ordem das etapas","O texto diz muitos, não quantos."),
V("Revisar inclui conferir se uma frase comunica o sentido desejado.",true,"Clareza e correção."),
Q("Qual substitui 'a feira' sem perder referência?","o evento","uma cadeira","o bairro","a escola inteira","Evento recupera o tema."),
Q("Complete: A turma separou títulos e __ etiquetas.","escreveu","escreveram","escrevi","escreves","Sujeito singular."),
Q("Qual frase tem pontuação adequada?","A feira foi pequena, mas movimentada.","A feira, foi pequena mas movimentada.","A feira foi, pequena mas movimentada.","A feira foi pequena mas, movimentada.","Vírgula antes de mas."),
Q("Após revisar, qual ação é mais útil?","Reescrever com as correções.","Apagar todo o tema.","Trocar fatos por opiniões.","Ignorar ambiguidades.","Revisão orienta a nova versão.")
],"Faça resumo em três frases de texto próprio ou criado. Marque conectivos, confira ortografia e faça uma segunda versão.",true)
]);
const a=U("pa2","Morfologia, coesão e escrita literária","#7c3aed","Editor de texto",[
L("pa2.1","Estrutura e formação de palavras","Radical concentra sentido lexical; afixos modificam base. Desinências podem marcar flexões gramaticais. Derivação cria vocábulos, flexão produz formas do mesmo vocábulo; forma e sentido ajudam a distinguir. Composição reúne bases.",[
Q("Qual radical se reconhece em 'livreiro', 'livraria', 'livrinho'?","livr-","-aria","-eiro","li-","Parte lexical compartilhada."),
Q("Em 'desleal', des- é:","prefixo","sufixo","desinência verbal","artigo","Antes da base leal."),
Q("Em 'gentileza', -eza forma:","substantivo abstrato","verbo no futuro","pronome pessoal","artigo","Deriva de gentil."),
Q("Qual transformação é flexão verbal?","cantar → cantamos","cantar → cantor","cantar → cantoria","cantar → canção","Pessoa e número."),
Q("Qual é composição?","passatempo","desfazer","lealdade","felizmente","Passa e tempo."),
V("Derivação e flexão são processos idênticos.",false,"Uma cria vocábulo; outra varia formas."),
Q("Em 'meninas', -s indica:","número plural","tempo futuro","negação","ação verbal","Desinência nominal de número."),
Q("Qual palavra se forma por prefixação e sufixação independentes?","infelizmente","amanhecer","guarda-roupa","papel","Infeliz e felizmente existem."),
Q("Qual tem relação lexical com 'terra'?","terrestre","terrível","terço","terno","Terrestre se refere à terra."),
Q("Qual mudança cria advérbio a partir de adjetivo?","lento → lentamente","lento → lentos","lento → lenta","lento → lentidão","-mente."),
],"Faça árvore de famílias de três palavras e distinga flexão de derivação em pelo menos oito exemplos."),
L("pa2.2","Tempos e modos verbais","Indicativo, subjuntivo e imperativo exprimem diferentes formas de apresentar acontecimentos, hipóteses e pedidos. O valor de uma forma depende do contexto e não coincide sempre com seu nome. A locução verbal combina auxiliar e verbo principal.",[
Q("Qual verbo está no presente do subjuntivo?","Espero que venhas.","Ele veio ontem.","Ele virá amanhã.","Ele vem sempre.","Venhas em oração subordinada."),
Q("Qual está no pretérito imperfeito do indicativo?","Eu escrevia.","Eu escrevi.","Eu escrevo.","Eu escreverei.","Escrevia."),
Q("Qual frase contém futuro do subjuntivo?","Quando eu chegar, aviso.","Eu chegarei cedo.","Eu cheguei cedo.","Eu chegava cedo.","Chegar depende de situação futura."),
Q("Em 'Se ela estudasse, saberia', estudasse está no:","pretérito imperfeito do subjuntivo","presente do indicativo","pretérito perfeito do indicativo","imperativo","Hipótese."),
Q("Qual é locução verbal?","tinha lido","leu","leitura","livro lido","Auxiliar tinha + particípio."),
V("O presente pode expressar fato habitual.",true,"Ex.: leio toda noite."),
Q("Qual forma é particípio regular?","estudado","estudar","estudando","estudei","Estudado é particípio regular; escrito é irregular."),
Q("Qual frase apresenta imperativo?","Feche a janela, por favor.","A janela fechou.","Fechávamos a janela.","A janela fechará.","Pedido direto."),
Q("Qual forma marca hipótese condicionada?","Se soubesse, explicaria.","Soube e expliquei.","Sei e explico.","Saberei e explicarei.","Soubesse + explicaria."),
Q("Em 'amanhã eu viajo', viajo é:","presente com valor de futuro","pretérito perfeito","futuro do pretérito","infinitivo","O advérbio orienta a interpretação.")
],"Reescreva quatro frases em contextos de certeza, hipótese e pedido. Explique efeitos de sentido."),
L("pa2.3","Coesão referencial e conectivos","A coesão articula partes do texto por retomadas, substituições e conectivos. Pronomes precisam de referente claro; o mesmo termo pode indicar relações diferentes conforme contexto. Coerência depende de sentido global, não apenas de conectores.",[
Q("Em 'Lia entregou o livro. Ela estava contente', Ela retoma:","Lia","o livro","a entrega","o leitor","Referência a Lia."),
Q("Qual conectivo marca concessão?","embora","portanto","porque","e","Embora admite oposição parcial."),
Q("Qual expressa consequência inferida?","portanto","apesar de","quando","se","Conclusão."),
Q("Em 'Rui encontrou Beto quando ele saiu', o pronome ele pode ser:","ambíguo","sempre Rui","sempre Beto","sem referente","Dois referentes possíveis."),
Q("Qual reescrita elimina ambiguidade se Beto saiu?","Rui encontrou Beto quando Beto saiu.","Rui encontrou Beto quando ele saiu.","Ele encontrou Beto quando saiu.","Rui o encontrou quando ele saiu.","Nome explícito."),
V("Um texto pode ter conectivos e continuar incoerente.",true,"As ideias precisam se relacionar."),
Q("Qual expressão marca condição?","caso","portanto","contudo","além disso","Caso introduz condição."),
Q("Qual termo retoma 'os livros' em 'Guardei-os'?","os","guardei","ei","guar","Pronome oblíquo os."),
Q("Qual conectivo liga ideias de adição?","além disso","porém","embora","assim que","Acrescenta informação."),
Q("Em 'Estudou, mas não revisou', mas marca:","contraste","causa","finalidade","tempo","Oposição de expectativas.")
],"Escreva um parágrafo com retomadas e três conectivos. Troque um pronome ambíguo por nome explícito."),
L("pa2.4","Leitura de miniconto e revisão","Texto original: 'A biblioteca fechava ao entardecer. Clara recolheu os papéis da mesa, mas hesitou diante de uma velha ficha de empréstimo. O nome estava apagado. No verso, alguém desenhara uma estrela. Ela a guardou entre as páginas de um livro de viagens.' Em narrativa, ponto de vista, indício e lacuna ajudam a construir interpretação.",[
Q("Qual é o espaço inicial?","a biblioteca","a estação","o jardim","a sala de aula","A primeira frase situa a ação."),
Q("Qual objeto desencadeia a hesitação?","a ficha de empréstimo","o livro de viagens","a mesa","o papel novo","Clara hesita diante da ficha."),
Q("Qual é o indício visual?","uma estrela desenhada","uma data precisa","um mapa completo","uma assinatura","O verso tem uma estrela."),
Q("Qual informação é desconhecida?","quem desenhou a estrela","quando a biblioteca fechava","onde Clara estava","qual objeto guardou","O autor do desenho não é informado."),
Q("Em 'Ela a guardou', o pronome a retoma provavelmente:","a ficha","a biblioteca","a mesa","a estrela isolada","Guardou a ficha que contém a estrela."),
V("O narrador relata ações de Clara em terceira pessoa.",true,"Clara e ela aparecem no texto."),
Q("Qual interpretação é sustentada sem extrapolação?","A ficha despertou interesse de Clara.","Clara desvendou um crime.","O livro era de um parente.","A estrela indicava uma ilha real.","Hesitação e gesto sustentam interesse."),
Q("Qual frase acrescenta desfecho claramente ficcional?","Invento que Clara encontrou outra ficha no dia seguinte.","O texto confirma que havia um mapa.","O autor revelou o nome apagado.","A ficha pertencia definitivamente à diretora.","Marca a invenção como tal."),
Q("Qual conectivo introduz contraste no texto?","mas","ao","diante","entre","Mas liga recolher e hesitar."),
Q("Qual revisão preserva a lacuna?","O nome desaparecera; a autoria da estrela continuava desconhecida.","Clara sabia quem a desenhara.","O nome era o de um viajante famoso.","A estrela veio de uma carta antiga.","Não inventa explicação.")
],"Crie miniconto com objeto misterioso, duas pistas e uma lacuna. Faça segunda versão após revisar coesão, tempos verbais, pontuação e clareza.",true)
]);
const s=U("ps2","Norma escrita, estilo e revisão crítica","#b45309","Leitor e editor crítico",[
L("ps2.1","Acentuação, hífen e consulta lexical","A ortografia segue convenções do Acordo Ortográfico e registro lexical do VOLP. Regras de acentuação dependem de tonicidade e terminações; o hífen exige atenção a prefixos e exceções. Dúvidas reais pedem consulta ao vocabulário oficial, não memorização de uma regra única.",[
Q("Qual grafia está de acordo com a ortografia vigente?","assembleia","assembléia","assemblêia","assêmbleia","Ditongo aberto em paroxítona perdeu o acento."),
Q("Qual está correta?","micro-ondas","microondas","micro ondas","micro--ondas","Prefixo termina na mesma vogal da segunda base."),
Q("Qual grafia do adjetivo de oposição ao convívio está correta?","antissocial","anti-social","antisocial","anti social","Prefixo terminado em vogal antes de s: dobra-se s."),
Q("Qual forma tem acento diferencial obrigatório?","pôde","pára","pêlo","pólo","Pôde distingue passado de pode."),
Q("Complete: Eles __ livros.","têm","tem","tém","teem","Plural de tem."),
V("Toda palavra com prefixo exige hífen.",false,"Há várias regras e exceções."),
Q("Qual grafia está correta?","herói","heroi","héroi","herôí","Ditongo aberto em oxítona é acentuado."),
Q("Qual está correta segundo a ortografia?","voo","vôo","vóo","voô","O hiato oo não leva antigo circunflexo."),
Q("Qual é a fonte apropriada para consultar grafia de uma palavra no Brasil?","VOLP da ABL","Comentário anônimo","Apelido informal","Palpite de colega","Vocabulário ortográfico oficial."),
Q("Qual palavra mantém acento por hiato?","saída","saida","sáida","saîda","I tônico em hiato.")
],"Elabore ficha de oito grafias, indique regra ou necessidade de consulta e revise um parágrafo sem expor informações pessoais."),
L("ps2.2","Efeitos de sintaxe e estilo","Ordem dos termos, voz verbal, modalização e ritmo das frases alteram ênfase e interpretação. Uma reescrita deve conservar o fato original quando essa é a finalidade, sem apagar sujeitos responsáveis ou atribuir dados não comprovados.",[
Q("Qual voz destaca o agente 'a comissão'?","A comissão aprovou o relatório.","O relatório foi aprovado.","Aprovação houve.","Foi feita a aprovação.","Voz ativa explicita agente."),
Q("Qual frase conserva agente e ação na voz passiva?","O relatório foi aprovado pela comissão.","A comissão foi aprovada.","O relatório aprovou a comissão.","Foi aprovado, sem agente conhecido.","Mesmo acontecimento."),
Q("Qual opção indica possibilidade, não certeza?","O resultado pode mudar.","O resultado mudará certamente.","É impossível mudar.","O resultado não muda nunca.","Modalizador pode."),
Q("Qual frase desloca expressão temporal com clareza?","Na segunda-feira, a equipe apresentou o texto.","Na, segunda-feira a equipe apresentou o texto.","A equipe apresentou, o texto na segunda-feira.","A equipe, apresentou o texto.","Adjunto temporal deslocado."),
Q("Qual reescrita elimina ambiguidade se o autor leu o seu texto?","O autor leu o texto que ele mesmo escreveu.","O autor leu seu texto.","O autor o leu com ele.","Seu texto foi lido por ele.","Referente explicitado."),
V("A ordem das palavras pode alterar a ênfase sem mudar o fato principal.",true,"A posição de elementos orienta foco."),
Q("Qual registra causa como hipótese?","Talvez a chuva tenha provocado o atraso.","A chuva causou o atraso sem dúvida.","Todos atrasaram por causa da chuva.","A chuva foi a única causa.","Talvez indica incerteza."),
Q("Qual evita linguagem excessivamente vaga?","A reunião começará às 14h.","A reunião ocorrerá depois, talvez.","Haverá alguma coisa mais tarde.","O encontro poderá ocorrer quando der.","Horário preciso no cenário."),
Q("Qual período deixa oposição explícita?","O texto é curto, porém denso.","O texto é curto e curto.","O texto é curto porque denso.","O texto é curto quando denso.","Porém marca contraste."),
Q("Qual reescrita preserva atribuição?","Segundo o relato de Lia, o sino tocou.","O sino certamente tocou.","Todos ouviram o sino.","A notícia prova que o sino tocou.","Atribui o relato, não confirma automaticamente.")
],"Reescreva um parágrafo fictício em voz ativa e passiva. Compare a ênfase e marque modalizadores."),
L("ps2.3","Argumentação e leitura de fonte","Um texto argumentativo pode ter tese, evidência, pressuposto, objeção e resposta. Fonte primária registra ou produz dado diretamente; uma secundária interpreta. Nenhum tipo é automaticamente infalível. Indique autor, data, origem, contexto e limites.",[
Q("Qual item é fonte primária para saber o texto de um decreto?","O documento oficial publicado.","Uma opinião de leitor.","Um resumo sem autoria.","Uma postagem sobre o decreto.","O documento registra o texto promulgado."),
Q("Uma análise histórica de um decreto é geralmente:","fonte secundária","o decreto original","evidência inexistente","assinatura oficial","Interpretação do documento."),
Q("Qual afirmação distingue dado e hipótese?","O registro mostra dois dias; pode haver outros não registrados.","O registro prova todos os dias.","Se não registra, nunca ocorreu.","O dado permite qualquer conclusão.","Explicita limites."),
Q("Qual objeção é formulada com respeito?","A amostra é pequena; precisamos de mais dados.","Quem escreveu não sabe nada.","Discordar é falta de inteligência.","Não existe argumento contrário.","Questiona a evidência."),
Q("Qual conclusão é adequada a dados incompletos?","A conclusão é provisória.","É certeza absoluta.","Nada precisa ser conferido.","O resultado vale para todos.","Limite explícito."),
V("Uma fonte primária pode conter erro ou viés.",true,"A origem direta não garante veracidade."),
Q("Qual informação permite localizar uma citação?","Autor, obra e seção.","Só cor da capa.","Só opinião do leitor.","A data do seu nascimento.","Referência rastreável."),
Q("Qual é uma paráfrase fiel?","Reexpressar o sentido citando a fonte.","Inventar detalhes do autor.","Retirar a ressalva da fonte.","Mudar a conclusão sem avisar.","Preserva sentido."),
Q("Qual reação a nova evidência contrária é honesta?","Reavaliar a posição.","Ocultar o dado.","Atacar quem publicou.","Repetir apenas a tese.","Revisão intelectual."),
Q("Qual distingue interpretação e fato?","O texto contém quatro seções; considero a segunda mais clara.","A segunda é objetivamente melhor para todos.","A fonte tem cinco seções, talvez.","Ninguém compreende a primeira.","Contagem verificável e avaliação separadas.")
],"Faça ficha crítica de dois textos próprios ou públicos. Separe dado, interpretação, fonte, objeção e limite; sem copiar integralmente textos protegidos."),
L("ps2.4","Oficina de redação revisada","Texto original: 'Uma comunidade propôs organizar um espaço de leitura. Alguns moradores ofereceram livros; outros preferiam ampliar a iluminação do salão existente. Não havia orçamento final. O grupo resolveu registrar as propostas antes de decidir.' Redigir opinião fundamentada requer delimitação, evidência, coesão e revisão; não invente desfecho.",[
Q("Qual problema está em discussão?","organização de espaço de leitura","compra de terreno rural","fechamento de uma escola","criação de time esportivo","Tema do primeiro período."),
Q("Qual proposta alternativa foi apresentada?","ampliar iluminação do salão","vender os livros","mudar de bairro","encerrar reuniões","O texto explicita alternativa."),
Q("Qual dado necessário ainda falta?","orçamento final","existência de propostas","registro escolhido","presença de moradores","O texto informa ausência de orçamento."),
Q("Qual tese provisória considera os dois lados?","Comparar as necessidades e os custos antes de escolher.","Ignorar os custos e aprovar imediatamente a leitura.","Toda alternativa à biblioteca é absurda.","A iluminação já foi ampliada.","Considera as duas propostas e a falta de dados."),
Q("Qual evidência seria pertinente para comparar custos?","Cotações atuais e escopo equivalente.","Preferência de uma pessoa famosa.","Valor inventado para a obra.","Número de páginas de um livro.","Comparação verificável."),
V("O texto confirma qual proposta foi aprovada.",false,"O grupo registraria as propostas."),
Q("Qual conector introduz ressalva?","contudo","portanto","por fim","além disso","Contudo introduz oposição."),
Q("Qual pergunta orienta revisão de evidência?","Os dados disponíveis sustentam a tese?","Usei muitos adjetivos?","Minha posição venceu?","O título é longo?","Revisão argumentativa examina a sustentação."),
Q("Qual reescrita evita falsa certeza?","O grupo ainda decidirá após registrar propostas.","O grupo já aprovou a biblioteca.","A iluminação será certamente ampliada.","Todos escolheram a mesma solução.","Mantém o cenário."),
Q("Qual conclusão respeita a lacuna?","A comparação depende de informações ainda ausentes.","A proposta ficou pronta e foi executada.","O orçamento final era baixo.","A alternativa perdeu a votação.","Não inventa desfecho.")
],"Escreva uma redação fictícia de 4 parágrafos sobre o caso. Planeje tese, evidência, objeção, resposta e conclusão. Revise com rubrica: clareza, coesão, precisão de fonte, ortografia e respeito ao interlocutor (0–2 cada).",true)
]);
const P=(lib,t,obj,pas,des)=>({n:2,lib,t,obj,mat:"Caderno, lápis e textos próprios",pas,seg:"Textos e situações fictícias; não exponha dados pessoais nem reproduza obras protegidas.",des});
// Cada pergunta de compreensão conserva o trecho de referência durante o quiz offline.
const textos=[
 [k,"Rui encontrou uma folha dourada no caminho. Guardou a folha dentro do caderno. Ao chegar à escola, mostrou-a aos colegas. Eles decidiram desenhar as folhas de árvores imaginárias."],
 [j,"Uma turma organizou uma feira de livros. Primeiro separou títulos por assunto. Depois escreveu etiquetas. A feira foi pequena, mas recebeu muitos visitantes."],
 [a,"A biblioteca fechava ao entardecer. Clara recolheu os papéis da mesa, mas hesitou diante de uma velha ficha de empréstimo. O nome estava apagado. No verso, alguém desenhara uma estrela. Ela a guardou entre as páginas de um livro de viagens."],
 [s,"Uma comunidade propôs organizar um espaço de leitura. Alguns moradores ofereceram livros; outros preferiam ampliar a iluminação do salão existente. Não havia orçamento final. O grupo resolveu registrar as propostas antes de decidir."]
];
for(const [u,txt] of textos)for(const q of u.licoes[3].q)q[1]=txt+" "+q[1];
export default {
 unidades:{"6-8":k,"9-12":j,"13-15":a,"16-18":s},
 projetos:{
 "6-8":[P("pk2.4","Meu pequeno livro de palavras","Criar história curta e revisar grafias.",["Escolha personagens fictícios.","Escreva três acontecimentos em sequência.","Use cinco palavras da família estudada.","Releia e faça segunda versão."],"Compare duas versões e diga uma mudança.")],
 "9-12":[P("pj2.4","Cartão de leitura e revisão","Classificar palavras e resumir um texto original.",["Crie texto curto.","Marque sílabas tônicas, afixos e verbos.","Resuma o tema.","Releia, revise e escreva versão final."],"Explique três correções e o efeito de cada uma.")],
 "13-15":[P("pa2.4","Miniconto em duas versões","Criar narrativa autoral com coesão.",["Defina objeto, espaço e perspectiva fictícios.","Escreva pistas e uma lacuna.","Revise verbos e referentes.","Reescreva mantendo o sentido."],"Identifique três mudanças de estilo e explique-as.")],
 "16-18":[P("ps2.4","Redação crítica com rubrica","Construir e revisar texto argumentativo autoral.",["Delimite problema fictício.","Formule tese, razão e evidência necessária.","Considere objeção de modo fiel.","Revise com rubrica de cinco critérios."],"Justifique as duas alterações mais importantes entre versões.")]
 }
};
