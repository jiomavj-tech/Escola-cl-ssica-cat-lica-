/** Segunda trilha de Ciências: modelos em papel e dados fictícios, sem experiências de risco. */
const Q=(p,a,b,c,d,e)=>["mc",p,[a,b,c,d],0,e],V=(p,a,e)=>["vf",p,a,e],N=(p,a,e,u)=>["num",p,String(a),e,u||"sem unidade"];
const SEG="Somente papel e lápis ou simulação estática. Não manipular substâncias, organismos, calor, eletricidade, vidro, lasers, som alto ou olhar o Sol. Não testar o próprio corpo; dados fictícios não constituem observação real nem diagnóstico.";
const L=(id,t,ideia,q,txt,boss=false)=>({id,t,ideia,q,boss,m:{t:"Investigação no papel",txt,mat:"Papel e lápis",seg:SEG}});
const U=(id,t,cor,ins,licoes)=>({n:2,t,cor,ins:{id,t:ins},licoes});
const k=U("ck2","Sentidos, animais e luz","#0f766e","Observador cuidadoso",[
L("ck2.1","Sentidos e informações","Olhos, ouvidos, nariz, língua e pele ajudam a perceber o ambiente; outras sensações incluem equilíbrio e posição do corpo. Pessoas percebem de formas diferentes. Não vamos cheirar, provar, tocar objetos desconhecidos nem produzir som forte.",[
Q("Qual órgão costuma perceber luz?","Olho","Ouvido","Nariz","Mão","A visão depende de luz."),
Q("Qual informação os ouvidos ajudam a perceber?","Som","Cor","Cheiro","Forma por visão","Audição."),
Q("Qual sentido se relaciona principalmente com odores?","Olfato","Audição","Visão","Tato","Nariz detecta odores."),
Q("Qual sentido ajuda a perceber textura da pele?","Tato","Olfato","Visão","Paladar","A pele percebe contato."),
V("Pessoas podem perceber o ambiente de maneiras diferentes.",true,"Respeite essa diversidade."),
Q("Para estudar objeto desconhecido, devemos:","Pedir ajuda ao adulto","Provar o objeto","Cheirar de perto","Tocar em tudo","Não manipular."),
Q("Em um desenho, uma nota musical representa:","Som","Cheiro","Temperatura","Forma tátil","Símbolo de som."),
Q("Uma imagem de flor vermelha descreve sua:","Cor","Altura sonora","Odor real","Temperatura","Só informa a cor."),
V("Precisamos produzir som alto nesta aula.",false,"A atividade é no papel."),
Q("Material da missão de sentidos:","Papel e lápis","Luz forte","Produto desconhecido","Objeto cortante","Só desenho.")
],"Desenhe quatro órgãos dos sentidos e associe exemplos fictícios de informações; escreva uma regra de cuidado."),
L("ck2.2","Animais e necessidades","Animais precisam de recursos como alimento, água e ambiente adequado; respiram de maneiras variadas. Alguns vivem em terra, outros na água, outros em ambos. Observe apenas representações; não tocar ou alimentar animais desconhecidos.",[
Q("Qual é um animal geralmente aquático?","Peixe","Gato","Cavalo","Galinha","Peixes vivem na água."),
Q("Qual recurso é necessário à vida dos animais?","Água","Brinquedo","Livro","Tinta","Água tem função biológica."),
Q("Qual animal tem penas?","Pássaro","Peixe","Cão","Caracol","Penas caracterizam aves."),
Q("Qual animal vive frequentemente em ambiente terrestre?","Cavalo","Polvo","Baleia","Água-viva","Cavalo é terrestre."),
V("Todos os animais vivem no mesmo tipo de ambiente.",false,"Há muitos habitats."),
Q("Qual animal respira pelo sistema de brânquias geralmente?","Peixe","Gato","Cavalo","Pássaro","Brânquias participam das trocas gasosas de muitos peixes."),
Q("Ao ver animal desconhecido, o aluno deve:","Manter distância","Oferecer alimento","Tocar seu corpo","Segurar o animal","Cuidado."),
Q("O ambiente em que um ser vive é chamado:","Habitat","Planeta sempre","Brinquedo","Caderno","Habitat."),
V("Animais podem ter formas distintas de locomoção.",true,"Alguns nadam, voam ou caminham."),
Q("Qual é um exemplo de alimento de animal herbívoro?","Plantas","Plástico","Pedra","Vidro","Herbívoros comem partes vegetais.")
],"Faça quatro quadros com animais fictícios ou conhecidos de desenhos, habitat, alimentação e locomoção; não procure animais reais."),
L("ck2.3","Luz, sombras e objetos","Luz permite ver muitos objetos. Quando um objeto bloqueia luz, pode formar sombra. Transparente deixa passar luz de forma que se veem imagens; opaco impede passagem significativa. Não olhar para Sol, lasers, lâmpadas fortes ou usar vidro.",[
Q("Quando um objeto bloqueia luz, pode formar:","Sombra","Som","Cheiro","Vento","A luz não chega igualmente."),
Q("Qual representação indica fonte de luz natural?","Sol desenhado","Pedra desenhada","Livro desenhado","Sombra desenhada","Não olhar ao Sol."),
Q("Objeto opaco dificulta passagem de:","Luz","Massa","Tempo","Nome","Opacidade."),
Q("Qual objeto é normalmente opaco?","Parede","Ar limpo","Vidro transparente","Água limpa","Parede bloqueia luz."),
V("É seguro olhar diretamente para o Sol.",false,"Pode lesar os olhos."),
Q("A sombra se relaciona à posição da:","Fonte de luz","Cor do caderno","Música","Temperatura só","Geometria da luz."),
Q("Qual é material da aula?","Lápis e papel","Laser","Espelho real","Vela acesa","Não usar fontes."),
Q("Um desenho de janela transparente representa passagem de:","Luz","Somente cheiro","Pedras","Livros","Conceito."),
V("Uma sombra pode mudar de forma quando muda posição do objeto.",true,"Posições influenciam."),
Q("Para comparar sombras nesta missão, usamos:","Figuras desenhadas","Sol direto","Lanterna nos olhos","Vidro","Somente papel.")
],"Desenhe três esquemas de fonte, objeto e sombra com setas; use lápis, nunca luz real."),
L("ck2.4","Som e cuidado com a audição","Sons estão associados a vibrações e propagam-se por meios materiais. Podem ter diferentes intensidades e alturas. Não é necessário emitir som forte ou testar o ouvido. Se um som incomoda, afaste-se e avise um adulto.",[
Q("Qual fenômeno geralmente produz som?","Vibração","Sombra","Massa parada","Cor","Vibrações podem gerar ondas."),
Q("Som muito intenso pode afetar:","Audição","Cor dos olhos","Tamanho do caderno","Nome da escola","Cuidar da audição."),
Q("Agudo e grave são diferenças de:","Altura sonora","Cor","Cheiro","Massa","Relacionadas à frequência."),
Q("Forte e fraco descrevem em geral:","Intensidade percebida","Cor da luz","Comprimento do livro","Cheiro","Não produzir som."),
V("É preciso colocar som alto para aprender o conceito.",false,"Use desenhos."),
Q("Qual órgão percebe sons?","Ouvido","Olho","Pulmão","Mão","Audição."),
Q("Se um ruído incomoda, devemos:","Afastar-se e avisar","Aumentar o volume","Chegar mais perto","Testar o ouvido","Prevenção."),
Q("Uma onda sonora precisa de:","Meio material","Luz do Sol sempre","Tinta","Caderno","Som não se propaga no vácuo."),
V("Nem todos os sons têm a mesma intensidade.",true,"Podem variar."),
Q("Qual atividade é segura nesta lição?","Desenhar ondas","Estourar objeto","Gritar no ouvido","Ligar caixa no máximo","Somente papel.")
],"Desenhe duas ondas simples, uma com linhas mais próximas e outra mais espaçadas. Faça um cartaz de cuidado auditivo.",true)
]);
const j=U("cj2","Corpo, misturas e fenômenos luminosos","#2563eb","Investigador de sistemas",[
L("cj2.1","Sistemas digestório e respiratório","Digestão transforma alimentos em componentes absorvíveis; intestino delgado é local importante de absorção. Sistema respiratório faz trocas de gases entre ambiente e sangue, com participação dos pulmões. O estudo é anatômico; não testar respiração, ingerir produtos ou oferecer diagnóstico.",[
Q("A digestão tem como função geral:","Transformar alimentos para absorção","Criar energia do nada","Produzir luz","Transportar som","Processos físicos e químicos."),
Q("Órgão importante na absorção de nutrientes:","Intestino delgado","Ouvido","Olho","Traqueia","Absorção no intestino."),
Q("O sistema respiratório participa da troca de:","Gases","Luz","Som","Pedras","Oxigênio e dióxido de carbono."),
Q("Qual órgão integra sistema respiratório humano?","Pulmão","Estômago","Rim","Fêmur","Trocas gasosas."),
Q("Qual estrutura conduz ar para vias respiratórias inferiores?","Traqueia","Esôfago","Intestino","Vesícula","Traqueia."),
V("Digestório e respiratório têm funções distintas e cooperam com outros sistemas.",true,"Corpo funciona de modo integrado."),
Q("O esôfago conduz alimento para o:","Estômago","Pulmão","Olho","Coração","Via digestiva."),
Q("Nutrientes absorvidos participam de:","Funções das células","Produção de luz no corpo","Desaparecimento de massa","Medição de som","Nutrição."),
V("Para aprender, devemos prender a respiração e testar limites.",false,"Não testar o corpo."),
Q("Qual método da aula é adequado?","Diagrama fictício","Ingerir amostras","Testar fôlego","Diagnosticar colegas","Somente papel.")
],"Desenhe um mapa simplificado de órgãos digestórios e respiratórios. Use legendas, sem medir ou testar o corpo."),
L("cj2.2","Circulação e organização do corpo","O coração impulsiona sangue; vasos arteriais conduzem sangue para fora do coração, e veias em direção ao coração. Capilares participam de trocas. Sistema nervoso ajuda a coordenar funções. Estudo conceitual, sem medir colegas ou dados pessoais.",[
Q("Qual órgão impulsiona sangue?","Coração","Pulmão","Intestino","Olho","Coração bombeia."),
Q("Artérias conduzem sangue:","Para fora do coração","Sempre com oxigênio","Para dentro do coração","Somente ao cérebro","Direção define artéria."),
Q("Veias conduzem sangue:","Em direção ao coração","Sempre sem oxigênio","Para fora do coração","Apenas ao pé","Direção define veia."),
Q("Vasos muito pequenos associados a trocas são:","Capilares","Ossos","Tendões","Dentes","Capilares."),
V("Toda artéria transporta sangue rico em oxigênio.",false,"Artéria pulmonar é contraexemplo."),
Q("O sangue pode transportar:","Gases e nutrientes","Luz visível","Som gravado","Pedras","Funções de transporte."),
Q("Sistema que ajuda a coordenar movimentos e sinais:","Nervoso","Digestório somente","Luz","Atmosfera","Sistema nervoso."),
Q("Tecidos são constituídos de:","Células","Somente água pura","Vidro","Luz","Organização biológica."),
V("Um diagrama escolar não prova diagnóstico de saúde.",true,"Não substitui avaliação."),
Q("Quem deve avaliar sintomas reais?","Profissional de saúde","Colega da aula","Caderno","Desenho","Avisar responsável.")
],"Faça um esquema fictício de circulação com setas de ida e volta e legendas de coração, vasos e trocas; não medir sinais vitais."),
L("cj2.3","Misturas e separação: conceitos","Mistura pode ter componentes distinguíveis ou aparência uniforme. Filtração, decantação e evaporação são conceitos de separação dependentes de propriedades. Água transparente não é necessariamente potável. Não misturar, provar, aquecer ou filtrar substâncias reais.",[
Q("Ar atmosférico é geralmente uma:","Mistura de gases","Substância única","Liga sólida","Molécula única","Componentes gasosos."),
Q("Água e areia formam em geral uma mistura:","Heterogênea","Homogênea molecular","Elemento puro","Gás único","Fases distinguíveis."),
Q("Sal completamente dissolvido em água representa:","Mistura homogênea","Elemento","Mistura visivelmente de duas fases","Vácuo","À escala macroscópica."),
Q("Processo conceitual que retém partículas no filtro:","Filtração","Fusão","Compressão","Reflexão","Separação física."),
Q("Processo associado à deposição por gravidade:","Decantação","Evaporação","Condensação","Refração","Sedimentação e separação."),
V("Água transparente é sempre própria para beber.",false,"Pode conter contaminantes invisíveis."),
Q("Quando líquido passa ao estado gasoso:","Vaporização","Solidificação","Fusão","Condensação","Mudança de estado."),
Q("Qual informação ajuda a escolher um método real?","Propriedades e avaliação","Cor do caderno","Preço do lápis","Nome da escola","Não executar."),
V("Separação física não precisa transformar a identidade química dos componentes.",true,"Conceito."),
Q("Qual é a tarefa proposta?","Classificar esquemas","Misturar químicos","Aquecer água","Provar amostras","Somente papel.")
],"Faça tabela de seis misturas hipotéticas e métodos conceituais, com coluna de limites. Não criar nenhuma mistura."),
L("cj2.4","Reflexão, transmissão e som","Luz pode ser refletida, absorvida ou transmitida em diferentes proporções. Som se propaga em materiais e pode refletir, formando eco em certas condições. Não usar lasers, espelhos, vidro ou sons intensos.",[
Q("Retorno de parte da luz ao encontrar superfície é:","Reflexão","Evaporação","Digestão","Sedimentação","Reflexão."),
Q("Passagem de luz através de material é:","Transmissão","Fusão","Compressão","Respiração","Transmissão."),
Q("Uma superfície pode converter energia luminosa em:","Outras formas de energia","Matéria do nada","Tempo","Nome","Absorção."),
Q("Eco está relacionado à reflexão de:","Som","Luz somente","Água potável","Massa","Ondas sonoras."),
Q("Som não se propaga no:","Vácuo ideal","Ar","Água","Metal","Não há meio material."),
V("Luz possui propagação no vácuo.",true,"Ondas eletromagnéticas."),
Q("Uma sombra pode existir quando:","Luz é bloqueada","Todo objeto emite som","Água evapora","Ar desaparece","Bloqueio."),
Q("Qual comparação é segura na aula?","Diagrama de setas","Laser no olho","Grito no ouvido","Espelho ao Sol","Somente papel."),
V("Superfícies diferentes podem refletir luz de maneiras diferentes.",true,"Depende da superfície."),
Q("Qual fenômeno descreve mudança de direção ao atravessar meios?","Refração","Digestão","Filtração","Solidificação","Refração.")
],"Desenhe quatro esquemas de reflexão, transmissão, sombra e eco. Escreva o que cada modelo não demonstra.",true)
]);
const a=U("ca2","Forças, ondas, elementos e ambiente","#7c3aed","Analista de modelos",[
L("ca2.1","Movimento, força e inércia","Velocidade descreve mudança de posição no tempo; aceleração descreve mudança de velocidade. Em referencial inercial, força resultante nula permite velocidade constante ou repouso; força resultante e massa relacionam-se à aceleração. Não mover ou levantar objetos.",[
N("Percurso retilíneo fictício de 60 m em 10 s. Velocidade média em m/s?","6","60÷10.","m/s"),
Q("Unidade SI de força:","newton","joule","watt","pascal","N."),
Q("Unidade SI de aceleração:","m/s²","m/s","kg/m","N·m","Mudança de velocidade por tempo."),
N("Um modelo tem v inicial 2 m/s e final 8 m/s em 3 s. Aceleração média em m/s²?","2","(8−2)÷3.","m/s²"),
Q("Força resultante zero em referencial inercial significa:","Repouso ou velocidade constante","Velocidade sempre zero","Aceleração sempre crescente","Massa nula","Primeira lei."),
V("Massa e peso são grandezas diferentes.",true,"Massa em kg, peso é força."),
N("No modelo de massa 4 kg, aceleração 3 m/s²: força resultante em N?","12","F=ma.","N"),
Q("Ação e reação atuam:","Em corpos diferentes","No mesmo corpo sempre","Apenas em objetos parados","Apenas no vácuo","Terceira lei."),
V("Um gráfico fictício comprova o movimento de um objeto real.",false,"Dados simulados não são medições."),
Q("Qual é o material desta aula?","Papel","Pesos reais","Veículo em movimento","Máquina","Sem ensaio.")
],"Desenhe gráficos fictícios de posição × tempo e velocidade × tempo; calcule três valores e discuta a limitação do modelo."),
L("ca2.2","Ondas, frequência e espectro","Ondas transportam energia; frequência mede ciclos por segundo, comprimento de onda é distância entre fases equivalentes e amplitude mede afastamento máximo em modelo simples. Som é onda mecânica, luz eletromagnética. Não emitir som ou luz intensa.",[
Q("Unidade da frequência:","hertz","metro","newton","joule","Hz = ciclos/s."),
Q("Distância entre cristas sucessivas em onda periódica:","Comprimento de onda","Amplitude","Frequência","Pressão","λ."),
N("Onda fictícia de frequência 5 Hz com λ=2 m. Velocidade em m/s?","10","v=fλ.","m/s"),
N("Onda fictícia de velocidade 12 m/s e frequência 4 Hz. λ em m?","3","12÷4.","m"),
Q("Som é normalmente uma onda:","Mecânica","Eletromagnética","Não física","Estática","Precisa de meio material."),
V("Luz visível integra o espectro eletromagnético.",true,"Uma faixa do espectro."),
Q("Onda com maior frequência, no mesmo meio não dispersivo, terá:","Menor comprimento de onda","Maior comprimento de onda","Massa maior","Velocidade zero","v=fλ; v constante."),
Q("Amplitude em um modelo simples indica:","Afastamento máximo do equilíbrio","Número de segundos","Comprimento total sempre","Massa da fonte","Representação."),
N("Período de uma oscilação de 2 Hz em s?","0,5","T=1/f.","s"),
V("É necessário usar laser ou som intenso para estudar ondas.",false,"Somente modelos.")
],"Faça duas ondas em papel, marque amplitude e λ, crie tabela de dados fictícios e calcule v."),
L("ca2.3","Tabela periódica, número atômico e íons","Número atômico Z é a quantidade de prótons. Número de massa A é prótons mais nêutrons de um nuclídeo; massa atômica média não é A. Átomos neutros têm igual número de prótons e elétrons; íons têm carga líquida. Estudo simbólico, sem substâncias.",[
Q("Número atômico representa:","Número de prótons","Número total de elétrons e nêutrons","Massa em kg","Número de moléculas","Z."),
N("Nuclídeo fictício com A=23 e Z=11. Quantos nêutrons?","12","A−Z.",""),
Q("Na tabela periódica, colunas são chamadas:","Grupos","Períodos","Moléculas","Isótopos","Grupos."),
Q("Na tabela periódica, linhas são chamadas:","Períodos","Grupos","Íons","Compostos","Períodos."),
N("Átomo neutro de Z=8 possui quantos elétrons?","8","Igual a prótons.",""),
V("Número de massa e massa atômica média são sempre iguais.",false,"São conceitos distintos."),
Q("Íon positivo possui:","Carga líquida positiva","Mais elétrons que prótons","Nenhum próton","Carga sempre zero","Déficit de elétrons em relação aos prótons."),
Q("Isótopos do mesmo elemento têm em comum:","Número de prótons","Número de nêutrons sempre","Massa exata igual","Número de elétrons sempre","Definição do elemento."),
N("Nuclídeo de Z=6 e 8 nêutrons: A?","14","6+8.",""),
Q("Qual atividade é permitida?","Analisar símbolos fictícios","Misturar substâncias","Aquecer metais","Abrir bateria","Somente papel.")
],"Represente quatro nuclídeos fictícios em tabela com Z, A, nêutrons e elétrons. Identifique quais são do mesmo elemento."),
L("ca2.4","Biodiversidade e evidências ambientais","Biodiversidade abrange diversidade genética, de espécies e ecossistemas. Levantamentos amostrais dependem de método, área, período e detectabilidade. Uma tabela fictícia ilustra conceitos, não mede uma região real. Não coletar seres vivos nem visitar riscos.",[
Q("Biodiversidade compreende:","Genes, espécies e ecossistemas","Apenas número de insetos","Só quantidade de água","Somente área de cidade","Níveis de diversidade."),
Q("Riqueza de espécies é:","Quantidade de espécies","Massa total de animais","Temperatura do local","Idade do ambiente","Conceito."),
N("Tabela fictícia A: 4 espécies; B: 7. Diferença de riqueza?","3","7−4.",""),
Q("Para comparar levantamentos reais, considerar:","Métodos e esforço amostral","Somente cor do mapa","Idade do pesquisador","Preço do caderno","Comparabilidade."),
V("Ausência de registro prova que uma espécie não existe no local.",false,"Pode haver falha de detecção."),
Q("Fragmentação de habitat pode alterar:","Conectividade ecológica","Número atômico de todos os elementos","Unidade de tempo","Distância entre planetas","Impactos ambientais."),
N("Série fictícia: espécies observadas 6, 8 e 10. Média?","8","(6+8+10)÷3.",""),
Q("Um fator que pode afetar observação de espécies:","Época do ano","Nome do lápis","Cor do texto","Unidade do quilômetro","Detecção varia."),
V("Dados fictícios podem servir para praticar cálculo.",true,"Mas não são evidência real."),
Q("O que fazer ao encontrar animal desconhecido real?","Afastar-se e avisar","Coletar","Alimentar","Tocar","Prevenção.")
],"Crie tabela hipotética de riqueza em três ambientes e compare método, limitações e conservação. Não colete organismos.",true)
]);
const s=U("cs2","Modelos quantitativos e leitura de dados","#b45309","Pesquisador crítico",[
L("cs2.1","Vetores, forças e gráficos","Vetores possuem módulo, direção e sentido; força resultante é soma vetorial. Em mecânica clássica e referencial inercial, F resultante=m a para massa constante. Gráficos e dados fictícios permitem praticar; não testar máquinas ou cargas.",[
N("Duas forças fictícias colineares: +12 N e −5 N. Resultante em N?","7","12−5.","N"),
N("Forças fictícias perpendiculares de 3 e 4 N. Módulo resultante em N?","5","√(3²+4²).","N"),
N("Massa fictícia de 2 kg e força resultante 10 N. Aceleração em m/s²?","5","10÷2.","m/s²"),
Q("Inclinação de gráfico posição × tempo representa:","Velocidade","Massa","Potência","Pressão","Taxa de variação."),
Q("Área sob gráfico velocidade × tempo representa:","Deslocamento","Massa","Força sempre","Temperatura","Integral de velocidade."),
V("Velocidade constante pode existir com forças não nulas que se equilibram.",true,"Resultante zero."),
N("Velocidade fictícia constante de 4 m/s por 6 s. Deslocamento em m?","24","4×6.","m"),
Q("Magnitude de peso depende de:","Massa e campo gravitacional","Cor e temperatura apenas","Tempo e distância","Número de átomos isolado","P=mg."),
Q("Modelo newtoniano tem limites relacionados a:","Regime de aplicação","Cor da figura","Forma do texto","Idioma apenas","Regimes relativístico e quântico exigem outros modelos."),
V("Exercício de forças comprova segurança de uma instalação real.",false,"Não é projeto nem ensaio.")
],"Crie gráfico fictício de movimento, desenhe forças abstratas e explique referenciais e limites. Não aplicar força física."),
L("cs2.2","Óptica geométrica e ondas","Reflexão: ângulos de incidência e reflexão medidos em relação à normal são iguais em modelo especular. Refração envolve mudança de velocidade; frequência se conserva ao atravessar interface estacionária. Índice n=c/v. Não usar fonte intensa ou instrumentos ópticos reais.",[
N("Ângulo de incidência fictício de 35° em relação à normal. Ângulo refletido em graus?","35","Lei da reflexão.","°"),
N("Dois raios incidentes fictícios fazem 20° e 50° com a normal. Diferença em graus?","30","50−20.","°"),
Q("Normal é a linha:","Perpendicular à superfície","Paralela sempre","Curva circular","Sem direção","Referência dos ângulos."),
Q("Na refração, ao atravessar interface estacionária, conserva-se:","Frequência","Velocidade sempre","Comprimento de onda sempre","Ângulo sempre","Frequência da fonte."),
N("Se c=300.000 km/s e v=200.000 km/s no modelo, índice de refração?","1,5","n=c/v.",""),
Q("Luz visível é onda:","Eletromagnética","Mecânica somente","Gravitacional","Acústica","Espectro."),
V("Reflexão difusa também obedece à lei local de reflexão.",true,"Superfície tem orientações variadas."),
N("Onda fictícia f=10 Hz e λ=0,6 m. Velocidade em m/s?","6","v=fλ.","m/s"),
Q("Qual recurso é adequado para estudar óptica aqui?","Desenho de raios","Laser real","Lente ao Sol","Lanterna nos olhos","Somente papel."),
V("Um modelo geométrico sempre descreve todos os efeitos ondulatórios.",false,"Difração e interferência podem exigir modelo ondulatório.")
],"Trace raios hipotéticos a partir de uma normal desenhada, calcule ângulos e n em valores fictícios. Sem fonte de luz real."),
L("cs2.3","Conservação de átomos e equações simbólicas","Uma equação química representa contagem de átomos e proporções, não um procedimento. Coeficientes multiplicam fórmulas inteiras; subscritos fazem parte da composição. Use símbolos genéricos fictícios A e B, não reagentes, mistura ou síntese.",[
Q("Em 3AB₂, o coeficiente é:","3","2","A","B","Número antes da fórmula."),
N("Em 3AB₂, quantos átomos simbólicos B?","6","3×2.",""),
N("Em 4A₂B, quantos átomos simbólicos A?","8","4×2.",""),
Q("Ao balancear equação, alteram-se:","Coeficientes","Subscritos à vontade","Identidade dos elementos","Massa dos prótons","Fórmulas permanecem."),
Q("No esquema A₂+B₂→2AB, número de átomos A, antes e depois:","2 e 2","1 e 2","2 e 1","4 e 2","Conservação."),
V("Uma equação balanceada garante que uma reação é segura ou possível em qualquer condição.",false,"Balanceamento não indica execução, condições ou cinética."),
N("Para formar 2AB no esquema abstrato A₂+B₂→2AB, quantas unidades de B₂?","1","Coeficiente implícito 1.",""),
N("No esquema abstrato 2AB→A₂+B₂, total de átomos antes:","4","Duas unidades AB, 2×2.",""),
Q("Número de átomos de cada elemento se conserva em reação química comum porque:","Átomos se rearranjam","Átomos desaparecem","Massa nasce do nada","Prótons mudam sempre","Modelo de conservação."),
V("Esta aula não fornece procedimento experimental.",true,"Somente relações simbólicas.")
],"Construa três esquemas fictícios usando símbolos A e B; balanceie por contagem e explique por que não indicam reação real."),
L("cs2.4","Evidência quantitativa e incerteza","Dados têm variabilidade, unidade, resolução e limitações. Média e amplitude resumem parte do conjunto; correlação não demonstra causa. Hipóteses, método e possíveis fatores de confusão devem ser explícitos. Não coletar dados pessoais ou testar corpo/equipamento.",[
N("Dados fictícios em cm: 10, 12, 14. Média em cm?","12","(10+12+14)÷3.","cm"),
N("Série fictícia 4, 5, 9. Amplitude (máx−mín)?","5","9−4.",""),
Q("A presença de correlação permite concluir causalidade automaticamente?","Não","Sim, sempre","Sim, se a média sobe","Sim, se são dois grupos","Outras explicações existem."),
Q("Para estimar qualidade da evidência, considere:","Método, amostra e incerteza","Só título","Somente interesse pessoal","A cor do gráfico","Contexto."),
V("Deve-se indicar quando dados são simulados.",true,"Transparência."),
Q("Um valor discrepante deve ser:","Investigado e documentado","Apagado sem justificar","Substituído por zero","Ignorado sempre","Pode ter causas distintas."),
N("Dados fictícios: 8, 8, 8, 12. Média?","9","36÷4.",""),
Q("Uma unidade sem informar pode dificultar:","Interpretação e comparação","Cor do papel","Nome do cientista","Ordem alfabética","Unidades importam."),
V("Resultados e interpretação devem ser distinguidos.",true,"Interpretação deve reconhecer limites."),
Q("Diante de hipótese não sustentada por dados suficientes:","Manter conclusão provisória","Fabricar dados","Afirmar certeza","Omitir os limites","Honestidade científica.")
],"Faça relatório fictício com duas tabelas, média, amplitude, hipótese, fatores de confusão e limites. Não colete dados reais.",true)
]);
const P=(lib,t,obj,pas,des)=>({n:2,lib,t,obj,mat:"Papel e lápis",pas,seg:SEG,des});
export default {unidades:{"6-8":k,"9-12":j,"13-15":a,"16-18":s},projetos:{
"6-8":[P("ck2.4","Caderno de sentidos e natureza","Relacionar percepções e cuidados.",["Desenhar quatro sentidos.","Representar animais e ambientes.","Desenhar luz e sombra sem fontes reais.","Fazer cartaz de saúde auditiva."],"Explique três regras de cuidado.")],
"9-12":[P("cj2.4","Feira de modelos em papel","Integrar corpo e fenômenos naturais.",["Representar sistemas do corpo.","Classificar misturas hipotéticas.","Comparar luz e som em desenhos.","Anotar limites dos modelos."],"Apresente esquema e explique por que não é ensaio real.")],
"13-15":[P("ca2.4","Ciência em quatro tabelas","Conectar mecânica, ondas, elementos e biodiversidade.",["Criar dados fictícios de movimento.","Calcular relações de ondas.","Classificar nuclídeos fictícios.","Comparar amostras ambientais imaginárias."],"Indique condições do modelo e duas limitações.")],
"16-18":[P("cs2.4","Dossiê de evidências fictícias","Aplicar modelos e avaliar qualidade de dados.",["Desenhar vetores abstratos.","Calcular óptica e contagem simbólica.","Analisar duas séries fictícias.","Declarar hipóteses e limitações."],"Releia e assinale resultados, inferência e incerteza separadamente.")]
}};
