/** Desenho avançado: material original, apenas representações fictícias, não projeto executivo. */
const Q=(q,a,b,c,d,e)=>["mc",q,[a,b,c,d],0,e];
const N=(q,a,e,u)=>["num",q,String(a),e,u];
const V=(q,a,e)=>["vf",q,a,e];
const SVG=(label,body)=>'<svg viewBox="0 0 320 180" role="img" aria-label="'+label+'" style="width:100%;max-width:400px;height:auto;display:block;margin:4px auto;color:inherit;font:12px system-ui,sans-serif"><g stroke="currentColor" stroke-width="1.6" fill="none">'+body+'</g></svg>';
const txt=(x,y,t)=>'<text x="'+x+'" y="'+y+'" fill="currentColor" stroke="none" text-anchor="middle">'+t+'</text>';
const figs={
 conjunto:SVG("Conjunto didático: base retangular, bloco e círculo; balões 1, 2 e 3 identificam elementos distintos.", '<rect x="55" y="126" width="200" height="22"/><rect x="104" y="57" width="100" height="69"/><circle cx="154" cy="91" r="26"/><circle cx="154" cy="91" r="13"/><circle cx="35" cy="135" r="11"/><path d="M46 135H55"/><circle cx="76" cy="31" r="11"/><path d="M87 37L104 57"/><circle cx="258" cy="57" r="11"/><path d="M247 62L180 79"/>'+txt(35,139,"1")+txt(76,35,"2")+txt(258,61,"3")+txt(160,167,"Modelo gráfico · sem uso mecânico")),
 vistas:SVG("Primeiro diedro didático: vista frontal acima, vista superior abaixo, lateral direita à esquerda; bloco fictício com furo.", '<rect x="125" y="27" width="100" height="64"/><circle cx="175" cy="59" r="19"/><path stroke-dasharray="5 3" d="M175 22V96M119 59H231"/><rect x="45" y="27" width="64" height="64"/><path stroke-dasharray="5 3" d="M45 40H109M45 78H109"/><rect x="125" y="109" width="100" height="64"/><path stroke-dasharray="5 3" d="M156 109V173M194 109V173"/>'+txt(77,17,"Lateral direita")+txt(175,17,"Frontal")+txt(262,144,"Superior")),
 tolerancia:SVG("Faixa fictícia: nominal 20 milímetros, desvios menos 0,10 e mais 0,20, intervalo 19,90 a 20,20.", '<path d="M26 80H294M60 60V100M127 50V110M261 60V100"/><path d="M60 80H261" stroke="#0284c7" stroke-width="6"/>'+txt(60,119,"19,90")+txt(127,119,"20,00")+txt(261,119,"20,20")+txt(160,38,"Intervalo fictício (mm)")+txt(160,149,"−0,10 / +0,20")),
 posicao:SVG("Zona circular fictícia com centro ideal e ponto deslocado; distância radial não é diâmetro.", '<circle cx="160" cy="85" r="55"/><path stroke-dasharray="5 3" d="M100 85H220M160 25V145"/><circle cx="160" cy="85" r="3" fill="currentColor"/><circle cx="188" cy="56" r="4" fill="#0284c7"/><path d="M160 85L188 56" stroke="#0284c7" stroke-width="2"/>'+txt(160,17,"Zona de posição simulada")+txt(218,43,"ponto")+txt(160,164,"Raio = diâmetro ÷ 2")),
 planta:SVG("Planta fictícia de dois ambientes, abertura e contornos de móveis; não é projeto de construção.", '<rect x="45" y="22" width="230" height="125" stroke-width="4"/><path d="M160 22V73M160 106V147" stroke-width="4"/><path d="M160 73H193M160 106A33 33 0 0 0 193 73" stroke-width="1"/><rect x="61" y="40" width="62" height="28"/><rect x="200" y="40" width="58" height="40"/>'+txt(102,118,"Ambiente A")+txt(221,118,"Ambiente B")+txt(160,170,"Representação fictícia")),
 corte:SVG("Corte vertical didático: base, lados, teto e indicação de altura genérica.", '<path stroke-width="3" d="M65 142V45H255V142M45 142H275"/><path d="M42 45V142M34 45H52M34 142H52"/>'+txt(42,34,"altura")+txt(160,34,"Corte vertical")+txt(160,157,"Nível de piso fictício")),
 pontos:SVG("Mapa conceitual com três marcadores L, S e P, sem linhas de circuito, conectividade ou instalação elétrica.", '<rect x="52" y="28" width="216" height="112"/><circle cx="160" cy="80" r="15"/><rect x="65" y="107" width="27" height="20"/><rect x="229" y="42" width="24" height="20"/>'+txt(160,84,"L")+txt(78,121,"S")+txt(241,56,"P")+txt(160,159,"Legenda fictícia · sem ligação")),
 cad:SVG("Esboço bidimensional de retângulo com 40 e 25 milímetros, bloco tridimensional correspondente.", '<rect x="25" y="43" width="100" height="63"/><path d="M25 119H125M25 114V124M125 114V124"/><path d="M16 43V106M11 43H21M11 106H21"/><path d="M205 57L264 30L295 57L236 85ZM205 57V107L236 135V85M236 135L295 107V57"/>'+txt(75,135,"40 mm")+txt(35,34,"25 mm")+txt(249,153,"Sólido didático")+txt(75,20,"Esboço 2D"))
};
const L=(id,t,ideia,q,txt,boss=false,fig=null)=>({id,t,ideia,q,boss,...(fig?{fig}:{}),m:{t:"Desenho em papel",txt,mat:"Papel A4 ou quadriculado, lápis e régua comum (CAD opcional com os pais)",seg:"Somente representação escolar fictícia. Não fabricar, montar, energizar, instalar ou usar como projeto executivo. Nenhuma ferramenta elétrica."}});
const U=(n,t,cor,ins,licoes)=>({n,t,cor,ins:{id:"s"+n,t:ins},licoes});
const u1=U(1,"Desenho de conjunto","#1e3a8a","Projetista de Conjuntos",[
L("s1.1","Conjunto, detalhes e projeções","Um desenho de conjunto explica como elementos se relacionam; um detalhe descreve um elemento individual. Vistas ortogonais mostram formas em direções distintas. No primeiro diedro, a vista superior fica abaixo da frontal; a lateral direita, à esquerda. Identifique o método de projeção e não misture convenções. As formas são fictícias.",[
Q("O desenho que mostra relação entre vários elementos é chamado:","conjunto","detalhe de item isolado","tabela de rugosidade","certificado de calibração","Conjunto representa elementos relacionados."),
Q("O desenho com dimensões específicas de uma peça individual é:","detalhe","mapa de pessoal","vista geral sem objeto","lista de compras da oficina","Detalhe descreve um componente."),
Q("No primeiro diedro, a vista superior fica:","abaixo da frontal","acima da frontal","à direita da lateral direita","sempre sobre a legenda","No primeiro diedro a superior fica abaixo."),
Q("No primeiro diedro, a vista lateral direita fica:","à esquerda da frontal","à direita da frontal","acima da vista superior","no mesmo local do título","O método de projeção define a posição."),
N("Modelo retangular: largura 60 mm em escala 1:2. Largura no papel?",30,"60÷2=30 mm.","mm"),
N("Modelo: 25 mm no papel em escala 2:1. Medida real fictícia?","12,5","25÷2=12,5 mm.","mm"),
Q("Qual campo informa como relacionar vistas ortogonais?","método de projeção","cor do papel","nome da fonte de texto","massa da prancheta","Identificar o método evita leitura equivocada."),
V("O conjunto e o detalhe podem ter escalas distintas, claramente identificadas.",true,"A escala de cada representação precisa estar clara."),
Q("Qual vista costuma mostrar uma dimensão vertical de altura?","frontal","superior por si só","planta horizontal sem corte","tabela de materiais","A frontal projeta altura."),
V("Uma vista isolada sempre determina toda a geometria sem ambiguidade.",false,"Vistas adicionais ou cortes podem ser necessários.")
],"Desenhe três formas geométricas em conjunto e uma em detalhe; trace frontal e superior segundo primeiro diedro, sem fabricação.",false,figs.vistas),
L("s1.2","Lista de peças, balões e revisões","Balões associam itens da representação à lista de componentes. A lista didática inclui número de item, descrição e quantidade. Desenho e lista devem concordar e revisões precisam ser rastreáveis. Dados adicionais dependem do sistema de documentação.",[
Q("O balão numerado no conjunto liga uma forma à:","lista de itens","tabela de cores da impressora","altura da folha","marca da régua","O identificador remete ao item correspondente."),
N("Lista didática: item 1 quantidade 2, item 2 quantidade 4, item 3 quantidade 1. Total de componentes?",7,"2+4+1=7.","un"),
Q("Item 2 aparece duas vezes com o mesmo número. A quantidade na lista deve refletir:","duas ocorrências","duas descrições aleatórias","uma revisão sem quantidade","nenhuma relação com o desenho","Quantidade e representação devem coincidir."),
Q("Qual dado distingue documentos de revisões diferentes?","identificador de revisão","cor natural da peça","nome informal do desenhista","apenas o tamanho da folha","A revisão identifica a edição."),
V("O número de item pode ser repetido em ocorrências do mesmo componente.",true,"A mesma referência identifica itens iguais."),
N("Conjunto fictício: 3 conjuntos, cada um usa 4 cartões. Total?",12,"3×4=12.","un"),
Q("A lista de peças deve identificar material se ele for requisito?","sim, conforme documentação","não, em nenhuma situação","somente quando tiver cor vermelha","só se o custo for alto","Requisitos dependem do projeto."),
Q("Balão 4 no desenho e nenhuma linha 4 na lista. A ação correta é:","verificar inconsistência","inventar preço para completar","remover revisão antiga sem registro","assumir item invisível automaticamente","Documentos inconsistentes precisam ser conferidos."),
V("O histórico de revisão permite conhecer alterações entre versões.",true,"Preserva rastreabilidade."),
Q("Desenho revisão B, lista revisão A sem validação. Primeiro:","conferir compatibilidade","prosseguir sem verificar","atribuir cor igual aos arquivos","somar quantidades de toda versão","Evite misturar versões sem conferência.")
],"Crie três peças fictícias de papel em um desenho, atribua balões 1–3 e monte lista de nomes e quantidades.",false,figs.conjunto),
L("s1.3","Elementos de máquinas na representação","Eixos podem ser representados por formas alongadas; buchas por contornos anulares. Roscas e elementos têm convenções próprias. Uma forma gráfica não permite selecionar dimensões, carga, torque, materiais ou ajustes de peças reais.",[
Q("Qual elemento costuma ser representado por forma cilíndrica alongada?","eixo","planta baixa completa","folha de revisão","legenda de projeto","É uma representação geométrica comum para eixo."),
Q("Uma bucha anular pode aparecer de frente como:","dois círculos concêntricos","triângulo sem abertura","uma linha de cota apenas","uma folha retangular inteira","Contornos interno e externo são círculos."),
Q("Uma rosca em desenho pode usar:","convenção gráfica","somente fotografia sem escala","qualquer traço decorativo","a cor do material como única indicação","Representação convencional comunica característica."),
N("Dois círculos fictícios de diâmetros 30 e 14 mm. Diferença dos raios?",8,"(30−14)/2=8 mm.","mm"),
N("Cilindro fictício de diâmetro 24 mm. Raio?",12,"24÷2=12 mm.","mm"),
Q("Uma vista com círculo não distingue sozinha se é:","furo ou saliência cilíndrica","um arquivo ou uma folha","uma unidade de massa ou tempo","um símbolo textual completo","Outra vista ou corte esclarece a forma."),
V("O desenho escolar é suficiente para dimensionar um rolamento de uso real.",false,"Seleção envolve requisitos de engenharia."),
Q("Qual traço pode representar o eixo de simetria?","linha de centro","contorno de material maciço","linha de corte de papel físico","legenda textual sem gráfico","A linha de centro indica referência geométrica."),
N("Cilindro fictício comprimento 40 mm, escala 1:4. Comprimento gráfico?",10,"40÷4=10.","mm"),
Q("Para identificar componente real em representação simplificada é necessário:","consultar documentação aplicável","adivinhar pela primeira forma","usar a menor cota sempre","dispensar especificação","Convenções e dados do fabricante podem ser necessários.")
],"Em papel, esboce cilindro, anel e bloco. Faça vista frontal e lateral sem selecionar componente real."),
L("s1.4","Conjunto fictício tipo mancal","Um mancal relaciona suporte e elemento que sustenta eixo; aqui apenas representamos conjunto geométrico fictício com base, bloco e anel. Desenho de conjunto pode incluir vistas, corte e lista. Rotule Simulação escolar; não especifique carga, material, ajuste, torque ou fabricação.",[
Q("Qual objetivo do conjunto escolar tipo mancal?","representar relações geométricas","dimensionar apoio de carga real","escolher rolamento de máquina real","calcular vida útil de equipamento","O exercício é representação."),
Q("Base, bloco e anel são quantos itens diferentes?","3","1","2","4","São três elementos."),
N("Base fictícia 80 mm, escala 1:2. Largura no desenho?",40,"80/2=40.","mm"),
Q("Vista de corte ajuda a mostrar:","forma interna","peso exato sem dados","capacidade de carga certificada","tempo de vida de rolamento","Corte mostra características internas."),
N("Diâmetro fictício do anel 30 mm. Raio?",15,"30÷2=15.","mm"),
V("A vista de conjunto não substitui toda documentação para fabricação.",true,"São necessários requisitos e autorização."),
Q("Hachura em corte costuma indicar:","material interceptado","só cor externa desejada","medida de rugosidade Ra","unidade de corrente elétrica","Hachura marca regiões seccionadas segundo convenção."),
Q("Qual informação é essencial neste exercício?","lista e referências","ajuste ISO escolhido sem análise","torque real dos parafusos","carga máxima sem ensaio","Lista identifica elementos gráficos."),
Q("Qual declaração deve aparecer no rodapé deste modelo?","Simulação escolar","liberação de fabricação industrial","projeto executivo aprovado","ensaio mecânico concluído","Não é de uso prático."),
V("O modelo não pode ser usado para fabricar ou instalar um mancal.",true,"A representação não é dimensionamento.")
],"Desenhe base, bloco e dois círculos fictícios, liste itens e faça corte conceitual; escreva Simulação escolar.",true,figs.conjunto)
]);
const u2=U(2,"Tolerâncias no desenho","#0e7490","Projetista de Precisão",[
L("s2.1","Tolerância dimensional","A dimensão nominal é referência indicada. Desvios superior e inferior determinam limites fictícios de tamanho. Tolerância é limite superior menos inferior. Cotas informam valor do modelo independentemente da escala. Dimensões inventadas não servem a fabricação.",[
N("Nominal 20,00 mm, desvio +0,20 mm. Limite superior?","20,20","20,00+0,20=20,20.","mm"),
N("Nominal 20,00 mm, desvio −0,10 mm. Limite inferior?","19,90","20,00−0,10=19,90.","mm"),
N("Limites 19,90 e 20,20 mm. Tolerância total?","0,30","20,20−19,90=0,30.","mm"),
N("Cota fictícia 50 ± 0,15 mm. Limite inferior?","49,85","50−0,15=49,85.","mm"),
N("Cota fictícia 50 ± 0,15 mm. Amplitude tolerada?","0,30","0,15+0,15=0,30.","mm"),
Q("No papel 1:2, uma cota nominal 20 mm indica:","20 mm","10 mm","40 mm","10 cm","Cota indica dimensão do modelo, não medida gráfica."),
V("Tolerância de tamanho, sozinha, garante forma e localização corretas.",false,"Outros requisitos controlam forma e localização."),
Q("Limites inclusivos [19,90;20,20] mm, sem incerteza na simulação. Valor fora?","20,21 mm","19,90 mm","20,00 mm","20,20 mm","20,21 supera o limite."),
N("Nominal 12 mm, desvios −0,02 e +0,04 mm. Tolerância?","0,06","0,04−(−0,02)=0,06.","mm"),
Q("Desenho diz 25 mm, impressão mede 24 mm. Antes de usar, verifique:","cota e escala","apenas tamanho do monitor","somente papel branco","preço de cada linha","Cota prevalece; impressão pode distorcer.")
],"Faça reta numérica de tolerância fictícia, marque nominal e extremos; não aplique a peça.",false,figs.tolerancia),
L("s2.2","Ajustes: leitura e cálculo hipotético","ISO 286-1 estabelece conceitos de tolerâncias de tamanhos lineares, ISO 286-2 classes e desvios. Aqui não usamos tabelas protegidas. Folga = furo − eixo; mínima = furo mínimo − eixo máximo; máxima = furo máximo − eixo mínimo. Valores negativos indicam interferência nesse modelo.",[
Q("Qual norma define conceitos de ajustes lineares?","ISO 286-1","ISO 216 de folhas","JCGM 100 de incerteza","ISO 21920-1 de textura","ISO 286-1 trata das bases de desvios e ajustes."),
N("Furo fictício 20,10 mm, eixo 20,00 mm. Folga?","0,10","20,10−20,00=0,10.","mm"),
N("Furo mínimo 20,05, eixo máximo 20,02 mm. Folga mínima?","0,03","20,05−20,02=0,03.","mm"),
N("Furo máximo 20,15, eixo mínimo 19,95 mm. Folga máxima?","0,20","20,15−19,95=0,20.","mm"),
Q("Folga mínima e máxima ambas positivas. Classificação do modelo?","com folga","de interferência total","de transição necessariamente","conforme para uso real","Furo é maior em todas combinações."),
Q("Folga mínima −0,04 e máxima −0,01 mm. Classificação hipotética?","com interferência","com folga em toda combinação","sem qualquer tolerância","com folga máxima positiva","Eixo é maior em todas combinações."),
Q("Folga varia −0,03 a +0,02 mm. Tipo de ajuste no modelo?","transição","sempre com folga","sempre com interferência","sem variação dimensional","Pode haver folga ou interferência."),
V("Limites inventados permitem escolher classe ISO real para máquina.",false,"Escolha depende de engenharia e tabelas."),
N("Furo mínimo 30,00, eixo máximo 30,04 mm. Folga mínima?","-0,04","30,00−30,04=−0,04.","mm"),
Q("Diante de código de ajuste real sem tabela e tamanho nominal, deve-se:","consultar referência aplicável","adivinhar valor em micrômetros","usar tabela de outro tamanho","transformar automaticamente em ±0,01","Interprete conforme dimensão e norma.")
],"Desenhe dois intervalos de tamanho fictícios e calcule folga mínima e máxima; não selecione ajuste real."),
L("s2.3","Tolerância geométrica na representação","ISO 1101 trata de tolerâncias de forma, orientação, localização e batimento. Uma indicação pode incluir característica, valor e datum quando aplicável. Um número sem contexto não define uma zona. Usamos descrição por extenso e esquemas originais, sem reproduzir quadro de símbolos.",[
Q("Qual família de tolerância controla uma superfície plana?","forma","textura de cor","massa do material","dimensão da folha","Planeza é controle de forma."),
Q("Perpendicularidade refere-se a:","orientação","cor da superfície","resistência elétrica","temperatura do papel","Orientação relativa à referência."),
Q("Posição de centro ou eixo controla:","localização","altura de letra em título","peso do documento","brilho superficial","Posição controla localização."),
Q("Indicação de orientação precisa identificar quando aplicável:","datum","nome informal do produto","preço de um item","apenas cor da linha","Depende de referência."),
N("Zona circular fictícia diâmetro 0,30 mm. Raio?","0,15","0,30/2=0,15.","mm"),
N("Zona circular diâmetro 0,12 mm. Raio em µm?",60,"0,06 mm=60 µm.","µm"),
Q("Tolerância geométrica e de tamanho são:","requisitos distintos","sempre o mesmo valor","apenas nomes de rugosidade","definidas pela cor do desenho","Tamanho não garante toda geometria."),
V("É possível ter cota correta e posição fora da especificação.",true,"São propriedades diferentes."),
Q("Para interpretar sinal normativo desconhecido, deve-se:","consultar edição aplicável","inventar significado pelo formato","usar símbolo mais parecido","supor que é sempre cota","Consulte documentação."),
V("O desenho de zona fictícia não valida processo de medição real.",true,"É um modelo geométrico.")
],"Trace círculo simulando zona de posição, distância radial e pontos dentro/fora sem medir peça.",false,figs.posicao),
L("s2.4","Acabamento e rugosidade indicada","Textura por perfil depende de parâmetro, limite e condições. ISO 21920-1:2021 trata de indicações, ISO 21920-2 de parâmetros. Ra e Rz não são intercambiáveis por fator universal. A unidade usual é µm. Notas fictícias por extenso, sem símbolo normativo reproduzido.",[
Q("Qual parâmetro expressa média absoluta de alturas de perfil?","Ra","mm²","Hz","kg","Ra relaciona-se à média absoluta nas condições definidas."),
Q("Documento de indicação de textura por perfil?","ISO 21920-1","ISO 216 das folhas","ISO 5456-2 de projeção","JCGM 106 de avaliação","ISO 21920-1 é referência de indicação."),
N("Ra 1,6 µm fictício. Em mm?","0,0016","1,6÷1.000=0,0016.","mm"),
N("0,004 mm em µm?",4,"0,004×1.000=4.","µm"),
Q("Limite fictício Ra ≤ 1,6 µm, sem incerteza. Valor admitido?","1,4 µm","2,1 µm","1,7 µm","3,2 µm","1,4 é menor que 1,6."),
V("Ra e Rz podem ser convertidos exatamente por fator universal.",false,"São propriedades diferentes do perfil."),
Q("Chamada de textura permite localizar:","a superfície","o endereço do fabricante","usuário da impressora","preço do papel","Vincula indicação ao elemento."),
Q("Antes de comparar textura, confirme:","parâmetro e condições","somente tamanho da folha","marca da régua","cor de cada chamada","Resultados precisam ser comparáveis."),
N("Limites fictícios 0,8 e 2,0 µm. Diferença?","1,2","2,0−0,8=1,2.","µm"),
V("Nota fictícia de acabamento não autoriza especificar peça crítica.",true,"Aplicação real exige requisitos e profissional.")
],"Desenhe duas faces fictícias com notas por extenso 'Ra máximo ... µm'; deixe claro que são exemplos.",true)
]);
const u3=U(3,"Plantas, cortes e representação de ambientes","#7c3aed","Leitor de Plantas",[
L("s3.1","Planta baixa e escala","Planta baixa é representação por corte horizontal em nível convencionado. Representa espaços, aberturas e circulação. Escala 1:50 significa 1 unidade no desenho para 50 no modelo. Dimensões fictícias, não mínimos legais nem recomendações de construção.",[
Q("A planta baixa corresponde a representação de corte:","horizontal","vertical da fachada","diagonal apenas do teto","somente perspectiva artística","Representa espaço a partir de plano horizontal."),
N("Modelo 4 m, escala 1:50. Comprimento em cm no papel?",8,"400÷50=8.","cm"),
N("Planta 1:100, traço 3 cm. Comprimento fictício?",3,"3×100 cm=3 m.","m"),
N("Ambiente fictício 3 m por 4 m. Área?",12,"3×4=12.","m²"),
Q("Em escala 1:50, cota escrita 4 m representa:","tamanho do modelo","4 m no papel","50 m no papel","4 cm no modelo","Cota indica dimensão simulada."),
Q("Qual elemento identifica cada espaço?","nome do ambiente","tipo de impressora","marca do lápis","nome de outro arquivo","Identificação facilita leitura."),
V("Planta escolar não comprova atendimento a normas de construção.",true,"Requer análise profissional e requisitos."),
N("Modelo 250 cm, escala 1:25. Medida gráfica?",10,"250÷25=10.","cm"),
Q("Passagem em planta indica:","abertura ou circulação representada","cálculo da estrutura pronto","certificação de acesso real","ligação elétrica realizada","É representação, não certificação."),
V("Medir impressão sem conferir escala pode gerar erro.",true,"Impressão pode redimensionar.")
],"Trace dois retângulos fictícios, nomeie espaços e escreva escala; não use como planta executiva.",false,figs.planta),
L("s3.2","Cortes, elevações e fachadas","Corte vertical revela níveis, alturas e relações internas; fachada ou elevação mostra aspecto externo numa direção ortogonal. Planta, cortes e elevações se complementam. Não abordamos estrutura, fundação, instalações ou requisitos de segurança de obra.",[
Q("Qual representação evidencia relações internas de altura?","corte vertical","planta horizontal isolada","lista de compras","tabela de cores","Corte vertical representa altura."),
Q("Fachada representa geralmente:","aparência exterior","só piso horizontal","circuito de distribuição","lista de materiais isolada","Elevação mostra faces externas."),
N("Altura fictícia 2,75 m em escala 1:50. Medida no papel?","5,5","275÷50=5,5.","cm"),
N("Traço de 6 cm em corte 1:50. Altura simulada em metros?",3,"6×50 cm=3 m.","m"),
Q("Identificador de corte em planta indica:","representação do corte","só escala da impressora","marca do lápis","página da lista de preços","Indica onde e em qual sentido observar."),
V("Fachada não revela automaticamente todos os espaços internos.",true,"Cortes e plantas a complementam."),
Q("Direção do plano de corte em seção vertical?","vertical","horizontal apenas","sempre curva","não tem orientação","É vertical por definição."),
N("Altura 400 cm, escala 1:100. Tamanho no papel?",4,"400÷100=4.","cm"),
Q("Planta e corte têm níveis incompatíveis. Antes de concluir:","conferir versões","misturar níveis","usar o maior sempre","descartar o corte por ser menor","Resolva a inconsistência."),
V("Desenho escolar de fachada não aprova uma obra.",true,"Não substitui projeto e autorizações.")
],"Trace corte simples com nível de piso e altura fictícia; faça elevação separada sem elementos estruturais reais.",false,figs.corte),
L("s3.3","Mapa conceitual de pontos elétricos","Plantas técnicas podem registrar posições e referências de pontos. Aqui usamos letras abstratas L, S, P com legenda demonstrativa: sem símbolos normativos, circuitos, fios, tensão, corrente, proteção, ligações ou instalação. Um projeto elétrico real exige profissional habilitado.",[
Q("L, S e P na planta fictícia são:","marcadores abstratos","símbolos elétricos normativos completos","instruções de fiação","especificações de disjuntor","Legenda de aula define letras."),
Q("Documento que explica as letras é:","legenda","ensaio elétrico","conduíte instalado","relatório de curto-circuito","Legenda define sentido gráfico."),
Q("Qual informação o mapa conceitual mostra?","posição de um ponto","capacidade de corrente real","seção de condutor adequada","esquema de fiação completo","Localização não dimensiona circuitos."),
N("Escala 1:50, distância gráfica 4 cm entre marcadores. Distância simulada?",2,"4×50 cm=2 m.","m"),
Q("Em projeto elétrico real, quem especifica requisitos?","profissional habilitado","qualquer aluno por palpite","desenhista sem dados de carga","aplicativo sem revisão","A atividade não substitui habilitação."),
V("Planta de posição não autoriza realizar ligações.",true,"Faltam projeto e responsabilidade técnica."),
Q("O que não deve ser incluído nesta prática?","instruções de fiação","legenda inventada","identificação de ambiente","escala fictícia","A prática não envolve ligações."),
Q("Se símbolo não está definido, deve-se:","consultar documentação","deduzir tensão pela letra","ligar pontos para testar","escolher disjuntor qualquer","Não se infere característica elétrica do desenho."),
N("Planta fictícia com 2 L, 1 S e 3 P. Quantos marcadores?",6,"2+1+3=6; sem cálculo elétrico.","un"),
V("Mapa não determina potência, cabo ou proteção de instalação.",true,"Mostra posições abstratas.")
],"Coloque três marcadores L/S/P com legenda fictícia. Não desenhe ligações nem simule instalação.",false,figs.pontos),
L("s3.4","Representar um cômodo fictício","Estudo de ambiente reúne planta, elevação, cotas e escala. Separe espaços e objetos. Confira representações e declare limites. Exercício de geometria não certifica conforto, acessibilidade, estrutura, iluminação ou aprovação de obra.",[
N("Ambiente 3,2 m por 2,5 m. Área?",8,"3,2×2,5=8.","m²"),
N("Modelo retangular 4 m por 3 m. Perímetro?",14,"2×(4+3)=14.","m"),
N("350 cm, escala 1:50. Comprimento no papel?",7,"350÷50=7.","cm"),
Q("O que deve ser consistente entre planta e corte?","dimensões correspondentes","cor da caneta","nome do sistema de impressão","tamanho do aparelho celular","Descrevem o mesmo modelo."),
Q("Que representação mostra relação vertical piso-teto?","corte","lista de objetos","planta sem corte vertical","croqui de legenda isolado","Corte revela alturas."),
V("Cálculo de área escolar certifica acessibilidade.",false,"Conformidade depende de requisitos e análise."),
N("Em 1:25, móvel gráfico 4 cm corresponde a quantos metros?",1,"4×25 cm=1 m.","m"),
Q("Qual título é adequado ao exercício?","modelo fictício","projeto aprovado para execução","cálculo estrutural validado","instalação elétrica certificada","Identificação evita uso incorreto."),
Q("Dimensão gráfica inconsistente com cota escrita. Ação?","revisar a representação","ignorar e construir","escolher medida gráfica sempre","alterar objeto real para caber","Confira documento."),
V("É possível revisar estudo em papel sem modificar obra real.",true,"Trata-se de estudo gráfico.")
],"Crie planta e corte de ambiente fictício, escala e cotas; escreva Não é projeto executivo.",true)
]);
const u4=U(4,"Desenho no computador (CAD)","#e11d48","Projetista Digital",[
L("s4.1","Princípios de CAD paramétrico","CAD é desenho auxiliado por computador. No FreeCAD, esboços podem ter restrições geométricas e dimensões; modelos paramétricos permitem alterar parâmetros e recalcular resultados. Trabalhe em arquivo fictício com unidades explícitas e revisão. CAD opcional: papel cumpre a missão.",[
Q("CAD significa:","desenho auxiliado pelo computador","certificado de ajuste dimensional","controle automático de disjuntores","cálculo de água doméstica","Computer-aided design/drafting."),
Q("Qual programa livre é indicado para modelagem paramétrica?","FreeCAD","planilha de preços sem CAD","editor de áudio comum","mensageiro de texto","FreeCAD oferece ferramentas CAD."),
Q("Restrição de comprimento controla:","dimensão geométrica","preço de impressão","marca do monitor","velocidade do computador","Restrições definem relações e tamanhos."),
N("Retângulo 40×25 mm. Perímetro?",130,"2×(40+25)=130.","mm"),
N("Área do mesmo retângulo?",1000,"40×25=1.000.","mm²"),
V("Alterar parâmetro pode recalcular elementos dependentes.",true,"Característica de modelagem paramétrica."),
Q("Ao começar modelo, verifique:","unidades do documento","cor do cabo de energia","tempo de vida do objeto real","preço dos itens fictícios","Unidades evitam erro de escala."),
Q("Antes de experimentar alterações, é prudente:","salvar uma revisão","apagar arquivo original sem cópia","substituir documentos antigos todos","publicar arquivo automaticamente","Revisões permitem recuperação."),
Q("Esta atividade exige instalar programa?","não, há alternativa em papel","sim, em qualquer telefone","sim, sem consentimento dos pais","sim, deve fabricar o modelo","Papel permite os conceitos introdutórios."),
V("Modelo CAD de estudo não certifica fabricação ou uso mecânico.",true,"Precisão gráfica não é validação industrial.")
],"Desenhe retângulo parametrizado 40×25 mm. Opcional: com os pais, consulte FreeCAD e crie arquivo de estudo.",false,figs.cad),
L("s4.2","Modelar forma tridimensional de estudo","Um esboço fechado pode ser estendido em terceira dimensão por extrusão. Remover volume representa vazio geométrico. Part Design do FreeCAD oferece operações paramétricas; interface varia por versão. Nenhum modelo deve ser impresso em 3D, usinado ou aplicado a equipamento.",[
Q("Extrusão de retângulo fechado pode formar:","prisma retangular","um círculo plano apenas","arquivo textual sem forma","um relatório de medição","Prolongar área plana forma volume."),
N("Prisma fictício 40×25×10 mm. Volume?",10000,"40×25×10=10.000.","mm³"),
N("10.000 mm³ em cm³?",10,"1 cm³=1.000 mm³; 10.000÷1.000=10.","cm³"),
Q("Operação conceitual que cria vazio no sólido?","remoção de volume","mudança da cor do arquivo","ampliação da janela","alteração do nome da folha","Remover geometria representa vazio."),
Q("Esboço não fechado pode exigir:","verificar contorno","imprimir mesmo assim","aumentar a massa real","trocar unidades sem analisar","Conectividade afeta operação."),
V("Alterar comprimento do esboço pode modificar volume.",true,"Volume depende das dimensões."),
N("Bloco 20×30×5 mm. Volume?",3000,"20×30×5=3.000.","mm³"),
Q("Qual vista facilita visualizar sólido tridimensional?","perspectiva ou isométrica","somente lista de peças","tabela de letras da norma","cota isolada","Projeção tridimensional facilita visualização."),
Q("Esboço com dimensões contraditórias exige:","revisar restrições","forçar fabricação real","apagar todos os arquivos","ignorar problema sempre","Investigue inconsistências."),
V("Modelo de estudo pode ser usado como arquivo executável de usinagem.",false,"Não foi validado para produção.")
],"Desenhe prisma em isometria e cotas; opcionalmente modele no FreeCAD sem exportar para fabricação."),
L("s4.3","Do 3D a vistas e cotas","Ferramentas de documentação CAD geram vistas ortogonais e folha, como TechDraw. Confira posicionamento, escala e cotas. Alterações do modelo podem exigir atualizar desenho. No papel, faça três projeções de um bloco fictício.",[
Q("Bancada FreeCAD destinada a desenho técnico 2D?","TechDraw","banco de dados de receitas","editor de som digital","visualizador de e-mails","TechDraw permite documentação gráfica."),
Q("Qual vista mostra largura e altura de bloco?","frontal","superior isolada","lista de materiais","título do projeto","Frontal projeta largura e altura."),
Q("No primeiro diedro, superior fica:","abaixo da frontal","acima da frontal","à esquerda da legenda","sempre no canto direito","É o método estudado."),
N("Modelo 40 mm, escala 1:5. Largura gráfica?",8,"40÷5=8.","mm"),
Q("Cota obtida de modelo deve ser conferida com:","geometria e unidade","cor da tela apenas","comprimento da capa","marca do mouse","Confira tamanho e grandeza."),
V("Se objeto 3D mudou, documentação pode exigir atualização.",true,"Modelo e desenho precisam ser consistentes."),
N("Modelo 25 mm, desenho 2:1. Comprimento gráfico?",50,"25×2=50.","mm"),
Q("Dimensão do modelo é 25 mm e vista 2:1. Cota aparece como:","25 mm","50 mm","12,5 mm","2 mm","Cota informa dimensão do modelo."),
Q("Qual informação ajuda ler posição das vistas?","método de projeção","cor do cursor","quantidade de RAM","preço do mouse","Método orienta disposição."),
V("Vista CAD garante toda conformidade normativa automaticamente.",false,"Exige revisão.")
],"Faça frontal, superior e lateral de bloco fictício em papel; CAD opcional, sem fabricar."),
L("s4.4","Folha A3 e entrega de um estudo","Folha técnica organiza vistas, cotas, legenda, revisão e escala. A3 mede 297×420 mm. Para impressão, confirme 100% quando escala deve ser mantida e confira referência gráfica, sem substituir cota escrita. Salve arquivo de estudo e PDF opcional, não envie para produção.",[
Q("Dimensão nominal A3:","297×420 mm","210×297 mm","841×1189 mm","148×210 mm","A3 é 297 por 420 mm."),
N("Modelo 80 mm, escala 1:2. Dimensão gráfica?",40,"80÷2=40.","mm"),
Q("Impressão redimensionada para caber na página pode:","mudar a escala","manter escala correta sempre","virar necessariamente 1:1","tornar cota inexistente","Ajustar à página pode mudar dimensão gráfica."),
Q("Recurso gráfico para conferir cópia?","barra de escala","cor de fundo do documento","nome informal do arquivo","número do mouse","Referência conhecida permite verificar impressão."),
N("Referência esperada 50 mm, impresso 45 mm. Fator percentual?",90,"45/50×100=90.","%"),
Q("Extensão adequada para cópia de leitura?","PDF","arquivo de áudio","arquivo de senha","arquivo de execução mecânica","PDF preserva representação para leitura."),
V("Cota escrita representa dimensão de modelo mesmo se impressão redimensionar.",true,"O número da cota não muda."),
Q("Qual informação organiza edições do estudo?","identificador de revisão","cor do teclado","tempo de tela","preço da prancheta","Revisões ajudam rastreabilidade."),
Q("Folha de estudo deve avisar:","não é projeto executivo","aprovado para fabricação real","validado para estruturar obra","liberado para instalação elétrica","Estudo não autoriza execução."),
V("É possível entregar missão em papel A4 ou A3 sem impressora.",true,"Conteúdo gráfico é o objetivo.")
],"Organize vistas de bloco fictício em A3 ou duas A4, título, escala, cotas, revisão e aviso; CAD/PDF opcionais.",true,figs.cad)
]);
const P=(n,lib,t,obj,pas)=>({n,lib,t,obj,mat:"Papel, lápis, régua comum; computador e impressão opcionais com os pais",pas,seg:"Somente estudo escolar fictício. Sem construção, fabricação, usinagem, energização, instalação ou projeto executivo.",des:"Revise vistas e cotas, explique uma limitação e uma inconsistência corrigida."});
export const desenhoAvancado=[u1,u2,u3,u4];
export const projetosDesenhoAvancado=[
P(5,"s1.4","Conjunto e lista fictícios","Representar conjunto em vistas.",["Trace vistas ortogonais.","Identifique método de projeção.","Atribua balões e quantidades.","Adicione revisão e aviso de simulação."]),
P(6,"s2.4","Folha de tolerâncias simuladas","Interpretar cotas e zonas sem uso real.",["Crie cota com desvios fictícios.","Calcule limites.","Desenhe zona circular fictícia.","Inclua nota de textura por extenso; marque simulação."]),
P(7,"s3.4","Planta e corte escolares","Representar ambiente sem construção.",["Trace dois espaços fictícios.","Indique escala e dimensões inventadas.","Faça corte e legenda conceitual sem circuitos.","Confronte cotas; indique não executivo."]),
P(8,"s4.4","Prancheta digital ou papel","Organizar vistas e cotas de sólido fictício.",["Esboce bloco com três parâmetros.","Faça vistas e cotas.","Opcionalmente use FreeCAD com os pais e guia oficial.","Salve versão de estudo, sem arquivo de fabricação."])
];
