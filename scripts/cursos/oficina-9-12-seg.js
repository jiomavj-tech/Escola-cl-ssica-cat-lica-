/* Revisão 9–12: representação, matemática e prevenção; sem intervenção física. */
const SEG9="Somente papel e lápis, ou simulação estática com adulto. Não manusear ferramentas, peças pequenas, molas, lâminas, cargas, máquinas, produtos químicos ou bicicletas para manutenção. Não observar demonstrações perigosas; comunicar problemas a um adulto.";
const m=(p,a,b,c,d,x)=>["mc",p,[a,b,c,d],0,x];
const v=(p,b,x)=>["vf",p,b,x];
const R9={
marcenaria:{
"j1.1":["Madeiras e painéis","Madeira maciça tem fibras; laminados cruzados formam compensado e fibras prensadas formam MDF. Umidade altera dimensões, poeira respirável exige controle; a escolha para uso real depende do produto.","Mapa dos materiais","Desenhe três estruturas de material (fibras longas, camadas e fibras pequenas), indicando diferenças e efeitos da umidade.",{
3:v("A madeira pode rachar acompanhando a direção dos veios.",true,"A orientação das fibras influencia a fratura."),
4:m("Qual árvore fornece frequentemente madeira relativamente macia?","Pinus","Ipê","Jatobá","Cumaru","Propriedades variam por espécie."),
5:v("Poeiras de MDF e outras madeiras não oferecem risco respiratório.",false,"Evitar exposição; não gerar pó."),
6:m("Uma rachadura no desenho acompanha:","O veio","A legenda","A escala","A margem","Fibras influenciam a fratura."),
9:m("Qual informação ajuda a comparar painéis em ambiente úmido?","Classe de uso","Cor da embalagem","Nome da loja","Preço sozinho","Consultar especificação; não usar material real.")
}],
"j1.2":["Medir e cotar no papel","Unidades e esquadro descrevem dimensões. Diagonais iguais em retângulos e ângulos retos ajudam a comparar figuras. Folgas e perdas são representadas por medidas fictícias.","Cotas e diferenças","Desenhe retângulo 30 × 20 em escala de 1:10; marque as diagonais. Faça uma tabela mm/cm.",{
4:m("Em um modelo, a faixa entre duas figuras mede 2 mm. Ela representa:","Uma folga","Uma diagonal","Uma área","Um volume","É uma distância."),
5:m("A linha de cota indica:","Uma dimensão","Uma carga segura","Uma ferramenta","Uma cola","Expressa medida."),
6:v("Conferir a cota duas vezes reduz enganos.",true,"Comparar a medida e a legenda."),
7:m("Quatro segmentos de 300 mm e quatro intervalos de 2 mm somam:","1.208 mm","1.200 mm","1.202 mm","1.204 mm","4×300+4×2.")
}],
"j1.3":["Serrote: formas e riscos","Serrotes possuem dentes cortantes; movimentos e fragmentos oferecem risco. Corte longitudinal e transversal são trajetórias em relação ao veio. Estudamos direções em desenhos.","Trajetórias no papel","Desenhe linhas paralelas como veios e acrescente uma trajetória longitudinal e outra transversal. Escreva os riscos identificados.",{
0:m("Serrote é classificado como ferramenta de:","Corte","Medição","Pintura","Fixação","Não manusear."),
1:m("Dentes do serrote têm formas relacionadas a:","Tipo de material","Cor da parede","Escala do desenho","Dia da semana","Identificação teórica."),
2:v("A lâmina pode oferecer risco mesmo parada.",true,"Não tocar."),
3:m("É seguro aproximar a mão da lâmina?","Não","Sempre","Se nova","Se pequena","Manter distância."),
4:v("Aumentar a força garante um melhor resultado.",false,"Força pode agravar o risco."),
5:v("Serrote gasto não pode ferir.",false,"Ainda oferece risco."),
6:m("Objeto cortante solto encontrado:","Avisar adulto","Testar a ponta","Pegar no cabo","Experimentar","Não tocar."),
7:v("Partes que se desprendem podem provocar ferimentos.",true,"Evitar aproximação."),
9:m("Os dentes variam conforme:","Geometria e finalidade","Nome do cabo","Cor da mesa","Peso do lápis","Não selecionar lâmina real.")
}],
"j1.4":["Caixa em desenho","Caixas têm faces, dimensões internas e externas, e espessuras. A resistência real depende de materiais, ligações e cargas; um esboço não a valida.","Caixa cotada","Desenhe vistas de uma caixa fictícia 200 mm × 150 mm. Indique espessura de 15 mm e calcule medidas internas.",{
0:m("Antes de representar uma caixa, criamos:","Lista de faces","Pintura real","Furo na parede","Corte físico","Planejamento."),
1:m("Qual sequência cabe no exercício?","Esboçar e cotar","Cortar e pregar","Lixar e pintar","Furar e testar","Só papel."),
2:v("A geometria da união influencia a rigidez da caixa.",true,"Conceito estrutural."),
3:m("Uma face de 15 mm mede quantos centímetros?","1,5 cm","15 cm","150 cm","0,15 cm","Dividir por dez."),
4:m("Três espessuras fictícias de 15 mm somam:","45 mm","30 mm","60 mm","50 mm","3×15."),
5:v("Uma caixa desenhada já comprova sua resistência real.",false,"O cálculo escolar não valida estrutura."),
6:m("Uma linha indicando a junta separa:","Duas faces","Duas cores apenas","Dois horários","Dois pesos","Representação."),
8:m("Uma mancha aparece no desenho de acabamento. Registre como:","Defeito visual","Certificação","Prova de carga","Medida de massa","Registrar sem intervir."),
9:v("Cor da tinta basta para determinar estabilidade.",false,"Há outros fatores.")
}],
"j2.1":["Furadeira: anatomia e círculos","Manivela, eixo, broca e mandril são termos de identificação. A geometria de um círculo tem raio e diâmetro; furos reais não fazem parte da atividade.","Cinco círculos","Desenhe cinco círculos fictícios, marque centros, raios e diâmetros, e compare alinhamentos.",{
0:m("Manivela é componente associado a:","Movimento de rotação","Temperatura do ar","Peso da tinta","Medição elétrica","Identificação."),
1:m("O centro de um círculo é:","Ponto equidistante da borda","Qualquer ponto da borda","Um trecho da linha","A área sombreada","Definição."),
2:m("Mandril está associado à:","Fixação de broca","Medida de peso","Pintura da peça","Proteção universal","Só conceito."),
3:m("Brocas têm geometrias:","Variáveis","Sempre iguais","Somente redondas","Definidas pela cor","Identificação."),
4:v("Marcar o centro ajuda a conferir alinhamento no papel.",true,"Use lápis."),
5:m("Uma vista lateral pode mostrar:","Profundidade fictícia","Certificação da máquina","Carga admissível","Corrente real","Representação."),
6:v("O aluno deve manusear uma furadeira real.",false,"Somente papel."),
7:m("Um esquadro representa:","Ângulo reto","Ângulo de 30°","Ângulo de 60°","Ângulo de 180°","90 graus."),
9:m("Um círculo de raio 5 mm tem diâmetro:","10 mm","2,5 mm","5 mm","15 mm","2×5.")
}],
"j2.2":["Parafusadeira: rotação e torque","Torque é o efeito de uma força em torno de um eixo. Direção e forma de encaixe têm importância; máquinas apresentam aprisionamento, calor e projeções. Não usar ou ajustar.","Torque em setas","Desenhe um eixo imaginário, duas setas opostas e quatro silhuetas de cabeças; identifique torque, direção e forma.",{
0:m("Setas opostas em torno de eixo indicam:","Sentidos de rotação","Massas diferentes","Tamanhos iguais","Distâncias lineares","Representação."),
1:m("Torque descreve:","Efeito de giro","Quantidade de tinta","Volume de água","Ritmo musical","Conceito físico."),
2:m("Em um desenho de torque, importa:","Distância ao eixo","Cor do papel","Preço da peça","Nome do aluno","Braço da força."),
3:v("Uma forma de encaixe é universal para todos os parafusos.",false,"Existem várias geometrias."),
4:m("Um encaixe em cruz tem formato de:","Cruz","Círculo","Quadrado cheio","Triângulo","Classificar desenhos."),
5:v("Partes girantes podem prender materiais e dedos.",true,"Manter distância."),
6:m("Máquina real com problema:","Avisar e afastar-se","Experimentar outra ponta","Abrir a carcaça","Forçar o giro","Não intervir."),
7:m("Phillips e Pozidriv são exemplos de:","Geometrias de encaixe","Unidades de peso","Tipos de tinta","Materiais de proteção","Só nomenclatura."),
8:v("Uma bateria torna a ferramenta automaticamente segura.",false,"Todos os riscos precisam de avaliação."),
9:m("Atividade de hoje:","Comparar desenhos","Ajustar ferramenta","Trocar bateria","Testar aperto","Sem operação.")
}],
"j2.3":["Pré-furo e escareado: geometria","Pré-furo e escareado são formas de representações de uma junta; cilindro e cone têm perfis distintos. Dimensões reais exigem especificações e avaliação, não as contas desta aula.","Perfis em corte","Desenhe um cilindro e um cone em corte, anote raio e diâmetro fictícios, e compare posições de faces.",{
0:m("O perfil do pré-furo é frequentemente representado por:","Cilindro","Esfera","Pirâmide","Cubo","Conceito."),
1:m("Escareado cônico tem perfil semelhante a:","Um cone","Um cubo","Uma esfera","Um prisma reto","Geometria."),
2:v("Um desenho escolar basta para escolher dimensões reais.",false,"Não é especificação."),
3:m("Um círculo de 6 mm de diâmetro tem raio:","3 mm","6 mm","9 mm","12 mm","Metade."),
4:m("Uma vista em corte revela:","Forma interna","Cor apenas","Peso exato","Segurança garantida","Representação."),
5:m("Num desenho, dois eixos na mesma linha são:","Coaxiais","Paralelos afastados","Perpendiculares","Curvos","Mesmo eixo."),
6:v("A orientação das fibras influencia o comportamento da madeira.",true,"Varia conforme material."),
7:m("Uma cabeça desenhada acima de uma linha está:","Saliente","Rente","Oculta","Ausente","Comparação visual."),
8:v("Cone e cilindro têm representações geométricas diferentes.",true,"Compare perfis."),
9:m("Duas placas fictícias de 18 mm somam:","36 mm","18 mm","32 mm","40 mm","18+18.")
}],
"j2.4":["Porta-chaves no papel","Uma vista de frente pode mostrar espaçamento igual e alinhamento. Paredes podem ocultar instalações; fixação e carga exigem profissional. Não furar, pendurar ou testar nada.","Quatro marcas alinhadas","Represente 30 cm em escala, distribua quatro marcas de modo uniforme com as extremas a 3 cm das bordas. Identifique instalações ocultas como risco.",{
0:m("Quatro marcas alinhadas estão sobre:","Uma reta","Uma esfera","Um cubo","Dois planos","Geometria."),
1:m("Bucha é um componente associado a:","Fixação","Pintura","Medição de massa","Lixamento","Identificação; não instalar."),
2:m("Uma escala 1:10 representa 30 cm por:","3 cm","30 cm","300 cm","0,3 cm","Dividir por 10."),
3:v("Paredes podem esconder fios e tubulações.",true,"Não perfurar."),
4:m("Quem avalia instalação real?","Profissional qualificado","Aluno","Colega","Qualquer visitante","Não é atividade escolar."),
5:v("Não é preciso medir espaçamentos no desenho.",false,"Compare distâncias."),
7:v("Uma linha horizontal é referência de alinhamento.",true,"Geometria."),
8:m("Resistência da fixação depende de:","Material e projeto","Cor da tábua","Nome do fabricante apenas","Altura do desenho","Avaliação profissional."),
9:m("Prova de carga real é:","Fora da atividade","Obrigatória no quarto","Feita pelo aluno","Feita com mochila","Não testar.")
}],
"j3.1":["Junta de topo em desenho","Na junta de topo, as peças se encontram por faces extremas; há variações de reforço. Resistência depende da geometria, material e ligação; não montar.","Comparar juntas","Desenhe dois retângulos encostados e uma versão com reforço esquemático; compare áreas de contato e dimensões.",{
1:m("Uma junta de topo é uma configuração:","Simples de representar","Sempre mais forte","Sempre indestrutível","Sem contato","Sem classificar resistência isoladamente."),
2:v("Toda junta de topo tem resistência idêntica.",false,"Material e geometria variam."),
3:m("Uma peça triangular desenhada num canto pode representar:","Reforço","Furo","Roda","Pintura","Apenas esquema."),
5:v("O ângulo reto mede 90 graus.",true,"Geometria."),
6:m("A área de contato depende de:","Dimensões das faces","Cor do papel","Número de página","Nome da caixa","Geometria."),
7:m("Uma seta na junção pode identificar:","Ligação","Cor do lápis","Data","Temperatura","Legenda."),
8:v("O desenho por si certifica a resistência de uma junta.",false,"Não valida peça real.")
}],
"j3.2":["Meia-madeira no desenho","Na representação de meia-madeira, duas formas se cruzam mantendo a altura combinada. Compare rebaixos fictícios e área de contato; não produzir encaixes.","Cruzes cotadas","Represente duas tiras imaginárias de 20 mm de espessura; mostre em vista lateral dois perfis de 10 mm.",{
2:v("Dois perfis de 10 mm somam 20 mm.",true,"10+10."),
3:m("Formão é classificado como ferramenta de:","Corte","Medição","Pintura","Iluminação","Não manipular."),
4:v("Formão real é necessário para estudar a geometria.",false,"Somente desenho."),
5:m("No desenho de perfil, a profundidade aparece em:","Uma cota","Um motor","Uma lâmina","Uma balança","Dimensão."),
7:v("Uma sobreposição pode mudar a área de contato.",true,"Conceito."),
8:m("Duas formas desenhadas se sobrepõem além do previsto. Registre:","Interferência","Certificação","Peso exato","Carga admissível","Compare o papel."),
9:m("Se há espaço entre perfis desenhados, indique:","Folga","Torque","Massa","Rotação","Geometria.")
}],
"j3.3":["Cavilha: forma e representação","Cavilha é um pino de madeira usado em algumas juntas. Estrias, alinhamento e folgas podem ser estudados por formas. Não manipular pinos nem criar furos.","Pinos imaginários","Desenhe pino cilíndrico em duas vistas, identifique círculos e eixos; compare duas figuras desalinhadas.",{
1:m("Estrias são:","Sulcos longitudinais","Pontos de tinta","Círculos vazios","Linhas de cota","Nomenclatura."),
2:m("Um círculo de diâmetro 8 mm possui raio:","4 mm","8 mm","16 mm","2 mm","D dividido por dois."),
3:v("Um cilindro tem eixo longitudinal.",true,"Linha imaginária."),
4:m("Duas vistas do mesmo pino podem mostrar:","Comprimento e diâmetro","Carga segura","Peso garantido","Tipo de cola real","Geometria."),
5:m("Metade de um comprimento fictício de 40 mm é:","20 mm","10 mm","30 mm","80 mm","40÷2."),
6:v("Dois eixos desalinhados são coaxiais.",false,"Não coincidem."),
7:v("Uma cota pode registrar profundidade fictícia.",true,"Representação."),
8:m("Qual linha indica o centro do pino?","Eixo","Margem","Contorno externo","Título","Geometria."),
9:m("Uma abertura visível entre duas figuras é:","Folga","Torque","Potência","Massa","Comparação visual.")
}],
"j3.4":["Porta-vasos imaginário","Vistas e cotas descrevem um objeto imaginário. Um móvel real depende de dimensionamento e prevenção de tombamento; não construir, apoiar vasos ou testar cargas.","Vistas da base e colunas","Desenhe planta e frente de um suporte fictício com três linhas de 50 cm e uma base em cruz. Anote a escala.",{
0:m("Uma base em cruz é formada por:","Duas direções","Um círculo apenas","Uma esfera","Uma única reta","Geometria."),
1:m("Vista frontal mostra:","Altura e largura","Massa exata","Tipo de cola","Carga segura","Representação."),
2:v("Um esboço dispensa todas as cotas.",false,"Medidas comunicam o tamanho."),
3:m("Metade de 2 cm equivale a:","1 cm","4 cm","0,5 cm","2 cm","Dividir por dois."),
4:m("Triângulos e retângulos são:","Formas planas","Tipos de motor","Tipos de cola","Unidades de força","Geometria."),
5:v("Umidade pode alterar materiais e acabamento.",true,"Consultar produto."),
6:m("Colunas desenhadas com alturas diferentes indicam:","Dimensões distintas","Carga certificada","Pintura desigual","Cola seca","Comparação."),
7:m("Uma vista superior pode mostrar:","Distribuição da base","Peso de vaso","Carga admissível","Segurança mecânica","Só desenho."),
9:v("Uma peça real pode ter ligações de tipos diferentes.",true,"Avaliação depende do projeto.")
}],
"j4.1":["Abrasivos: texturas e poeira","Granulometria distingue texturas; números maiores geralmente indicam grãos menores no mesmo sistema. Abrasão gera poeira, calor e riscos. Não lixar.","Texturas comparadas","Faça três quadros de traços grossos, médios, finos e compare rugosidade imaginária.",{
0:m("No mesmo sistema, maior número de grão costuma indicar:","Grão menor","Grão maior","Maior tensão","Maior massa","Classificação."),
1:m("Uma superfície com riscos largos representa:","Textura mais grossa","Textura inexistente","Maior massa","Cor obrigatória","Desenho."),
2:v("Rugosidade pode ser representada por linhas.",true,"Use lápis."),
3:v("Abrasão nunca produz calor ou poeira.",false,"Há riscos."),
4:m("Poeira no ar constitui:","Possível exposição respiratória","Prova de limpeza","Sinal de segurança","Medida de área","Não gerar poeira."),
5:v("Bordas agudas podem causar lesões.",true,"Não manipular."),
6:m("Marcas são registradas em:","Um desenho anotado","Uma peça lixada","Uma ferramenta","Uma máquina","Só papel."),
7:m("Abrasivos reais nesta aula:","Não utilizar","Experimentar","Bater para limpar","Desgastar peça","Evite exposição."),
8:m("Controle de poeira exige:","Avaliação de risco","Só máscara qualquer","Só janela aberta","Só velocidade menor","Não é prática escolar."),
9:m("Uma mancha em figura indica:","Defeito visual","Certificação","Prova de carga","Peso exato","Anote.")
}],
"j4.2":["Massa e cera: propriedades","Materiais de acabamento variam em função, aparência e resistência. Massa preenche irregularidades; cera pode alterar a aparência. Não aplicar produtos.","Tabela de propriedades","Desenhe uma superfície irregular e outra lisa; escreva diferenças entre preencher, proteger e decorar.",{
1:m("Preenchimento significa:","Ocupa vazios","Muda a massa sempre","Diminui o diâmetro","Gera eletricidade","Conceito."),
2:v("Uma área preenchida pode mudar o aspecto visual.",true,"Representar no papel."),
4:v("Toda cera oferece a mesma resistência à água que todo verniz.",false,"Produtos variam."),
5:m("Para comparar acabamento real, consultar:","Ficha do produto","Só a cor","Só o preço","Só a embalagem","Não aplicar."),
6:v("Um revestimento pode exigir manutenção ao longo do tempo.",true,"Depende do produto."),
7:m("Excesso de material em figura pode criar:","Relevo","Vácuo","Som","Tensão elétrica","Geometria."),
9:m("Propriedades de acabamentos dependem de:","Produto e finalidade","Nome da aula","Cor do lápis","Tamanho da página","Comparação conceitual.")
}],
"j4.3":["Verniz: película e riscos","Vernizes podem proteger e alterar aparência, dependendo da formulação. Mesmo à base de água podem exigir cuidados e ter riscos. Não abrir embalagens ou aplicar produtos.","Camadas imaginárias","Represente três camadas numa vista em corte, identifique película e substrato e anote riscos.",{
1:m("Verniz pode formar:","Película","Um furo","Uma rotação","Um eixo","Conceito."),
2:v("Toda camada mais grossa é necessariamente melhor.",false,"Depende da especificação."),
3:m("Uma vista em corte pode mostrar:","Espessura das camadas","Tempo de secagem real","Segurança química","Carga de uso","Só representação."),
4:m("Número de demãos real depende de:","Ficha do fabricante","Uma regra universal","Cor da mesa","Idade do aluno","Não aplicar."),
5:m("À base de água significa:","Formulação com água","Produto inofensivo","Água potável","Sem risco algum","Não manusear."),
6:v("Partículas podem afetar aparência da película.",true,"Comparação."),
7:m("Defeito de acabamento no desenho:","Anotar e comparar","Aplicar outra camada","Lixar uma peça","Abrir produto","Só papel."),
8:m("Uma película opaca difere da transparente em:","Passagem de luz","Unidade de massa","Sentido de giro","Tipo de junta","Conceito."),
9:v("A escolha de acabamento depende apenas do tamanho do móvel.",false,"Uso e especificação importam.")
}],
"j4.4":["Porta-copos em escala","Planejar figuras iguais envolve dimensões, áreas e comparação de acabamentos. A resistência à água de produtos reais depende da especificação. Não fabricar.","Quatro quadrados","Desenhe quatro quadrados de 10 cm em escala 1:2 e compare áreas; represente a caixa por vistas.",{
1:m("A escolha de acabamento depende de:","Uso e especificação","Cor apenas","Idade do desenho","Número de lápis","Não aplicar."),
2:v("Quatro peças desenhadas iguais pedem cotas iguais.",true,"Compare."),
3:m("Quatro segmentos de 100 mm e quatro intervalos de 2 mm somam:","408 mm","400 mm","402 mm","420 mm","400+8."),
4:m("Canto arredondado pode ser representado por:","Um arco","Um ponto isolado","Um eixo infinito","Uma tabela","Geometria."),
5:v("Um acabamento real pode ser considerado adequado sem especificação.",false,"Avaliação necessária."),
6:m("Uma camada desenhada sob a figura representa:","Revestimento","Massa exata","Torque","Potência","Representação."),
7:m("Tempo de uso seguro depende de:","Especificação do produto","Cor escolhida","Tamanho do desenho","Idade da régua","Não usar produto real."),
8:m("Um quadrado desenhado menor deve ser:","Revisto no papel","Cortado na bancada","Lixado","Testado com água","Redesenhar."),
9:v("Uma caixa tem dimensões internas diferentes das externas quando possui espessura.",true,"Geometria.")
}]
},
mecanica:{
"j1.1":["Alavancas no papel","A alavanca é um modelo de barra sobre apoio. No modelo ideal, momentos iguais se equilibram (força × distância perpendicular); não levantar ou empurrar objetos.","Momentos fictícios","Desenhe apoio e setas opostas. Compare 30 N a 1 m com 15 N a 2 m.",{
5:m("Modelo: 30 N a 1 m equilibram 15 N a:","2 m","1 m","0,5 m","3 m","30×1=15×2."),
6:m("No modelo, braços de 20 cm e 100 cm têm razão:","5","2","10","4","100÷20."),
8:m("Alterar a distância ao apoio muda:","Momento da força","Massa da barra","Cor do apoio","Unidade de tempo","Não fazer força real."),
9:m("Modelo: 10 N a 60 cm equilibram quantos N a 20 cm?","30 N","10 N","20 N","60 N","10×60÷20.")
}],
"j1.2":["Polias e roldanas em esquema","Polias podem mudar direção; múltiplos segmentos de corda dividem força idealmente e aumentam deslocamento. Atrito altera o resultado; não içar objetos.","Diagrama de polias","Desenhe círculos e linhas em três modelos fictícios com um, dois e quatro segmentos de apoio. Compare razões.",{
3:m("Modelo ideal: peso de 20 N dividido em 2 segmentos exige:","10 N","20 N","40 N","5 N","20÷2."),
4:m("Modelo de dois segmentos: elevação fictícia de 1 m implica deslocamento de:","2 m","1 m","0,5 m","4 m","Relação ideal."),
7:v("É seguro ficar sob uma carga suspensa.",false,"Afastar-se."),
9:m("Modelo ideal de quatro segmentos: elevação fictícia de 3 m corresponde a:","12 m","3 m","6 m","9 m","4×3; sem içamento.")
}],
"j1.3":["Engrenagens no papel","Engrenagens transmitem movimento por dentes. No modelo ideal, a razão de dentes determina a razão de giros; torque e perdas dependem do sistema real. Não tocar partes móveis.","Rodas dentadas desenhadas","Desenhe duas circunferências com 10 e 20 marcas; calcule razão e sentido teórico.",{
3:v("Redução de velocidade implica sempre menor torque ideal.",false,"Em transmissão ideal, uma redução multiplica torque."),
7:m("Um redutor de engrenagens pode:","Reduzir a rotação","Criar energia","Eliminar atrito","Impedir todo acidente","Conceito."),
9:v("Uma proteção de engrenagens serve somente para diminuir ruído.",false,"Também previne contato e projeções.")
}],
"j1.4":["Transmissão da bicicleta","Coroa, corrente e pinhão transmitem movimento. Relações ideais de dentes explicam distância por volta; bicicletas reais exigem manutenção profissional e não serão manipuladas.","Mapa da transmissão","Desenhe duas rodas dentadas com 44 e 11 dentes indicados e calcule a razão; represente uma roda de perímetro 2 m.",{
2:m("No modelo, coroa pequena e pinhão grande produzem relação:","Menor","Maior","Infinita","Nula","Menos giros de roda por volta."),
4:m("No modelo, pedivela mais longo altera:","Braço de alavanca","Massa da roda","Diâmetro do pneu","Cor do quadro","Conceito."),
7:v("Calcular a razão de dentes comprova segurança da bicicleta.",false,"Não avalia manutenção."),
8:m("Pedivela é associado a:","Alavanca do pedal","Aro","Sapata","Válvula","Identificação."),
9:v("Ruído ou salto anormal de corrente exige avaliação.",true,"Não tentar ajustar; avisar adulto.")
}],
"j2.1":["Parafusos: formas e funções","Roscas, cabeças e arruelas têm formas e funções. Compatibilidade e resistência dependem de especificações; não usar pequenas peças nem chaves.","Catálogo desenhado","Desenhe quatro cabeças esquemáticas e uma rosca; nomeie seus perfis sem coletar peças.",{
2:m("Cabeça sextavada tem:","Seis lados","Quatro lados","Cinco lados","Oito lados","Geometria."),
3:m("Allen é associado ao encaixe:","Sextavado interno","Circular liso","Triangular externo","Quadrado cheio","Identificação."),
6:m("A função de retenção de uma arruela depende de:","Tipo e projeto","Cor do metal","Idade da peça","Nome da loja","Não garante retenção isoladamente."),
7:v("Toda rosca é compatível com toda porca.",false,"Diâmetro, passo e perfil variam."),
9:m("Perfil Torx tem geralmente:","Seis lobos","Três lobos","Quatro lobos","Oito lobos","Identificação.")
}],
"j2.2":["Chaves: perfis e medidas","Chaves têm perfis e medidas. A folga e a compatibilidade influenciam o contato. Identificamos formas e conversões em papel; sem apertar ou soltar nada.","Perfis em escala","Desenhe seis lados e um círculo; compare aberturas fictícias de 10, 13 e 12,7 mm.",{
0:m("Um perfil estrela pode envolver:","Uma cabeça de porca","Uma folha de papel","Uma válvula de pneu","Um disco de freio","Identificação."),
3:v("Qualquer chave é compatível com qualquer cabeça.",false,"Geometria e dimensões variam."),
5:m("Seis lados iguais formam:","Hexágono regular","Pentágono regular","Octógono regular","Quadrado","Geometria."),
6:m("A boca aberta tem desenho com:","Abertura lateral","Círculo fechado","Eixo invisível","Cone sólido","Identificação."),
7:v("A aplicação de força a uma ferramenta pode causar lesão.",true,"Não utilizar."),
9:m("3/8 de polegada corresponde a aproximadamente:","9,525 mm","3,8 mm","12,7 mm","10,8 mm","25,4×3÷8.")
}],
"j2.3":["Roscas: sentido e passo","Roscas são trajetórias helicoidais. Direita e esquerda descrevem geometrias espelhadas; passo é distância entre pontos correspondentes. Não desmontar mecanismos.","Hélices imaginárias","Desenhe duas hélices espelhadas, marque variação de direção e três intervalos fictícios de passo.",{
1:m("Rosca é uma trajetória:","Helicoidal","Apenas circular plana","Apenas reta","Triangular plana","Geometria."),
2:v("Roscas direita e esquerda têm a mesma orientação.",false,"São espelhadas."),
3:m("A distância entre filetes sucessivos é:","Passo","Peso","Torque","Diâmetro externo","Nomenclatura."),
4:m("Diferentes sentidos de rosca existem devido a:","Requisitos de projeto","Cor das peças","Unidade de massa","Nome do operador","Conceito."),
5:v("Forçar peça travada garante que ela não se quebre.",false,"Avisar adulto."),
6:m("Uma hélice pode ser representada por:","Curva ao redor do eixo","Uma reta infinita","Um quadrado plano","Um ponto isolado","Geometria."),
7:m("A letra L numa especificação pode indicar:","Rosca esquerda","Massa em litros","Furação universal","Aperto garantido","Depende da legenda."),
8:v("Passo de rosca pode ser expresso em milímetros.",true,"Unidade de comprimento."),
9:m("Peça real emperrada:","Não intervir e avisar","Forçar com chave","Aplicar produto","Desmontar","Apenas papel.")
}],
"j2.4":["Organização e vistas explodidas","Uma vista explodida representa componentes separados e suas relações. Molas, energia armazenada, rotação e lubrificantes podem apresentar risco. Não desmontar.","Ficha de peças imaginárias","Desenhe cinco formas numeradas, compare com uma lista fictícia e marque uma peça ausente; faça uma ficha.",{
0:m("Antes de analisar um desenho, consulte:","Legenda","Ferramenta real","Lubrificante","Bateria","Leitura."),
1:m("Peças em vista explodida aparecem:","Separadas graficamente","Sempre montadas","Sem número","Sem relação","Representação."),
2:v("Uma ficha pode relacionar componentes e posições.",true,"Organização."),
3:m("Mola comprimida pode armazenar:","Energia elástica","Água pura","Som permanente","Luz visível","Não tocar."),
4:m("Uma arruela no desenho é indicada pela:","Legenda correspondente","Cor da mesa","Idade do aluno","Carga real","Identificação."),
5:v("Peça faltante em um inventário pode ser ignorada.",false,"Registrar."),
6:m("Óleo e graxa são classificados como:","Lubrificantes","Medidores","Fixadores universais","Tintas apenas","Não manusear."),
7:m("Duas linhas de eixo desalinhadas indicam:","Desalinhamento","Certificação","Peso exato","Giro garantido","Compare desenho."),
8:v("Dificuldade de movimento real pode indicar problema.",true,"Não testar nem ajustar."),
9:m("Ordem de leitura: A) comparar B) ler legenda C) anotar. Qual sequência?","B, A, C","C, B, A","A, C, B","C, A, B","Leitura, comparação, registro.")
}],
"j3.1":["Morsa: identificação e riscos","Morsa é dispositivo de fixação. Mordentes e manivela são componentes; aperto e instabilidade podem causar esmagamento ou queda. Não usar.","Morsa esquemática","Desenhe dois retângulos como mordentes e uma zona de risco, compare posições no modelo.",{
1:m("As partes de uma morsa que delimitam a abertura chamam-se:","Mordentes","Pinhões","Válvulas","Rolamentos","Identificação."),
2:v("Mordentes podem apresentar materiais diferentes.",true,"Conceito."),
3:m("Manivela representa mecanismo de:","Rotação","Pintura","Medição de massa","Lubrificação","Identificação."),
4:v("Peça pesada instável não oferece risco de queda.",false,"Manter distância."),
5:m("Uma peça que pode cair deve ser:","Comunicada ao adulto","Segurada pelo aluno","Empurrada","Testada","Não tocar."),
6:m("Fechamento de partes pode causar:","Esmagamento","Aumento de luz","Resfriamento","Medição exata","Risco."),
7:m("Um perfil em V tem:","Duas faces inclinadas","Um círculo fechado","Três arcos","Uma esfera","Geometria."),
8:v("Força excessiva garante segurança.",false,"Pode agravar risco."),
9:m("O material desta missão é:","Papel e lápis","Morsa real","Peça metálica","Martelo","Sem operação.")
}],
"j3.2":["Arco de serra: formas e risco","Arco de serra sustenta uma lâmina dentada; seus componentes variam. Lâminas e fragmentos podem ferir. Não manusear nem cortar.","Dentes esquemáticos","Faça uma silhueta de arco e linhas dentadas com diferentes espaçamentos fictícios; conte marcas.",{
0:m("Arco de serra é associado a:","Corte","Medição de peso","Pintura","Medição elétrica","Identificação."),
1:m("Lâmina tem borda:","Dentada","Sempre circular lisa","Sempre arredondada","Sem forma","Conceito."),
2:v("Lâminas mesmo paradas podem ferir.",true,"Não tocar."),
3:m("Um pedaço que se desprende da peça pode:","Causar lesão","Reduzir todo risco","Virar líquido","Garantir acabamento","Manter distância."),
4:m("Uma linha de cota indica:","Dimensão","Carga admissível","Segurança do corte","Temperatura","Representação."),
5:v("Atrito pode elevar temperatura.",true,"Não testar."),
6:m("Lâmina danificada encontrada:","Afastar-se e avisar","Trocar a lâmina","Tentar cortar","Testar a tensão","Não tocar."),
7:m("Dentes por polegada é medida de:","Densidade de dentes","Peso da lâmina","Potência elétrica","Volume de tinta","Conceito."),
9:m("Uma linha inclinada difere de reta horizontal em:","Direção","Massa","Temperatura","Som","Geometria.")
}],
"j3.3":["Limas: superfícies e risco","Limas possuem dentes abrasivos; perfis e rugosidades variam. A limagem pode gerar fragmentos e arestas, e não será feita.","Perfis e texturas","Desenhe perfis plano, redondo e triangular; compare três padrões de marcas.",{
0:m("Lima é ferramenta associada a:","Remoção de material","Pintura","Medição de tensão","Içamento","Só conceito."),
3:v("Ferramenta danificada pode ser usada por criança se pequena.",false,"Não manusear."),
4:m("Partículas geradas em oficina podem:","Ferir olhos e pele","Garantir limpeza","Reduzir todo risco","Virar papel","Evitar exposição."),
5:m("Rebarba é:","Aresta irregular","Um tipo de tinta","Um motor","Uma unidade de giro","Identificação."),
6:v("Limalha pode oferecer risco de ferimento.",true,"Não recolher."),
8:m("Superfície plana é representada por:","Um plano","Uma esfera","Uma hélice","Uma curva fechada","Geometria."),
9:m("Diferença entre 51 mm e 50 mm:","1 mm","10 mm","0,1 mm","5 mm","Subtração.")
}],
"j3.4":["Peça cotada em papel","Uma peça pode ser representada por vistas, cotas e tolerâncias fictícias. Arestas metálicas e ferramentas podem ferir; não fabricar.","Plaquinha desenhada","Desenhe três retângulos de comprimentos fictícios 49, 50, 51 mm, destaque diferenças e escreva as cotas.",{
0:m("Sequência escolar adequada:","Esboçar, cotar, conferir","Serrar, furar, limar","Lixar, gravar, cortar","Martelar, testar, medir","Só papel."),
1:m("Um desvio de cota significa:","Diferença da medida projetada","Segurança comprovada","Mudança do peso sempre","Cor do metal","Comparação."),
3:m("Desenho de 49 mm em vez de 50 mm difere por:","−1 mm","+1 mm","−10 mm","+10 mm","49−50."),
4:m("Círculo fictício deve ser representado:","Com lápis","Com broca real","Com punção","Com furadeira","Só papel."),
5:m("Para comparar décimos de mm em figura, leia:","Cotas numéricas","Cor do objeto","Peso real","Nome da ferramenta","Não medir peça real."),
6:v("Rebarbas metálicas não podem ferir.",false,"Podem cortar."),
7:m("Uma inscrição desenhada usa:","Letras","Punção real","Motor ligado","Lâmina","Lápis."),
8:m("A dureza de metais:","Varia por liga e condição","É sempre igual","Depende só da cor","É sempre zero","Conceito."),
9:v("Uma dimensão abaixo da cota pode indicar não conformidade.",true,"Registre, sem consertar.")
}],
"j4.1":["Freios: componentes e prevenção","Freios de aro e disco usam atrito; desempenho real depende do sistema e das condições. Se houver defeito, não usar a bicicleta; avisar adulto para avaliação profissional.","Freios em esquema","Desenhe roda e disco fictícios, identifique superfícies de atrito e faça um cartaz de não uso se houver suspeita de defeito.",{
2:m("Alavanca de freio é associada a:","Comando de frenagem","Pintura","Calibragem do pneu","Lubrificação","Não manipular."),
4:m("Desgaste é:","Perda de material","Ganho de massa sempre","Cor obrigatória","Aumento de espessura","Conceito."),
5:m("Freio com comportamento anormal:","Não usar; avisar adulto","Testar na rua","Ajustar cabo","Passar óleo","Avaliação profissional."),
6:v("Condições de aderência influenciam a frenagem.",true,"Não testar."),
7:m("Cabo é componente de alguns sistemas de:","Transmissão de comando","Pintura","Medição de massa","Iluminação","Identificação."),
8:m("Atrito no freio produz:","Efeito de frenagem e calor","Energia criada","Ausência de calor","Massa nova","Conceito."),
9:v("É seguro aplicar óleo nas superfícies de frenagem.",false,"Pode prejudicar a frenagem.")
}],
"j4.2":["Pneu, câmara e válvulas","Aro, pneu, câmara (quando presente) e válvula são componentes. Pressão e danos afetam funcionamento e segurança; não desmontar, inflar ou reparar.","Roda em corte","Desenhe roda em corte com aro, pneu e câmara fictícios, e indique duas formas de válvula.",{
0:m("Em pneu com câmara, o ar ocupa:","Câmara","Aro sólido","Raio","Pedal","Identificação."),
1:m("Aro é componente associado a:","Roda","Guidão","Coroa","Sapata","Identificação."),
2:m("Pressão é grandeza associada a:","Força por área","Massa por tempo","Distância por massa","Energia por cor","Conceito."),
3:v("Objetos perfurantes podem danificar pneus e ferir pessoas.",true,"Não tocar."),
6:v("Todo pneu de bicicleta usa câmara.",false,"Existem sistemas sem câmara."),
7:m("Pneu com dano visível:","Não usar; avisar adulto","Inflar mais","Testar na rua","Remendar sozinho","Avaliação profissional."),
8:m("Desenho em corte mostra:","Relação entre partes","Pressão real segura","Carga certificada","Estado real do pneu","Somente papel."),
9:v("Pneu com dano estrutural pode ser considerado seguro pelo aluno.",false,"Não usar.")
}],
"j4.3":["Câmbio: movimento conceitual","Câmbio altera a relação de transmissão em certos sistemas. Corrente, pinhões e gancheira são nomes de componentes. Falhas podem causar acidentes; não ajustar, girar ou operar.","Relações de transmissão","Desenhe três pinhões fictícios com 10, 20 e 30 marcas e calcule três razões para coroa de 30.",{
1:m("Limitadores em mecanismos têm função geral de:","Restringir movimento","Aumentar massa","Gerar tinta","Medir temperatura","Não ajustar."),
2:v("Uma corrente que sai da posição pode produzir risco.",true,"Não testar."),
3:m("Relação de transmissão é determinada no modelo por:","Número de dentes","Cor da corrente","Preço da bicicleta","Massa do caderno","Conceito."),
4:m("Mudança de marcha anormal deve levar a:","Interromper uso e avisar","Ajustar parafuso","Forçar o pedal","Tentar na rua","Avaliação profissional."),
5:m("Falha de transmissão pode ter:","Múltiplas causas","Uma causa universal","Nenhuma consequência","Somente cor diferente","Não diagnosticar pela lição."),
6:v("Uma relação de dentes comprova segurança real.",false,"Não substitui avaliação."),
7:m("Gancheira é associada ao suporte do:","Câmbio traseiro","Pneu","Freio dianteiro","Guidão","Identificação."),
8:m("Uma bicicleta com peça danificada requer:","Avaliação profissional","Teste escolar","Ajuste experimental","Giro com a mão","Não intervir."),
9:v("O risco de aprisionamento existe perto de transmissão em movimento.",true,"Não aproximar.")
}],
"j4.4":["Ficha de segurança da bicicleta","Registros de condição permitem organizar informações e pedir avaliação. Freios, pneus, rodas, direção e transmissão são itens de segurança; não testar, apertar ou revisar bicicleta real.","Ficha fictícia","Crie ficha para bicicleta imaginária com colunas componente, condição relatada e encaminhamento. Marque defeitos como não usar.",{
0:m("Uma ficha registra:","Componentes e condições","Apenas cor","Somente preço","Só a data","Documentação."),
1:m("Folga anormal relatada numa roda indica:","Necessidade de avaliação","Segurança garantida","Pressão correta","Tinta nova","Não testar."),
2:v("Apertar parafusos ao máximo garante segurança.",false,"Pode provocar dano."),
3:m("Desgaste de corrente é:","Alteração de componentes","Massa criada","Tipo de lâmpada","Unidade de pressão","Conceito."),
4:m("Na ficha inclua:","Problema e encaminhamento","Somente nome","Somente cor","Só marca","Registro."),
5:v("Freios são componentes importantes de segurança.",true,"Avaliação profissional."),
6:m("Fixação de roda defeituosa pode causar:","Acidente","Melhor frenagem","Maior conforto","Cor diferente","Não usar."),
7:m("Quem avalia condição real de bicicleta?","Profissional competente","Aluno sozinho","Colega sem formação","Qualquer pessoa","Não testar."),
8:v("Basta escrever 'trocar' sem identificar o problema na ficha.",false,"Descrever condição."),
9:m("Periodicidade de revisão depende de:","Uso e fabricante","Só idade do aluno","Cor do quadro","Nome da loja","Não estabelecer intervalo universal.")
}]
}};
const P9={
marcenaria:{
3:["Porta-celular no papel","Comparar formas e medidas.","Desenhe duas vistas; indique ângulos e cotas; compare diferenças.","Explique por que desenho não prova resistência."],
4:["Casinha de passarinho em desenho","Representar faces e volumes.","Faça planta, frente e lateral fictícias; numere faces; escreva dimensões.","Calcule a área de uma face retangular fictícia."],
10:["Prateleira em desenho","Estudar escala, altura e alinhamento.","Esboce parede fictícia; marque regiões de instalações ocultas; cotas sem especificar fixação.","Explique por que não se testa carga."],
14:["Jogo da velha desenhado","Praticar geometria e planejamento.","Desenhe grade 3×3; compare quadrados e linhas; simule uma partida a lápis.","Conte as possíveis linhas de vitória."],
18:["Banco imaginário","Ler vistas e cotejar dimensões.","Desenhe frente e lateral; registre medidas e riscos numa legenda.","Explique por que estrutura real requer avaliação."]
},
mecanica:{
3:["Talha em diagrama","Estudar vantagem mecânica ideal.","Desenhe modelos de um, dois e quatro segmentos fictícios; calcule razões; escreva limites do modelo.","Por que uma carga suspensa representa perigo?"],
4:["Mapa da bicicleta","Identificar componentes sem intervenção.","Desenhe coroa, corrente, roda e freios; relacione funções e riscos.","Faça ficha fictícia de defeito com encaminhamento profissional."],
10:["Inventário ilustrado","Organizar nomes e símbolos.","Crie lista desenhada de seis componentes; compare códigos e formas; identifique um item ausente.","Explique por que um inventário não autoriza operação."],
14:["Esquadro desenhado","Comparar ângulos e medidas.","Desenhe três perfis em L; cote os lados e identifique diferenças de ângulo.","Indique um ângulo de 90 graus em cada figura possível."],
18:["Ficha de bicicleta fictícia","Classificar condições e encaminhamentos.","Represente cinco componentes; anote exemplos fictícios de defeitos; escreva não usar quando houver risco.","Justifique por que reparo e teste real ficam fora da aula."]
}};
// Revisão de precisão dos itens conceituais remanescentes.
Object.assign(R9.marcenaria["j1.2"][4],{
3:v("A espessura do traço nunca afeta a leitura da medida.",false,"Pode haver incerteza de leitura."),
8:m("Num paralelogramo, diagonais iguais caracterizam:","Retângulo","Losango sempre","Triângulo","Círculo","A condição vale para paralelogramos, não qualquer quadrilátero."),
9:m("A cota fictícia 1.235 mm equivale a:","123,5 cm","12,35 cm","1.235 cm","1,235 cm","Dividir por dez.")
});
R9.marcenaria["j2.1"][4][8]=v("Um círculo de 8 mm de diâmetro tem raio de 4 mm.",true,"Raio é metade do diâmetro.");
R9.marcenaria["j3.2"][4][1]=m("Uma faixa de 30 mm em escala 1:3 aparece com:","10 mm","30 mm","90 mm","3 mm","30÷3.");
R9.marcenaria["j4.2"][4][3]=m("A aparência de preenchimento pode variar por:","Cor do produto","Só a largura","Só o peso","Só a data","Compare propriedades.");
R9.mecanica["j1.1"][4][4]=v("Para o mesmo momento, diminuir o braço perpendicular permite diminuir a força.",false,"M=F×d; F aumenta se d diminui.");
Object.assign(R9.mecanica["j1.2"][4],{
0:m("Uma polia fixa ideal pode mudar:","Direção da força","Massa da carga","Valor da gravidade","Unidade de medida","Modelo."),
1:m("Polia móvel ideal sustentada por dois segmentos permite razão de força:","2","1","4","0","Modelo simplificado."),
2:v("No modelo ideal de dois segmentos, força menor significa deslocamento de entrada igual ao de saída.",false,"Deslocamento de entrada é maior."),
5:m("Conjunto de polias pode ser chamado de:","Talha","Redutor elétrico","Catraca de roda","Esquadro","Identificação."),
6:v("No modelo ideal de quatro segmentos verticais sustentando a carga, a força é um quarto do peso.",true,"Despreza atrito e massa das polias."),
8:m("Atrito aumenta a força requerida em relação a:","Modelo ideal","Massa infinita","Cor da corda","Temperatura zero","Modelo físico.")
});
R9.mecanica["j1.3"][4][5]=m("Em um trem simples de três engrenagens externas, a intermediária altera:","Sentido, não a razão final","Massa total sempre","A relação ao quadrado","A unidade de rotação","Razão depende da primeira e última.");
R9.mecanica["j1.3"][4][6]=v("Módulo compatível é um requisito para engrenagens cilíndricas convencionais.",true,"Há outros requisitos geométricos; não usar peças reais.");
R9.mecanica["j2.1"][4][8]=m("Autoatarraxante é nome de parafuso que pode formar:","Rosca no material","Campo elétrico","Uma tinta","Um eixo livre","Depende de projeto e material.");
R9.mecanica["j3.1"][4][0]=m("Morsa tem função conceitual de:","Fixação","Corte","Pintura","Medição","Não utilizar.");
R9.mecanica["j3.2"][4][8]=v("Metal com aresta recém-formada não pode cortar.",false,"Não tocar em arestas.");
R9.mecanica["j4.2"][4][5]=m("Válvula Presta tem perfil geralmente:","Estreito","Esférico","Triangular","Quadrado","Identificação, sem manipulação.");
