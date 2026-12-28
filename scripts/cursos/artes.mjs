import etapa2 from "./artes-expansao.mjs";
/** Artes: atividades visuais originais, teoria musical elementar e história da arte. */
const Q=(q,a,b,c,d,e)=>["mc",q,[a,b,c,d],0,e];
const V=(q,a,e)=>["vf",q,a,e];
const SVG=(label,body)=>'<svg viewBox="0 0 320 180" role="img" aria-label="'+label+'" style="width:100%;max-width:400px;height:auto;display:block;margin:4px auto;color:inherit;font:12px system-ui,sans-serif"><g stroke="currentColor" stroke-width="1.5" fill="none">'+body+'</g></svg>';
const T=(x,y,t)=>'<text x="'+x+'" y="'+y+'" stroke="none" fill="currentColor" text-anchor="middle">'+t+'</text>';
const fig={
 linha:SVG("Três linhas: reta, curva e zigue-zague; rótulos abaixo.",'<path d="M15 65H95M119 92Q159 12 199 92M223 70L241 40L259 90L277 40L305 70" stroke-width="3"/>'+T(55,125,"Reta")+T(160,125,"Curva")+T(264,125,"Zigue-zague")),
 forma:SVG("Círculo, quadrado e triângulo: formas planas com contornos.",'<circle cx="55" cy="80" r="36" fill="#fbbf24"/><rect x="124" y="44" width="72" height="72" fill="#93c5fd"/><path d="M264 39L302 116H226Z" fill="#86efac"/>'+T(55,141,"Círculo")+T(160,141,"Quadrado")+T(264,141,"Triângulo")),
 valor:SVG("Cinco retângulos do branco ao preto, claro ao escuro, em escala de valores.",'<rect x="20" y="55" width="56" height="72" fill="#fff"/><rect x="76" y="55" width="56" height="72" fill="#ccc"/><rect x="132" y="55" width="56" height="72" fill="#808080"/><rect x="188" y="55" width="56" height="72" fill="#444"/><rect x="244" y="55" width="56" height="72" fill="#000"/>'+T(48,145,"Claro")+T(272,145,"Escuro")),
 ritmo:SVG("Quatro pulsações regulares, quatro círculos iguais; na segunda linha, dois grupos de duas pulsações.",'<g fill="#86efac"><circle cx="55" cy="50" r="12"/><circle cx="125" cy="50" r="12"/><circle cx="195" cy="50" r="12"/><circle cx="265" cy="50" r="12"/></g><path d="M35 96H145V116H35ZM175 96H285V116H175Z"/>'+T(160,20,"Pulso regular")+T(90,140,"Grupo 1")+T(230,140,"Grupo 2")),
 perspectiva:SVG("Perspectiva simplificada de um ponto: duas linhas de fuga convergem ao ponto P na linha do horizonte.",'<path d="M10 75H310M30 160L160 75L290 160" stroke-width="2"/><path d="M75 130H245M110 107H210"/><circle cx="160" cy="75" r="4" fill="#be123c" stroke="none"/>'+T(160,60,"P · fuga")+T(57,66,"Horizonte")+T(160,173,"Linhas convergentes")),
 composicao:SVG("Dois arranjos hipotéticos: três círculos iguais equilibrados; à direita, um círculo grande e dois pequenos com equilíbrio assimétrico.",'<rect x="6" y="22" width="148" height="124"/><rect x="166" y="22" width="148" height="124"/><g fill="#93c5fd"><circle cx="40" cy="84" r="15"/><circle cx="80" cy="84" r="15"/><circle cx="120" cy="84" r="15"/></g><g fill="#fbbf24"><circle cx="208" cy="84" r="28"/><circle cx="273" cy="66" r="12"/><circle cx="280" cy="108" r="12"/></g>'+T(80,163,"Simétrico")+T(240,163,"Assimétrico"))
};
const L=(id,t,ideia,q,txt,boss=false,figura=null)=>({id,t,ideia,q,boss,...(figura?{fig:figura}:{}),m:{t:"Ateliê de papel",txt,mat:"Papel, lápis, régua comum, lápis de cor e palmas suaves opcionais",seg:"Não use lâminas, fogo, vidro, solventes, eletricidade ou volume alto. Sem gravação/publicação de rostos, vozes ou dados; não copie música ou imagem protegida."}});
const U=(id,t,cor,ins,licoes)=>({n:1,t,cor,ins:{id,t:ins},licoes});
const k=U("ark1","Forma, cor, som e imaginação","#b45309","Pequeno artista",[
L("ark1.1","Linhas e formas","Linhas podem ser retas, curvas ou em zigue-zague. Formas como círculo, quadrado e triângulo são planas. O contorno mostra o limite da forma. Podemos criar desenhos próprios com esses elementos, sem copiar personagens conhecidos.",[
Q("Qual forma não tem cantos?","círculo","quadrado","triângulo","retângulo","O círculo tem borda curva."),
Q("Uma linha que dobra várias vezes em pontas é:","zigue-zague","reta","círculo","mancha de tinta","Ela alterna direção."),
Q("Quantos lados tem o triângulo?","3","5","4","2","Triângulo tem três lados."),
Q("Qual forma possui quatro lados iguais e quatro cantos retos?","quadrado","círculo","triângulo","oval","É um tipo de retângulo."),
Q("O limite desenhado de uma forma é o:","contorno","fundo","miolo","papel","Contorno indica a borda."),
V("Uma linha curva pode fazer parte de um desenho.",true,"Há muitas maneiras de usar linhas."),
Q("Quando uma linha não muda de direção, ela é:","reta","ondulada","circular","serrilhada","Não faz curvas."),
Q("Para criar um desenho original, podemos:","combinar formas próprias","copiar personagem de filme","repassar foto privada","copiar desenho sem autorização","Usamos invenção própria."),
Q("Qual objeto lembra um círculo em vista frontal?","roda","livro fechado","mesa quadrada","régua reta","O contorno da roda é circular."),
V("Só existe uma forma correta de desenhar um jardim imaginário.",false,"Há muitas escolhas de criação.")
],"Faça um jardim imaginário com três linhas diferentes, círculo, quadrado e triângulo.",false,fig.linha),
L("ark1.2","Cor, textura e contraste","Cor e textura dão variedade à imagem. Textura visual é aparência de superfície: lisa, rugosa, pontilhada. Claro e escuro criam contraste. Em vez de depender só de cores, também podemos usar padrões e rótulos.",[
Q("Qual par tem forte contraste de claro e escuro?","branco e preto","cinza e cinza igual","branco e branco","preto e preto","Claro e escuro são diferentes."),
Q("Uma superfície que parece cheia de pontinhos tem:","textura pontilhada","forma triangular obrigatória","som agudo","pulso regular","Textura visual parece uma superfície."),
Q("Ao desenhar água, uma linha ondulada pode sugerir:","movimento","massa em quilos","silêncio obrigatório","medida de temperatura","A linha sugere ondas."),
Q("O fundo da imagem fica:","atrás do motivo","fora de todo desenho","só na borda superior","sempre na frente","É o espaço que acompanha o motivo."),
Q("Qual material é seguro para criar contraste?","lápis de cor","vidro quebrado","tinta solvente","lâmina afiada","Use materiais comuns de papelaria."),
V("Podemos desenhar textura sem tocar em objetos ásperos ou perigosos.",true,"Usamos marcas no papel."),
Q("Qual recurso ajuda quando cores parecem parecidas?","padrões e rótulos","esconder legendas","usar só cor idêntica","apagar contornos","Formas e palavras ajudam."),
Q("Uma mancha escura sobre fundo claro tende a:","destacar-se","desaparecer sempre","produzir som","ficar invisível","O contraste facilita perceber."),
Q("Para obter tons diferentes com lápis, pode-se:","variar pressão suavemente","usar fogo no papel","raspar lâmina","misturar solventes","Pressão leve ou maior muda o tom."),
V("Contraste só pode ser criado com cores fortes.",false,"Valores e formas também criam contraste.")
],"Faça cinco tonalidades de lápis e três texturas desenhadas; marque com palavras.",false,fig.valor),
L("ark1.3","Pulso, som e silêncio","Pulso é uma batida regular de referência, como contagens iguais marcadas com dedos. Som pode ser agudo ou grave (altura), forte ou fraco (intensidade); silêncio também faz parte da música. Um exercício simples de quatro pulsações iguais não é uma canção. Não é necessário cantar, ouvir gravação ou usar volume alto.",[
Q("Batidas igualmente espaçadas formam um:","pulso regular","desenho sem forma","som sem duração","contorno fechado","Pulso ajuda a contar."),
Q("Um som bem fininho costuma ser:","agudo","grave","silencioso","quadrado","Altura aguda é percebida como mais alta em frequência."),
Q("Som baixo de contrabaixo pode ser:","grave","agudo necessariamente","cor de papel","pausa sempre","Grave indica região de frequência mais baixa."),
Q("Forte e fraco descrevem principalmente:","intensidade","forma geométrica","tamanho da folha","cor do instrumento","A intensidade relaciona-se à força do som; a percepção também depende do ouvido e da frequência."),
Q("A ausência de som durante a contagem é:","silêncio","triângulo","tinta","borda","Uma pausa pode ter duração."),
V("Posso praticar contagem com os dedos, sem fazer barulho.",true,"A atividade pode ser visual e silenciosa."),
Q("Se contamos 1, 2, 3, 4 com espaçamento igual, temos:","quatro pulsações","duas apenas","cinco sempre","um triângulo","São quatro batidas de referência."),
Q("Qual cuidado protege os ouvidos?","volume confortável","gritar bem perto","aumentar sem limite","bater metal forte","Evite sons fortes próximos."),
Q("Uma voz suave pode ser aguda?","sim","não, nunca","somente com grito","só se for grave","Altura e intensidade são diferentes."),
V("Para aprender pulso, é obrigatório tocar música conhecida.",false,"Podemos formar contagem básica original.")
],"Conte quatro pulsações iguais apontando círculos. Repita com pausas silenciosas, sem imitar música.",false,fig.ritmo),
L("ark1.4","Arte, símbolos e cuidado","Arte pode contar histórias, expressar alegria, fé ou cuidado. Um símbolo representa algo além do desenho: uma cruz tem significado cristão; uma pomba pode lembrar paz em certos contextos. Nem todo símbolo tem um único significado. Obras de arte são cuidadas em museus, igrejas e comunidades; não toque sem permissão.",[
Q("Uma cruz é símbolo importante do:","cristianismo","sistema métrico","pulso musical","triângulo equilátero","Tem sentido religioso para os cristãos."),
Q("Uma pomba pode sugerir:","paz","temperatura exata","peso de um objeto","endereço real","O contexto ajuda interpretar."),
Q("O lugar que preserva muitas obras e informa sobre elas é um:","museu","cronômetro","termômetro","caderno vazio","Museus catalogam e conservam."),
Q("Se vemos obra antiga numa igreja, devemos:","observar sem tocar","riscar com lápis","subir no altar","mover sem licença","Cuidado preserva patrimônio."),
Q("Para contar uma história sem palavras, podemos usar:","desenhos em sequência","só um cálculo de peso","apenas endereço pessoal","só páginas vazias","Imagens podem narrar."),
V("Um símbolo pode ter sentidos diferentes conforme o contexto.",true,"Interpretamos segundo uso e cultura."),
Q("Quem cria um desenho é chamado de:","artista","régua","pulso","contorno","Pode ser qualquer pessoa que crie arte."),
Q("Ao mostrar meu desenho, posso colocar:","um título inventado","endereço de outra criança","foto privada sem permissão","nome e senha de alguém","Um título basta e protege privacidade."),
Q("Um cartaz de cuidado com o jardim pode usar:","imagem e mensagem curta","som muito alto obrigatório","vidro real cortante","senha de uma pessoa","Arte comunica com meios seguros."),
V("Devemos respeitar obras importantes para outras comunidades.",true,"Cuidado e respeito valem para patrimônios diversos.")
],"Crie cartaz próprio com símbolo de cuidado e título, sem nomes ou fotos pessoais.",true,fig.forma)
]);
const j=U("arj1","Linguagem visual, som e patrimônio","#a16207","Artista curioso",[
L("arj1.1","Composição, simetria e valor","Composição é organização dos elementos da imagem. Simetria em relação a um eixo equilibra formas espelhadas; assimetria pode equilibrar pesos visuais diferentes. Valor tonal é claro/escuro, não preço. Contraste, repetição e área vazia ajudam guiar atenção.",[
Q("A organização dos elementos do desenho é:","composição","temperatura","afinação","metrônomo","Composição organiza a imagem."),
Q("Duas metades espelhadas em torno do eixo mostram:","simetria","assimetria","timbre","sinopse","Simetria é relação geométrica."),
Q("Valor tonal em desenho significa:","claro ou escuro","preço da obra","peso do papel","duração do som","Valor descreve luminosidade relativa."),
Q("Uma grande forma de um lado e duas menores do outro podem formar:","equilíbrio assimétrico","reflexo necessariamente exato","desenho sem composição","contraste de altura sonora","Assimetria admite diferente peso visual."),
Q("Área sem elementos em torno da figura é chamada:","espaço negativo","ponto de fuga","pauta musical","contraponto","É o espaço que envolve formas."),
V("Uma composição equilibrada não precisa ser sempre simétrica.",true,"Assimetria também pode equilibrar."),
Q("Repetir formas iguais com espaçamento ajuda criar:","ritmo visual","temperatura real","nota musical certa","peso em gramas","Repetição produz padrão percebido."),
Q("Uma forma muito escura entre formas claras cria:","contraste tonal","simetria obrigatória","mudança de timbre","mudança de material real","O contraste destaca forma."),
Q("Para destacar texto de cartaz, uma solução é:","contraste e área livre","usar fundo idêntico ao texto","sobrepor letras sem espaço","esconder o título sob figuras","Facilita leitura."),
V("Valor tonal e cor são conceitos iguais em todos os casos.",false,"Uma mesma cor admite valores mais claros ou escuros.")
],"Desenhe duas composições próprias: uma simétrica e outra assimétrica; indique contraste e área vazia.",false,fig.composicao),
L("arj1.2","Música: timbre, duração e grupos","Timbre permite reconhecer qualidades sonoras de fontes diversas; altura distingue grave/agudo; intensidade forte/fraco; duração longo/curto. Pulso é regular; ritmo organiza durações e acentos. Grupos de duas ou três pulsações podem ser estudados contando silenciosamente, sem reproduzir melodia existente.",[
Q("O timbre ajuda a distinguir:","fontes sonoras","preço da partitura","cor de um cartaz","quantidade de folhas","Vozes e instrumentos podem ter timbres distintos."),
Q("Longo e curto indicam:","duração","altura","timbre","textura visual","Duração é o tempo do som."),
Q("Grave e agudo indicam:","altura","intensidade","valor tonal do papel","simetria da figura","Altura depende da frequência percebida."),
Q("Forte e fraco dizem respeito à:","intensidade","duração","pauta","altura exclusivamente","Não confundimos força com frequência."),
Q("Dois grupos de três pulsações totalizam:","6","5","4","8","2×3=6."),
Q("Ritmo é organização de:","durações e acentos","pinturas por data","cores de instrumento","distância entre museus","Ritmo não se reduz à velocidade."),
V("Um ritmo básico pode ser estudado sem melodia.",true,"Contagem e pausas são suficientes."),
Q("Se os quatro pulsos demoram um segundo cada, duram:","4 segundos","8 segundos","2 segundos","1 segundo","4×1=4."),
Q("Qual escolha é mais segura?","contagem silenciosa","fones no máximo","metais batidos junto ao ouvido","gritar continuamente","Preserve audição."),
V("Duas fontes com mesma altura sempre têm timbre igual.",false,"Podem soar distintas.")
],"Marque grupos de duas e três pulsações desenhadas, usando círculos. Separe pulso de acento.",false,fig.ritmo),
L("arj1.3","Escultura, pintura e arquitetura","Pintura trabalha superfície e cor; escultura ocupa volume ou relevo; arquitetura organiza espaços construídos. Um vitral usa vidro colorido e luz; na prática escolar imitamos só em papel. Obra histórica pode ter função religiosa e estética. O catálogo da National Gallery of Art registra Madonna and Child de Giotto; o Met registra vitrais e pinturas medievais.",[
Q("Uma estátua de pedra é exemplo de:","escultura","pintura plana","pauta musical","texto dramático","Volume é característica da escultura."),
Q("Uma obra feita com pigmento sobre madeira é:","pintura","edifício","melodia","instrumento de sopro","Pintura aplica cor à superfície."),
Q("Projetar edifícios e espaços é campo de:","arquitetura","métrica musical","poesia sonora","classificação de instrumentos","Arquitetura organiza espaço construído."),
Q("Vitral histórico combina especialmente:","vidro e luz","papel e grafite","corda e teclado","madeira e percussão","Vidro colorido filtra a luz."),
Q("Para simular vitral na escola, use:","papel colorido","caco de vidro","fio elétrico","cola com solvente forte","Papel oferece representação segura."),
Q("A obra Madonna and Child registrada pela NGA é de:","Giotto","Aleijadinho","Bach","Quintiliano","Ficha institucional identifica autor."),
V("Uma pintura religiosa pode ter função devocional e valor artístico.",true,"A função histórica é relevante."),
Q("Ao identificar autor, data e material, consulte:","catálogo do museu","comentário anônimo sem fonte","imagem sem referência de origem","apenas rumor de visitante","A ficha documenta o objeto."),
Q("Uma escultura em relevo se caracteriza por:","formas salientes ou incisões","melodia em várias vozes","superfície sem nenhuma forma","obra exclusivamente digital","O relevo se relaciona a uma base."),
V("Para desenhar vitral de papel, precisamos de vidro verdadeiro.",false,"Papel e lápis bastam.")
],"Desenhe um painel próprio inspirado em janelas geométricas; indique material real da técnica e material seguro da simulação."),
L("arj1.4","Patrimônio e arte sacra brasileira","Patrimônio material inclui obras e edifícios; imaterial inclui práticas e saberes reconhecidos. Antônio Francisco Lisboa, Aleijadinho, é referência do Barroco mineiro. O Santuário de Bom Jesus de Matosinhos em Congonhas tem os profetas em pedra-sabão e Passos da Paixão, conforme Iphan. Patrimônio religioso pertence à história e à memória, com respeito aos fiéis e às obras.",[
Q("Escultura de pedra preservada é patrimônio:","material","imaterial apenas","sonoro exclusivamente","digital por definição","É objeto físico."),
Q("O ofício tradicional dos sineiros, como saber, é patrimônio:","imaterial","somente material","matemático","um instrumento isolado","Prática transmitida é imaterial."),
Q("Aleijadinho é associado principalmente ao:","Barroco mineiro","Impressionismo francês","Romantismo musical alemão","teatro grego antigo","É referência da arte colonial mineira."),
Q("Os Profetas de Congonhas são associados a:","Aleijadinho","Giotto","Palestrina","Rembrandt","Iphan documenta o artista e conjunto."),
Q("Que instituição brasileira trata da preservação patrimonial?","Iphan","IBGE exclusivamente","INMET","Banco Central","Iphan dedica-se ao patrimônio cultural."),
Q("Um santuário religioso reúne:","função de culto e patrimônio","apenas função de entretenimento","só tipos de cálculos","nenhuma dimensão cultural","O contexto de uso importa."),
V("Respeitar o patrimônio inclui não mover ou riscar esculturas.",true,"Danos comprometem a preservação."),
Q("A localização do conjunto dos Profetas é:","Congonhas, MG","Ribeirão da Ilha, SC","Salvador, BA","São Paulo, SP","O conjunto fica em Minas Gerais."),
Q("Para escrever ficha de uma obra, inclua:","autor, título, data e fonte","só opinião pessoal sem identificação","endereço privado de visitante","apenas cor preferida","A ficha orienta consulta."),
V("É possível apreciar arte de uma comunidade sem pertencer à sua religião.",true,"Respeito e estudo não exigem adesão pessoal.")
],"Faça ficha de arte histórica a partir de link oficial ou de uma obra fictícia; diferencie material, função e cuidado.",true)
]);
const a=U("ara1","Perspectiva, história, notação e cena","#9a3412","Leitor de arte",[
L("ara1.1","Perspectiva e espaço visual","Em perspectiva linear de um ponto, linhas paralelas que recuam na mesma direção convergem no ponto de fuga situado no horizonte quando essa direção é horizontal. Tamanho aparente e sobreposição ajudam sugerir profundidade. O esquema é representação simplificada, não medida executiva.",[
Q("Linhas de fuga podem se aproximar de:","ponto de fuga","timbre do instrumento","valor monetário","unidade de massa","Representam profundidade."),
Q("Em um desenho de rua, horizonte serve como:","referência do nível do olhar","linha de contorno de todas as figuras","uma divisão obrigatoriamente vertical","lugar fixo no topo de toda folha","É referência da perspectiva."),
Q("Um objeto sobreposto a outro parece:","estar na frente","ser sempre menor","estar atrás necessariamente","ter som mais grave","Sobreposição sugere posição."),
Q("Dois objetos iguais, um mais distante, podem parecer:","de tamanhos diferentes","com massa alterada pela distância","de mesma área em qualquer projeção","de materiais diferentes obrigatórios","Tamanho aparente varia."),
Q("Perspectiva linear é uma forma de:","representar espaço","medir profundidade real sem escala","definir ritmo musical","descrever textura sonora","É convenção visual."),
Q("A perspectiva de um ponto pode ser usada para:","desenho de corredor frontal","mapa de população com densidades obrigatórias","medição de pressão sonora","análise de verso literário","Linhas de recuo convergem."),
V("Um desenho em perspectiva não é obrigatoriamente um projeto técnico executável.",true,"Representação artística admite simplificações."),
Q("Se uma linha permanece paralela ao plano do desenho, ela:","não precisa convergir ao mesmo ponto","sempre converge ao centro","vira círculo","perde todo comprimento","Convergência depende de direção e projeção."),
Q("O ponto P do esquema indica:","fuga","material","sombra","ritmo","Linhas convergem nele."),
V("Devemos usar apenas perspectiva linear para toda arte visual.",false,"Há muitas convenções e estilos.")
],"Desenhe corredor fictício com régua; marque horizonte e ponto de fuga. Não use planta ou endereço real.",false,fig.perspectiva),
L("ara1.2","Arte medieval e Renascimento","Arte medieval europeia inclui manuscritos, retábulos, vitrais e arquitetura religiosa. Giotto (c. 1267–1337) é frequentemente associado à transição artística italiana; Fra Angelico (c. 1395–1455) à pintura do início do Renascimento. As categorias se sobrepõem historicamente, e inovação não torna arte anterior inferior. As fichas de museus documentam autor, suporte, data e função.",[
Q("Um manuscrito iluminado apresenta:","decoração e escrita","somente partitura eletrônica","cimento armado","gravação sonora moderna","Iluminuras decoram páginas."),
Q("Fra Angelico é relacionado à:","pintura do início do Renascimento","engenharia industrial do século XX","música clássica vienense","poesia épica romana antiga","Pintor italiano do século XV."),
Q("Giotto é associado a:","transição artística italiana medieval","barroco mineiro do século XVIII","música romântica alemã","arquitetura moderna brasileira","Viveu entre os séculos XIII e XIV."),
Q("Vitrais medievais são estudados em relação a:","luz, narrativa e arquitetura","somente temperatura da parede","tabelas de acordes modernos","preço atual de toda obra","Contexto e material importam."),
Q("Um retábulo pode ter função:","litúrgica/devocional e artística","exclusivamente cronômetro de ensaio","medição de densidade da população","projeto elétrico","É estrutura associada ao altar."),
Q("Quando o catálogo diz 'cerca de 1400', significa:","data aproximada","dia exato comprovado","nome de artista","medida de volume","Reconhece imprecisão."),
V("Toda obra medieval é necessariamente menos valiosa artisticamente que uma renascentista.",false,"Período não determina qualidade."),
Q("A Crucifixion registrada no Met, ficha 437007, é de:","Fra Angelico","Giotto","Aleijadinho","Quintiliano","A ficha de acervo identifica autoria."),
Q("Ao comparar períodos, considere:","contexto, técnica e finalidade","somente qual obra é mais cara","apenas idade do visitante","uma única cor para todo período","Comparação não exige hierarquia simplista."),
V("Obra religiosa pode expressar determinada tradição de fé sem provar uma tese histórica isoladamente.",true,"Imagem tem contexto e significado.")
],"Compare fichas oficiais de Giotto e Fra Angelico. Escreva diferenças de época e técnica sem reproduzir a obra."),
L("ara1.3","Notação, compasso e textura musical","Na notação musical ocidental moderna, a pauta comum tem cinco linhas. Claves orientam altura, figuras indicam durações relativas e compassos agrupam pulsações. No exemplo 4/4, semínima vale uma pulsação, mínima duas e semibreve quatro. Textura monofônica tem uma linha melódica sem outras independentes; polifonia reúne linhas simultâneas independentes. Exercícios são cálculos, sem partitura de canção.",[
Q("A pauta ocidental comum tem:","5 linhas","4 linhas","6 linhas","3 linhas","A pauta padrão tem cinco."),
Q("A clave orienta principalmente:","posição das alturas","intensidade em decibéis","o preço da partitura","cor do papel","Associa notas a posições."),
Q("No 4/4 com semínima por pulso, a mínima vale:","2 pulsações","1 pulsação","4 pulsações","3 pulsações","Relação 2:1."),
Q("Nesse mesmo exemplo, uma semibreve vale:","4 pulsações","2 pulsações","3 pulsações","8 pulsações","Quatro semínimas equivalem a uma semibreve."),
Q("Duas mínimas completam quantas pulsações?","4","3","2","6","2+2=4."),
Q("Uma linha melódica sozinha caracteriza:","monofonia","polifonia","perspectiva","escultura","Uma única linha sem outras partes independentes."),
Q("Linhas melódicas simultâneas independentes são característica de:","polifonia","monofonia apenas","valor tonal visual","silêncio absoluto","Polifonia organiza diversas linhas."),
V("As durações das figuras são relativas ao andamento e à unidade de tempo.",true,"O valor não é um número fixo de segundos."),
Q("Compasso agrupando quatro pulsações indica:","organização métrica","timbre de uma voz","material do instrumento","qualidade moral da música","Métrica organiza pulsos."),
V("Para praticar durações, é obrigatório reproduzir uma melodia conhecida.",false,"Cálculo e contagem são exercícios originais.")
],"Desenhe quatro caixas de pulsações. Represente durações 1, 2 e 4 por comprimentos de linhas (sem notas de canção)."),
L("ara1.4","Teatro e expressão responsável","Teatro utiliza ação, personagem, espaço, tempo, voz e gesto. Texto dramático pode indicar rubricas de cena. Cenografia organiza elementos visuais; figurino veste personagem; luz e som podem criar ambiente, mas atividades escolares não exigem eletricidade, equipamento nem gravação. Uma cena original curta pode abordar respeito e cuidado.",[
Q("Indicação escrita de gesto ou cenário no texto teatral chama-se:","rubrica","ponto de fuga","acorde tríade","relevo","Rubrica orienta a cena."),
Q("Cenografia organiza:","espaço visual da cena","todas as notas de uma música","preço de uma escultura","data de um catálogo","Cria ambiente cênico."),
Q("Figurino é:","vestimenta da personagem","só o texto de diálogo","apenas a iluminação","o ritmo do metrônomo","Ajuda caracterizar a cena."),
Q("Uma personagem fictícia pode ser:","criada pelo estudante","obrigatoriamente pessoa real","cópia de herói protegido","identidade de colega exposta","Criação própria evita cópia e exposição."),
Q("Uma cena sem fala pode usar:","gesto e expressão","som no máximo obrigatório","fogo cenográfico real","vidro quebrado","A ação pode ser visual."),
Q("Qual material é seguro para cenário escolar?","papel e lápis","fogo aberto","lâmina de metal afiada","ligações elétricas improvisadas","Cenografia pode ser simples."),
V("Uma cena pode ser praticada sem gravação de imagem ou voz.",true,"Treino presencial ou leitura bastam."),
Q("A rubrica '[pausa]' indica:","orientação de ação/tempo","autor da pintura","unidade de massa","ritmo de obra conhecida","Orienta execução."),
Q("Para avaliar uma cena, considere:","clareza, gesto e sentido","só popularidade de ator","apenas volume da voz","quantidade de efeitos perigosos","Comunicabilidade importa."),
V("É ético pedir autorização antes de gravar outras pessoas.",true,"A privacidade deve ser respeitada.")
],"Escreva cena fictícia de um minuto sobre cuidado ao patrimônio, com duas personagens próprias e rubricas. Não gravar.",true)
]);
const s=U("ars1","História, música sacra, crítica e curadoria","#92400e","Curador iniciante",[
L("ars1.1","Barroco, contraste e patrimônio","Barroco é categoria histórica plural, especialmente dos séculos XVII e XVIII, com diferentes manifestações regionais. Em pintura, claro-escuro e composição dramática podem orientar percepção; em escultura e arquitetura, movimento e decoração aparecem em várias obras. Arte sacra brasileira colonial combina técnicas, contextos e devoção. Iphan documenta o conjunto de Congonhas, Profetas e Passos de Aleijadinho.",[
Q("Claro-escuro diz respeito a:","contraste de luz e sombra","oposição de sons agudos e graves","distância entre museus","tamanho de um edifício em metros","É recurso visual."),
Q("O Barroco europeu é associado especialmente aos séculos:","XVII e XVIII","X e XI","XX e XXI","V e VI","As fronteiras variam por região."),
Q("Aleijadinho é referência da:","arte colonial mineira","arquitetura romana clássica","pintura impressionista francesa","música renascentista italiana","Artista brasileiro colonial."),
Q("No conjunto de Congonhas, os Profetas são esculturas:","em pedra-sabão","em papel recortado","em vidro moderno","exclusivamente digitais","Iphan documenta material."),
Q("Os Passos da Paixão remetem a:","episódios da Paixão de Cristo","fases lunares observadas com telescópio","escalas de instrumentos de teclado","série de mapas geográficos","Contexto religioso do conjunto."),
Q("Uma categoria como Barroco:","admite variações regionais","é estilo idêntico em todos os lugares","tem data exata universal de início e fim","é superior a qualquer outro estilo","É ferramenta histórica, não descrição uniforme."),
V("Função devocional e análise artística podem ser consideradas juntas.",true,"Aspectos diferentes da obra."),
Q("Patrimônio deve ser restaurado por:","profissionais com critérios técnicos","visitantes usando produtos caseiros","estudantes raspando superfícies","qualquer pessoa que toque sem licença","Conservação requer especialização."),
Q("Ao estudar pintura, a distribuição de áreas claras e escuras evidencia:","composição de valores","compasso musical","altura sonora","data exata sem fonte","Valores tonais estruturam a imagem."),
V("Uma interpretação estilística não substitui a documentação de autoria e data.",true,"A ficha de acervo estabelece evidência.")
],"Produza desenho próprio claro-escuro e compare seu efeito com descrição institucional do patrimônio de Congonhas.",false,fig.valor),
L("ars1.2","Música histórica e música sacra","Canto gregoriano é tradição monódica de canto litúrgico latino; neumas são sinais históricos de notação, com sistemas que variaram no tempo. Polifonia renascentista utiliza múltiplas partes. Library of Congress preserva manuscritos de canto litúrgico dos séculos X–XVI, explicitamente em domínio público; estudamos metadados sem reproduzir melodia. Sacrosanctum Concilium §§112–116 reconhece o gregoriano como próprio da liturgia romana, sem excluir outros gêneros adequados.",[
Q("Canto gregoriano é tradicionalmente:","monódico","sempre sinfônico","música eletrônica","polifônico por definição","Uma linha melódica em canto."),
Q("Neumas são:","sinais históricos de notação","unidades de temperatura","formas arquitetônicas","pigmentos de pintura","Representam elementos musicais em sistemas históricos."),
Q("A polifonia renascentista distingue-se por:","múltiplas partes simultâneas","ausência de qualquer som","uso de apenas um relator escrito","proibição de voz humana","Sobreposição de linhas."),
Q("O acervo litúrgico dos séculos X–XVI citado pertence à:","Library of Congress","INMET","Iphan apenas","Banco Central","A instituição fornece ficha e direitos."),
Q("O Antiphonarium, registro 2010560509, é:","manuscrito de canto","gravação de estúdio moderna","projeto de arquitetura","livro de metrologia","A ficha cataloga notação de canto."),
Q("Segundo Sacrosanctum Concilium 116, o canto gregoriano possui:","lugar próprio na liturgia romana","exclusividade absoluta em qualquer ocasião","obrigação em toda reunião civil","proibição de outros gêneros litúrgicos","O texto prevê outros gêneros adequados."),
V("Manuscrito histórico em domínio público e gravação moderna têm necessariamente o mesmo status autoral.",false,"São diferentes objetos e direitos."),
Q("Ao consultar uma partitura antiga, é importante verificar:","edição, data e direitos","apenas popularidade do intérprete","quantidade de páginas sem origem","volume do arquivo como prova de licença","Verificação diferencia edição e gravação."),
Q("Música na liturgia católica, segundo o documento, serve à:","glória de Deus e santificação dos fiéis","competição de popularidade entre cantores","mera apresentação artística sem propósito litúrgico","substituição de toda ação litúrgica por concertos","É finalidade eclesial expressa no §112."),
V("A análise histórica de canto pode ocorrer sem reprodução musical.",true,"Fichas, contexto e teoria permitem estudo.")
],"Crie ficha sobre Antiphonarium LOC: título, tipo de notação, acervo e direitos. Compare monodia e polifonia conceitualmente, sem transcrever partitura."),
L("ars1.3","Harmonia básica, proporção e escuta crítica","Na teoria tonal ocidental, intervalo é distância entre alturas; oitava corresponde idealmente à razão de frequências 2:1. Tríade maior contém fundamental, terça maior e quinta justa: em Dó maior, Dó–Mi–Sol; tríade menor tem terça menor: Lá–Dó–Mi. São acordes isolados didáticos, não sequência nem composição. Textura, timbre, ritmo e dinâmica contribuem para análise; não reproduzimos obras protegidas.",[
Q("Intervalo musical mede:","distância entre alturas","peso do instrumento","largura da pauta","volume da sala","É relação entre notas."),
Q("A razão ideal de frequências da oitava é:","2:1","3:1","1:3","5:2","Dobrar frequência corresponde a oitava acima."),
Q("A tríade maior possui fundamental, terça maior e:","quinta justa","segunda menor","sétima maior","oitava obrigatória","É forma básica da tríade maior."),
Q("As notas da tríade isolada de Dó maior são:","Dó–Mi–Sol","Dó–Fá–Si","Dó–Ré–Lá","Dó–Mi♭–Sol","Fundamental, terça maior, quinta justa."),
Q("As notas da tríade isolada de Lá menor são:","Lá–Dó–Mi","Lá–Dó♯–Mi","Lá–Ré–Fá","Lá–Si–Mi","Terça menor e quinta justa."),
Q("Maior e menor se distinguem na tríade pela:","terça","oitava obrigatória","cor da pauta","duração da nota","A terça muda de maior para menor."),
V("A identificação de uma tríade isolada não reproduz uma canção.",true,"Trata-se de conteúdo harmônico básico."),
Q("Dinâmica está ligada ao:","grau de intensidade","peso do instrumento","tamanho da folha","nome da clave exclusivamente","Dinâmica descreve variação sonora."),
Q("Para análise de música protegida, é adequado:","descrever elementos sem reproduzir trechos","copiar melodia integral em arquivo","reconstruir gancho por notas","gravar e republicar áudio de terceiros","Análise não precisa reconstituição."),
V("Ritmo, timbre e harmonia são conceitos absolutamente idênticos.",false,"Descrevem aspectos diferentes da música.")
],"Classifique dois acordes isolados de exemplo e calcule oitava de 220 Hz = 440 Hz. Não reproduza canção, sequência ou arranjo."),
L("ars1.4","Curadoria, crítica e direitos","Uma ficha de obra informa autoria/atribuição, título, data, técnica, acervo e fonte. Descrição observa; interpretação propõe sentido; avaliação justifica critério. Direitos da obra, fotografia, edição e gravação devem ser verificados separadamente. Acervos Open Access, como Met e NGA, identificam mídias em domínio público. A apresentação usa apenas desenhos próprios e links institucionais; não incorpora reprodução protegida.",[
Q("O que pertence a uma ficha de obra?","autor, título, data e fonte","somente preferência de cor","nome e endereço de visitante","somente preço não confirmado","Documentação permite verificar."),
Q("‘Há três figuras no painel’ é exemplo de:","descrição","avaliação definitiva de qualidade","juízo moral sobre o artista","interpretação religiosa obrigatória","Observa elemento visível."),
Q("‘A composição sugere solenidade’ é exemplo de:","interpretação","identificação certa de data sem fonte","medição física em joules","registro legal de autoria","Propõe um sentido a justificar."),
Q("Avaliar composição requer:","critério e justificativa","mera afirmação de gosto como prova universal","popularidade exclusiva","desqualificar a pessoa que criou","Juízo crítico precisa razões."),
Q("Uma obra antiga em domínio público implica que toda foto dela seja livre?","não, verificar mídia e licença","sim, qualquer reprodução é livre","sim, toda edição moderna é livre","não, nenhuma obra antiga pode ser usada","Obra e reprodução são objetos distintos."),
Q("Onde conferir status de uma imagem do Met?","ficha de acervo e política Open Access","comentário anônimo sem origem","busca de imagens sem licença","mera data de download","Verifique identificação inequívoca."),
V("As missões da trilha exigem copiar imagens protegidas.",false,"Usamos esquemas próprios e consulta de fontes."),
Q("Uma gravação recente de partitura antiga:","tem direitos a verificar separadamente","é automaticamente domínio público","é sempre de domínio público pelo autor antigo","não tem intérpretes","A gravação pode ter proteção própria."),
Q("Ao publicar estudo, a escolha segura é:","vincular fonte institucional ou obra própria","republicar gravação encontrada sem autorização","copiar imagens sem verificar licença","usar nomes privados sem consentimento","Links e criação própria preservam direitos."),
V("É possível relacionar arte e fé distinguindo interpretação, contexto e fato documentado.",true,"O estudo melhora com precisão e respeito.")
],"Monte exposição fictícia de três desenhos próprios com fichas: título, técnica, data, descrição, interpretação e fonte opcional. Avalie clareza, composição, contexto, referência e respeito a direitos.",true)
]);
const P=(lib,t,obj,pas)=>({n:1,lib,t,obj,mat:"Papel, lápis de cor e régua comum; links opcionais",pas,seg:"Só materiais seguros e esquemas próprios; sem copiar música/imagem protegida ou expor dados pessoais.",des:"Explique escolha, técnica, fonte e respeito ao patrimônio."});
export default{
 chave:"artes",nome:"Artes",titulo:"Curso de Artes",subtitulo:"Forma, cor, música, teatro, história da arte e patrimônio; criar, observar e respeitar.",
 cores:{pri:"#b45309",pri2:"light-dark(#92400e,#fbbf24)",sombra:"#78350f",acc:"#0d9488",bg:"light-dark(#fff7ed,#211810)",line:"light-dark(#fed7aa,#5a412a)",card:"light-dark(#ffedd5,#34251b)"},
 niveis:[[0,"Aprendiz"],[1200,"Artista"],[2800,"Leitor de arte"],[4800,"Curador"]],meta:["Meta cumprida!","Crie algo no papel"],ilustracoes:true,
 link:{t:"National Gallery of Art — Giotto, Madonna and Child",txt:"Ficha de obra histórica com reprodução identificada como domínio público. Consulta opcional; desenhos e exercícios do curso são próprios.",url:"https://www.nga.gov/artworks/397-madonna-and-child",a:"Consultar acervo"},
 regrasTitulo:"Regras do ateliê",fontesTitulo:"Referências de Artes",
 regras:["Use papel, lápis e régua comum; não use vidro, lâminas, fogo, solventes, eletricidade ou volume alto.","Não copie músicas, partituras protegidas, gravações ou imagens sem autorização; exercícios visuais e teóricos próprios.","Distinguir obra, fotografia, edição e gravação; verificar ficha e direitos. Links para acervos não equivalem a licença geral.","Respeitar patrimônio, tradições culturais e religiosas; descrição, interpretação e avaliação são distintas."],
 base:"BNCC/MEC Arte (artes visuais, música, teatro e integração), National Gallery of Art, Met, Iphan, Library of Congress, documentos da Igreja sobre arte e música sacra. Trilha inicial, não cobertura integral; não inclui áudio, partituras de obras ou reprodução de imagens de terceiros.",
 material:"Papel, lápis, lápis de cor e régua comum. Contagens silenciosas e palmas suaves opcionais; fontes externas só para consulta.",
 fontes:[
 {"t":"Getty — análise formal e vocabulário visual","url":"https://www.getty.edu/education/k-12-learning/describe-listen-draw/vocabulary-for-describing-an-artwork/"},
 {"t":"National Gallery of Art — elementos de arte","url":"https://www.nga.gov/educational-resources/elements-art"},
 {"t":"Iphan — glossário dos bens culturais","url":"https://bcr.iphan.gov.br/o-acervo/glossario/"},
 {"t":"Iphan — patrimônio imaterial","url":"https://bcr.iphan.gov.br/bem-cultural-imaterial/"},
 {"t":"Library of Congress — Livro de Horas séc. XIV","url":"https://www.loc.gov/item/2021668184/"},
 {"t":"Met — pintura italiana medieval, afresco e painel","url":"https://www.metmuseum.org/essays/italian-painting-of-the-later-middle-ages"},
 {"t":"Met — pesquisa de proveniência","url":"https://www.metmuseum.org/pt/policies/about-the-mets-collecting-practices"},
 {t:"BNCC — Arte anos iniciais, elementos visuais",url:"https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=203"},
 {t:"BNCC — Arte anos iniciais, música e teatro",url:"https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=205"},
 {t:"BNCC — Arte anos finais, música e teatro",url:"https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=211"},
 {t:"BNCC — Linguagens e suas Tecnologias no Ensino Médio",url:"https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=498"},
 {t:"Open Music Theory — fundamentos de tríades",url:"https://viva.pressbooks.pub/openmusictheory/chapter/triads/"},
 {t:"Open Music Theory — pauta e claves",url:"https://viva.pressbooks.pub/openmusictheory/chapter/notation-of-notes-clefs-and-ledger-lines/"},
 {t:"NGA — Giotto, Madonna and Child (mídia em domínio público)",url:"https://www.nga.gov/artworks/397-madonna-and-child"},
 {t:"Met — Fra Angelico, The Crucifixion, ficha 437007",url:"https://www.metmuseum.org/art/collection/search/437007"},
 {t:"Met — vitral ornamental, ficha 466633",url:"https://www.metmuseum.org/art/collection/search/466633"},
 {t:"Met — fragmento de vitral medieval, domínio público",url:"https://www.metmuseum.org/art/collection/search/475365"},
 {t:"Iphan — preservação do Barroco mineiro e Congonhas",url:"https://www.gov.br/iphan/pt-br/assuntos/noticias/tesouros-do-barroco-mineiro-sao-restaurados-pelo-iphan-com-recursos-do-novo-pac-1"},
 {t:"Funarte — Barroco brasileiro",url:"https://www.gov.br/funarte/pt-br/assuntos/noticias/todas-noticias/funarte-relembra-o-estilo-barroco/"},
 {t:"Library of Congress — Antiphonarium, registro 2010560509, domínio público",url:"https://www.loc.gov/item/2010560509/"},
 {t:"Library of Congress — Breviarium, fragmento do século XIV, domínio público",url:"https://www.loc.gov/item/2010560405/"},
 {t:"Library of Congress — Rome Reborn, música litúrgica e Renascimento",url:"https://www.loc.gov/exhibits/vatican/music.html"},
 {t:"Sacrosanctum Concilium — §§112–116, 122–130",url:"https://www.vatican.va/content/dam/wss/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19631204_sacrosanctum-concilium_po.html"},
 {t:"São João Paulo II — Congresso Internacional de Música Sacra (2001)",url:"https://www.vatican.va/content/john-paul-ii/pt/speeches/2001/january/documents/hf_jp-ii_spe_20010127_religious-music.html"}
 ],
 cursos:{"6-8":{faixa:"6 a 8 anos",leitor:true,unidades:[k,etapa2.unidades["6-8"]]},"9-12":{faixa:"9 a 12 anos",unidades:[j,etapa2.unidades["9-12"]]},"13-15":{faixa:"13 a 15 anos",unidades:[a,etapa2.unidades["13-15"]]},"16-18":{faixa:"16 a 18 anos",unidades:[s,etapa2.unidades["16-18"]]}},
 projetos:{"6-8":[P("ark1.4","Cartaz de cuidado","Usar linhas, formas e símbolos próprios.",["Inventar desenho.","Escolher contraste.","Dar título.","Contar o sentido."]),...etapa2.projetos["6-8"]],"9-12":[P("arj1.4","Meu pequeno museu","Organizar fichas com obras próprias e consulta opcional.",["Desenhar duas composições.","Marcar técnica e material.","Listar fonte oficial.","Descrever cuidado."]),...etapa2.projetos["9-12"]],"13-15":[P("ara1.4","Cena e cenário em papel","Criar cena e perspectiva sem risco.",["Desenhar cenário.","Escrever diálogo próprio.","Marcar rubricas.","Revisar expressão e privacidade."]),...etapa2.projetos["13-15"]],"16-18":[P("ars1.4","Curadoria consciente","Criar exposição com três obras próprias e análise.",["Escolher tema e técnicas.","Produzir desenhos.","Criar fichas e fontes.","Separar fato, interpretação e direito de uso."]),...etapa2.projetos["16-18"]]}
};
