import etapa2 from "./ciencias-expansao.mjs";
/** Ciências: trilha inicial por idade, exemplos e questões originais, BNCC selecionada. */
const Q=(q,a,b,c,d,e)=>["mc",q,[a,b,c,d],0,e];
const N=(q,a,e,u)=>["num",q,String(a),e,u];
const V=(q,a,e)=>["vf",q,a,e];
const L=(id,t,ideia,q,txt,boss=false)=>({id,t,ideia,q,boss,m:{t:"Caderno de investigação",txt,mat:"Papel, lápis, régua comum; objetos seguros se indicados",seg:"Com adulto quando necessário. Sem tomadas, calor, vidro, produtos químicos, organismos desconhecidos, ingestão ou olhar direto ao Sol. Dados de simulação devem ser identificados."}});
const U=(id,t,cor,ins,licoes)=>({n:1,t,cor,ins:{id,t:ins},licoes});
const k=U("ck1","Observar o mundo criado","#0f766e","Pequeno observador",[
L("ck1.1","Observar e perguntar","Ciência começa com atenção ao mundo. Podemos observar cor, forma e tamanho e anotar exatamente o que vimos. Uma pergunta ajuda a procurar uma resposta. Uma ideia ainda não testada é diferente de uma observação. Deus nos deu inteligência para aprender e cuidar; os dados são examinados com honestidade.",[
Q("Qual frase é observação?","A folha é verde.","A folha quer falar.","A folha gosta de música.","A folha tem poderes secretos.","A cor pode ser observada."),
Q("Qual pergunta pode ser investigada medindo?","Qual lápis é maior?","Qual lápis é mais corajoso?","O lápis sonhou ontem?","Qual lápis prefere escondê-lo?","O comprimento pode ser comparado."),
Q("Para medir um desenho, use:","régua","colher","sapato","travesseiro","Régua tem escala de comprimento."),
Q("Qual informação pode ser registrada em desenho?","forma","gosto sem provar","sonho do objeto","pensamento de uma pedra","Forma pode ser observada."),
V("É correto inventar uma medida quando não conseguimos medir.",false,"Anote que não mediu."),
Q("Você viu três folhas no chão. Quanto registrar?","3","1","4","8","Registre o número observado."),
Q("Se você não sabe a resposta, o melhor é:","perguntar e investigar","inventar agora","copiar sem olhar","fingir certeza","Aprender começa com dúvida honesta."),
Q("Qual frase é uma previsão, não observação?","Talvez a bola role.","A bola está vermelha.","A bola mede 10 cm.","Há uma bola na mesa.","Talvez indica algo ainda a verificar."),
V("Dois observadores podem comparar suas anotações.",true,"Comparar ajuda a encontrar diferenças."),
Q("Qual comportamento cuida da natureza?","observar sem destruir","arrancar plantas desconhecidas","mexer em ninho de ave","jogar lixo na água","Respeito à vida e ao ambiente.")
],"Desenhe dois objetos seguros da casa, anote cor e comprimento e faça uma pergunta sobre eles."),
L("ck1.2","Materiais e suas propriedades","Objetos são feitos de materiais, como papel, madeira, tecido, metal e plástico. Alguns são rígidos, outros flexíveis. Transparente permite ver com clareza através; opaco não permite. A escolha do material depende da função. Observe objetos seguros, nunca mexa em vidro, objetos cortantes ou tomadas.",[
Q("Um caderno costuma ter folhas de:","papel","pedra","aço","cimento","As folhas geralmente são de papel."),
Q("Uma camiseta costuma ser feita de:","tecido","tijolo","areia","aço","Tecido é flexível."),
Q("Qual material de um objeto seguro pode dobrar com facilidade?","tecido","uma pedra dura","uma parede de concreto","um bloco de madeira grossa","Tecido é flexível."),
Q("Um cartão opaco deixa ver através dele?","não","sempre","só de noite","quando é pesado","Opaco impede ver através."),
Q("Uma janela limpa normalmente possui material:","transparente","sempre opaco","sempre flexível","feito de papelão","Vidro permite a passagem de luz e visão; não manuseie."),
V("O material de um objeto pode influenciar seu uso.",true,"Propriedades ajudam a cumprir funções."),
Q("Para proteger livros, qual é uma boa característica de uma capa?","resistência","ficar molhada sempre","ser invisível","quebrar facilmente","Uma capa resistente protege."),
Q("Papel e metal são exemplos de:","materiais","animais","planetas","horários","São tipos de matéria usados em objetos."),
Q("Qual objeto costuma ser rígido?","mesa de madeira","pano solto","elástico de tecido","folha fina de papel","A madeira estruturada é rígida nesse exemplo."),
V("Devemos tocar objetos cortantes para aprender suas propriedades.",false,"Observe apenas objetos seguros.")
],"Separe três objetos seguros: papel, tecido e plástico resistente. Desenhe e compare se flexionam, sem quebrar ou cortar."),
L("ck1.3","Plantas e seres vivos","Seres vivos têm características como crescimento, organização em células e processos de vida. Muitas plantas possuem raiz, caule e folhas. Raízes podem absorver água, caules sustentam e transportam substâncias, folhas de muitas plantas produzem açúcares usando luz. Observe uma planta comum sem arrancá-la nem provar partes.",[
Q("Qual destes é ser vivo?","uma árvore","uma pedra","uma colher","uma cadeira","Árvore cresce e realiza processos vitais."),
Q("Qual parte geralmente absorve água do solo?","raiz","flor","fruto","folha caída","Raízes podem absorver água."),
Q("Qual parte geralmente sustenta folhas?","caule","semente seca isolada","pedra","solo sem planta","O caule sustenta e transporta."),
Q("Muitas folhas usam luz para produzir:","açúcares","metal","areia","plástico","Fotossíntese produz açúcares."),
Q("Qual ação respeita planta desconhecida?","observar sem tocar","comer suas folhas","arrancar raiz","esmagar flores","Não toque nem ingira plantas desconhecidas."),
V("Animais e plantas são seres vivos.",true,"Ambos possuem organização e processos vitais."),
Q("Uma semente de feijão pode originar:","uma planta","uma pedra","uma aranha","uma nuvem","Sementes viáveis podem germinar em condições adequadas."),
Q("Raiz, caule e folha são partes de muitas:","plantas","ferramentas","planetas","nuvens","São órgãos vegetais comuns."),
V("Todas as plantas têm flores visíveis.",false,"Nem todas plantas produzem flores."),
Q("Qual é uma necessidade de muitas plantas?","água","plástico","tinta","pilhas","Água participa de seus processos.")
],"Desenhe uma planta conhecida observada de longe; indique raiz, caule e folhas quando reconhecíveis."),
L("ck1.4","Dia, noite e cuidado com a Terra","A Terra gira em torno de seu eixo. Quando uma região está voltada para o Sol, recebe luz de dia; quando está no lado oposto, tem noite. A Lua reflete luz solar. Observe sombras de objetos sem olhar para o Sol, e desenhe o que viu. Cuidar de água, plantas e animais é uma forma de responsabilidade.",[
Q("Qual astro ilumina a Terra durante o dia?","Sol","Lua cheia","Marte","uma estrela próxima diferente","O Sol é a principal fonte de luz diurna."),
Q("O dia e a noite acontecem porque a Terra:","gira","para todas as noites","desaparece","vira estrela","O giro muda qual região recebe luz solar."),
Q("A Lua brilha principalmente por:","luz refletida do Sol","fogo na superfície toda","lâmpadas artificiais","calor do solo terrestre","Ela reflete luz solar."),
V("Devemos olhar diretamente para o Sol para observar o céu.",false,"Isso pode causar lesão; observe sombras sem olhar o Sol."),
Q("O período entre manhã e noite inclui:","tarde","mês","ano","inverno inteiro","Tarde é período diário."),
Q("À noite, o Sol está:","iluminando outra região da Terra","desligado por completo","dentro da Lua","sem emitir luz em lugar algum","A Terra girou em relação à fonte."),
Q("Qual atitude reduz desperdício de água?","fechar torneira após uso","deixar água correndo","jogar lixo no rio","encher recipientes sem motivo","Evita desperdício."),
Q("Uma sombra ajuda observar:","bloqueio da luz","o gosto do objeto","seu pensamento","o cheiro do Sol","O objeto interfere na passagem da luz."),
V("A Lua pode ser vista também de dia em certas fases.",true,"Sua visibilidade depende da posição e iluminação."),
Q("Qual compromisso ajuda ao ambiente?","descartar lixo corretamente","queimar lixo em casa","tocar animais desconhecidos","jogar óleo na água","Cuidado protege a criação.")
],"Faça um desenho de dia e noite. Observe uma sombra em local seguro com adulto, sem olhar o Sol, ou use apenas modelo em papel.",true)
]);
const j=U("cj1","Matéria, vida e Terra","#1d4ed8","Investigador da natureza",[
L("cj1.1","Estados da matéria e ciclo da água","A água pode estar em estado sólido, líquido ou gasoso. Fusão é sólido para líquido; evaporação ocorre na superfície de líquido; condensação é vapor para líquido; solidificação é líquido para sólido. No ciclo natural, água circula pela atmosfera, superfície e subsolo. O vapor de água é invisível; nuvens visíveis têm gotículas e/ou cristais.",[
Q("Gelo é água em estado:","sólido","gasoso","líquido","plasma","Gelo é sólido."),
Q("Fusão transforma gelo em:","água líquida","rocha sólida","vapor sem passar por líquido sempre","gás oxigênio isolado","Fusão é sólido para líquido."),
Q("Evaporação é mudança de:","líquido para gás","gás para líquido","sólido para líquido","líquido para sólido","Ocorre na superfície."),
Q("Gotículas por fora de um copo frio vêm principalmente de:","condensação do vapor do ar","água atravessando o recipiente intacto","gelo saindo pelo vidro","produção de vapor pelo copo","Vapor no ar condensa na superfície fria."),
Q("Chuva é uma forma de:","precipitação","fusão dentro do solo","rotação da Terra","filtração do papel","Precipitação transporta água da atmosfera."),
V("A evaporação ocorre também sem ferver.",true,"É fenômeno de superfície em diversas temperaturas."),
Q("Qual estado corresponde ao vapor de água?","gasoso","sólido","líquido","mistura de pedras","Vapor é gás."),
Q("A água no subsolo pode ser reposta por:","infiltração","rotação da Lua","fusão de metal","combustão de papel","Parte da água penetra no solo."),
Q("Nuvens visíveis possuem principalmente gotículas e/ou cristais de:","água","ferro","carvão","plástico","O vapor invisível pode condensar."),
V("A água do ciclo desaparece definitivamente quando evapora.",false,"Muda de estado e pode circular.")
],"Desenhe o ciclo da água com setas e nomes de mudanças; sem aquecer água."),
L("cj1.2","Células e organização dos seres vivos","Células são unidades fundamentais dos seres vivos. Organismos unicelulares têm uma célula; multicelulares, muitas. Células eucarióticas geralmente apresentam núcleo e outras estruturas; bactérias não têm núcleo delimitado por membrana. Membrana celular delimita a célula. Nas plantas, cloroplastos de muitas células fotossintetizantes captam energia luminosa.",[
Q("Qual unidade fundamental constitui seres vivos?","célula","átomo isolado como organismo","pedra inteira","planeta","Células constituem os organismos."),
Q("Organismo unicelular possui:","uma célula","nenhuma célula","sempre milhões de células","somente células de animais","Uni significa um."),
Q("Estrutura que delimita a célula:","membrana celular","folha de papel","osso do corpo inteiro","luz do Sol","A membrana separa interior e exterior."),
Q("O material genético de muitas células eucarióticas está principalmente no:","núcleo","caule externo","solo","tecido de roupa","Núcleo contém grande parte do DNA."),
V("Bactérias não possuem núcleo delimitado por membrana.",true,"São organismos procarióticos."),
Q("Cloroplastos participam de:","fotossíntese","digestão de plástico sólido","rotação da Terra","precipitação da chuva","Captam energia luminosa."),
Q("Grupos de células especializadas podem formar:","tecidos","planetas","rochas sem vida","nuvens","Tecidos são organização de células."),
Q("Qual exemplo é multicelular?","uma árvore","uma bactéria individual","uma gota isolada de água pura","um grão de sal","Árvore tem muitas células."),
V("Todas as células de uma planta têm a mesma função.",false,"Há especialização."),
Q("Qual prática é segura para estudar células nesta aula?","consultar esquemas","cultivar micróbios desconhecidos","provar amostra de laboratório","cortar tecido animal","Esquemas e modelos bastam.")
],"Desenhe um modelo de célula vegetal e outro de bactéria; indique que são esquemas, não imagens em escala."),
L("cj1.3","Ecossistemas e cadeias alimentares","Um ecossistema reúne seres vivos e fatores não vivos que interagem. Produtores, como muitas plantas, produzem matéria orgânica a partir de substâncias inorgânicas usando energia. Consumidores obtêm matéria orgânica ao alimentar-se. Decompositores participam da reciclagem de matéria. Setas de cadeia alimentar indicam fluxo de matéria e energia do alimento para consumidor.",[
Q("Qual é um fator não vivo de ecossistema?","água","uma árvore","um passarinho","um fungo","Água é fator abiótico."),
Q("Uma planta fotossintetizante costuma ser:","produtor","consumidor carnívoro","decompositor apenas","fator abiótico","Produz matéria orgânica usando luz."),
Q("Gafanhoto que come uma folha é:","consumidor","produtor por fotossíntese","mineral","fator sem vida","Consome matéria orgânica."),
Q("Fungos decompositores ajudam a:","reciclar matéria","criar energia do nada","parar toda chuva","formar rochas imediatamente","Decomposição devolve nutrientes ao ambiente."),
Q("Em planta → gafanhoto → ave, a seta mostra:","fluxo alimentar","quem tem maior tamanho","ordem alfabética","tipo de temperatura","Fluxo do alimento para consumidor."),
V("Uma mudança em um grupo pode afetar outros grupos do ecossistema.",true,"Organismos interagem."),
Q("Qual conjunto inclui fatores vivos e não vivos?","peixes, algas e água","apenas três aves","apenas duas pedras","apenas água e areia","Ecossistema reúne ambos."),
Q("Qual prática protege ecossistema costeiro?","não deixar lixo","capturar animais silvestres","derramar óleo na água","arrancar vegetação nativa","Preservar evita impactos."),
V("Toda cadeia alimentar descreve todas as relações de um ecossistema.",false,"Redes alimentares são mais complexas."),
Q("Qual é uma rede alimentar?","cadeias interligadas","medida de comprimento","número de estrelas","previsão de temperatura","Mostra relações de alimentação interconectadas.")
],"Desenhe cadeia fictícia de um ecossistema brasileiro e acrescente um decompositor e dois fatores não vivos."),
L("cj1.4","Terra, Lua e escalas de tempo","A Terra gira aproximadamente uma vez em 24 horas e orbita o Sol em cerca de um ano. A inclinação do eixo e a órbita explicam as estações. As fases da Lua resultam de mudanças na parcela iluminada visível da Terra; não são a sombra terrestre comum, que só incide na Lua em eclipse lunar.",[
Q("Movimento associado a dia e noite?","rotação","translação apenas","condensação","fotossíntese","A rotação muda a região iluminada."),
Q("Movimento da Terra ao redor do Sol é:","translação","solidificação","reflexão de som","respiração","Translação é o percurso orbital."),
Q("O ciclo anual terrestre dura aproximadamente:","365 dias","24 horas","7 dias","29 dias","Uma órbita demora cerca de um ano."),
Q("Estações decorrem principalmente de:","inclinação do eixo e órbita","distância ao Sol apenas","sombra da Lua na Terra diariamente","Sol apagando no inverno","Inclinação altera radiação recebida durante o ano."),
Q("Fases da Lua resultam de:","parcela iluminada visível","mudança do tamanho real da Lua","sombra terrestre em cada noite","aquecimento do interior toda semana","A posição relativa altera a porção iluminada que vemos."),
V("Eclipse lunar é diferente das fases comuns.",true,"Nesse caso a sombra da Terra alcança a Lua."),
Q("Qual grandeza expressa aproximadamente o giro diário da Terra?","24 horas","365 dias","30 anos","12 meses","Um dia solar dura cerca de 24 horas."),
Q("Quando é verão no hemisfério sul, no norte costuma ser:","inverno","verão sempre","a mesma estação obrigatoriamente","não há estações","As estações são opostas."),
V("Olhar diretamente para o Sol nunca é necessário para observar fases da Lua.",true,"Estude com observações lunares seguras ou figuras."),
Q("Um calendário lunar pode registrar:","fases observadas","gosto das nuvens","tamanho real mutável da Lua","cor de cada planeta em laboratório","Observações mostram mudanças cíclicas.")
],"Faça calendário fictício de fases lunares, explicando mudança de iluminação. Use fontes NASA ou desenhos, sem olhar o Sol.",true)
]);
const a=U("ca1","Matéria, energia, hereditariedade","#7c3aed","Analista de evidências",[
L("ca1.1","Átomos, moléculas e transformações","Matéria pode ser descrita por partículas, átomos e moléculas. Um elemento químico é definido pelo número de prótons; moléculas são agrupamentos de átomos ligados. Transformação física muda estado ou forma sem criar outra substância; transformação química rearranja átomos. Em um sistema fechado ideal, a massa total se conserva em reações químicas usuais.",[
Q("Número de prótons define:","elemento químico","temperatura do recipiente","cor do papel","velocidade de movimento","É o número atômico."),
Q("A água pura possui moléculas com composição H₂O. Quantos H por molécula?","2","1","3","4","Cada molécula tem dois átomos de hidrogênio."),
Q("Derreter gelo é usualmente transformação:","física","química que produz metal","nuclear","biológica obrigatória","A composição permanece água."),
Q("Em reação química ocorre:","rearranjo de átomos","criação de átomos do nada","destruição de toda matéria","apenas mudança de localização sem ligação","As ligações e arranjos podem mudar."),
N("Sistema fechado fictício: 12 g + 8 g de reagentes. Massa total de produtos?",20,"12+8=20, conservação no modelo.","g"),
N("Sistema fechado: produtos somam 45 g, um reagente de 20 g, outro de quanto?",25,"45−20=25.","g"),
V("Em sistema aberto, um gás que escapa pode alterar a massa registrada do recipiente.",true,"A matéria pode sair do sistema medido."),
Q("Qual é exemplo de mistura?","ar atmosférico","elemento ferro puro","substância água pura","um átomo de carbono","O ar contém diferentes gases."),
Q("Uma bolha em líquido, isoladamente, prova reação química?","não necessariamente","sim em toda hipótese","sim se a bolha for pequena","sim sem observar condições","Pode haver gás dissolvido ou ebulição; evidência exige contexto."),
V("Não se deve misturar produtos de limpeza para testar reações.",true,"Misturas podem liberar substâncias perigosas.")
],"Faça desenhos de partículas em três estados e uma tabela fictícia de massa antes/depois; não misture substâncias."),
L("ca1.2","Energia e transformações","Energia é grandeza associada à capacidade de causar mudanças. Pode ser transferida ou transformada; num sistema isolado a energia total se conserva. Potência é energia por tempo. Energia elétrica é contabilizada em kWh; cálculo de consumo com dados de etiqueta fictícios não exige ligar aparelhos. Fontes renováveis se recompõem em escalas humanas adequadas, com impactos próprios.",[
Q("Em um sistema isolado, a energia total:","se conserva","sempre cresce sem fonte","desaparece no ar","vira matéria em todo processo cotidiano","Conservação é princípio físico."),
Q("Potência relaciona energia a:","tempo","cor","massa isolada","volume de papel","Potência é taxa de transferência de energia."),
N("Aparelho fictício 100 W por 2 h. Energia?", "0,2","100 W=0,1 kW; ×2 h=0,2 kWh.","kWh"),
N("Modelo 0,5 kW por 3 h. Energia?", "1,5","0,5×3=1,5.","kWh"),
Q("Qual fonte é renovável na classificação energética usual?","solar","petróleo","carvão mineral","gás natural fóssil","Radiação solar é fluxo renovável."),
Q("Qual é fonte não renovável?","petróleo","vento","luz do Sol","marés","Petróleo não se repõe em escala humana."),
V("Fontes renováveis também podem causar impactos ambientais.",true,"Devem ser avaliadas em contexto."),
Q("Lâmpada acesa transforma parte da energia elétrica em:","luz e calor","massa de papel","água potável sempre","gás combustível inevitável","Há luz e dissipação térmica."),
N("Modelo 0,06 kW por 5 h. Consumo?", "0,30","0,06×5=0,30.","kWh"),
V("Para calcular consumo fictício é necessário desmontar tomada.",false,"Use dados fornecidos, nunca rede elétrica.")
],"Monte pequena tabela de consumo fictício em papel. Calcule kWh de três aparelhos inventados, sem ligá-los ou abrir tomadas."),
L("ca1.3","DNA, herança e evolução biológica","DNA armazena informação genética. Genes são segmentos de DNA relacionados à produção de moléculas funcionais. Características dependem de genes e ambiente. Em populações, variantes herdáveis podem mudar de frequência ao longo das gerações, por seleção natural e outros mecanismos. A seleção depende das condições ambientais e não implica seres superiores nem uma meta moral. Fósseis e comparações genéticas fornecem evidências de ancestralidade.",[
Q("Qual molécula armazena informação genética nos organismos celulares?","DNA","água","sal de cozinha","gás nitrogênio","DNA é material genético dos organismos celulares."),
Q("Gene é, de forma introdutória:","segmento de DNA","um átomo de ferro","todo um ecossistema","uma célula sempre inteira","Genes contêm informação funcional."),
Q("Uma característica observável pode depender de:","genes e ambiente","somente cor dos cromossomos","somente vontade individual","apenas tamanho da Terra","Ambos podem contribuir."),
Q("Seleção natural altera frequências de variantes em:","populações","pedras isoladas","máquinas elétricas","nuvens sem seres vivos","O processo atua ao longo de gerações."),
V("O indivíduo não muda intencionalmente seus genes para se adaptar ao ambiente.",true,"Seleção atua sobre variação e reprodução."),
Q("Fósseis fornecem evidência de:","vida do passado","potência de tomada","composição de qualquer estrela apenas","preço de animais modernos","Registram testemunhos de seres antigos."),
Q("Comparar sequências de DNA pode investigar:","relações de parentesco evolutivo","tempo exato de qualquer evento histórico sozinho","valor moral de uma pessoa","cor de cada planeta","Semelhanças genéticas sustentam inferências."),
Q("Além de seleção, qual processo pode alterar frequências genéticas?","deriva genética","condensação da água","revisão de escala","rotação terrestre","Deriva é variação por amostragem aleatória."),
V("A biologia descreve mecanismos; não determina a dignidade moral da pessoa.",true,"Dignidade humana é questão ética e filosófica, não ranking genético."),
Q("Qual dado permite investigar mudança evolutiva?","frequências em gerações","preferência pessoal por animal","marca do recipiente","horário da aula sozinho","Comparar gerações fornece evidência.")
],"Desenhe uma população de cartões coloridos em duas gerações fictícias; compare frequências, explicando limites do modelo."),
L("ca1.4","Tempo, clima e ambiente","Tempo atmosférico é condição em um momento; clima refere-se a padrões e variações de longo prazo. A atmosfera troca energia com a superfície. Gases de efeito estufa ajudam a reter parte da energia térmica; aumento de certas concentrações humanas contribui para aquecimento global. Evidências dependem de séries, medições e modelos, não de um dia isolado.",[
Q("Previsão de chuva para hoje refere-se a:","tempo atmosférico","clima de décadas","genética","posição de elétrons","É condição de curto prazo."),
Q("Padrões de temperatura de muitas décadas descrevem:","clima","um único dia","somente fase lunar","apenas rotação","Clima envolve longo prazo."),
Q("Qual gás participa do efeito estufa?","dióxido de carbono","argônio como principal gás estufa","hélio como principal gás estufa","oxigênio como principal gás estufa","CO₂ absorve radiação infravermelha."),
V("Um dia frio isolado não refuta tendência climática de longo prazo.",true,"Tempo e clima são escalas diferentes."),
Q("Para investigar mudança de temperatura regional, use:","série de medições","um único comentário","fotografia sem data","uma preferência pessoal","Séries permitem analisar tendências."),
Q("Queima de combustíveis fósseis pode aumentar emissão de:","CO₂","hélio puro obrigatoriamente","água potável por litro","metal sólido na atmosfera sempre","CO₂ é um produto da combustão de carbono."),
Q("Qual atitude reduz desperdício de energia?","evitar uso desnecessário","deixar equipamentos sem necessidade","desmontar a rede de casa","queimar lixo doméstico","Uso consciente reduz demanda desnecessária."),
V("Modelos científicos podem ter incertezas e ainda ser úteis.",true,"Incerteza não equivale a ausência de conhecimento."),
Q("Qual comparação avalia clima de modo mais adequado?","médias de períodos comparáveis","dois horários do mesmo dia apenas","uma chuva local isolada","uma notícia sem fonte","Períodos comparáveis permitem investigar padrões."),
Q("A responsabilidade ambiental deve combinar:","evidência e prudência","medo sem investigar","destruição sem avaliar","negação de toda medição","Decisões precisam de informação e cuidado.")
],"Trace gráfico com temperaturas anuais fictícias (marque simulação), compare médias e explique por que não prova tendência real.",true)
]);
const s=U("cs1","Método, conservação, vida e razão","#9a3412","Investigador responsável",[
L("cs1.1","Método científico e qualidade da evidência","Ciência investiga perguntas empíricas por observações, modelos, hipóteses testáveis, análise e revisão. Nem toda investigação usa um procedimento único linear. Uma hipótese pode falhar; evidência negativa também informa. Experimentos buscam controlar variáveis quando possível; estudos observacionais têm outras estratégias. Correlação não basta para demonstrar causa.",[
Q("Uma hipótese científica é:","proposição testável","certeza que dispensa observação","opinião imune a qualquer dado","declaração de preferência moral apenas","Pode ser confrontada com evidências."),
Q("Qual característica fortalece resultado experimental?","reprodutibilidade","adulterar valores discordantes","omitir método de propósito","escolher somente resultado esperado","Outros podem examinar e repetir método."),
Q("Um grupo de comparação ajuda a:","avaliar o efeito estudado","garantir toda hipótese verdadeira","eliminar automaticamente incerteza","substituir análise estatística","Permite contrastar condições."),
V("Correlação, por si só, prova causa.",false,"Outros fatores podem explicar a relação."),
N("Registros fictícios 8, 10, 12. Média?",10,"(8+10+12)/3=10.","un"),
N("Mesmos registros, amplitude?",4,"12−8=4.","un"),
Q("Qual ação é honesta quando dado contradiz previsão?","registrar e revisar","apagar o resultado discordante","mudar hipótese e esconder mudança","inventar medida complementar","A conclusão deve acompanhar evidência."),
Q("Uma teoria científica bem sustentada é:","explicação baseada em evidências","palpite sem nenhuma verificação","opinião pessoal imutável","regra ética de conduta apenas","Teorias organizam e explicam evidências."),
Q("Uma pergunta metafísica sobre sentido último pode ser resolvida apenas medindo massa?","não","sim em toda hipótese","sim se a balança for digital","sim com mais casas decimais","Métodos empíricos têm domínio e limites."),
V("Todo resultado científico permanece aberto à revisão por novas evidências.",true,"O rigor inclui possibilidade de correção.")
],"Desenhe pesquisa fictícia com pergunta, hipótese, variáveis, dados simulados, evidência e limitação; não invente dados como se reais."),
L("cs1.2","Conservação, potência e sistemas","Sistema é a parte estudada; uma fronteira define trocas possíveis. Em um sistema isolado a energia total se conserva. Energia útil e dissipação não significam desaparecimento. Em modelos de potência constante E=P·t. Eficiência é razão entre energia útil e entrada, se fronteiras e unidades forem compatíveis. Só cálculos fictícios, sem ensaios elétricos.",[
N("Sistema fictício recebe 100 J; energia útil 80 J. Eficiência percentual?",80,"80/100×100=80.","%"),
N("O mesmo sistema: energia não útil no modelo?",20,"100−80=20 J.","J"),
N("Potência constante 250 W durante 4 s. Energia?",1000,"250×4=1.000 J.","J"),
N("Modelo 2 kW por 0,5 h. Consumo?",1,"2×0,5=1.","kWh"),
Q("Um sistema fechado para matéria pode ainda trocar:","energia","massa sem atravessar fronteira","novos átomos do nada","nenhuma grandeza necessariamente","Fechado a matéria não significa isolado."),
Q("Dissipação de calor significa que energia:","foi transferida","desapareceu para sempre","virou valor negativo sempre","não existia inicialmente","Energia pode ser transferida ao ambiente."),
V("Eficiência deve usar grandezas e unidades compatíveis.",true,"Razão compara quantidades da mesma grandeza."),
N("Sistema de modelo recebe 200 J e entrega 150 J úteis. Eficiência?",75,"150/200×100=75.","%"),
Q("Qual unidade SI expressa energia?","joule","watt","volt","ampere","Joule é energia; watt é potência."),
V("Esses cálculos de sistemas fictícios não autorizam instalação elétrica.",true,"Não são instrução de projeto ou ligação.")
],"Faça diagrama de balanço de energia fictício com entrada, parte útil e dissipação; use dados em papel."),
L("cs1.3","Genética, populações e ecologia","Genes e variantes interagem com ambiente. Uma frequência de variante mede proporção de cópias ou indivíduos conforme definição. Seleção natural, deriva genética e fluxo gênico podem alterar populações; mutação gera novas variantes. Nos ecossistemas, matéria cicla e energia flui. Modelos de fichas não representam toda complexidade biológica. A dignidade humana não é inferida de genótipo, aptidão ou produtividade.",[
N("População fictícia de 40 organismos, 10 com variante observada. Percentual de indivíduos?",25,"10/40×100=25.","%"),
N("Outra população de 50, 15 com a característica. Percentual?",30,"15/50×100=30.","%"),
Q("Frequência de indivíduos com uma característica e frequência alélica são:","medidas distintas","sempre idênticas","a mesma em qualquer genótipo","sem relação com contagem","Defina o denominador: indivíduos ou cópias gênicas."),
Q("Fluxo gênico envolve:","movimento de variantes entre populações","evaporação de água do oceano","rotação do planeta","medição de um comprimento","Migração/reprodução pode transferir variantes."),
Q("Deriva genética envolve mudanças:","aleatórias nas frequências","sempre direcionadas por necessidade","somente em rochas","determinadas pela dignidade moral","É efeito de amostragem aleatória."),
V("Uma variante útil em um ambiente pode ser desfavorável em outro.",true,"A aptidão depende de contexto."),
Q("Em ecossistemas, a energia geralmente:","flui","cicla integralmente sem perdas úteis","não entra em nenhum produtor","é criada pela decomposição","Fluxo atravessa níveis e se dissipa."),
Q("O carbono pode circular entre:","seres vivos e ambiente","somente animais sempre","apenas rochas eternamente","apenas uma célula isolada","Integra ciclos biogeoquímicos."),
N("Em amostra fictícia, antes 20% e depois 35% de indivíduos. Diferença em pontos percentuais?",15,"35−20=15 pontos percentuais.","p.p."),
V("Dados genéticos não definem o valor moral de uma pessoa.",true,"Dignidade não depende de característica biológica.")
],"Faça simulação em papel de duas populações e compare proporções; declare por que isso não demonstra mecanismo real."),
L("cs1.4","Ciência, fé católica e responsabilidade","Ciência empírica procura explicar fenômenos naturais por evidência testável; filosofia pergunta também por fundamentos, causas últimas e sentido; teologia católica investiga a fé a partir da Revelação e da razão. O Catecismo da Igreja Católica §§159 e 283–284 reconhece o valor das investigações científicas e distingue investigação natural de questões sobre origem última e sentido. Não use fé como substituto de medição nem dado empírico como demonstração isolada de uma conclusão teológica. A honestidade e o cuidado da criação orientam o trabalho.",[
Q("Qual pergunta pertence diretamente à ciência empírica?","Como varia a temperatura medida?","Qual o sentido último da existência?","Qual é o valor moral de uma pessoa?","Por que existe algo em vez de nada?","Temperatura pode ser observada e medida."),
Q("Qual questão é filosófica quanto ao fundamento último?","Por que existe algo?","Qual a massa desta amostra?","Quantos milímetros tem o desenho?","Quanto tempo dura o experimento?","A existência em seu fundamento não se resolve só por mensuração."),
Q("Segundo a distinção estudada, teologia católica considera:","Revelação e razão","só medidas de laboratório","apenas previsão meteorológica","somente gráficos de potência","Teologia não se reduz a ciência natural."),
Q("Qual atitude combina com o Catecismo §159?","investigação rigorosa e honesta","rejeitar qualquer observação","trocar dados por preferência","afirmar conflito obrigatório","O Catecismo reconhece a busca metódica respeitosa da verdade."),
V("Uma medição por si só resolve todas as perguntas sobre o sentido da vida.",false,"Perguntas têm diferentes domínios de investigação."),
Q("Descobertas científicas sobre natureza e história do universo, para o Catecismo §§283–284, podem:","enriquecer nosso conhecimento","eliminar toda pergunta filosófica","substituir completamente a teologia","provar sozinhas cada artigo de fé","A pesquisa natural esclarece fenômenos e não esgota o sentido último."),
Q("Se uma informação científica é contestada, examine primeiro:","evidências e método","apenas opinião de quem publicou","qual lado parece mais simpático","resultado que confirma preferência","Rigor exige avaliação de fontes."),
V("É correto mudar o dado de um estudo para defender uma convicção religiosa.",false,"Honestidade intelectual preserva os dados."),
Q("O cuidado responsável da criação envolve:","conhecimento e prudência","uso sem limites de recursos","abandono de toda investigação","ignorância deliberada dos impactos","Ciência e ética ajudam a avaliar consequências."),
Q("Quando uma conclusão vai além dos dados empíricos, deve-se:","declarar o domínio e os limites","chamá-la de experimento concluído","omitir toda inferência","afirmar certeza sem argumentar","Diferencie fato, inferência filosófica e afirmação teológica.")
],"Classifique oito perguntas próprias por domínio empírico, filosófico ou teológico; escreva como investigar e que limite respeitar.",true)
]);
const P=(lib,t,obj,pas)=>({n:1,lib,t,obj,mat:"Papel, lápis e régua comum; fontes institucionais opcionais com adulto",pas,seg:"Somente estudo seguro, sem eletricidade da rede, calor, químicos, cultivo de micróbios, objetos cortantes, contato com animais desconhecidos ou olhar direto ao Sol.",des:"Explique a diferença entre o que foi observado, previsto e apenas simulado."});
export default{
 chave:"ciencias",nome:"Ciências",titulo:"Curso de Ciências",subtitulo:"Observar, perguntar, estudar a natureza, compreender matéria, energia e vida, com rigor, responsabilidade e abertura à verdade.",
 cores:{pri:"#0f766e",pri2:"light-dark(#115e59,#5eead4)",sombra:"#134e4a",acc:"#eab308",bg:"light-dark(#f0fdfa,#0d1a18)",line:"light-dark(#cfe5e1,#2a403c)",card:"light-dark(#e1f4f0,#172b27)"},
 niveis:[[0,"Aprendiz"],[1200,"Observador"],[2800,"Investigador"],[4800,"Analista"]],meta:["Meta cumprida!","Investigue hoje"],
 link:{t:"BNCC — Ciências da Natureza",txt:"Referência curricular oficial do MEC, com habilidades selecionadas. A trilha é inicial e não cobre todo o currículo.",url:"https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf",a:"Consultar BNCC (PDF)"},
 regrasTitulo:"Regras de investigação",fontesTitulo:"Referências de Ciências",
 regras:["Registre observações reais sem inventar dados. Identifique toda simulação.","Não olhe diretamente para o Sol, nem por instrumentos ópticos.","Não use tomadas, fogo, produtos químicos, vidro, objetos cortantes ou organismos desconhecidos.","Não cultive micróbios nem prove amostras. Atividades podem ser feitas em papel.","Diferencie dados, inferências, opiniões e questões de fé; revise conclusões diante de evidência.","Respeite pessoas, animais e a natureza; consulte um adulto quando necessário."],
 base:"BNCC/MEC, Ciências da Natureza no Fundamental e Ensino Médio (habilidades selecionadas); NASA, USGS, EPE, NIH/NHGRI, OpenStax Biology 2e; Catecismo §§159, 283–284 para distinguir fé, razão e ciência. Conteúdo didático original, não cobertura integral nem orientação médica, ambiental ou técnica profissional.",
 material:"Caderno, lápis, régua comum e objetos seguros da casa quando indicados; todas as atividades têm alternativa em papel.",
 fontes:[
 {t:"Convenção da Diversidade Biológica — art. 2, definições",url:"https://www.cbd.int/convention/articles?a=cbd-02"},
 {t:"OpenStax — processos sensoriais",url:"https://openstax.org/books/biology-2e/pages/36-1-sensory-processes"},
 {t:"OpenStax — som",url:"https://openstax.org/books/college-physics-2e/pages/17-1-sound"},
 {t:"OpenStax — tipos de matéria e misturas",url:"https://openstax.org/books/chemistry-2e/pages/1-2-phases-and-classification-of-matter"},
 {t:"OpenStax — ecologia de comunidades",url:"https://openstax.org/books/biology-2e/pages/45-6-community-ecology"},
 {t:"OpenStax — dados, amostragem e variação",url:"https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling"},
 {t:"MEC — BNCC EF03CI, luz e som",url:"https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=339"},
 {t:"MEC — BNCC EF05CI, sistemas do corpo",url:"https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=343"},
 {t:"OpenStax — sistemas digestórios",url:"https://openstax.org/books/biology-2e/pages/34-1-digestive-systems"},
 {t:"OpenStax — circulação",url:"https://openstax.org/books/biology-2e/pages/40-introduction"},
 {t:"OpenStax — dinâmica de Newton",url:"https://openstax.org/books/college-physics-2e/pages/4-introduction-to-dynamics-newtons-laws-of-motion"},
 {t:"OpenStax — ondas e espectro",url:"https://openstax.org/books/college-physics-2e/pages/24-3-the-electromagnetic-spectrum"},
 {t:"OpenStax — reflexão",url:"https://openstax.org/books/college-physics-2e/pages/25-2-the-law-of-reflection"},
 {t:"OpenStax — refração",url:"https://openstax.org/books/college-physics-2e/pages/25-3-the-law-of-refraction"},
 {t:"OpenStax — tabela periódica",url:"https://openstax.org/books/chemistry-2e/pages/2-5-the-periodic-table"},
 {t:"OpenStax — equações químicas (conceitos, não experimento)",url:"https://openstax.org/books/chemistry-2e/pages/4-1-writing-and-balancing-chemical-equations"},
 {t:"BNCC — anos iniciais, Ciências",url:"https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=335"},
 {t:"BNCC — Ciências da Natureza no Ensino Médio",url:"https://www.gov.br/mec/pt-br/cne/bncc_ensino_medio.pdf#page=119"},
 {t:"USGS — ciclo da água (português)",url:"https://www.usgs.gov/water-science-school/o-ciclo-da-agua-water-cycle-portuguese"},
 {t:"NASA — Terra, dia e noite",url:"https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-earth-grades-k-4/"},
 {t:"NASA — fases da Lua",url:"https://science.nasa.gov/moon/moon-phases/"},
 {t:"EPE — ABCDEnergia",url:"https://www.epe.gov.br/pt/abcdenergia"},
 {t:"NIH — genética",url:"https://www.nigms.nih.gov/biobeat/2024/04/what-is-genetics"},
 {t:"NHGRI — glossário de genética",url:"https://www.genome.gov/genetics-glossary"},
 {t:"OpenStax — evolução de populações",url:"https://openstax.org/books/biology-2e/pages/19-1-population-evolution"},
 {t:"OpenStax — estudo das células",url:"https://openstax.org/books/biology-2e/pages/4-1-studying-cells"},
 {t:"OpenStax — fluxo de energia em ecossistemas",url:"https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems"},
 {t:"EPE — clima e energia",url:"https://www.epe.gov.br/pt/abcdenergia/clima-e-energia"},
 {t:"OpenStax — energia e conservação",url:"https://openstax.org/books/college-physics/pages/7-introduction-to-work-energy-and-energy-resources"},
 {t:"Catecismo §159 — fé e ciência",url:"https://www.vatican.va/archive/cathechism_po/index_new/p1s1c3_142-184_po.html"},
 {t:"Catecismo §§283–284 — investigação e criação",url:"https://www.vatican.va/content/dam/wss/archive/cathechism_po/index_new/p1s2c1_198-421_po.html"}
 ],
 cursos:{"6-8":{faixa:"6 a 8 anos",leitor:true,unidades:[k,etapa2.unidades["6-8"]]},"9-12":{faixa:"9 a 12 anos",unidades:[j,etapa2.unidades["9-12"]]},"13-15":{faixa:"13 a 15 anos",unidades:[a,etapa2.unidades["13-15"]]},"16-18":{faixa:"16 a 18 anos",unidades:[s,etapa2.unidades["16-18"]]}},
 projetos:{
 "6-8":[P("ck1.4","Meu caderno da natureza","Registrar quatro observações e uma pergunta.",["Desenhar dois objetos seguros.","Observar uma planta de longe.","Desenhar dia/noite sem olhar ao Sol.","Separar observação e previsão."]),...etapa2.projetos["6-8"]],
 "9-12":[P("cj1.4","Água, vida e céu","Construir modelos simples de natureza.",["Desenhar ciclo da água.","Representar célula e cadeia alimentar.","Desenhar posições Terra, Lua e Sol.","Anotar limites dos modelos."]),...etapa2.projetos["9-12"]],
 "13-15":[P("ca1.4","Energia e ambiente em números","Analisar dados fictícios com unidade e contexto.",["Criar tabela fictícia de consumo.","Calcular energia em kWh.","Comparar uma série climática fictícia.","Distinguir simulação, evidência e decisão."]),...etapa2.projetos["13-15"]],
 "16-18":[P("cs1.4","Investigação e limites","Elaborar relatório com hipótese, evidência e domínio.",["Escolher pergunta empírica segura.","Criar tabela fictícia claramente rotulada.","Calcular e discutir limites.","Distinguir pergunta empírica, filosófica e teológica."]),...etapa2.projetos["16-18"]]
 }};
