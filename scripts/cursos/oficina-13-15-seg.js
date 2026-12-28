/* Revisão 13–15: análise de desenhos e casos fictícios, sem operação de oficina. */
const SEG13="Somente papel e lápis ou simulação estática com responsável. Não operar, ajustar, montar, desmontar, cortar, furar, lixar, pintar, erguer, aquecer, abastecer ou testar ferramentas, veículos, motores, produtos químicos ou peças reais. Não observar demonstração perigosa.";
const m=(p,a,b,c,d,x)=>["mc",p,[a,b,c,d],0,x],v=(p,b,x)=>["vf",p,b,x];
const R13={marcenaria:{
"a1.1":["Desenho e inventário de peças","Vistas ortogonais, cotas, escalas e lista de componentes descrevem objetos imaginários. A disposição de figuras pode reduzir desperdício no modelo. Nenhum corte ou dimensionamento estrutural real.","Inventário em escala","Represente uma estante fictícia em três vistas; liste seis retângulos e calcule a largura externa em uma tabela.",{
3:m("Uma lista de peças no desenho inclui:","Identificação, quantidade e dimensões","Só nome e preço","Somente cor e massa","Apenas quantidade","Organização."),
4:m("Um arranjo de retângulos no papel ajuda a comparar:","Ocupação e sobras","Carga certificada","Desempenho de serra","Segurança da máquina","Geometria."),
5:v("A orientação dos veios pode influenciar a aparência e propriedades da madeira.",true,"Não há regra universal para todas as peças.")
}],
"a1.2":["Encaixes: geometria comparada","Juntas de topo, meia-madeira, cavilha, caixa e espiga, rabo de andorinha têm geometrias distintas. Resistência depende de materiais, esforços e projeto. Não construir juntas.","Mapa de encaixes","Represente cinco formas de junta por vistas simplificadas; marque áreas de contato e explique por que não há classificação universal de resistência.",{
0:m("Qual junta se caracteriza por encontro das extremidades?","Junta de topo","Meia-madeira","Rabo de andorinha","Caixa e espiga","Forma, não garantia estrutural."),
1:m("Em representação ideal de meia-madeira, duas reduções iguais somam:","Uma espessura","Duas espessuras","Três espessuras","Quatro espessuras","Geometria."),
2:m("Cavilha é um componente de forma geralmente:","Cilíndrica","Cônica sempre","Esférica","Cúbica","Só identificação."),
5:m("Um círculo de diâmetro 8 mm possui área aproximada de:","50,3 mm²","25,1 mm²","8 mm²","201 mm²","π×4²."),
6:v("A orientação das fibras não influencia nenhuma propriedade da madeira.",false,"Pode influenciar."),
7:m("Uma folga desenhada é:","Espaço entre superfícies","Massa de uma peça","Força de corte","Tempo de cura","Representação."),
8:m("Em um desenho, 1/3 de 24 mm equivale a:","8 mm","12 mm","6 mm","18 mm","24÷3."),
9:m("Qual fator determina a resistência real de uma junta?","Material, geometria e esforços","Somente aparência","Somente cor","Nome do encaixe","Requer projeto adequado.")
}],
"a1.3":["Fixações: formas e riscos","Pregos, parafusos e adesivos são categorias de união. Perfis, diâmetros e comprimentos são dados de identificação, não instruções de instalação. Adesivos e objetos cortantes podem causar lesões ou exposição; não manusear.","Comparação de fixações","Desenhe três perfis de união e anote termos de identificação, dimensões fictícias e riscos. Não coletar peças ou embalagens.",{
0:m("PVA é uma categoria de material usado como:","Adesivo","Abrasivo","Metal","Ferragem","Identificação."),
1:v("A orientação das fibras e geometria podem influenciar rachaduras.",true,"Conceito."),
3:m("Adesivos podem ter diferentes:","Formulações e propriedades","Apenas cores iguais","Diâmetros de rosca","Unidades de torque","Não manusear."),
4:v("Cola de contato é sempre segura em quarto fechado.",false,"Há riscos químicos."),
5:m("Diâmetro externo e diâmetro interno de rosca são:","Medidas distintas","Sempre iguais","Unidades de tempo","Tipos de cola","Geometria."),
6:m("Uma união por parafuso envolve:","Rosca e contato","Somente pintura","Somente temperatura","Ausência de força","Conceito."),
7:m("Qual união pode ser desmontável dependendo do projeto?","Parafusada","Fundida sempre","Adesiva permanente","Pregada sempre","Não desmontar."),
9:m("Duas placas fictícias de 18 mm têm espessura total de:","36 mm","18 mm","40 mm","24 mm","18+18.")
}],
"a1.4":["Banquinho: análise de vistas","Assento, pés, travessas e juntas são elementos conceituais. Um esboço com cotas não garante estabilidade ou resistência. Estudamos interferências, simetria e dimensões sem construir.","Vistas e diferenças","Represente um banco imaginário de 300 mm de altura, assento de 18 mm e quatro linhas verticais; compare cotas e indique limites do modelo.",{
0:m("No exercício, inicia-se com:","Esboço cotado","Corte na bancada","Colagem real","Teste de carga","Papel."),
2:v("A direção dos veios pode ser indicada no desenho.",true,"Legenda."),
3:m("Para comparar posições no papel, usamos:","Eixos e cotas","Furadeira real","Cavilhas","Cola","Geometria."),
4:m("Metade de um segmento de 40 mm:","20 mm","10 mm","30 mm","80 mm","40÷2."),
5:v("Diagonais de um retângulo têm sempre comprimentos diferentes.",false,"São iguais."),
7:m("Segurança de acabamento real depende de:","Produto, uso e avaliação","Só ausência de cheiro","Só cor","Só preço","Não manipular."),
8:m("Na escala 1:10, 300 mm aparecem como:","30 mm","3 mm","300 mm","3000 mm","Dividir por dez."),
9:m("Diferenças de altura nas linhas desenhadas indicam:","Possível incoerência geométrica","Certificação do banco","Maior resistência","Cor desigual","Não provar carga.")
}],
"a2.1":["Dobradiças e amplitude geométrica","Dobradiças são componentes que permitem movimento angular; modelos de caneco e abas têm formas e aplicações diferentes. Contornos e posicionamentos fictícios não são especificação de instalação.","Símbolos de articulação","Desenhe uma porta em duas posições e uma dobradiça esquemática, marque eixos, ângulos e distâncias.",{
1:m("Um círculo fictício de 35 mm tem raio de:","17,5 mm","35 mm","70 mm","12,5 mm","Diâmetro dividido por dois."),
2:m("Forstner é denominação de um tipo de:","Broca","Dobradiça","Corrediça","Lixa","Identificação."),
4:m("Uma dobradiça de abas é reconhecida por:","Placas articuladas","Duas rodas dentadas","Um cabo elétrico","Um cilindro sólido","Conceito."),
5:m("Quantidade de dobradiças reais depende de:","Porta e especificação","Apenas altura","Cor do móvel","Preço de uma peça","Avaliação profissional."),
6:m("Porta desenhada inclinada apresenta:","Desalinhamento","Certificação","Massa superior","Espessura menor obrigatória","Análise visual."),
7:v("Diâmetro de caneco universalmente garante compatibilidade.",false,"Há outras dimensões e modelos."),
9:m("Em figura de 70 cm, marcas a 10 cm das duas pontas ficam separadas por:","50 cm","60 cm","70 cm","90 cm","70−20.")
}],
"a2.2":["Corrediças: folgas e paralelismo","Corrediças orientam movimento; modelos telescópicos e ocultos diferem. Use apenas dimensões fictícias e compare paralelismo; instalação e carga real dependem do fabricante e projeto.","Gaveta em planta","Desenhe um vão fictício de 400 mm e duas faixas de 12,5 mm representando folgas; calcule 375 mm.",{
2:m("Duas folgas fictícias de 12,5 mm somam:","25 mm","12,5 mm","20 mm","50 mm","2×12,5."),
3:v("Duas retas paralelas no mesmo plano não se cruzam.",true,"Geometria."),
4:m("Um segmento de 450 mm em escala 1:10 mede:","45 mm","4,5 mm","450 mm","4500 mm","Divisão por dez."),
7:v("Desalinhamentos podem ser reconhecidos em vistas cotadas.",true,"Só papel."),
8:m("Repetir a altura das marcas no desenho é possível por:","Linha de referência","Furadeira real","Calço de madeira","Corrediça real","Representação."),
9:m("Se duas linhas laterais desenhadas convergem, há:","Falta de paralelismo","Garantia de carga","Folga uniforme","Alinhamento perfeito","Compare.")
}],
"a2.3":["Puxadores: padrões e coordenadas","Gabaritos representam repetição dimensional. Entrefuros é distância entre centros. Catálogos variam; não fabricar gabarito nem furar.","Coordenadas em papel","Desenhe retângulo de 400 mm em escala e dois centros separados por 128 mm, simetricamente; calcule as bordas.",{
1:m("Entrefuros é a distância entre:","Centros de furos","Bordas externas","Extremos do móvel","Quatro cantos","Nomenclatura."),
2:m("A diferença entre cotas 160 mm e 128 mm é:","32 mm","28 mm","48 mm","64 mm","160−128."),
3:v("Marcas à mesma altura no desenho podem ser comparadas por linha de referência.",true,"Representação."),
5:m("A vista de trás representa:","Face oposta à frente","Apenas a planta","Volume exato","Carga real","Vistas."),
6:m("Uma lasca no esquema representa:","Defeito visual","Certificação","Alinhamento perfeito","Carga segura","Não corrigir material real."),
7:v("Um gabarito pode ser representado inteiramente no papel.",true,"Sem fabricação."),
9:m("Centros a alturas diferentes indicam:","Desalinhamento","Igualdade de cota","Simetria garantida","Maior carga","Compare.")
}],
"a2.4":["Gaveta: vistas e dimensões","Gavetas possuem caixa, frente, fundo e guias. A representação de folgas permite calcular dimensões, não validar fabricação ou carga. Nenhum objeto será montado.","Dimensões internas e externas","Desenhe uma caixa fictícia de 475 mm por fora com laterais de 15 mm; calcule 445 mm internos e compare vistas.",{
0:m("A parte inferior de uma caixa é chamada:","Fundo","Frente falsa","Corrediça","Puxador","Identificação."),
5:m("Em escala 1:5, uma distância fictícia de 10 mm vira:","2 mm","5 mm","50 mm","10 mm","10÷5."),
6:v("Uma frente decorativa pode aparecer adicionalmente à caixa.",true,"Conceito."),
7:m("Cotas de folgas são indicadas por:","Linhas de dimensão","Ferramenta real","Uma cola","Pintura real","Representação."),
8:m("Diferença de 3 mm para 2 mm:","1 mm","5 mm","0,1 mm","2 mm","3−2."),
9:m("Se a caixa desenhada não está coerente, o correto é:","Rever as cotas","Ajustar trilho real","Montar para testar","Furar peça","Só lápis.")
}],
"a3.1":["Películas, abrasão e exposição","Massa preenche, seladora e verniz têm propriedades distintas. Abrasivos geram poeira e produtos de acabamento podem conter substâncias nocivas; ficha técnica e avaliação são exigidas. Não aplicar.","Corte esquemático de camadas","Desenhe substrato, camada de preenchimento e película; compare espessuras fictícias e registre riscos de exposição.",{
0:m("Abrasivo de maior número no mesmo sistema tende a ter:","Grão mais fino","Grão mais grosso","Maior massa sempre","Maior tensão","Classificação."),
1:m("Poeira em suspensão é risco de:","Exposição respiratória","Certificação","Ausência de atrito","Carga excessiva apenas","Não gerar pó."),
4:v("Uma película pode modificar textura e aparência.",true,"Depende do produto."),
5:m("A escolha de processo de acabamento real depende de:","Ficha técnica e avaliação","Um número universal","Cor do móvel","Preço da lixa","Não aplicar."),
7:m("Uma vista em corte mostra:","Espessuras relativas","Tempo de secagem real","Segurança comprovada","Temperatura real","Só representação."),
8:m("À base de água significa:","Formulação com água","Ausência de risco","Água potável","Nenhuma substância adicional","Não manusear."),
9:m("Partículas na superfície podem produzir:","Defeitos visuais","Resistência garantida","Carga certificada","Maior precisão sempre","Conceito.")
}],
"a3.2":["Cor, pigmentos e absorção","Pigmentos e corantes alteram aspecto; madeira tem variações de porosidade. Produtos reais podem exigir proteção e ventilação, não serão manuseados. Compare cores e textura no papel.","Amostras fictícias","Faça quatro quadros a lápis com padrões de absorção imaginários; escreva variáveis que poderiam explicar diferenças.",{
1:v("Comparar padrões fictícios ajuda a registrar variações de aparência.",true,"Só papel."),
3:m("Variações de cor dependem de:","Material e formulação","Idade do papel apenas","Nome do aluno","Marca de lápis apenas","Conceito."),
4:m("Uma legenda de tonalidade comunica:","Aspecto visual","Segurança química","Resistência real","Carga de uso","Representação."),
5:v("Todo corante sozinho oferece proteção integral.",false,"Produtos variam."),
6:m("Tom mais escuro no desenho pode ser representado por:","Traços a lápis","Produto real","Solvente","Máquina ligada","Só papel."),
9:m("Quatro amostras desenhadas com padrões iguais exemplificam:","Padronização visual","Resistência comprovada","Segurança química","Cura real","Comparação.")
}],
"a3.3":["Óleo e cera: função e prevenção","Óleos e ceras variam quanto a penetração, película e finalidade. Alguns óleos secativos podem provocar autoaquecimento de tecidos contaminados. Não misturar, aquecer, aplicar, descartar ou manipular produtos; adultos devem seguir ficha de segurança e regras locais.","Mapa de riscos químicos","Crie tabela fictícia com óleo, cera e produto desconhecido, finalidade genérica e prevenção. Marque autoaquecimento como perigo e explique não tocar.",{
1:m("Cera pode alterar:","Aparência superficial","Diâmetro sempre","Tipo de rosca","Potência elétrica","Depende do produto."),
2:m("Para contato alimentar real, é preciso:","Produto autorizado para o uso","Qualquer óleo natural","Qualquer cera","Qualquer verniz","Consultar especificação."),
4:m("Ao encontrar pano contaminado suspeito, aluno deve:","Afastar-se e avisar","Manipular o pano","Aquecer","Misturar com outro produto","Não intervir."),
5:v("Manutenção real depende da formulação e especificações.",true,"Não aplicar."),
6:m("Tempo de secagem real depende de:","Produto e condições","Regra universal","Cor do recipiente","Tamanho do caderno","Consultar ficha."),
7:m("A mistura de substâncias sem avaliação pode gerar:","Riscos adicionais","Segurança absoluta","Água potável","Ausência de calor","Não misturar."),
8:m("Qual atividade é permitida nesta aula?","Tabela no papel","Aquecer cera","Misturar produtos","Aplicar óleo","Conceitual."),
9:m("A resistência à umidade depende de:","Produto e finalidade","Brilho isolado","Nome da madeira","Cor do papel","Não aplicar.")
}],
"a3.4":["Ficha de acabamento fictício","Uso, condições, compatibilidade, aparência e manutenção são aspectos para especificar acabamento. Produtos e processos reais exigem avaliação; não tratar superfícies, testar ou manipular substâncias.","Ficha de comparação","Compare três acabamentos fictícios por finalidade, aspecto e fontes que um profissional consultaria. Registre duas limitações.",{
1:m("Acabamento para exterior exige verificar:","Especificação para exposição","Preço sozinho","Cor isolada","Idade do aluno","Não aplicar."),
2:v("Condição da superfície pode influenciar resultado do acabamento.",true,"Só conceito."),
3:m("Um defeito visual pode ser descrito em:","Ficha com desenho","Teste real com solvente","Amostra lixada","Máquina","Sem prática."),
4:m("Intervalos de aplicação variam conforme:","Fabricante e condição","Regra universal","Cor do lápis","Dia da semana","Consultar referência."),
5:v("Produto que não concluiu a cura pode ser considerado seguro para todo uso.",false,"Avaliação necessária."),
7:m("Escorrido identificado no desenho deve ser:","Anotado","Lixado fisicamente","Aquecido","Repintado de verdade","Somente anotação."),
8:m("Umidade pode causar:","Variação dimensional","Segurança universal","Ausência de defeitos","Cura instantânea","Conceito."),
9:m("Produto para local úmido exige compatibilidade com:","Material e condições","Somente nome da madeira","Cor clara","Preço alto","Não prescrever combinação.")
}]
},
mecanica:{
"a1.1":["Paquímetro: leitura de escalas","Paquímetro representa dimensões externas, internas e profundidade. Nônio e escala principal permitem leitura; tolerância define intervalo. Use somente escala desenhada e valores fictícios.","Leituras em ficha","Crie tabela de cinco leituras fictícias e compare com 25,00 ±0,05 mm. Não manipular paquímetro ou peça real.",{
4:v("Verificar o zero de um instrumento é parte de avaliar a validade da leitura.",true,"Conceito metrológico."),
6:m("Comprimento de 3/4 de polegada equivale a:","19,05 mm","7,5 mm","25,4 mm","12,7 mm","25,4×0,75. Não confundir com bitola nominal de tubo."),
7:v("A força aplicada ao instrumento nunca influencia uma leitura.",false,"Pode deformar ou introduzir erro."),
8:m("Leituras fictícias em posições diferentes podem indicar:","Variação geométrica","Segurança certificada","Temperatura sempre igual","Massa exata","Não medir objeto real.")
}],
"a1.2":["Roscas: nomenclatura e resistência nominal","Diâmetro e passo são dados de rosca; classe de propriedade expressa valores nominais em normas aplicáveis. Não escolher fixadores para uso real, apertar nem desmontar.","Roscas no papel","Desenhe duas hélices com passos fictícios de 1,0 e 1,25 mm; calcule avanço geométrico e compare símbolos de classe.",{
2:m("No exemplo M8 × 1,25, o segundo valor indica:","Passo de 1,25 mm","Diâmetro de 1,25 mm","Torque de 1,25 N·m","Massa de 1,25 kg","Nomenclatura."),
3:v("Roscas direita e esquerda diferem em orientação geométrica.",true,"Formas espelhadas."),
4:m("Pente de rosca é instrumento associado à identificação de:","Passo","Temperatura","Corrente elétrica","Massa","Só conceito."),
5:m("Medida entre faces de cabeça e diâmetro de rosca são:","Dimensões distintas","Sempre iguais","Unidades de torque","Nomes de liga","Geometria."),
6:m("Classe 8.8 indica resistência nominal à tração de:","800 MPa","80 MPa","880 MPa","8 MPa","Codificação; não autoriza seleção real."),
7:m("Segundo 8 na classe 8.8 indica razão nominal de escoamento:","0,8","0,08","8","0,88","0,8×800=640 MPa nominal."),
8:v("Roscas M8 × 1,0 e M8 × 1,25 têm o mesmo passo.",false,"Os passos diferem.")
}],
"a1.3":["Momento de força: modelos","Torque tem unidade N·m; para força perpendicular, M=F×d. Ângulo, atrito, materiais e especificações importam em sistemas reais. Não aplicar força ou testar aperto.","Momentos vetoriais","Desenhe três braços fictícios com forças perpendiculares e compare momentos. Assinale por que valores não são especificações.",{
0:m("Para força perpendicular ao braço, módulo do torque é:","Força × distância","Força ÷ massa","Distância ÷ força","Massa × tempo","Modelo."),
2:m("Seis faces iguais formam um perfil:","Hexagonal","Quadrado","Pentagonal","Octogonal","Geometria."),
3:v("Uma chave qualquer é compatível com todo perfil.",false,"Depende de geometria."),
5:m("Se ângulo entre força e braço muda, pode mudar:","Momento","Unidade de massa","Comprimento da régua","Cor do vetor","Conceito."),
6:m("Torquímetro é associado à grandeza:","Torque","Massa","Corrente elétrica","Temperatura","Sem utilizar."),
8:m("Fixação real de roda deve ser tratada por:","Profissional conforme fabricante","Aluno com conta fictícia","Teste por força manual","Aperto máximo","Não intervir."),
9:m("Modelo fictício: M=40 N·m, braço perpendicular 0,25 m. Força:","160 N","10 N","40 N","80 N","40÷0,25.")
}],
"a1.4":["Relato de condição: caso fictício","Laudo escolar fictício registra observações, medidas e limites. Não diagnostica nem valida componente real. Qualquer dano de bicicleta ou máquina é encaminhado a profissional.","Relato fictício","Crie ficha de três componentes imaginários, cotas e desvios; marque uma rachadura como não usar e encaminhar.",{
0:m("Ao notar máquina real com defeito, estudante deve:","Afastar-se e avisar","Tirar da tomada","Desmontar a carcaça","Testar novamente","Não manipular."),
1:m("Uma ficha escolar de caso fictício contém:","Observação, dado e limite","Somente preço","Só marca da ferramenta","Apenas nome","Documentação."),
2:v("Uma peça com rosca danificada tem segurança garantida.",false,"Avaliação necessária."),
3:m("Medida fictícia de 12,9 mm basta para identificar rosca real?","Não","Sim, sempre","Sim, se nova","Sim, se brilhante","Outros dados necessários."),
4:m("Passo de 1,75 mm por si permite identificar univocamente toda rosca?","Não","Sim, sempre","Sim, se métrica","Sim, se escura","Diâmetro e perfil também importam."),
5:m("Um requisito real de torque é referência para:","Profissional e fabricante","Teste escolar","Aperto por tentativa","Aperto máximo","Não operar."),
6:v("Desgaste de elemento de retenção pode comprometer sua função.",true,"Avaliação profissional."),
7:m("Modelo fictício: M=5 N·m, braço perpendicular 0,1 m. Força:","50 N","0,5 N","5 N","100 N","5÷0,1."),
8:m("Rachadura observada em bicicleta:","Não usar; avisar adulto","Testar na rua","Apertar guidão","Pintar a rachadura","Avaliação profissional.")
}],
"a2.1":["Traçagem: coordenadas e referências","Traçagem é transferência de referências dimensionais; estudamos retas paralelas, perpendiculares, centros e coordenadas. Riscadores, punções e produtos podem ferir; não usar.","Plano de coordenadas","Desenhe retângulo fictício e marque centros em (20,15), (25,25) e outras coordenadas cotadas.",{
0:m("Referência no papel pode ser indicada por:","Linha de eixo","Tinta industrial","Ponta de punção","Peça metálica","Só lápis."),
1:m("Riscador é associado a:","Marcação de superfície","Medição de torque","Pintura de motor","Medição elétrica","Não manipular."),
2:m("Centro de círculo é ponto:","Equidistante da circunferência","Em qualquer borda","Fora da figura sempre","Sem relação geométrica","Definição."),
3:v("Ponto de interseção pode definir coordenada no desenho.",true,"Geometria."),
4:m("Duas retas à mesma distância de referência são:","Paralelas quando coplanares","Sempre perpendiculares","Sempre curvas","Coincidentes sempre","Condição geométrica."),
6:v("Uma ponta rígida pode causar perfuração.",true,"Não tocar."),
7:m("Em um plano cartesiano, (20,15) indica:","20 no eixo x, 15 no y","15 no x, 20 no y","Área de 35","Raio de 35","Coordenadas."),
8:m("Circunferência é conjunto de pontos:","À mesma distância do centro","Com áreas iguais","Sobre uma reta","Sem distância definida","Geometria.")
}],
"a2.2":["Abrasão, corte e rugosidade","Lâminas e abrasivos têm geometrias e texturas, mas seleção, velocidade e operação dependem de avaliação. Riscos incluem arestas, fragmentos, calor e poeira. Não cortar ou limar.","Contar marcas e comparar texturas","Desenhe duas bordas fictícias com 18 e 32 marcas e três superfícies de rugosidade distinta. Calcule diferenças sem selecionar acessórios.",{
0:m("Arco de serra é associado à função de:","Corte","Medição de massa","Pintura","Frenagem","Não utilizar."),
1:m("Uma escala de 32 marcas por polegada mede:","Densidade linear de marcas","Massa da lâmina","Torque nominal","Temperatura","Representação."),
2:m("Em uma figura, 18 marcas e 32 marcas diferem por:","14","16","12","50","32−18."),
4:m("Abrasão é associada à:","Remoção superficial","Criação de energia","Ausência de atrito","Aumento obrigatório de massa","Conceito."),
6:m("Velocidade de operação real depende de:","Projeto e avaliação","Um ritmo universal","Idade do aluno","Nome da peça","Não operar."),
7:v("Resíduo de abrasão elimina todos os riscos.",false,"Há riscos de poeira e fragmentos."),
8:m("Uma face plana em desenho pode ser representada por:","Plano","Hélice","Esfera","Curva fechada","Geometria."),
9:m("Modelo de 24 marcas em 25,4 mm: em 6 mm há aproximadamente:","5,7 marcas","2,4 marcas","24 marcas","12 marcas","24×6÷25,4.")
}],
"a2.3":["Roscas internas: geometria","Macho, desandador e rosca interna são nomes de ferramentas e formas. Perfis helicoidais variam; não selecionar brocas, cortar roscas, aplicar óleo ou testar peças.","Comparação de perfis roscados","Desenhe perfis e eixos fictícios, calcule avanço pela multiplicação de passo e número de voltas no modelo, sem fabricar.",{
1:m("Desandador é nome de componente associado a:","Ferramenta de roscar","Medidor elétrico","Pincel","Polia","Identificação."),
2:m("No modelo M8 × 1,25, o passo é:","1,25 mm","8 mm","6,8 mm","5 mm","Segundo valor."),
3:m("No modelo de passo 1 mm, avanço geométrico em 4 voltas:","4 mm","1 mm","6 mm","0,25 mm","1×4."),
4:v("Um perfil helicoidal pode ser descrito por diâmetro, passo e orientação.",true,"Geometria."),
5:m("Rosca interna é representada na:","Superfície interna","Face externa sempre","Pintura","Legenda sem forma","Representação."),
6:m("Ferramenta de aço duro pode ser:","Frágil em certas solicitações","Inquebrável","Mole sempre","Sem risco","Não testar."),
7:v("Produtos de corte podem oferecer riscos de exposição.",true,"Não manusear."),
8:m("Dois eixos coincidentes são:","Coaxiais","Perpendiculares","Paralelos afastados","Desalinhados","Geometria."),
9:m("Passo fictício de 1,5 mm por 10 voltas indica avanço ideal de:","15 mm","10 mm","1,5 mm","8,5 mm","1,5×10.")
}],
"a2.4":["Peça desenhada: tolerâncias","Tolerâncias são intervalos de aceitação definidos para dimensões. Comparações de valores fictícios não autorizam fabricação, retrabalho ou uso real. Documente desvios.","Tabela de tolerâncias","Para cinco cotas fictícias, calcule limites e classifique leituras. Desenhe uma figura com desvio assinalado.",{
0:m("Ordem da atividade escolar:","Ler, calcular, registrar","Cortar, furar, roscar","Limar, montar, testar","Apertar, medir, desmontar","Papel."),
1:m("Intervalo de 6,0 ±0,1 mm tem limite inferior:","5,9 mm","6,1 mm","5,0 mm","6,0 mm","6−0,1."),
2:v("Uma ficha pode registrar valor nominal e valor observado fictício.",true,"Documentação."),
5:m("Raio de 5 mm corresponde a diâmetro de:","10 mm","5 mm","2,5 mm","15 mm","2×5."),
6:v("Arestas irregulares podem oferecer risco de ferimento.",true,"Não tocar."),
7:m("Anomalia de rosca real deve ser:","Encaminhada a profissional","Corrigida por estudante","Testada com força","Apertada ao máximo","Não intervir."),
8:m("Desvio de 1 mm deve ser registrado com:","Cota, valor e incerteza pertinente","Cor da ferramenta","Conclusão de segurança","Teste físico","Comparação."),
9:m("Estudar ajustagem em papel permite praticar:","Medidas e tolerâncias","Operação certificada","Usinagem profissional","Teste de máquina","Conceito.")
}],
"a3.1":["Motor de quatro tempos: ciclo idealizado","Admissão, compressão, expansão e escape descrevem etapas do motor. Existem arquiteturas diferentes. Combustíveis, gases, calor, rotação e energia apresentam riscos graves; não ligar motores.","Ciclo em quatro quadros","Desenhe quatro esquemas fictícios de pistão com setas indicando movimento e nome de fase, sem combustível ou demonstração.",{
7:m("Sistemas de lubrificação em motores de dois tempos:","Variam por projeto","São sempre mistura manual","Não existem","São sempre iguais aos de quatro tempos","Consultar fabricante para uso real."),
8:v("Todo motor diesel usa vela de ignição para produzir faísca.",false,"Ignição por compressão; pode haver velas aquecedoras."),
9:m("Gases de escape podem conter:","Monóxido de carbono","Somente oxigênio","Água potável apenas","Somente nitrogênio","Risco grave; não ligar.")
}],
"a3.2":["Partes do motor: esquema e volume","Cilindro, pistão, biela, virabrequim, válvulas e cabeçote são componentes. Cilindrada é volume deslocado; arquitetura e lubrificação variam. Não abrir motores.","Cilindrada no papel","Desenhe cilindro fictício de 50 mm de diâmetro e 50 mm de curso; calcule volume e converta em cm³.",{
2:m("Em muitos motores, válvulas podem estar no:","Cabeçote","Pneu","Freio","Guidão","Arquiteturas variam."),
3:m("Em muitos sistemas de cárter úmido, óleo fica no:","Cárter","Pneu","Escapamento","Cabeçote exclusivamente","Não manipular óleo."),
5:m("Anéis de pistão podem contribuir para:","Vedação e controle de óleo","Pintura do motor","Medição elétrica","Sistema de freio","Conceito."),
6:m("Volante armazena energia na forma:","Cinética de rotação","Química da tinta","Potencial elétrica somente","Massa nova","Conceito.")
}],
"a3.3":["Lubrificantes e resíduos","Óleo tem funções de lubrificação, remoção de calor e transporte de contaminantes. Classes de viscosidade e manutenção dependem de fabricante. Óleo usado requer coleta apropriada. Não medir nível, trocar óleo ou misturar combustível.","Ficha ambiental fictícia","Compare rótulos fictícios por viscosidade nominal e finalidade; indique coletor autorizado como encaminhamento de resíduo, sem abrir embalagem.",{
3:v("A leitura de nível real depende do projeto e das instruções do fabricante.",true,"Não realizar."),
4:m("Óleo quente pode causar:","Queimadura","Aumento garantido de segurança","Água pura","Eliminação de todo risco","Não tocar."),
5:m("Filtro de óleo é associado a:","Retenção de contaminantes","Geração de combustível","Produção de massa","Tinta de acabamento","Conceito."),
6:v("Quantidade de lubrificante fora da especificação pode causar problema.",true,"Avaliação profissional."),
7:m("Óleo usado deve ser encaminhado por adulto a:","Coleta autorizada","Ralo","Solo","Água","Não manipular."),
8:m("Em uma proporção matemática fictícia 40:1, 5.000 unidades correspondem a:","125 unidades","40 unidades","500 unidades","200 unidades","5.000÷40; não é receita de combustível."),
9:m("Aspecto anormal de óleo relatado:","Interromper uso e avisar","Tentar ligar motor","Adicionar produto","Abrir motor","Não diagnosticar pela cor isolada.")
}],
"a3.4":["Cortador motorizado: prevenção","Máquinas com lâmina e motor apresentam risco de corte grave, projeções, calor, gases, combustível e partida inesperada. Nem a retirada de um componente nem EPI isolado garantem segurança. Não abrir, reparar ou ligar.","Mapa de riscos fictício","Desenhe silhueta genérica de máquina com motor e lâmina, marque regiões de perigo e elabore ficha hipotética de defeito com encaminhamento profissional.",{
0:m("Diante de máquina avariada, aluno deve:","Afastar-se e avisar","Retirar cabo","Abrir a tampa","Testar a partida","Não tocar."),
1:m("Vela de ignição é componente associado a:","Motor de ignição por centelha","Freio de bicicleta","Medidor de massa","Pintura","Identificação."),
2:v("Uma única aparência de componente não confirma diagnóstico.",true,"Muitas causas possíveis."),
3:m("Filtro de ar tem finalidade de:","Reter partículas","Gerar combustível","Criar energia","Produzir óleo","Conceito."),
4:m("Combustível é material com risco de:","Incêndio e exposição","Segurança absoluta","Ausência de vapor","Resfriamento garantido","Não tocar."),
5:v("Lâmina e partes móveis podem causar lesão grave.",true,"Não operar."),
6:m("Lâmina real deve ser avaliada por:","Profissional competente","Estudante","Colega","Vizinho sem formação","Não afiar ou montar."),
7:m("Falha de partida de motor deve ser:","Comunicada a profissional","Testada por aluno","Investigada com faísca","Testada com combustível","Não ligar."),
8:m("Ficha fictícia registra:","Sintoma relatado e encaminhamento","Peça trocada pelo aluno","Teste de corte real","Resultado de partida","Só papel."),
9:m("Uma proteção removida deve levar o estudante a:","Manter distância e avisar","Tentar ligar","Montar a lâmina","Fazer teste rápido","Não intervir.")
}]
}};
const P13={marcenaria:{
5:["Moldura em desenho","Comparar vistas e formas de junta.","Desenhe retângulo em escala; represente quatro cantos; registre cotas fictícias.","Calcule a área interna da moldura imaginária."],
6:["Caixa imaginária com tampa","Estudar dimensões e representação.","Desenhe frente, planta e lateral; represente tampa e fundo; compare folgas fictícias.","Explique por que desenho não certifica resistência."],
11:["Gaveteiro em papel","Modelar vistas e intervalos dimensionais.","Esboce gaveteiro; calcule larguras fictícias; marque eixos e cotas.","Compare duas alternativas de distribuição."],
15:["Ficha de acabamento","Comparar materiais e riscos sem contato.","Desenhe três amostras imaginárias; anote finalidade e limitações; identifique referências.","Explique por que contato alimentar requer produto apropriado."]
},mecanica:{
5:["Catálogo ilustrado de fixações","Classificar perfis e nomenclatura.","Desenhe cinco formas; associe códigos fictícios; compare passos.","Explique por que a identificação não comprova compatibilidade."],
6:["Suporte de bicicleta imaginário","Analisar riscos e representação sem instalação.","Desenhe parede fictícia e bicicleta em vistas; marque instalações ocultas como risco; registre limitações.","Explique por que nenhuma prova de carga é parte do estudo."],
11:["Morsa em diagrama","Representar fixação conceitual e tolerâncias.","Desenhe dois mordentes e zona de perigo; cote uma abertura fictícia; compare posições.","Descreva riscos sem ensaiar aperto."],
15:["Diário de motor fictício","Registrar dados e encaminhamentos.","Represente componentes em esquema; descreva três sintomas hipotéticos; indique avaliação profissional.","Explique por que não se deve ligar motor em ambiente fechado."]
}};
// Precisões adicionais dos itens preservados; não transformar conceitos em procedimentos.
R13.marcenaria["a1.2"][4][3]=v("Caixa e espiga é uma geometria encontrada em mobiliário tradicional.",true,"A resistência depende de projeto.");
R13.marcenaria["a1.2"][4][4]=m("A junta em cauda de trapézio é conhecida como:","Rabo de andorinha","Junta de topo","Meia-madeira","Cavilha","Identificação.");
R13.marcenaria["a1.4"][4][1]=m("Travessa é um elemento que pode contribuir para:","Rigidez do conjunto","Cor da madeira","Peso nulo","Certificação automática","Depende de projeto.");
R13.marcenaria["a2.3"][4][0]=m("Gabarito de desenho é utilizado para:","Repetir referências","Garantir resistência","Certificar material","Testar carga","A precisão requer conferência.");
R13.marcenaria["a2.4"][4][2]=v("O fundo pode contribuir para a rigidez de uma caixa.",true,"Depende de geometria e ligação.");
R13.marcenaria["a3.1"][4][2]=m("Massa de madeira é associada a:","Preenchimento","Medição de força","Geração de calor","Rotação","Não manusear.");
R13.marcenaria["a3.2"][4][7]=m("Pigmentos são associados à:","Cor","Torque","Pressão","Frequência","Conceito.");
R13.marcenaria["a3.2"][4][8]=m("Diferenças de porosidade podem causar:","Absorção desigual","Segurança comprovada","Cura instantânea","Massa igual sempre","Conceito.");
R13.marcenaria["a3.3"][4][0]=m("Alguns acabamentos a óleo podem:","Penetrar na madeira","Impedir todo incêndio","Ser sempre comestíveis","Ter composição universal","Produto e condição variam.");
R13.marcenaria["a3.4"][4][6]=m("Ficha de referência pode incluir:","Limitações e conservação","Só preço","Somente cor","Só a foto","Sem prescrição prática.");
R13.mecanica["a1.2"][4][1]=m("Passo de uma rosca é a distância axial entre:","Filetes sucessivos","Cabeça e ponta","Duas porcas quaisquer","Dois eixos separados","Geometria.");
R13.mecanica["a1.2"][4][9]=m("Modelo de hélice: passo 1,5 mm, avanço fictício 15 mm. Quantas voltas?","10","15","1,5","22","15÷1,5.");
R13.mecanica["a1.3"][4][4]=m("Força perpendicular de 100 N a 0,3 m, no modelo, produz:","30 N·m","300 N·m","3 N·m","0,3 N·m","100×0,3.");
R13.mecanica["a1.4"][4][9]=m("Por que registrar caso fictício?","Rastreabilidade e comunicação","Certificação real","Autorização de operação","Garantia de reparo","Documentação.");
R13.mecanica["a2.1"][4][5]=m("Em um gráfico, origem é:","Ponto de referência","Peso de componente","Força máxima","Temperatura de corte","Geometria.");
R13.mecanica["a2.1"][4][9]=m("Centro de quadrado fictício de lado 50 mm fica a:","25 mm das bordas","50 mm","10 mm","20 mm","Metade.");
R13.mecanica["a2.2"][4][3]=v("Uma espiga de lima sem proteção pode ferir.",true,"Não tocar.");
R13.mecanica["a3.2"][4][7]=v("Junta de cabeçote tem função de vedação.",true,"Arquitetura varia; não diagnosticar falhas.");
R13.mecanica["a3.3"][4][8]=m("Em gráfico fictício, uma unidade de largura representa 36 unidades. 3.600 unidades correspondem a:","100 unidades","36 unidades","360 unidades","200 unidades","3.600÷36; escala de desenho, não mistura.");
