import etapa2 from "./geografia-expansao.mjs";
/** Geografia: trilha introdutória, questões e esquemas originais, fontes públicas. */
const Q=(q,a,b,c,d,e)=>["mc",q,[a,b,c,d],0,e];
const N=(q,a,e,u)=>["num",q,String(a),e,u];
const V=(q,a,e)=>["vf",q,a,e];
const SVG=(label,body)=>'<svg viewBox="0 0 320 180" role="img" aria-label="'+label+'" style="width:100%;max-width:400px;height:auto;display:block;margin:4px auto;color:inherit;font:12px system-ui,sans-serif"><g stroke="currentColor" stroke-width="1.6" fill="none">'+body+'</g></svg>';
const T=(x,y,t)=>'<text x="'+x+'" y="'+y+'" fill="currentColor" stroke="none" text-anchor="middle">'+t+'</text>';
const fig={
 rosa:SVG("Rosa dos ventos esquemática: norte acima, sul abaixo, leste à direita e oeste à esquerda.",'<circle cx="160" cy="89" r="54"/><path d="M160 40V138M111 89H209M160 40L154 51M160 40L166 51M209 89L198 83M209 89L198 95M160 138L154 127M160 138L166 127M111 89L122 83M111 89L122 95"/>'+T(160,24,"N")+T(160,162,"S")+T(91,93,"O")+T(230,93,"L")+T(160,12,"Orientação do desenho")),
 croqui:SVG("Croqui de bairro fictício: escola à esquerda, praça à direita; rua ao meio, seta de norte para cima.",'<rect x="30" y="25" width="120" height="52"/><rect x="177" y="25" width="110" height="52" stroke="#0f766e"/><path d="M12 100H308M12 118H308"/><path d="M161 16V45M161 16L157 23M161 16L165 23"/>'+T(161,12,"N")+T(90,54,"Escola")+T(232,54,"Praça")+T(160,112,"Rua fictícia")+T(160,150,"Croqui sem escala")),
 grid:SVG("Grade fictícia: três colunas A, B, C e três linhas 1, 2, 3. Ponto azul em B2.",'<path d="M55 36H265V144H55ZM125 36V144M195 36V144M55 72H265M55 108H265"/><circle cx="160" cy="90" r="6" fill="#0284c7" stroke="none"/>'+T(90,25,"A")+T(160,25,"B")+T(230,25,"C")+T(39,56,"1")+T(39,92,"2")+T(39,128,"3")+T(160,164,"Grade fictícia · B2")),
 bacia:SVG("Bacia hidrográfica fictícia delimitada por linha tracejada, dois afluentes que se juntam ao rio principal e saída inferior.",'<path d="M50 35L105 15L245 25L280 70L260 125L175 155L75 140L35 85Z" stroke-dasharray="6 4"/><path d="M85 47L120 78L158 95M232 46L198 72L158 95M158 95L165 125L175 155L178 168" stroke="#0284c7" stroke-width="3"/><path d="M171 158L178 168L183 157" stroke="#0284c7"/>'+T(160,12,"Divisores da bacia")+T(95,42,"Afluente")+T(230,40,"Afluente")+T(211,118,"Rio principal")+T(216,172,"Saída")),
 dens:SVG("Mapa temático fictício de três áreas iguais: A com dez, B com vinte, C com quarenta habitantes por quilômetro quadrado, valores escritos e cores graduadas.",'<rect x="35" y="40" width="80" height="70" fill="#dbeafe"/><rect x="120" y="40" width="80" height="70" fill="#93c5fd"/><rect x="205" y="40" width="80" height="70" fill="#1d4ed8"/>'+ '<g fill="#172554" stroke="none"><text x="75" y="68" text-anchor="middle">A</text><text x="75" y="87" text-anchor="middle">10</text><text x="160" y="68" text-anchor="middle">B</text><text x="160" y="87" text-anchor="middle">20</text></g><g fill="#fff" stroke="none"><text x="245" y="68" text-anchor="middle">C</text><text x="245" y="87" text-anchor="middle">40</text></g>'+T(160,24,"Densidade fictícia")+T(160,133,"Legenda: habitantes/km²")+T(160,155,"Valores simulados · áreas iguais")),
 rede:SVG("Rede urbana fictícia: centro A conectado aos centros B, C e D; linhas representam fluxos de serviços, sem rota real.",'<path d="M142 80L76 52M178 80L244 52M160 108L160 129" stroke="#0284c7" stroke-width="3"/><circle cx="160" cy="88" r="20" fill="#dbeafe"/><circle cx="62" cy="46" r="15"/><circle cx="258" cy="46" r="15"/><circle cx="160" cy="144" r="15"/>'+ '<text x="160" y="92" fill="#172554" stroke="none" text-anchor="middle">A</text>'+T(62,50,"B")+T(258,50,"C")+T(160,148,"D")+T(160,17,"Rede de cidades fictícia")+T(160,174,"Linhas: relação entre centros"))
};
const L=(id,t,ideia,q,txt,boss=false,figura=null)=>({id,t,ideia,q,boss,...(figura?{fig:figura}:{}),m:{t:"Caderno de Geografia",txt,mat:"Papel, lápis, régua comum e mapas públicos opcionais com adulto",seg:"Use locais e dados fictícios ou de fontes públicas. Não trace endereço residencial ou rota de crianças, não divulgue geolocalização pessoal, não visite áreas de risco. Observe de local seguro com adulto."}});
const U=(id,t,cor,ins,licoes)=>({n:1,t,cor,ins:{id,t:ins},licoes});
const k=U("gk1","Lugar, paisagem e orientação","#0f766e","Pequeno cartógrafo",[
L("gk1.1","Lugar e paisagem","Geografia estuda espaços e relações entre pessoas e natureza. Lugar é espaço vivido e reconhecido por pessoas; paisagem reúne elementos percebidos, naturais e construídos. Casas, ruas e praças mudam com o tempo. Não use endereço da família nos exercícios.",[
Q("Qual é um elemento natural da paisagem?","rio","ponte","rua pavimentada","escola","Rio é elemento natural."),
Q("Qual é um elemento construído por pessoas?","ponte","nuvem","montanha","mar","Ponte é construção humana."),
Q("Qual espaço é usado por pessoas de uma comunidade?","praça","uma estrela distante","um número sem lugar","uma palavra sem sentido","Praça pode ser espaço de convivência."),
Q("Uma paisagem pode mudar quando:","uma rua é construída","o tempo desaparece","um desenho deixa de existir","a Terra para para sempre","Ação de pessoas transforma paisagens."),
V("Uma paisagem pode ter elementos naturais e construídos juntos.",true,"Exemplo: rio com ponte."),
Q("Qual exemplo de paisagem tem água e areia?","praia","escritório sem janela","carteira de estudante","folha de caderno","Praia possui elementos naturais."),
Q("Uma escola e uma praça podem estar no mesmo:","bairro","oceano inteiro","planeta diferente","desenho sem espaço","Bairro reúne lugares."),
Q("Qual atitude respeita lugar público?","não jogar lixo","quebrar banco","pintar placas sem autorização","arrancar plantas desconhecidas","Preservação ajuda todos."),
V("Todas as paisagens são idênticas.",false,"Espaços têm características e histórias distintas."),
Q("Qual é uma mudança observável numa paisagem?","plantio de árvores","pensamento de uma pedra","idade de estrela sem observação","um sonho não registrado","O plantio modifica elementos percebidos.")
],"Desenhe um parque fictício com três elementos naturais e três construídos, sem mencionar endereço real."),
L("gk1.2","Orientar-se no espaço","Localizamos objetos por referências: perto/longe, em cima/embaixo, direita/esquerda. Direções cardeais norte, sul, leste e oeste servem para orientação geográfica. Neste desenho, norte fica acima; numa representação real, confira a seta. Não confunda sua direita com leste sem orientação.",[
Q("O contrário de perto é:","longe","alto","direita","frente","São noções de distância."),
Q("O contrário de direita é:","esquerda","acima","perto","dentro","São lados opostos."),
Q("Na rosa estudada, qual direção está acima?","norte","sul","leste","oeste","A representação marca norte acima."),
Q("Qual ponto cardeal é oposto ao norte?","sul","leste","oeste","nordeste","Norte e sul são direções opostas."),
Q("Qual ponto cardeal é oposto ao leste?","oeste","norte","sul","sudeste","Leste e oeste ficam opostos."),
V("A sua direita é sempre leste, mesmo se você virar o corpo.",false,"Depende de como você está orientado."),
Q("No desenho orientado com norte acima, leste fica:","à direita","à esquerda","embaixo","no centro","Nesse esquema leste está à direita."),
Q("Confirme a orientação do mapa por meio de:","seta de norte","preço do papel","tamanho do título","cor do lápis","A seta indica orientação."),
Q("Uma bússola é associada a:","orientação","medir peso","contar meses","medir volume","Ajuda a identificar direções."),
V("Em mapas diferentes, o norte pode estar desenhado em outras direções.",true,"A orientação deve estar indicada.")
],"Desenhe rosa dos ventos, escreva N, S, L e O, indique objetos de papel em cada lado.",false,fig.rosa),
L("gk1.3","Croqui, legenda e representação","Croqui é desenho simples de um espaço. Legenda explica símbolos ou cores; título informa o assunto. Em mapas, uma vista superior ajuda a representar caminhos e lugares. A figura é fictícia e não está em escala. Não represente seu endereço nem caminho real de ida à escola.",[
Q("Croqui é:","desenho simples de um lugar","medida de temperatura","foto de planeta sem contexto","história sem localização","É uma representação espacial simplificada."),
Q("Em mapa, legenda explica:","símbolos","hora da aula","peso do papel","nome de todos os leitores","Legenda define significados."),
Q("No croqui fictício, a escola está:","à esquerda da praça","à direita da praça","dentro do mar","acima da seta de sul","A esquerda/direita estão definidas na figura."),
Q("Qual elemento indica o assunto do desenho?","título","borracha","margem sem texto","preço","Título informa assunto."),
V("Um croqui sem escala permite medir com precisão qualquer distância real.",false,"Sem escala conhecida não há conversão confiável."),
Q("Um símbolo de árvore em mapa pode significar:","vegetação","sempre hospital","sempre avenida","um número de telefone","Confira sempre a legenda."),
Q("Qual vista ajuda desenhar objetos no chão vistos de cima?","vista superior","vista inferior apenas","foto sem orientação","tabela de números sem posição","Vista superior mostra disposição."),
Q("Para comparar dois mapas, observe:","título e legenda","só tamanho da tela","marca da caneta","cor preferida do leitor","Elementos explicam significado."),
V("É seguro publicar croqui com endereço de casa de uma criança.",false,"Use exemplos fictícios ou lugares públicos."),
Q("O croqui de uma praça fictícia tem utilidade para:","aprender localização","garantir rota real segura","achar endereço de família","medir chuva sem dados","É modelo escolar.")
],"Desenhe bairro fictício com praça e escola, inclua título, símbolos e legenda sem endereços reais.",false,fig.croqui),
L("gk1.4","Campo, cidade e cuidado com os lugares","Campo e cidade têm diferentes atividades e formas de ocupação e se conectam. Alimentos, serviços, pessoas e informações circulam entre eles. Água, solo e vegetação precisam de cuidado; respeito aos outros faz parte da convivência. As classificações não dizem que um lugar é melhor que outro.",[
Q("Qual atividade é comum no campo?","agricultura","apenas metrô subterrâneo","somente apartamentos altos","somente aeroportos internacionais","Agricultura ocorre frequentemente no campo."),
Q("Qual atividade pode ser encontrada na cidade?","comércio","somente cultivo de arroz","apenas pesca oceânica","somente florestas sem pessoas","Comércio é uma atividade urbana, também ocorre em outros locais."),
Q("Alimentos produzidos no campo podem ser vendidos na:","cidade","Lua","estrela","nuvem","Há fluxos entre espaços."),
Q("Campo e cidade são lugares que:","se relacionam","nunca trocam produtos","não têm pessoas","têm a mesma paisagem sempre","Existem relações e diferenças."),
V("Trabalho rural e urbano são importantes para a sociedade.",true,"Ambos contribuem à vida comunitária."),
Q("Qual ação cuida da água?","não jogar lixo no rio","deixar óleo na água","entupir córrego","desperdiçar água","Protege o ambiente."),
Q("Qual é exemplo de espaço de convivência?","praça","tomada sem uso","um número isolado","uma estrela imaginada","Praças são espaços compartilhados."),
Q("Se chove muito em área desconhecida, criança deve:","ficar em local seguro com adulto","entrar no córrego","andar sozinha na enxurrada","subir encosta perigosa","Privilegie segurança."),
V("Todas as pessoas que vivem no campo trabalham em agricultura.",false,"Existem ocupações diversas."),
Q("Qual atitude demonstra respeito aos lugares?","preservar áreas comuns","riscar patrimônio","invadir terreno privado","jogar lixo na rua","Cuidado com lugar coletivo.")
],"Desenhe campo e cidade fictícios; faça setas de troca de alimento e serviços, indique cuidado ambiental.",true)
]);
const j=U("gj1","Brasil, mapas, relevo e biomas","#1d4ed8","Explorador do Brasil",[
L("gj1.1","Brasil: regiões, estados e municípios","O Brasil está na América do Sul, a leste banhado pelo Atlântico. São cinco Grandes Regiões do IBGE: Norte, Nordeste, Centro-Oeste, Sudeste e Sul. Há 26 estados e Distrito Federal; Brasília está no DF e é capital do Brasil. Santa Catarina está no Sul, com capital Florianópolis. Regiões agrupam estados; município e estado são unidades político-administrativas distintas.",[
Q("Em qual continente está o Brasil?","América do Sul","Europa","Ásia","Oceania","Brasil está na América do Sul."),
Q("Quantas Grandes Regiões o IBGE utiliza?","5","3","4","6","Norte, Nordeste, Centro-Oeste, Sudeste, Sul."),
Q("Qual é a capital do Brasil?","Brasília","São Paulo","Florianópolis","Rio de Janeiro","Brasília fica no Distrito Federal."),
Q("Qual estado pertence à Região Sul?","Santa Catarina","Amazonas","Bahia","Goiás","SC é um dos estados do Sul."),
Q("Capital de Santa Catarina?","Florianópolis","Curitiba","Porto Alegre","Vitória","Florianópolis é capital estadual."),
Q("Qual conjunto forma a Região Sul?","PR, SC e RS","SP, RJ e ES","BA, PE e CE","AM, PA e RR","Paraná, Santa Catarina e Rio Grande do Sul."),
V("Distrito Federal é mais um estado brasileiro.",false,"26 estados e DF compõem as 27 UFs; DF tem natureza distinta."),
Q("Qual oceano banha a costa brasileira?","Atlântico","Pacífico","Índico","Ártico","A costa brasileira está no Atlântico."),
Q("Município e estado são:","unidades distintas","a mesma divisão em qualquer país","nomes de biomas","tipos de rocha","São níveis político-administrativos diferentes."),
V("As fronteiras entre regiões do IBGE não são automaticamente limites de biomas.",true,"Regionalização política e ambiental usam critérios diferentes.")
],"Consulte mapa político do IBGE com adulto; indique Brasil, cinco regiões, SC e Florianópolis em uma ficha, sem endereço."),
L("gj1.2","Escala de mapas e grade","Escala numérica 1:n é proporção entre distância no mapa e no terreno, na mesma unidade. Em 1:100.000, 1 cm no mapa corresponde a 100.000 cm = 1 km. A escala gráfica representa a proporção por barra. Grades alfanuméricas localizam pontos; latitude/longitude são sistema geográfico diferente. Distância em linha reta não é distância de trajeto.",[
Q("Escala relaciona distância no mapa à:","distância no terreno","temperatura do dia","preço da folha","população de outra cidade","É uma proporção de comprimentos."),
N("Escala 1:100.000. 1 cm corresponde a quantos km?",1,"100.000 cm = 1 km.","km"),
N("Em 1:100.000, 4 cm no mapa. Distância representada?",4,"4×1 km=4 km.","km"),
N("Em escala 1:50.000, 2 cm no mapa correspondem a:",1,"100.000 cm=1 km.","km"),
Q("Na grade ilustrada, ponto central azul está em:","B2","A1","C3","A3","Coluna B, linha 2."),
Q("A barra de escala ajuda a:","converter distâncias","medir altura da tela em pixels","identificar população automaticamente","escolher cor da legenda","Escala gráfica relaciona comprimentos."),
V("Em mapa, distância em linha reta é sempre igual ao percurso por ruas.",false,"Trajetos podem ser mais longos."),
N("Distância 3 km em escala 1:100.000. Qual comprimento no mapa?",3,"Cada cm representa 1 km.","cm"),
Q("Qual escala apresenta área maior em uma folha igual, em geral?","1:1.000.000","1:10.000","1:100.000","1:500","Maior denominador, menor escala e área mais extensa."),
V("Uma grade A1/B2 é a mesma coisa que latitude e longitude.",false,"A grade utiliza referências do próprio mapa.")
],"Desenhe grade 3×3, marque pontos e escreva escala fictícia; calcule distâncias dadas sem criar rota real.",false,fig.grid),
L("gj1.3","Relevo e bacias hidrográficas","Relevo descreve formas da superfície, como planícies, depressões e planaltos. Bacia hidrográfica é área em que águas drenam para uma saída comum; divisores separam bacias. Rio principal recebe afluentes. ANA e IBGE agrupam bacias em 12 regiões hidrográficas nacionais. Santa Catarina integra, entre outras, partes das regiões Atlântico Sul e Uruguai. Não visite cursos d'água ou encostas de risco.",[
Q("Qual forma de relevo costuma ter superfície relativamente plana?","planície","oceano profundo","uma estrela","nuvem de chuva","Planícies têm superfícies de baixa declividade em geral."),
Q("Um rio que deságua em outro é chamado:","afluente","ilha","oceano independente","montanha","Afluente alimenta rio de ordem maior."),
Q("Divisor de águas separa:","bacias hidrográficas","estados obrigatoriamente","calendários mensais","tipos de transporte aéreo","Separa direções da drenagem."),
Q("Uma bacia hidrográfica reúne áreas que drenam água para:","saída comum","todas saídas sem relação","linha do Equador","uma estrela distante","A drenagem converge a saída."),
Q("Quantas regiões hidrográficas nacionais são definidas pela ANA/CNRH?","12","5","4","26","A divisão hidrográfica tem 12 grandes regiões."),
Q("A Região Hidrográfica Atlântico Sul inclui parte de:","Santa Catarina","Roraima apenas","Acre apenas","Tocantins apenas","Abrange porções de estados do Sul e SP."),
V("Limites hidrográficos podem atravessar limites estaduais.",true,"Drenagem usa relevo, não divisão política."),
Q("A água da chuva pode:","infiltrar ou escoar","sempre virar gelo","sumir sem circular","necessariamente alcançar um só lago","Destinos variam conforme terreno."),
V("Uma bacia hidrográfica não pode ser inferida só pela cor de uma foto sem outras informações.",true,"Relevo, drenagem e dados ajudam a delimitar."),
Q("Em observação escolar de rios, o cuidado adequado é:","usar mapa público","entrar em enxurrada para verificar","andar sozinho em encosta instável","aproximar-se de margem perigosa","Mapas e modelos permitem estudo protegido.")
],"Desenhe bacia fictícia com divisores, dois afluentes, rio principal e saída. Use setas de drenagem.",false,fig.bacia),
L("gj1.4","Biomas brasileiros e costa","IBGE reconhece seis biomas terrestres brasileiros: Amazônia, Cerrado, Caatinga, Mata Atlântica, Pantanal e Pampa; mapeia também o Sistema Costeiro-Marinho. Bioma reúne conjuntos de vida e condições naturais em escala regional. Mata Atlântica estende-se por ampla faixa leste, incluindo Santa Catarina. Biomas podem atravessar estados, e seus limites têm revisão cartográfica.",[
Q("Quantos biomas terrestres brasileiros são reconhecidos pelo IBGE nesse recorte?","6","5","7","12","Amazônia, Cerrado, Caatinga, Mata Atlântica, Pantanal e Pampa."),
Q("Qual bioma se associa a grande floresta tropical do Norte?","Amazônia","Pampa","Pantanal","Caatinga","A Amazônia predomina no Norte."),
Q("Qual bioma ocupa faixa leste, incluindo Santa Catarina?","Mata Atlântica","Pampa exclusivamente","Caatinga exclusivamente","Pantanal exclusivamente","Mata Atlântica estende-se pela porção leste."),
Q("Qual bioma caracteriza-se por grande planície inundável?","Pantanal","Amazônia exclusivamente","Pampa exclusivamente","Caatinga","Inundações periódicas marcam Pantanal."),
Q("Qual bioma é principalmente associado ao semiárido nordestino?","Caatinga","Pampa","Pantanal","Mata Atlântica exclusivamente","Caatinga tem adaptações ao semiárido."),
Q("Qual bioma se associa a campos do extremo sul brasileiro?","Pampa","Amazônia","Caatinga","Cerrado predominante no litoral sul","No Brasil ocorre no extremo sul, RS."),
Q("Qual bioma se estende predominantemente pela região central do país?","Cerrado","Pampa","Pantanal em toda área central","Caatinga em todo Sul","Cerrado ocupa grande extensão central."),
V("Um bioma é exatamente o mesmo que um estado.",false,"Critério natural difere do político."),
Q("O recorte Sistema Costeiro-Marinho trata de:","ambientes costeiros e marinhos","somente limites municipais sem litoral","todos os rios de montanha","espaço exterior à Terra","IBGE inclui recorte costeiro-marinho."),
V("Limites de mapas de biomas podem ser aperfeiçoados com novos estudos.",true,"Mapeamento é revisto.")
],"Faça ficha dos seis biomas consultando IBGE e acrescente Sistema Costeiro-Marinho; não copie mapas protegidos.",true)
]);
const a=U("ga1","População, território e redes geográficas","#7c3aed","Leitor do território",[
L("ga1.1","Coordenadas, mapas e projeções","Latitude é distância angular ao Equador, de 0° a 90° norte ou sul. Longitude é distância angular ao meridiano de Greenwich, de 0° a 180° leste ou oeste. Paralelos e meridianos formam referência global. Projeções transformam superfície curva em plano e introduzem distorções. Coordenadas de exercício são fictícias e não localizam pessoas.",[
Q("Latitude é medida em relação à:","Linha do Equador","linha de fronteira estadual","escala gráfica","altitude do oceano","Equador é paralelo de referência."),
Q("Longitude é medida a partir de:","Greenwich","Polo Norte","Círculo Polar Ártico","uma praça fictícia","Greenwich é meridiano de referência."),
Q("Latitude 25° S situa ponto no hemisfério:","sul","norte","leste por definição","oeste por definição","S indica sul do Equador."),
Q("Longitude 40° O situa-se a:","oeste de Greenwich","leste de Greenwich","norte do Equador sempre","sul do Equador sempre","O significa oeste."),
Q("Qual é a latitude do Equador?","0°","90° N","180°","45° S","Equador é referência zero."),
Q("Qual limite em módulo para latitude?","90°","180°","360°","45°","Polos estão a 90°."),
V("Não há mapa plano de toda a Terra sem distorção.",true,"Projeção envolve compromissos geométricos."),
N("Em escala 1:500.000, 2 cm representam quantos km?",10,"1 cm=5 km; 2×5=10.","km"),
Q("Qual sistema usa paralelos e meridianos?","coordenadas geográficas","grade alfanumérica de um croqui apenas","lista de itens da legenda","escala de temperatura","Latitude e longitude localizam pontos."),
V("É necessário publicar coordenadas da residência para aprender cartografia.",false,"Exemplos fictícios e públicos bastam.")
],"Faça mapa esquemático com Equador e meridiano central, marque quatro pontos fictícios sem localizar casas."),
L("ga1.2","População, densidade e migrações","Densidade demográfica é população dividida pela área, frequentemente habitantes/km². População absoluta é total de habitantes. Uma média não revela distribuição interna. Migração é mudança de residência; imigração e emigração dependem do ponto de vista do lugar de destino ou origem. Censos e estimativas são métodos diferentes; compare ano, território e critérios.",[
N("Município fictício tem 6.000 habitantes e 100 km². Densidade?",60,"6.000÷100=60.","hab/km²"),
N("Outro tem 12.000 habitantes e 300 km². Densidade?",40,"12.000÷300=40.","hab/km²"),
Q("População absoluta expressa:","total de habitantes","habitantes por km²","chuva por mês","renda de uma pessoa","É a contagem total."),
Q("Quem muda de residência para outro país é, visto do destino:","imigrante","emigrante do destino necessariamente","turista em todo caso","sempre trabalhador pendular","Chegada caracteriza imigração."),
Q("O mesmo deslocamento, visto da origem, é:","emigração","imigração na origem","natalidade","densidade","Saída caracteriza emigração."),
V("Densidade média informa como cada morador se distribui no território.",false,"Pode ocultar concentração."),
N("Área fictícia 50 km², população 5.000. Densidade?",100,"5.000÷50=100.","hab/km²"),
Q("Qual informação é essencial ao comparar população de dois anos?","data e critério","cor do mapa apenas","nome da impressora","título sem referência","Verifique comparabilidade."),
Q("Onde há mais habitantes por km² no mapa fictício A=10, B=20, C=40?","C","A","B","todas iguais","40 é maior que 10 e 20."),
V("Migrar não torna pessoas menos dignas.",true,"Dignidade não depende de origem ou residência.")
],"Calcule densidades de três territórios fictícios, desenhe mapa graduado e escreva a unidade.",false,fig.dens),
L("ga1.3","Território, economia e redes","Território é espaço associado a relações de poder, pertencimento e gestão; Estado é organização política, país é unidade territorial e política em uso usual, nação designa comunidade de vínculos históricos/culturais, governo é direção política em determinado período. Redes ligam lugares por fluxos de mercadorias, pessoas, serviços e informação; globalização envolve intensificação desses vínculos, mas com desigualdades.",[
Q("Território associa espaço a:","poder e pertencimento","apenas temperatura","somente tamanho de uma folha","cor de nuvens","Territorialidade envolve relações sociais."),
Q("Governo e Estado são:","conceitos distintos","sempre sinônimos idênticos","tipos de relevo","nomes de rios","Governo conduz Estado em dado contexto."),
Q("Rede geográfica é representada por:","ligações e fluxos","só área sem conexão","apenas largura do papel","somente clima","Redes organizam relações espaciais."),
Q("Qual exemplo de fluxo entre cidades?","deslocamento para serviços","fase da Lua isolada","rotação do planeta apenas","uma pedra sem deslocamento","Pessoas buscam serviços e recursos."),
Q("Globalização envolve:","intensificação de conexões","fim completo das fronteiras","igualdade econômica automática","ausência de circulação","Vínculos aumentam e não são uniformes."),
V("Nem todos os lugares participam dos fluxos globais da mesma forma.",true,"Existem desigualdades de acesso e poder."),
Q("Produção de alimento e sua venda em outra região são exemplos de:","circulação econômica","mudança de longitude da Terra","clima sem influência social","somente relevo natural","Mercadorias percorrem redes."),
Q("Uma linha de rede conceitual entre A e B indica:","relação ou fluxo","necessariamente estrada exata","trajeto seguro para criança","fronteira internacional definida","Rede abstrata não é rota."),
Q("Qual fonte oficial brasileira estuda relações entre cidades?","REGIC do IBGE","um mapa fictício anônimo","opinião sem dados","uma previsão de fase lunar","REGIC investiga rede urbana."),
V("Não se deve inferir todos os vínculos de um território só pelo seu tamanho.",true,"Relações sociais e fluxos precisam de dados.")
],"Trace quatro centros fictícios e setas de serviços/mercadorias; explique que é diagrama, não trajeto.",false,fig.rede),
L("ga1.4","Clima, ambiente e urbanização","Clima é conjunto de padrões de longo prazo; tempo é estado atmosférico em momento. Normais climatológicas do INMET usam períodos como 1991–2020, médias de 30 anos. Urbanização envolve aumento da participação de população urbana e mudanças na ocupação. Impermeabilização pode alterar escoamento e ampliar riscos conforme contexto. Use indicadores oficiais e não visite áreas de risco.",[
Q("Normais climatológicas do INMET 1991–2020 representam:","referência de longo prazo","uma previsão exata de amanhã","uma chuva de uma hora","um mapa de endereço de casa","São médias de período de 30 anos."),
Q("Uma previsão do tempo se refere a:","condição em curto prazo","clima de um século sozinho","densidade populacional","escala cartográfica","Tempo é condição atmosférica de curto prazo."),
Q("Urbanização pode envolver:","mudanças na ocupação","somente mudanças astronômicas","fim de toda atividade rural","apenas alteração de nomes de cidades","Espaço e população mudam."),
Q("Superfícies impermeáveis tendem a reduzir:","infiltração da água","rotação da Terra","longitude de um lugar","número de estações do ano","Água infiltra menos nessas superfícies."),
Q("Qual informação é útil para estudar enchentes em uma cidade?","dados de chuva e drenagem","palpite sobre cor de prédios","só opinião de um viajante","lista de nomes sem localização","Chuvas, relevo e ocupação influenciam."),
V("Um risco ambiental pode depender de exposição e vulnerabilidade, não apenas do fenômeno natural.",true,"Pessoas e condições do lugar importam."),
Q("Qual prática deixa a investigação mais segura?","consultar mapas de órgãos oficiais","visitar área inundada","medir com criança em rio cheio","subir encosta instável","Estudo documental é seguro."),
Q("Para comparar chuvas de dois lugares, confira:","mesmo período e unidade","apenas marca do computador","cor de cada gráfico","nome de quem tirou foto","Dados comparáveis exigem critérios."),
V("Uma média de clima não garante que todo dia tenha aquele valor.",true,"Valores reais variam."),
Q("No estudo da rede urbana, qual órgão brasileiro é referência de dados censitários?","IBGE","uma loja de ferramentas","um jornal sem fonte citada","um croqui imaginário","IBGE produz dados da população.")
],"Faça gráfico de chuva mensal fictícia; indique período, unidade e simulação. Pesquise norma climatológica oficial sem sair de local seguro.",true)
]);
const s=U("gs1","Cartografia, indicadores, redes e riscos","#9a3412","Analista do espaço geográfico",[
L("gs1.1","Escala, projeção e mapas temáticos","Em cartografia, a menor razão 1:n (maior denominador) tende a abranger área mais extensa para mesma folha, com generalização de detalhes. Projeções conservam certas propriedades em detrimento de outras: equivalentes preservam áreas relativas, conformes ângulos locais, e projeções equidistantes certas distâncias definidas, não todas. Mapas temáticos representam dados selecionados; a legenda deve indicar indicador, unidade, período e fontes.",[
N("Escala 1:250.000: 1 cm no mapa corresponde a quantos km?","2,5","250.000 cm=2,5 km.","km"),
N("Em 1:250.000, 8 cm equivalem a:",20,"8×2,5=20 km.","km"),
N("Distância fictícia 15 km em 1:500.000. Comprimento gráfico?",3,"1 cm=5 km; 15÷5=3.","cm"),
Q("Qual projeção conserva proporcionalmente áreas?","equivalente","conforme sem exceções de área","toda projeção plana","qualquer mapa sem escala","Equivalentes preservam áreas relativas."),
Q("Projeção conforme preserva principalmente:","ângulos locais","todas as áreas reais","todas distâncias do globo","volume de cada continente","Preserva ângulos localmente."),
V("Uma projeção equidistante mantém todas as distâncias entre quaisquer pontos.",false,"Mantém distâncias definidas, não todas."),
Q("Qual elemento é indispensável para comparar mapas temáticos?","legenda e fonte","apenas a mesma cor de fundo","mesmo tamanho de tela sempre","somente título sem data","Leia indicador, unidade, método e referência."),
Q("Qual escala mostra em geral mais detalhe da área representada?","1:10.000","1:1.000.000","1:500.000","1:100.000","É maior escala pelo menor denominador."),
Q("Um mapa temático de densidade deve indicar:","hab/km²","apenas habitantes sem área","quilômetros de rodovia somente","temperatura em °C","Densidade relaciona população e área."),
V("Uma anamorfose distorce áreas gráficas conforme indicador.",true,"É representação temática, não escala territorial comum.")
],"Compare duas escalas em uma folha e desenhe mapa temático fictício com legenda, unidade e fonte 'simulação de aula'."),
L("gs1.2","Indicadores demográficos e crítica de dados","Indicadores sintetizam informações; densidade = população/área, taxa de urbanização geralmente = população urbana/população total ×100, crescimento percentual = diferença/população inicial ×100. Use limites territoriais e anos comparáveis. Censo, estimativas e pesquisas amostrais não são a mesma fonte. Dados faltantes não equivalem a zero. Médias não explicam desigualdades internas.",[
N("Área fictícia 200 km² e população 30.000. Densidade?",150,"30.000÷200=150.","hab/km²"),
N("População total fictícia 50.000, urbana 40.000. Taxa urbana?",80,"40.000÷50.000×100=80.","%"),
N("População passa de 10.000 para 11.500. Variação percentual?",15,"1.500÷10.000×100=15.","%"),
Q("Censo e estimativa populacional são:","fontes metodologicamente distintas","sempre valores idênticos","qualquer opinião de rede social","dois nomes da mesma medição de clima","Censo enumera; estimativas usam metodologia demográfica."),
Q("Um campo sem dados deve ser tratado como:","ausente, não zero","zero automaticamente","média nacional por palpite","resultado inválido de todo país","Dado ausente não é ausência de casos."),
V("Duas taxas podem não ser comparáveis se o denominador ou território mudou.",true,"É necessário conferir critérios."),
N("Município fictício com taxa urbana 70% em 20.000 habitantes. População urbana?",14000,"0,70×20.000=14.000.","hab"),
Q("Para comparar Censo 2022 e estimativa de outro ano, registre:","ano e método","cor de cada tabela","marca da calculadora","só total sem fonte","Métodos e períodos importam."),
N("Taxa passa de 40% a 50%. Diferença em pontos percentuais?",10,"50−40=10 pontos percentuais.","p.p."),
V("Uma média municipal descreve de forma exata a condição de cada família.",false,"Médias podem esconder desigualdades.")
],"Crie tabela de municípios fictícios, calcule densidade e taxa urbana; identifique dados ausentes e fonte simulada.",false,fig.dens),
L("gs1.3","Rede urbana, território e mobilidade","Redes urbanas conectam centros por fluxos de serviços, pessoas, informação e bens. A REGIC 2018 do IBGE estuda hierarquia de cidades e regiões de influência, considerando municípios isolados e arranjos populacionais. Centralidade não é apenas população absoluta. Mobilidade cotidiana (deslocamentos de ida e volta) não equivale necessariamente a migração residencial. Não use dados individuais ou rotas reais.",[
Q("Qual pesquisa brasileira investiga rede urbana?","REGIC","normais climatológicas INMET","catálogo de biomas apenas","grade de coordenadas simples","REGIC do IBGE estuda influências."),
Q("Centralidade urbana envolve principalmente:","articulação e atração por serviços","somente área territorial","cor do mapa político","altitude média exclusiva","Mede relações e funções, não só tamanho."),
Q("Movimento cotidiano para trabalhar noutra cidade e voltar é exemplo de:","mobilidade pendular","migração residencial definitiva automática","emigração internacional sempre","mudança de coordenadas do continente","É deslocamento recorrente."),
Q("Cidades conectadas por serviços e comércio formam:","rede","uma única bacia hidrográfica necessariamente","mesmo município automaticamente","um bioma exclusivo","Rede descreve ligações."),
V("Uma cidade menor em população pode ter serviço que atrai pessoas de cidades maiores.",true,"Centralidade depende de funções e relações."),
N("Rede fictícia: A recebe 120 pessoas de B e 80 de C em um período. Total recebido?",200,"120+80=200.","pessoas"),
Q("Qual período documenta a referência estudada REGIC 2018?","2018","2022 obrigatoriamente","1991 sempre","2080 futuro","A edição é de 2018."),
Q("Se mapa de rede indica fluxo A→B, é correto concluir:","relação no indicador estudado","trajeto individual garantido","todos habitantes de A foram a B","uma rota segura em tempo real","A seta expressa relação agregada."),
V("Hierarquia de cidade não determina valor moral de seus moradores.",true,"Classificação de funções não é dignidade humana."),
Q("Centralidade e dados de mobilidade podem ajudar a planejar:","acesso a serviços","geolocalizar criança sem consentimento","divulgar dados individuais","garantir todo trajeto sem trânsito","Planejamento coletivo usa informações agregadas.")
],"Desenhe rede fictícia A/B/C/D com fluxos de serviços e indique período e limites, sem rotas reais.",false,fig.rede),
L("gs1.4","Água, clima e riscos: leitura responsável","Bacias são delimitadas por divisores de águas. Gestão de recursos hídricos usa regiões de planejamento que podem passar por limites políticos. Mudanças de uso do solo, chuvas e exposição/vulnerabilidade ajudam a explicar riscos. Normais climatológicas 1991–2020 do INMET são referência de 30 anos; não são previsões exatas. Alertas reais devem ser consultados em órgãos oficiais, e crianças não devem pesquisar em áreas de risco.",[
Q("Região hidrográfica é recorte de planejamento baseado em:","bacias ou grupos de bacias","somente limites municipais","eleições anuais","coordenadas de casa de moradores","O recorte utiliza relações hidrológicas."),
Q("Divisor topográfico de uma bacia separa:","direções de escoamento","todas as fronteiras de país","datas de censo","rendas individuais","Relevo orienta escoamento."),
Q("Uma normal climatológica é:","referência estatística de clima","alerta imediato de inundação","previsão exata de um horário","medição individual de um dia","Calculada sobre período histórico."),
N("Dados fictícios: chuvas 30, 40 e 50 mm em três dias. Total?",120,"30+40+50=120 mm.","mm"),
N("Nos mesmos dados, média diária?",40,"120÷3=40 mm.","mm"),
Q("Risco de desastre combina fenômeno com:","exposição e vulnerabilidade","cor da placa de rua","apenas latitude","preço de cada imóvel","A possibilidade de dano depende de contexto."),
V("Uma chuva extrema pode ter efeitos diferentes em locais distintos.",true,"Relevo, drenagem e ocupação influenciam."),
Q("Para verificar alerta real, use:","órgão oficial de alerta","simulação de aula","comentário anônimo sem data","mapa fictício de risco","Informação real depende de autoridades e dados atuais."),
Q("Qual atividade de pesquisa é adequada a estudantes?","analisar mapas públicos em local seguro","atravessar alagamento para medir","vistoriar encosta instável sozinho","entrar em área interditada","Observação documental evita exposição."),
V("Uma simulação escolar não é mapa oficial de risco e não autoriza deslocamento.",true,"Siga orientações oficiais, não modelos fictícios.")
],"Faça diagrama de bacia e gráfico fictício de chuvas; explique exposição, vulnerabilidade, data e limite da análise. Não visite áreas de risco.",true)
]);
const P=(lib,t,obj,pas)=>({n:1,lib,t,obj,mat:"Papel, lápis, régua comum, mapas públicos opcionais",pas,seg:"Só locais/dados fictícios ou públicos; sem dados pessoais, rotas reais ou visitas a risco.",des:"Indique fonte, data, unidade e limite do modelo."});
export default{
 chave:"geografia",nome:"Geografia",titulo:"Curso de Geografia",subtitulo:"Lugares, paisagens, mapas, relações entre natureza e sociedade. Do croqui à análise de dados e redes.",
 cores:{pri:"#0f766e",pri2:"light-dark(#115e59,#5eead4)",sombra:"#134e4a",acc:"#f59e0b",bg:"light-dark(#f0fdfa,#0d1917)",line:"light-dark(#cce7dd,#2d4138)",card:"light-dark(#e4f4ec,#172b25)"},
 niveis:[[0,"Aprendiz"],[1200,"Cartógrafo"],[2800,"Explorador"],[4800,"Analista"]],meta:["Meta cumprida!","Explore o mapa hoje"],ilustracoes:true,
 link:{t:"Mapas do IBGE — Educa",txt:"Mapas públicos do Brasil e do mundo e links para o Atlas Escolar. Verifique fonte, data e edição; não são mapas de localização pessoal.",url:"https://educa.ibge.gov.br/jovens/material-de-estudo/mapas",a:"Consultar mapas oficiais"},
 regrasTitulo:"Regras de estudo de Geografia",fontesTitulo:"Referências de Geografia",
 regras:["Indique título, orientação, legenda, fonte, período, unidade e escala de mapa quando aplicável.","Distinga coordenada real de grade fictícia; não divulgue endereço ou rota pessoal.","Não transforme modelo escolar em navegação ou alerta real.","Compare dados de períodos e territórios compatíveis; ausência de dado não é zero.","Cuide dos lugares e respeite diferentes comunidades. Não visite áreas de risco."],
 base:"BNCC/MEC, Geografia no Ensino Fundamental e Ciências Humanas no Ensino Médio; IBGE (cartografia, regiões, biomas, Censo, REGIC), ANA (bacias), INMET (normais climatológicas) e Cemaden Educação. Exemplos e esquemas próprios, não cobertura integral nem mapa executivo, alerta real ou orientação de navegação.",
 material:"Papel, lápis, régua comum e mapas públicos opcionais com adulto. Todas as atividades podem ser feitas em papel.",
 fontes:[
 {t:"Prefeitura de Florianópolis — configuração insular e continental (p. 24)",url:"https://strapi.redeplanejamento.pmf.sc.gov.br/uploads/Rios_Urbanos_Etapa_6_7d591b95f6.pdf#page=24"},
 {t:"INMET — gráficos climatológicos de referência",url:"https://portal.inmet.gov.br/servicos/gr%C3%A1ficos-climatol%C3%B3gicos"},
 {t:"IBGE — cartografia temática (Atlas Escolar, p. 15)",url:"https://www.ibge.gov.br/biblioteca/visualizacao/livros/liv44152_cap2.pdf#page=15"},
 {t:"ANA — usos consuntivos e não consuntivos",url:"https://www.gov.br/ana/pt-br/assuntos/gestao-das-aguas/usos-da-agua"},
 {t:"IBGE — o que é PIB e PIB per capita",url:"https://www.ibge.gov.br/explica/pib.php"},
 {t:"Cemaden Educação — glossário de riscos e vulnerabilidade",url:"https://educacao.cemaden.gov.br/glossario/"},
 {t:"BNCC — Geografia anos iniciais",url:"https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=373"},
 {t:"BNCC — Geografia anos finais",url:"https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=387"},
 {t:"BNCC — Ciências Humanas e Sociais Aplicadas no Ensino Médio",url:"https://www.gov.br/mec/pt-br/cne/bncc_ensino_medio.pdf#page=134"},
 {t:"IBGE Educa — Atlas Geográfico Escolar digital",url:"https://educa.ibge.gov.br/jovens/material-de-estudo/material-age/23119-atlas-geografico-escolar-versao-digital.html"},
 {t:"IBGE — Noções Básicas de Cartografia",url:"https://biblioteca.ibge.gov.br/visualizacao/livros/liv8595_v1.pdf#page=22"},
 {t:"IBGE Educa — projeções e mapas",url:"https://educa.ibge.gov.br/jovens/materias-especiais/23053-um-mundo-inteiro-numa-folha-de-papel.html"},
 {t:"IBGE — divisão territorial",url:"https://educa.ibge.gov.br/criancas/brasil/2850-nosso-territorio/19637-divisao-territorial.html"},
 {t:"IBGE — biomas",url:"https://www.ibge.gov.br/geociencias/cartas-e-mapas/informacoes-ambientais/15842-biomas.html"},
 {t:"IBGE Educa — biomas brasileiros",url:"https://educa.ibge.gov.br/jovens/conheca-o-brasil/territorio/18307-biomas-brasileiros.html"},
 {t:"ANA — regiões hidrográficas do Brasil",url:"https://www.gov.br/ana/pt-br/assuntos/gestao-das-aguas/panorama-das-aguas/regioes-hidrograficas"},
 {t:"ANA — Região Hidrográfica Atlântico Sul",url:"https://www.gov.br/ana/pt-br/assuntos/gestao-das-aguas/panorama-das-aguas/regioes-hidrograficas/regiao-hidrografica-atlantico-sul"},
 {t:"ANA — Região Hidrográfica Uruguai",url:"https://www.gov.br/ana/pt-br/assuntos/gestao-das-aguas/panorama-das-aguas/regioes-hidrograficas/regiao-hidrografica-uruguai"},
 {t:"IBGE — Santa Catarina, dados e referências",url:"https://www.ibge.gov.br/cidades-e-estados/sc/"},
 {t:"IBGE — Florianópolis, dados e referências",url:"https://www.ibge.gov.br/cidades-e-estados/sc/florianopolis"},
 {t:"IBGE — Censo Demográfico e estatísticas",url:"https://www.ibge.gov.br/censo.html"},
 {t:"IBGE — anamorfose em mapas",url:"https://educa.ibge.gov.br/jovens/conheca-o-brasil/populacao/20815-anamorfose.html"},
 {t:"IBGE — REGIC, rede urbana",url:"https://www.ibge.gov.br/geociencias/cartas-e-mapas/redes-geograficas/15798-regioes-de-influencia-das-cidades.html"},
 {t:"INMET — Normais Climatológicas 1991–2020",url:"https://portal.inmet.gov.br/normais"},
 {t:"Cemaden Educação — estudos de risco",url:"https://educacao.cemaden.gov.br/inscricoes/educacao-ambiental-ciencia-cidada-e-alertas-para-desastres-socioambientais/"}
 ],
 cursos:{"6-8":{faixa:"6 a 8 anos",leitor:true,unidades:[k,etapa2.unidades["6-8"]]},"9-12":{faixa:"9 a 12 anos",unidades:[j,etapa2.unidades["9-12"]]},"13-15":{faixa:"13 a 15 anos",unidades:[a,etapa2.unidades["13-15"]]},"16-18":{faixa:"16 a 18 anos",unidades:[s,etapa2.unidades["16-18"]]}},
 projetos:{
 "6-8":[P("gk1.4","Meu croqui fictício","Representar lugar e paisagem sem endereço real.",["Desenhar um parque fictício.","Marcar quatro pontos cardeais.","Criar legenda e título.","Indicar cuidado ambiental."]),...etapa2.projetos["6-8"]],
 "9-12":[P("gj1.4","Caderno de mapas do Brasil","Comparar território, escalas e biomas.",["Consultar mapa público IBGE.","Listar regiões e SC.","Desenhar bacia fictícia.","Fazer fichas de seis biomas e costa."]),...etapa2.projetos["9-12"]],
 "13-15":[P("ga1.4","População e fluxos em mapas","Construir mapa e cálculos simulados.",["Indicar coordenadas fictícias.","Calcular densidades.","Desenhar rede de centros.","Criar gráfico de dados fictícios com unidade."]),...etapa2.projetos["13-15"]],
 "16-18":[P("gs1.4","Leitura crítica do território","Comparar dados e representar relações sem confundir modelos e fatos.",["Escolher indicador ou período público.","Elaborar mapa temático fictício com legenda.","Calcular indicadores com dados simulados.","Discutir limitações e consultar fonte institucional."]),...etapa2.projetos["16-18"]]
 }};
