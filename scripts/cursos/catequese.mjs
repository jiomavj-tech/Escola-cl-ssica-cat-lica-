import etapa2 from "./catequese-expansao.mjs";
/** Catequese introdutória católica por idade; sínteses e questões próprias, referências oficiais. */
const Q=(q,a,b,c,d,e)=>["mc",q,[a,b,c,d],0,e];
const V=(q,a,e)=>["vf",q,a,e];
const L=(id,t,ideia,q,txt,boss=false)=>({id,t,ideia,q,boss,m:{t:"Caderno de catequese",txt,mat:"Papel, lápis, Bíblia católica de edição legítima e Catecismo opcionais com orientador",seg:"Aprenda conceitos e use personagens fictícios. Não registre pecados, confissões, estado sacramental, nomes, dados pessoais ou crenças de colegas. Não julgue pessoas; dúvidas pessoais ficam com família/catequista/sacerdote."}});
const U=(id,t,cor,ins,licoes)=>({n:1,t,cor,ins:{id,t:ins},licoes});
const k=U("ctk1","Conhecer Jesus, rezar e cuidar","#0369a1","Pequeno aprendiz",[
L("ctk1.1","Deus e a Santíssima Trindade","Segundo a fé católica, Deus criou todas as coisas por amor. Há um só Deus em três Pessoas: Pai, Filho e Espírito Santo. Não são três deuses nem três partes. Toda pessoa merece cuidado e respeito. Catecismo §§198–267, 355–357; Mt 28,19 (referência bíblica).",[
Q("Quantos deuses há na fé católica?","um","dois","três","quatro","A Igreja professa um só Deus."),
Q("Quais são as três Pessoas da Trindade?","Pai, Filho e Espírito Santo","Pai, Maria e José","Pedro, Paulo e João","Abraão, Moisés e Elias","São Pessoas divinas."),
Q("O Filho eterno de Deus fez-se homem como:","Jesus Cristo","São Pedro","São João Batista","Moisés","Jesus é o Filho encarnado."),
Q("A Trindade é o mistério de:","um Deus em três Pessoas","três deuses separados","três partes de Deus","um grupo de três santos","Unidade divina e distinção de Pessoas."),
Q("Quem merece cuidado e respeito?","toda pessoa","somente os amigos","só quem tem brinquedo","apenas quem pensa igual","A dignidade vale para todos."),
V("O Pai, o Filho e o Espírito Santo são três deuses.",false,"A fé católica distingue Pessoas, não três deuses."),
Q("Qual atitude cuida da criação?","não desperdiçar água","jogar lixo no jardim","estragar plantas","desperdiçar comida","Cuidado respeita os bens criados."),
Q("O nome do primeiro livro da Bíblia é:","Gênesis","Mateus","Atos","Apocalipse","Gênesis abre o Antigo Testamento."),
Q("Na fé católica, a palavra ‘Criador’ refere-se a Deus como:","origem de tudo criado","um objeto de papel","um personagem inventado","um lugar do mapa","Expressa a crença na criação."),
V("Podemos respeitar a pessoa que possui outra crença.",true,"Dignidade e respeito não dependem de concordância.")
],"Desenhe três cartões com os nomes Pai, Filho e Espírito Santo e escreva: um só Deus. Não desenhe a Trindade como partes materiais."),
L("ctk1.2","Jesus, Maria e os Evangelhos","Os Evangelhos contam a vida, os ensinamentos, a morte e a ressurreição de Jesus. Maria é sua mãe; José cuidou dele como pai adotivo na Sagrada Família. Os católicos celebram o nascimento de Jesus no Natal e sua ressurreição na Páscoa. Catecismo §§422–682; Lc 1–2, 24; Mt 1–2, 28.",[
Q("Quem é a mãe de Jesus?","Maria","Marta","Isabel","Ana","Maria é sua mãe."),
Q("Quem cuidou de Jesus na Sagrada Família como pai adotivo?","José","Pedro","Paulo","Marcos","José integra a Sagrada Família."),
Q("Qual festa celebra o nascimento de Jesus?","Natal","Páscoa","Pentecostes","Quaresma","Natal celebra a Encarnação e nascimento."),
Q("Qual festa celebra a ressurreição de Jesus?","Páscoa","Advento","Natal","Todos os Santos","Páscoa é festa central cristã."),
Q("Os Evangelhos são livros sobre:","Jesus Cristo","somente números","receitas de comida","técnicas de desenho","Apresentam vida e mensagem de Jesus."),
V("Há quatro Evangelhos no Novo Testamento.",true,"Mateus, Marcos, Lucas e João."),
Q("Qual destes é evangelista?","Lucas","Moisés","Davi","Abraão","Lucas é autor tradicional do terceiro Evangelho."),
Q("A cruz lembra principalmente:","a entrega de Jesus","um jogo esportivo","uma ferramenta de medida","uma estação do ano","É sinal central da fé cristã."),
Q("Segundo a fé cristã, Jesus ressuscitou:","dentre os mortos","como outro personagem","antes de nascer","apenas em figura de papel","A ressurreição é professada como realidade."),
V("Natal e Páscoa celebram o mesmo acontecimento.",false,"Natal celebra nascimento; Páscoa, ressurreição.")
],"Faça cartões de Natal e Páscoa com desenhos próprios e escreva o acontecimento lembrado."),
L("ctk1.3","Oração e gratidão","Oração é relação com Deus. Jesus ensinou aos discípulos a oração do Pai-Nosso (Mt 6,9–13; Lc 11,1–4). Podemos estudar os tipos de oração: louvor, gratidão, pedido e intercessão (pedir por outras pessoas). O Catecismo fala também de bênção e adoração. A aula não exige contar intenções pessoais. Catecismo §§2558–2565, 2626–2643, 2759–2865.",[
Q("A oração cristã se dirige a:","Deus","um brinquedo","um desenho apenas","uma moeda","É relação com Deus."),
Q("Qual oração Jesus ensinou?","Pai-Nosso","uma tabuada","um poema de artista","um mapa de cidade","Mt 6 e Lc 11 registram esse ensino."),
Q("Agradecer um dom é oração de:","gratidão","medida","desenho","contagem","É ação de graças."),
Q("Pedir o bem de outra pessoa se chama:","intercessão","silêncio obrigatório","cálculo","escultura","Interceder é pedir por alguém."),
Q("Reconhecer a bondade de Deus é forma de:","louvor","distração","adição","pintura","Louvor reconhece Deus."),
V("É preciso contar orações pessoais para receber nota nesta aula.",false,"Só os conceitos são avaliados."),
Q("O Pai-Nosso está registrado em qual Evangelho?","Mateus","Gênesis","Êxodo","Apocalipse","Mt 6,9–13; também Lc 11."),
Q("Pode-se estudar o sentido de uma oração:","em leitura silenciosa","só com gravação pública","só em volume alto","só contando segredos","A leitura é suficiente."),
Q("Qual exemplo é pedido genérico de bem?","que todas as pessoas tenham paz","revelar segredo de colega","contar nome e endereço","humilhar quem discorda","Pedido pode ser universal sem informações privadas."),
V("Gratidão, pedido e louvor são tipos de oração.",true,"Há várias formas de oração.")
],"Faça cartões com as palavras louvor, gratidão, pedido e intercessão e exemplos fictícios ou gerais."),
L("ctk1.4","Caridade e cuidado do próximo","Na fé católica, amar Deus e o próximo resume os mandamentos de amor (Mt 22,34–40). A parábola do Bom Samaritano (Lc 10,25–37) apresenta ajuda a uma pessoa necessitada. Caridade é amor vivido, não apenas dar coisas. Nunca é preciso agir sozinho em situação perigosa; procure adulto de confiança. Catecismo §§1822–1829 e 1931.",[
Q("O Bom Samaritano é uma parábola sobre:","ajudar o próximo","construir um prédio","vencer uma corrida","comprar roupa cara","Jesus usa o relato para ensinar amor ao próximo."),
Q("Amar o próximo inclui:","respeito e cuidado","zombaria","mentira","exclusão por aparência","A caridade implica ações concretas."),
Q("Ao encontrar pessoa que precisa de ajuda em situação perigosa, uma criança deve:","chamar adulto de confiança","ir sozinha para o perigo","guardar segredo de todo adulto","filmar sem autorização","Caridade também exige segurança."),
Q("Qual atitude mostra cuidado na escola?","emprestar lápis quando possível","esconder material alheio","rir de quem erra","destruir desenho de colega","Cuidado inclui generosidade."),
Q("Na parábola, o samaritano:","ajudou uma pessoa ferida","ignorou quem precisava","proibiu toda ajuda","ensinou aritmética","Lc 10 apresenta ação de cuidado."),
V("Só devemos respeitar pessoas da nossa religião.",false,"Toda pessoa tem dignidade."),
Q("Uma ação honesta após erro fictício é:","corrigir e pedir desculpa","inventar outra versão","culpar colega sem motivo","esconder dano causado","Verdade e reparação favorecem justiça."),
Q("Qual exemplo pode ser ato de caridade?","acolher colega novo com respeito","obrigar todos a concordar","divulgar conversa privada","pedir recompensa por tudo","Amor não usa coerção."),
Q("Se não puder ajudar fisicamente, posso:","pedir ajuda a adulto","assumir risco sozinho","expor pessoa em rede","rir da dificuldade","Buscar ajuda segura é cuidado."),
V("Caridade e prudência podem andar juntas.",true,"Ajudar com segurança e razão também é importante.")
],"Crie história fictícia de ajuda segura no recreio, com personagens inventados. Dê título de caridade.",true)
]);
const j=U("ctj1","Credo, sacramentos, liturgia e Bíblia","#075985","Estudioso da fé",[
L("ctj1.1","Creio: os artigos da fé","O Credo sintetiza a fé cristã. O Símbolo dos Apóstolos e o Niceno-Constantinopolitano são profissões de fé, não dois deuses ou duas religiões. A Igreja professa Pai, Filho encarnado, morto e ressuscitado, Espírito Santo, Igreja, comunhão dos santos e vida eterna. Jesus é verdadeiro Deus e verdadeiro homem. Catecismo §§185–197, 198–267, 456–469, 683–1065.",[
Q("O Credo é:","síntese da profissão de fé","história de um país","lista de leis civis","manual de música","Expressa verdades professadas."),
Q("Os dois principais símbolos da fé estudados são:","Apostólico e Niceno-Constantinopolitano","Apostólico e Gênesis","Niceno e livro dos Salmos","Marcos e Lucas","São fórmulas da profissão cristã."),
Q("Jesus Cristo, segundo o Credo, é:","verdadeiro Deus e verdadeiro homem","apenas um mestre criado","dois filhos diferentes","uma criatura sem humanidade","A Igreja professa plenitude divina e humana."),
Q("A ressurreição de Jesus pertence à profissão:","do mistério pascal","do calendário civil","da arte de pintar","de uma hipótese de laboratório","É artigo central da fé."),
Q("O Espírito Santo é:","Pessoa divina","anjo criado","mera emoção humana","um santo medieval","Integra a Trindade."),
Q("A Igreja é professada no Credo como:","una, santa, católica e apostólica","quatro religiões concorrentes","somente organização civil","um edifício único no mundo","São notas da Igreja."),
V("A diferença de formulação entre os dois Credos implica dois deuses.",false,"Ambos expressam a fé em um Deus."),
Q("O termo Encarnação significa:","o Filho assumiu natureza humana","o Pai foi substituído pelo Filho","Deus adquiriu três partes","um espírito abandonou a divindade","Jesus é o Filho feito homem."),
Q("Vida eterna é ensinamento sobre:","destino último em Deus","medida de dias no calendário","duração de uma aula","uma cidade geográfica","É artigo de esperança cristã."),
V("A comunhão dos santos faz parte do Credo apostólico.",true,"É uma das verdades professadas.")
],"Faça mapa conceitual em papel dos artigos do Credo, sem transcrever fórmula de edição moderna."),
L("ctj1.2","Os sete sacramentos","A Igreja Católica reconhece sete sacramentos, agrupados em iniciação cristã (Batismo, Confirmação/Crisma, Eucaristia), cura (Penitência/Reconciliação, Unção dos Enfermos), serviço da comunhão (Ordem, Matrimônio). Sacramentos foram instituídos por Cristo, segundo ensino católico. Exercício não é preparação sacramental oficial nem simulação de rito. Catecismo §§1210–1211, 1213–1419, 1420–1532, 1533–1666.",[
Q("Quantos sacramentos a Igreja Católica reconhece?","7","5","3","10","A lista católica contém sete."),
Q("Quais são sacramentos de iniciação?","Batismo, Crisma e Eucaristia","Ordem, Matrimônio e Unção","Penitência, Ordem e Crisma","Batismo, Matrimônio e Penitência","A iniciação inclui os três primeiros."),
Q("Outro nome da Confirmação é:","Crisma","Unção dos Enfermos","Matrimônio","Ordem","Crisma é denominação comum."),
Q("A Eucaristia foi instituída por Jesus na:","Última Ceia","Anunciação","criação de Adão","visita de Maria a Isabel","Ver Catecismo 1323."),
Q("Quais são sacramentos de cura?","Penitência e Unção dos Enfermos","Batismo e Crisma","Ordem e Matrimônio","Eucaristia e Crisma","A Igreja distingue esse grupo."),
Q("Quais se ordenam ao serviço da comunhão?","Ordem e Matrimônio","Crisma e Batismo","Eucaristia e Penitência","Ordem e Unção","São duas vocações sacramentais."),
V("A catequese no aplicativo substitui a preparação e discernimento da paróquia.",false,"A formação paroquial segue suas próprias orientações."),
Q("Reconciliação é outro nome de:","Penitência","Crisma","Matrimônio","Ordem","É sacramento do perdão."),
Q("Batismo pertence ao grupo da:","iniciação cristã","cura apenas","serviço da comunhão","oração não sacramental","É primeiro sacramento da iniciação."),
V("Um crucifixo benzido é um dos sete sacramentos.",false,"É objeto ligado à piedade/sacramental, distinto de sacramento.")
],"Faça sete fichas com nome e grupo dos sacramentos. Não simule celebração nem registre sacramentos pessoais."),
L("ctj1.3","Missa e ano litúrgico","A Missa reúne Liturgia da Palavra e Liturgia Eucarística em um só ato de culto. A fé católica reconhece presença verdadeira de Cristo na Eucaristia. O ano litúrgico celebra mistérios de Cristo: Advento prepara Natal; Quaresma prepara Páscoa; o tempo pascal culmina em Pentecostes. O domingo recorda a ressurreição. Datas e calendários podem variar entre ritos e lugares. Catecismo §§1163–1173, 1322–1419, especialmente 1346.",[
Q("As grandes partes da Missa são:","Liturgia da Palavra e Eucarística","aniversário e recreio","Advento e Quaresma","Natal e Páscoa","Formam um único ato litúrgico."),
Q("Na Liturgia da Palavra, encontramos principalmente:","leituras e proclamação do Evangelho","somente calendário civil","entrega de certificados","apenas silêncio sem palavra","Ouvir Palavra de Deus é central."),
Q("Qual tempo prepara o Natal?","Advento","Quaresma","Páscoa","Pentecostes","Advento prepara a vinda de Cristo."),
Q("Qual tempo prepara a celebração pascal?","Quaresma","Natal","Advento","tempo comum apenas","Quaresma é preparação para a Páscoa."),
Q("O domingo recorda especialmente:","ressurreição do Senhor","nascimento de Pedro","início do ano civil","festa de todos os anjos","É dia do Senhor."),
Q("Pentecostes celebra de modo especial:","dom do Espírito Santo","nascimento de Maria","criação do calendário","instituição da Páscoa judaica","Atos 2 narra a efusão do Espírito."),
V("A Liturgia da Palavra e a Eucarística são dois atos de culto sem relação.",false,"São partes da mesma Missa."),
Q("No ensino católico, na Eucaristia Cristo está:","verdadeiramente presente","somente lembrado como ausente","representado só por desenho","ausente necessariamente","Ver Catecismo 1374."),
Q("As datas litúrgicas e dias de guarda:","podem depender de calendário e rito","são idênticos em toda tradição cristã","nunca mudam de dia","seguem sempre calendário escolar","Consulte calendário oficial local."),
V("A Páscoa ocupa lugar central no calendário litúrgico.",true,"Celebra o mistério pascal.")
],"Faça círculo dos tempos litúrgicos em ordem, marcando Advento/Natal, Quaresma/Páscoa/Pentecostes e Tempo Comum."),
L("ctj1.4","Bíblia e leitura responsável","A Bíblia católica possui 73 livros: 46 Antigo Testamento, 27 Novo. Os quatro Evangelhos são Mateus, Marcos, Lucas e João; Atos narra a Igreja nascente. Uma referência como Lc 10,25 indica livro de Lucas, capítulo 10, versículo 25. Existem gêneros diferentes (narrativa, poesia, cartas, parábolas); é importante ler contexto e usar edição católica legítima. Catecismo §§101–141, especialmente 120.",[
Q("Quantos livros há no cânon católico?","73","66","46","27","46+27=73."),
Q("Quantos livros há no Antigo Testamento católico?","46","27","73","4","Catecismo 120."),
Q("Quantos livros há no Novo Testamento?","27","46","73","12","Contém 27 livros."),
Q("Quais são os quatro Evangelhos?","Mateus, Marcos, Lucas e João","Mateus, Pedro, Paulo e João","Gênesis, Êxodo, Atos e Salmos","Marcos, Atos, Tiago e Judas","São quatro livros do Novo Testamento."),
Q("Em Lc 10,25, o número 10 indica:","capítulo","livro","ano","versículo apenas","A referência indica capítulo e depois versículo."),
Q("Em Lc 10,25, o número 25 indica:","versículo","capítulo","página fixa","data civil","As páginas dependem da edição."),
Q("Atos dos Apóstolos pertence ao:","Novo Testamento","Antigo Testamento","Código Civil","livro de música","Narra a Igreja nascente."),
V("Toda passagem bíblica usa exatamente o mesmo gênero literário.",false,"Há gêneros diferentes."),
Q("Para entender uma parábola, é útil considerar:","contexto e mensagem","somente número da página","preço da edição","nome de quem lê","A parábola ensina mediante relato."),
V("Uma referência bíblica permite localizar o texto em edições legítimas sem copiá-lo.",true,"Livro, capítulo e versículo são suficientes.")
],"Organize uma ficha com cinco referências de livros diferentes e indique livro, capítulo e versículo; sem copiar traduções modernas.",true)
]);
const a=U("cta1","Revelação, Cristo, sacramentos e vida moral","#0f766e","Aprendiz da doutrina",[
L("cta1.1","Revelação, Escritura, Tradição e Magistério","A Igreja Católica entende a Revelação divina culminando em Jesus Cristo. Escritura inspirada e Tradição apostólica transmitem a Palavra de Deus; Magistério, exercido pelos bispos em comunhão com o Papa, serve à transmissão e interpretação autêntica. Não cria nova Revelação pública. Tradição apostólica não é sinônimo de todo costume. Catecismo §§50–141; Dei Verbum §§7–10.",[
Q("Na fé católica, a plenitude da Revelação está em:","Jesus Cristo","qualquer opinião posterior","todo costume regional","um calendário civil","Cristo é plenitude da Revelação."),
Q("A Sagrada Escritura é reconhecida como:","escrita sob inspiração do Espírito Santo","mera tradição popular sem inspiração","manual completo de ciências empíricas","conjunto de rumores sem autores humanos","A Igreja professa inspiração divina."),
Q("Tradição apostólica transmite:","o depósito recebido dos Apóstolos","todo costume local sem distinção","qualquer opinião teológica privada","somente leis civis","Transmitida na vida da Igreja."),
Q("A missão do Magistério inclui:","interpretar autenticamente a Palavra de Deus","criar nova Revelação pública","substituir a Escritura por opinião","impedir todo estudo dos textos","Ver Dei Verbum 10."),
Q("Quem exerce o Magistério da Igreja?","Papa e bispos em comunhão","qualquer pessoa que publique um texto","apenas historiadores seculares","qualquer autoridade civil","É função de ensino eclesial."),
Q("Qual distinção é correta?","Tradição apostólica não equivale a todo costume","todo costume é dogma","toda opinião de autor é Magistério","toda disciplina é Revelação imutável","Importa distinguir depósito e práticas."),
V("O Magistério está acima da Palavra e pode inventar outra Revelação.",false,"Sua função é servi-la."),
Q("Ao consultar ensino católico, priorize:","documento oficial com referência","postagem sem autor","frase atribuída sem fonte","vídeo editado sem contexto","Permite conferir texto e autoridade."),
Q("O cânon católico de 73 livros é indicado no Catecismo:","§120","§1324","§1803","§2759","Parágrafo 120 lista o cânon."),
V("Conferir fonte e gênero de texto ajuda interpretar Escritura e tradição.",true,"A leitura responsável exige contexto.")
],"Faça quadro de Escritura, Tradição e Magistério: descrição, referência oficial e diferença de tradição local."),
L("cta1.2","Cristo, Maria e comunhão dos santos","A fé católica professa uma Pessoa divina em Jesus Cristo, com natureza divina e humana, sem confundi-las. Maria é Mãe de Deus porque o Filho que dela nasceu é verdadeiro Deus e homem; isso não significa que seja origem da divindade. Adoração é devida somente a Deus; veneração dos santos e especial honra a Maria referem-se à comunhão dos santos e intercessão. Catecismo §§464–469, 495, 956, 963–975, 2096–2097.",[
Q("A Igreja ensina que Jesus Cristo possui:","uma Pessoa, duas naturezas","duas pessoas divinas separadas","uma natureza humana sem divindade","divindade sem verdadeira humanidade","União das naturezas na Pessoa do Filho."),
Q("Verdadeiro Deus e verdadeiro homem é ensinamento sobre:","Jesus Cristo","São José","Maria como divindade","um anjo","Cristologia."),
Q("Maria é chamada Mãe de Deus porque:","é mãe de Jesus, verdadeiro Deus","criou a divindade eterna","é outra Pessoa da Trindade","é deusa independente","O título refere-se à identidade do Filho."),
Q("Adoração, na fé católica, dirige-se:","somente a Deus","a qualquer santo como deus","a imagens como divindades","a qualquer autoridade humana","Distingue adoração e veneração."),
Q("A honra aos santos é distinta da adoração porque:","não os toma por Deus","os considera divindades menores","substitui Cristo como Salvador","é obrigação de adorar imagens","Veneração honra pessoas santificadas."),
Q("Comunhão dos santos exprime:","comunhão em Cristo","instituição de vários deuses","grupo político civil","todos os santos como autores da Bíblia","A comunhão dos fiéis em Cristo."),
V("Chamar Maria Mãe de Deus significa que ela originou a natureza divina.",false,"Ela é mãe do Filho encarnado; Deus é eterno."),
Q("A intercessão dos santos não substitui:","a mediação salvadora de Cristo","toda forma de ajuda entre pessoas","a existência da Igreja","a leitura da História","A tradição compreende intercessão em Cristo."),
Q("A doutrina da Encarnação é distinguível de:","um costume local de festa","a profissão cristã de Jesus verdadeiro Deus","o artigo do Credo sobre o Filho","o ensino conciliar sobre as duas naturezas","Costumes não são o mesmo nível doutrinal."),
V("Respeitar outras tradições não impede expor com precisão a própria fé.",true,"É possível diálogo com clareza.")
],"Faça quadro: Cristo, Maria, santos; o que a Igreja ensina e o que não ensina, com referências."),
L("cta1.3","Sacramentos e sacramentais","Segundo a doutrina católica, sacramentos são sinais eficazes da graça instituídos por Cristo e confiados à Igreja. Sacramentais são sinais sagrados instituídos pela Igreja, relacionados à oração e preparação para graça; não são sacramentos adicionais. Na Eucaristia, a Igreja professa mudança da substância do pão e vinho no Corpo e Sangue de Cristo (transubstanciação), permanecendo as espécies. Não é teste de laboratório nem fórmula mágica. Catecismo §§1131, 1374–1376, 1667–1670.",[
Q("Os sacramentos são instituídos por:","Cristo","cada paróquia isoladamente","um costume qualquer","qualquer autoridade civil","Ensino católico."),
Q("Sacramentais são instituídos pela:","Igreja","escola civil","comunidade sem referência eclesial","empresa de objetos religiosos","A Igreja organiza sinais de oração."),
Q("Um terço benzido é:","objeto associado à piedade e sacramental","sacramento de iniciação","oitavo sacramento","Eucaristia","Não é um dos sete sacramentos."),
Q("Transubstanciação é conceito referente à:","Eucaristia","ordenação civil","história da pintura","medição química comum","Expressa doutrina católica."),
Q("Segundo o Catecismo, na transubstanciação permanecem:","as espécies de pão e vinho","todas as substâncias sem mudança","apenas uma representação desenhada","nenhuma aparência sensível","Distingue substância e espécies."),
Q("O sacramento da Reconciliação se relaciona com:","perdão e reconciliação","certificação escolar","registro público de consciência","iniciação em um ofício civil","Integra os sacramentos de cura."),
V("Sacramentais acrescentam um oitavo sacramento à lista.",false,"São uma categoria distinta."),
Q("Uma investigação química pode substituir um discernimento de doutrina eucarística?","não, os métodos são distintos","sim, toda doutrina é resultado laboratorial","sim, basta um termômetro","não, porque química não pode estudar matéria","A doutrina não é hipótese química."),
Q("Qual é o lugar adequado para orientação sacramental concreta?","paróquia e sacerdote/catequista","quiz automático como autorização","caixa de comentários pública","colega sem orientação","O app só ensina conceitos."),
V("A formação escolar não realiza sacramentos.",true,"Os exercícios não são celebrações.")
],"Organize quadro de diferenças sacramento/sacramental e termos eucarísticos; não simule rito ou informe situação pessoal."),
L("cta1.4","Virtudes, escolhas e consciência","A moral católica estuda atos humanos, liberdade e responsabilidade. Consciência moral é juízo da razão sobre ação concreta e precisa ser formada. Objeto, intenção e circunstâncias são fontes da moralidade; uma boa intenção não torna bom um ato intrinsecamente mau. Virtudes cardeais: prudência, justiça, fortaleza e temperança; teologais: fé, esperança, caridade. A aula não examina pecados nem julga culpabilidade. Catecismo §§1730–1756, 1776–1802, 1803–1845.",[
Q("Consciência moral, segundo o Catecismo, é:","juízo da razão sobre ato concreto","mera emoção sem discernimento","opinião automaticamente infalível","lista pública de segredos","Deve ser formada."),
Q("Quais são fontes da moralidade do ato?","objeto, intenção e circunstâncias","popularidade, fama e aparência","preço, tamanho e idade","somente o resultado desejado","Catecismo 1750–1756."),
Q("Boa intenção torna automaticamente bom qualquer meio?","não","sim, sempre","sim, se for popular","sim, se ninguém souber","Meios precisam ser moralmente bons."),
Q("A virtude que orienta decisão e meios é:","prudência","temperança","fortaleza","justiça","Razão prática orienta escolha."),
Q("A virtude que dá a cada um o devido é:","justiça","esperança","temperança","fortaleza","Justiça trata do devido."),
Q("Quais são as três virtudes teologais?","fé, esperança e caridade","prudência, justiça e fortaleza","temperança, justiça e fé","música, história e arte","Têm Deus por objeto."),
V("A liberdade humana implica responsabilidade pelas escolhas, com consideração de circunstâncias.",true,"Responsabilidade não se reduz a resultado."),
Q("Qual ação melhor respeita o próximo em debate fictício?","corrigir ideia sem humilhar","atacar a pessoa","publicar conversa privada","inventar acusação","Caridade e verdade."),
Q("Se um caso pessoal pede discernimento, o app deve:","orientar conversa privada com adulto/sacerdote","pedir exposição pública de pecados","classificar culpa em nota escolar","guardar nomes e segredos no quiz","Não é tribunal ou confessionário."),
V("A nota do quiz pode determinar a santidade de alguém.",false,"Avalia compreensão de conceitos.")
],"Compare quatro situações fictícias de escolhas prudentes, justas, fortes e moderadas, sem usar histórias reais ou confissões.",true)
]);
const s=U("cts1","Formação da fé, disciplina, sociedade e oração","#155e75","Estudioso da catequese",[
L("cts1.1","Doutrina, disciplina, história e fontes","O Catecismo organiza a fé em quatro partes: profissão, celebração, vida em Cristo e oração. Doutrina exprime ensinamentos; disciplina regula práticas legítimas e pode ter adaptações; história descreve fatos, documentos e contextos; opinião teológica requer identificação. Dei Verbum 9–10 situa Escritura, Tradição e Magistério. Nem toda afirmação de autor tem igual autoridade, nem toda tradição devocional é dogma.",[
Q("Quais são as quatro partes do Catecismo?","fé, celebração, vida em Cristo, oração","história, matemática, ciência, arte","Escritura, liturgia, calendário, política","criação, filosofia, trabalho, música","A estrutura oficial tem quatro partes."),
Q("Qual exemplo é afirmação doutrinal católica?","Jesus é verdadeiro Deus e homem.","Uma festa local foi transferida de data.","Um livro foi impresso em 1892.","Um grupo prefere certo horário de oração.","É verdade professada sobre Cristo."),
Q("Qual exemplo é disciplina eclesial?","regulamentação de dias de guarda","divindade do Filho eterno","ressurreição de Cristo","doutrina da distinção de Pessoas e unidade divina","Norma de prática, com contextos específicos."),
Q("Qual exemplo é afirmação histórica?","O Concílio Vaticano II ocorreu em 1962–1965.","Jesus é o Filho eterno.","A Eucaristia é sacramento.","A Trindade é um mistério.","Data verificável de acontecimento."),
Q("Para classificar ensinamento, consulte:","texto, gênero, autoridade e contexto","somente a popularidade de quem cita e divulga o texto","somente ano de postagem","qualquer opinião sem fonte","A autoridade e natureza importam."),
Q("A Dei Verbum é documento conciliar sobre:","Revelação divina","normas de desenho","medição elétrica","história de artistas","Constituição dogmática do Vaticano II."),
V("Todo costume religioso local constitui dogma universal.",false,"Costume, disciplina e doutrina são distinguíveis."),
Q("Uma opinião teológica particular deve ser apresentada como:","opinião atribuída ao autor","definição infalível sem qualificação","ensino universal por ser popular","fato empírico já medido","Identifique autoria e alcance."),
Q("O Compêndio do Catecismo é:","síntese oficial em perguntas e respostas","uma compilação independente de comentários teológicos particulares","edição da Bíblia exclusivamente","código civil de Estado","Apresenta síntese do Catecismo."),
V("A interpretação de um documento pode exigir leitura de contexto e referência.",true,"Evite extrair frases isoladas.")
],"Classifique seis afirmações fictícias em doutrina, disciplina, história ou opinião, indicando qual fonte consultaria."),
L("cts1.2","Liturgia e disciplina: unidade e diversidade","A liturgia celebra o mistério de Cristo. A Igreja Católica possui ritos legítimos diversos; unidade da fé não exige uniformidade ritual. Catecismo §§1200–1206 e 2041–2043 apresenta diversidade e preceitos. O Código latino cânones 1244–1253 prevê disciplina de dias santos e penitência, com normas próprias e possibilidades de dispensa; não é orientação individual nesta aula. Não se prescreve jejum, abstinência ou prática a estudantes; dúvidas concretas com família e paróquia.",[
Q("Qual distinção expressa diversidade litúrgica católica?","unidade da fé e ritos legítimos diversos","a unidade da fé exige que todas as comunidades tenham ritos idênticos","cada rito tem um deus diferente","nenhuma liturgia expressa a fé","Catecismo 1200–1206."),
Q("Uma celebração eucarística usa normas de:","rito litúrgico competente","música escolhida sem contexto","lei de física empírica","qualquer preferência privada","A liturgia possui disciplina própria."),
Q("O Código de Direito Canônico latino regula principalmente:","disciplina jurídica eclesial latina","a legislação civil de todos os Estados sem exceção","doutrina científica experimental","somente traduções bíblicas","Aplica-se à Igreja latina, com escopo definido."),
Q("Os dias de guarda são exemplo de:","disciplina litúrgica e canônica","dogma sobre natureza divina","medições astronômicas de fé","opinião privada de autor","Normas locais podem variar dentro da competência."),
Q("Preceitos da Igreja são tratados no Catecismo:","§§2041–2043","§§232–267","§§101–141","§§2759–2865","Referência explícita."),
Q("Dúvidas sobre aplicação individual de disciplina devem ser tratadas com:","família e paróquia competente","aplicativo que atribui culpa","rede pública de comentários","colega que inventa norma","O caso concreto exige orientação adequada."),
V("O app pode prescrever jejum obrigatório para estudantes menores.",false,"A aula não impõe práticas nem julga situação individual."),
Q("Para saber calendário de dias de guarda de local específico, consulte:","autoridade e calendário eclesial vigente","uma tabela antiga sem verificar vigência","um costume de outro país aplicado automaticamente","uma lista de rede social sem fonte","A disciplina pode variar."),
Q("A diferença entre norma e doutrina implica que:","disciplinas podem ter legítimas adaptações","todos os dogmas variam por preferência","o ensino católico não possui fundamentos","toda prática local é Revelação","A distinção entre níveis evita confusão."),
V("Ritos litúrgicos e costumes legítimos podem coexistir na comunhão católica.",true,"Diversidade não é por si ruptura de unidade.")
],"Crie tabela de exemplos: dogma, rito, disciplina e calendário local. Não proponha jejum nem descreva sua prática pessoal."),
L("cts1.3","Dignidade, bem comum e liberdade de religião","O Catecismo §§1700, 1877–1948 afirma dignidade de todas as pessoas, bem comum, solidariedade e subsidiariedade. A Dignitatis humanae §2 ensina liberdade religiosa como imunidade de coação civil dentro dos limites devidos, sem relativizar compromisso com a verdade. A moral católica propõe busca do bem por meios justos. Exemplos fictícios e reflexões gerais, sem diagnóstico moral ou jurídico individual.",[
Q("A dignidade humana, segundo a fé católica, relaciona-se a:","ser criada à imagem de Deus","possuir riqueza maior","pertencer ao grupo mais popular","ter apenas uma habilidade escolar","Vale para toda pessoa."),
Q("Bem comum refere-se a:","condições de vida que favorecem o bem de todos","maximização da vantagem do grupo mais forte mesmo com exclusão dos demais","soma irrestrita de desejos privados","preferência pessoal do dirigente","É bem compartilhado."),
Q("Solidariedade implica:","responsabilidade mútua e ajuda","isolamento de quem precisa","competição sem limites","esconder dificuldades de colegas","Expressa fraternidade."),
Q("Subsidiariedade orienta que instância maior:","apoie sem tirar competências próprias da menor","substitua todas as decisões locais e retire competências das comunidades menores","ignore comunidades menores","proíba qualquer cooperação","Coordena e apoia sem absorver."),
Q("Dignitatis humanae trata especialmente de:","liberdade religiosa e ausência de coação","remoção da dignidade de quem discorda","uma teoria experimental sobre fé","fundação de um regime civil religioso obrigatório","Reconhece imunidade frente à coação."),
Q("Respeitar liberdade religiosa significa:","não coagir adesão religiosa","proibir exposição de convicções","achar toda crença indistinta","impedir investigação da verdade","Liberdade e busca da verdade podem coexistir."),
V("A dignidade de uma pessoa depende de concordar com a fé católica.",false,"Dignidade não depende de concordância."),
Q("Uma regra fictícia de biblioteca que assegura acesso justo busca:","bem comum","vantagem privada de um só aluno","ocultar informação de todos","impedir qualquer participação","Atende comunidade."),
Q("Uma comunicação moralmente responsável protege:","verdade, reputação e privacidade","humilhação pública de quem erra","divulgação de segredo gratuito","coação para obter concordância","Respeita o próximo."),
V("Buscar justiça e solidariedade pode incluir reconhecer razões de quem discorda.",true,"Diálogo e respeito são compatíveis com convicção.")
],"Discuta uma regra de biblioteca fictícia sob bem comum, subsidiariedade, solidariedade e liberdade. Não use casos religiosos pessoais."),
L("cts1.4","Oração, ecumenismo e revisão das fontes","A oração cristã inclui bênção/adoração, pedido, intercessão, ação de graças e louvor (Catecismo §§2626–2643). O Pai-Nosso sintetiza a oração ensinada por Jesus (§§2759–2865). Unitatis redintegratio promove unidade entre cristãos, oração e diálogo em verdade e caridade; não significa ocultar diferenças confessionais. A catequese estuda o que a Igreja ensina e respeita a liberdade de consciência; não recolhe intenções, confissões ou práticas pessoais.",[
Q("A oração de ação de graças expressa:","gratidão","acusação","coerção","comparação de pessoas","Agradece dons recebidos."),
Q("Intercessão consiste em:","pedir em favor de outro","julgar a consciência do outro","divulgar seus segredos","exigir concordância","É pedido em favor de alguém."),
Q("Adoração dirige-se propriamente a:","Deus","qualquer imagem como deusa","líder humano como divindade","todos os santos como deuses","Distingue-se de veneração."),
Q("O Pai-Nosso é tratado no Catecismo:","§§2759–2865","§§1210–1419","§§1877–1948","§§198–267 apenas","A quarta parte o desenvolve."),
Q("Unitatis redintegratio trata de:","ecumenismo e unidade cristã","astronomia moderna","código civil português","exclusão de diálogo entre cristãos","Decreto conciliar de 1964."),
Q("O diálogo ecumênico busca:","unidade em verdade e caridade","apagar todas as diferenças sem estudo","forçar adesão por poder civil","atribuir má fé a todo interlocutor","Respeita pessoas e apresenta doutrina com honestidade."),
V("Reconhecer elementos de comunhão entre cristãos implica negar diferenças doutrinais.",false,"Comunhão parcial e diferenças devem ser reconhecidas."),
Q("Qual atividade escolar preserva privacidade?","classificar formas de oração em exemplos fictícios","publicar confissão de colega","pedir lista dos pecados pessoais","medir fé por dados íntimos","O quiz avalia conhecimento e não a vida interior."),
Q("Ao citar um texto eclesial em pesquisa, é melhor:","indicar título, número e fonte","inventar uma citação agradável","usar frase sem contexto","reproduzir longa tradução protegida","Referência verificável e síntese própria."),
V("A nota da catequese automatizada avalia conhecimento, não relação pessoal com Deus.",true,"Nenhuma nota mede fé, culpa ou graça.")
],"Crie ficha das quatro partes do Catecismo, uma referência para cada, e uma síntese de ecumenismo com diferenças respeitadas.",true)
]);
const P=(lib,t,obj,pas)=>({n:1,lib,t,obj,mat:"Papel, lápis e fontes oficiais opcionais",pas,seg:"Casos fictícios e conceitos; não registrar confissão, crenças pessoais, pecados, situação sacramental ou dados privados.",des:"Indique referência e explique a ideia com palavras próprias; não atribua juízo moral a pessoas."});
export default{
 chave:"catequese",nome:"Catequese Católica",titulo:"Curso de Catequese Católica",subtitulo:"Introdução à fé, sacramentos, oração e vida cristã, com referências oficiais.",
 cores:{pri:"#0369a1",pri2:"light-dark(#075985,#7dd3fc)",sombra:"#0c4a6e",acc:"#eab308",bg:"light-dark(#f0f9ff,#101c26)",line:"light-dark(#bae6fd,#32495a)",card:"light-dark(#e0f2fe,#1d3343)"},
 niveis:[[0,"Aprendiz"],[1200,"Estudioso"],[2800,"Leitor"],[4800,"Pesquisador"]],meta:["Meta de estudo cumprida!","Faça uma leitura guiada"],
 link:{t:"Catecismo da Igreja Católica — índice oficial em português",txt:"Consulta de fontes com família ou catequista; sínteses e perguntas próprias. Não substitui catequese paroquial ou discernimento sacramental.",url:"https://www.vatican.va/archive/cathechism_po/index_new/prima-pagina-cic_po.html",a:"Consultar Catecismo"},
 regrasTitulo:"Regras do estudo catequético",fontesTitulo:"Referências oficiais",
 regras:["Distinguir ensinamento católico, disciplina eclesial, história e opinião; indicar fontes.","Não copie traduções modernas. Use Bíblia católica legítima; Nova Vulgata oficial em latim como referência textual.","Não realize ritos, não prescreva jejum/abstinência, não julgue culpabilidade nem reúna dados religiosos pessoais. A avaliação é de conhecimento.","Respeite toda pessoa e liberdade de consciência; dúvidas sacramentais concretas com família, catequista e paróquia."],
 base:"Catecismo da Igreja Católica e Compêndio oficiais em português; Bíblia Nova Vulgata editio typica altera em latim; Dei Verbum, Dignitatis humanae, Unitatis redintegratio e Código latino (disciplina geral, não aplicação pessoal). Trilha introdutória, não preparação sacramental oficial nem substituto de paróquia.",
 material:"Papel e lápis; consulta opcional de Bíblia católica legítima com adulto/orientador. Nenhum registro íntimo.",
 fontes:[
 {t:"Catecismo — índice oficial em português",url:"https://www.vatican.va/archive/cathechism_po/index_new/prima-pagina-cic_po.html"},
 {t:"Compêndio do Catecismo — edição oficial",url:"https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_po.html"},
 {t:"Catecismo §§50–141 — Revelação e Escritura",url:"https://www.vatican.va/archive/cathechism_po/index_new/p1s1c2_50-141_po.html"},
 {t:"Catecismo §§185–197 — profissão da fé",url:"https://www.vatican.va/archive/cathechism_po/index_new/p1s2_185-197_po.html"},
 {t:"Catecismo §§198–421 — Trindade, criação",url:"https://www.vatican.va/archive/cathechism_po/index_new/p1s2c1_198-421_po.html"},
 {t:"Catecismo §§422–682 — Jesus Cristo",url:"https://www.vatican.va/archive/cathechism_po/index_new/p1s2cap2_422-682_po.html"},
 {t:"Catecismo §§683–1065 — Espírito Santo e Igreja",url:"https://www.vatican.va/archive/cathechism_po/index_new/p1s2cap3_683-1065_po.html"},
 {t:"Catecismo §§1076–1134 — economia sacramental",url:"https://www.vatican.va/archive/cathechism_po/index_new/p2s1cap1_1076-1134_po.html"},
 {t:"Catecismo §§1135–1209 — liturgia",url:"https://www.vatican.va/archive/cathechism_po/index_new/p2s1cap2_1135-1209_po.html"},
 {t:"Catecismo §§1210–1419 — iniciação e Eucaristia",url:"https://www.vatican.va/archive/cathechism_po/index_new/p2s2cap1_1210-1419_po.html"},
 {t:"Catecismo §§1420–1532 — sacramentos de cura",url:"https://www.vatican.va/archive/cathechism_po/index_new/p2s2cap1_1420-1532_po.html"},
 {t:"Catecismo §§1533–1666 — serviço da comunhão",url:"https://press.vatican.va/archive/cathechism_po/index_new/p2s2cap3_1533-1666_po.html"},
 {t:"Catecismo §§1667–1690 — sacramentais",url:"https://www.vatican.va/archive/cathechism_po/index_new/p2s2cap4_1667-1690_po.html"},
 {t:"Catecismo §§1699–1876 — dignidade, atos e virtudes",url:"https://www.vatican.va/archive/cathechism_po/index_new/p3s1cap1_1699-1876_po.html"},
 {t:"Catecismo §§1877–1948 — comunidade e bem comum",url:"https://www.vatican.va/archive/cathechism_po/index_new/p3s1cap2_1877-1948_po.html"},
 {t:"Catecismo §§1949–2051 — lei, graça e preceitos",url:"https://www.vatican.va/archive/cathechism_po/index_new/p3s1cap3_1949-2051_po.html"},
 {t:"Catecismo §§2083–2195 — adoração e mandamentos",url:"https://www.vatican.va/archive/cathechism_po/index_new/p3s2cap1_2083-2195_po.html"},
 {t:"Catecismo §§2558–2565 — oração",url:"https://www.vatican.va/archive/cathechism_po/index_new/p4-intr_2558-2565_po.html"},
 {t:"Catecismo §§2566–2649 — formas de oração",url:"https://www.vatican.va/archive/cathechism_po/index_new/p4s1cap1_2566-2649_po.html"},
 {t:"Catecismo §§2759–2865 — Pai-Nosso",url:"https://www.vatican.va/archive/cathechism_po/index_new/p4s2_2759-2865_po.html"},
 {t:"Nova Vulgata — edição típica oficial (latim)",url:"https://press.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_index_lt.html"},
 {t:"Nova Vulgata — Evangelho segundo Mateus",url:"https://press.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_evang-matthaeum_lt.html"},
 {t:"Nova Vulgata — Evangelho segundo Lucas",url:"https://press.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_evang-lucam_lt.html"},
 {t:"Nova Vulgata — Evangelho segundo João",url:"https://press.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_evang-ioannem_lt.html"},
 {t:"Vaticano II — Dei Verbum §§7–10",url:"https://press.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19651118_dei-verbum_po.html"},
 {t:"Vaticano II — Dignitatis humanae §2",url:"https://press.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_decl_19651207_dignitatis-humanae_po.html"},
 {t:"Vaticano II — Unitatis redintegratio",url:"https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_decree_19641121_unitatis-redintegratio_po.html"},
 {t:"Código de Direito Canônico latino, cânones 1244–1253 (português)",url:"https://www.vatican.va/archive/cod-iuris-canonici/portuguese/codex-iuris-canonici_po.pdf#page=242"},
 {"t": "Catecismo §§2052–2082 — Decálogo", "url": "https://www.vatican.va/archive/cathechism_po/index_new/p3s2-intr_2052-2082_po.html"},
 {"t": "Catecismo §§2196–2557 — amor ao próximo", "url": "https://www.vatican.va/archive/cathechism_po/index_new/p3s2cap2_2196-2557_po.html"},
 {"t": "Catecismo §§2650–2696 — tradição da oração", "url": "https://www.vatican.va/archive/cathechism_po/index_new/p4s1cap2_2650-2696_po.html"},
 {"t": "Nova Vulgata — Atos dos Apóstolos", "url": "https://press.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_actus-apostolorum_lt.html"},
 {"t": "Vaticano II — Lumen Gentium", "url": "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19641121_lumen-gentium_po.html"},
 {"t": "Vaticano II — Sacrosanctum Concilium", "url": "https://www.vatican.va/content/dam/wss/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19631204_sacrosanctum-concilium_po.html"},
 {"t": "João Paulo II — Fides et Ratio (1998)", "url": "https://www.vatican.va/content/john-paul-ii/pt/encyclicals/documents/hf_jp-ii_enc_14091998_fides-et-ratio.html"}
 ],
 cursos:{"6-8":{faixa:"6 a 8 anos",leitor:true,unidades:[k,etapa2.unidades["6-8"]]},"9-12":{faixa:"9 a 12 anos",unidades:[j,etapa2.unidades["9-12"]]},"13-15":{faixa:"13 a 15 anos",unidades:[a,etapa2.unidades["13-15"]]},"16-18":{faixa:"16 a 18 anos",unidades:[s,etapa2.unidades["16-18"]]}},
 projetos:{"6-8":[P("ctk1.4","Caderno de boas histórias","Aprender conceitos básicos de fé e cuidado.",["Nomes das Pessoas divinas.","Cartões de Natal e Páscoa.","Formas de oração.","História fictícia de ajuda segura."]),...etapa2.projetos["6-8"]],"9-12":[P("ctj1.4","Mapa da fé","Organizar Credo, sacramentos, calendário e Bíblia.",["Mapa do Credo.","Sete fichas de sacramentos.","Círculo litúrgico.","Referências bíblicas."]),...etapa2.projetos["9-12"]],"13-15":[P("cta1.4","Quadro de doutrina","Distinguir fontes, cristologia, sacramentos e virtudes.",["Explicar Escritura/Tradição/Magistério.","Diferenciar Cristo, Maria e santos.","Distinguir sacramentos e sacramentais.","Classificar virtudes em casos fictícios."]),...etapa2.projetos["13-15"]],"16-18":[P("cts1.4","Fichário de referências oficiais","Classificar doutrina, história, disciplina e opinião.",["Ler índice do Catecismo.","Criar exemplos de níveis de ensinamento.","Explicar bem comum e liberdade religiosa.","Distinguir oração e diálogo ecumênico."]),...etapa2.projetos["16-18"]]}
};
