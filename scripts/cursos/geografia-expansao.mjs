/** Segunda trilha de Geografia: território, dados e representações. */
const Q=(p,a,b,c,d,e)=>["mc",p,[a,b,c,d],0,e],N=(p,a,e,u)=>["num",p,String(a),e,u||"sem unidade"],V=(p,a,e)=>["vf",p,a,e];
const SEG="Use dados fictícios ou mapas públicos. não divulgue geolocalização pessoal, não trace endereços ou rotas reais de crianças, não visite áreas de risco. Mapas escolares não são navegação nem alertas reais.";
const L=(id,t,ideia,q,txt,boss=false,fig=null)=>({id,t,ideia,q,boss,...(fig?{fig}:{}),m:{t:"Caderno de Geografia",txt,mat:"Papel, lápis e régua comum",seg:SEG}});
const U=(id,t,cor,ins,licoes)=>({n:2,t,cor,ins:{id,t:ins},licoes});
const T=(x,y,t)=>'<text x="'+x+'" y="'+y+'" font-size="12" fill="currentColor" stroke="none" text-anchor="middle">'+t+'</text>';
const F=(a,b)=>'<svg viewBox="0 0 320 180" role="img" aria-label="'+a+'" style="width:100%;max-width:400px;height:auto;display:block;margin:4px auto;color:inherit;font:12px system-ui,sans-serif"><g stroke="currentColor" stroke-width="1.6" fill="none">'+b+'</g></svg>';
const fig={
 water:F("Esquema fictício de nascente, rio, dois afluentes e foz.",'<path d="M60 45Q140 70 150 88T260 138M78 116Q125 110 150 88M185 28Q186 60 176 102"/> <circle cx="60" cy="45" r="5"/> <path d="M259 130l12 9-12 7M39 38L18 72h42" />'+T(50,24,"Nascente")+T(68,140,"Afluente")+T(200,20,"Afluente")+T(266,160,"Foz")+T(167,131,"Rio")),
 island:F("Ilha e continente em esquema, não mapa real.",'<rect x="20" y="26" width="91" height="124" rx="7" fill="currentColor" opacity=".12"/><ellipse cx="235" cy="90" rx="43" ry="61" fill="currentColor" opacity=".18"/><path d="M110 84H192M110 97H192"/>'+T(65,90,"Continente")+T(235,90,"Ilha")+T(151,77,"Ponte")+T(150,151,"Água")+T(160,170,"Modelo, não escala")),
 legend:F("Mapa fictício de quatro regiões, valores A 5, B 15, C 25, D 35 e classe baixa/alta.",'<rect x="33" y="25" width="110" height="54" fill="currentColor" opacity=".08"/><rect x="145" y="25" width="110" height="54" fill="currentColor" opacity=".18"/><rect x="33" y="81" width="110" height="54" fill="currentColor" opacity=".33"/><rect x="145" y="81" width="110" height="54" fill="currentColor" opacity=".48"/>'+T(88,57,"A: 5")+T(200,57,"B: 15")+T(88,113,"C: 25")+T(200,113,"D: 35")+T(160,158,"Valores fictícios")),
 layers:F("Três camadas separadas: áreas, rios e pontos, com base espacial comum.",'<rect x="50" y="20" width="200" height="38"/><rect x="50" y="70" width="200" height="38"/><rect x="50" y="120" width="200" height="38"/><path d="M100 20v38M190 20v38M60 99Q110 72 160 92T240 82"/><circle cx="110" cy="140" r="5" fill="currentColor"/><circle cx="193" cy="140" r="5" fill="currentColor"/>'+T(150,46,"Áreas")+T(150,85,"Rios")+T(150,151,"Pontos"))
};
const k=U("gk2","Água, tempo e cuidado dos lugares","#0f766e","Cartógrafo atento",[
L("gk2.1","Rios, nascente e foz","Rios são cursos de água que podem receber outros rios, chamados afluentes. Nascente é uma origem de fluxo e foz, onde o curso termina em outro corpo de água. Não visitar nascentes, rios ou encostas reais; representação em papel.",[
Q("O local onde um rio pode começar chama-se:","Nascente","Foz","Oceano","Montanha sempre","Origem."),
Q("Rio que deságua em outro rio é:","Afluente","Planeta","Estrada","Nuvem","Afluente."),
Q("Onde um rio termina ao entrar em outro corpo de água?","Foz","Nascente","Topo","Rua","Foz."),
Q("Qual elemento é representado por linha em muitos mapas?","Rio","Dia da semana","Música","Massa","Convenção cartográfica."),
V("Todos os rios têm o mesmo tamanho.",false,"Variam."),
Q("Qual recurso corre em um rio?","Água","Fogo","Vidro","Tinta","Água."),
Q("Qual atitude preserva um rio?","Não jogar lixo","Jogar óleo","Abrir esgoto","Pegar animais","Cuidado ambiental."),
Q("Para aprender sobre curso de água, usamos:","Desenho fictício","Entrar em rio","Visitar encosta","Pegar água desconhecida","Somente papel."),
V("Rios podem fazer parte de uma rede.",true,"Afluentes e curso principal."),
Q("Em um desenho, setas podem indicar:","Direção do fluxo","Peso exato","Volume real","Endereço","Modelo.")
],"Desenhe uma nascente, dois afluentes e a foz com setas. Não visite rios reais.",false,fig.water),
L("gk2.2","Tempo atmosférico e rotina","Tempo atmosférico descreve condições de um lugar em determinado momento: chuva, vento, calor ou frio. Clima envolve padrões ao longo de períodos. Os exemplos são imaginários; não sair em tempestades ou coletar dados perto de risco.",[
Q("Qual indica condição do tempo?","Chuva","Dia do mês","Nome da cidade","Cor do papel","Condição atmosférica."),
Q("Qual instrumento é associado à medição de temperatura?","Termômetro","Balança","Relógio","Mapa","Identificação, sem manusear."),
Q("Qual indica movimento do ar?","Vento","Nuvem sempre","Areia","Mapa","Vento."),
Q("Dois dias podem ter condições de tempo:","Diferentes","Sempre iguais","Sem temperatura","Sempre de verão","Tempo varia."),
V("Um dia frio prova que todo o clima do lugar mudou.",false,"Clima envolve períodos longos."),
Q("Qual registro imagina dia ensolarado?","Sol desenhado","Senha","Endereço","Peso do lápis","Símbolo."),
Q("Durante tempestade, para esta atividade devemos:","Ficar em local seguro com adulto","Sair para medir vento","Ir a margem de rio","Subir morro","Não visitar áreas de risco."),
Q("Qual fonte institucional fornece informações meteorológicas?","INMET","Uma carta fictícia","Uma loja qualquer","Um desenho sozinho","Instituto Nacional de Meteorologia."),
V("Chuva e vento podem ser registrados por símbolos.",true,"Representação."),
Q("Qual tabela serve para o exercício?","Dias fictícios e símbolos","Endereços de colegas","Rotas de crianças","Fotos de casa","Privacidade.")
],"Crie uma semana fictícia de tempo com símbolos, compare dois dias e registre que não é previsão."),
L("gk2.3","Ilha, continente e costa","Uma ilha é porção de terra cercada de água; continente é grande extensão terrestre. Costa é região de contato entre terra e mar. Municipalidades podem incluir ilhas e porção continental. Não visitar praia, ponte ou costão para essa tarefa.",[
Q("Porção de terra cercada de água é:","Ilha","Montanha sempre","Rio","Nuvem","Definição."),
Q("A região de contato entre terra e mar chama-se:","Costa","Interior sempre","Planeta","Vale sempre","Costa."),
Q("Ponte pode ligar:","Duas porções de terra","Dois planetas","Dois dias","Duas cores","Ligação construída."),
Q("Qual mapa representa ilha?","Terra desenhada cercada de água","Linha reta de calendário","Tabela de altura","Gráfico de temperatura","Representação."),
V("Todo município litorâneo fica inteiramente em uma ilha.",false,"Há configurações distintas."),
Q("Qual elemento da paisagem costeira é natural?","Praia","Edifício","Rodovia","Ponte","Praia."),
Q("Maior extensão terrestre é chamada:","Continente","Afluente","Foz","Praça","Conceito."),
Q("Que recurso usamos na missão?","Esquema em papel","Praia perigosa","Ponte movimentada","Barco","Não visitar."),
V("Uma ilha pode ter diferentes paisagens.",true,"Relevo e ocupação variam."),
Q("Um desenho escolar da costa serve para:","Representar relações espaciais","Navegar com segurança real","Substituir mapa oficial","Prever ondas","Somente modelo.")
],"Desenhe ilha e continente fictícios, água e ligação imaginária. Identifique o desenho como sem escala.",false,fig.island),
L("gk2.4","Serviços e cuidado do espaço público","Comunidades têm espaços e serviços variados: abastecimento de água, coleta de resíduos, escola, transporte público. Cuidar de áreas públicas e usar recursos com responsabilidade ajuda a convivência. Não realizar visitas, manusear resíduos nem divulgar rotinas pessoais.",[
Q("Qual serviço retira resíduos conforme organização pública?","Coleta de resíduos","Rosa dos ventos","Calendário","Relevo","Serviço."),
Q("Qual lugar é destinado a atividades educacionais?","Escola","Rio","Oceano","Montanha","Escola."),
Q("Qual serviço ajuda a levar água tratada a moradores?","Abastecimento","Biblioteca","Museu","Rádio","Sistema de água."),
Q("Praças podem ser espaços de:","Convivência","Somente armazenar água","Medir altitude só","Transporte de navios","Uso coletivo."),
V("Todos os bairros têm exatamente os mesmos serviços.",false,"Acesso pode variar."),
Q("Qual atitude ajuda a cuidar dos espaços?","Não jogar resíduos na rua","Quebrar bancos","Arrancar placas","Pegar lixo perigoso","Cuidado."),
Q("Qual é uma forma de representar serviços num mapa fictício?","Símbolos na legenda","Nomes completos de alunos","Endereço real de casa","Senhas","Símbolos."),
Q("Um serviço de transporte público pode conectar:","Locais diferentes","Planetas sempre","Dias da semana","Temperaturas","Rede."),
V("Para mapear uma comunidade fictícia, não é preciso mostrar casa real.",true,"Privacidade."),
Q("Qual tarefa é adequada?","Desenhar praça imaginária","Fotografar endereço de criança","Visitar aterro","Coletar lixo perigoso","Papel.")
],"Faça croqui imaginário com quatro serviços, uma praça, legenda e cuidados. Não represente endereço ou percurso pessoal.",true)
]);
const j=U("gj2","Santa Catarina, climas, água e mapas","#1d4ed8","Leitor de território",[
L("gj2.1","Santa Catarina e Florianópolis","Santa Catarina é estado da região Sul do Brasil. Florianópolis é sua capital, município predominantemente insular com porção continental. Mapas públicos do IBGE e da prefeitura ajudam a diferenciar estado, município e ilha. Não traçar endereços ou rotas pessoais.",[
Q("Santa Catarina pertence à região:","Sul","Norte","Nordeste","Centro-Oeste","Divisão regional do IBGE."),
Q("Capital catarinense:","Florianópolis","Curitiba","Porto Alegre","Joinville","IBGE."),
Q("Florianópolis inclui:","Ilha e porção continental","Apenas continente","Apenas ilha sem porção continental","Todo estado","Configuração municipal."),
Q("Estado e município são:","Escalas administrativas distintas","Sempre a mesma coisa","Planetas diferentes","Mapas sem limites","Divisão territorial."),
Q("Qual oceano banha litoral catarinense?","Atlântico","Pacífico","Índico","Ártico","Costa brasileira."),
V("Uma ilha administrativa é sempre um município inteiro.",false,"Limites naturais e administrativos diferem."),
Q("Qual fonte mostra dados oficiais municipais?","IBGE Cidades e Estados","Mapa inventado no caderno","Comentário sem fonte","A foto de casa","Fonte pública."),
Q("Florianópolis e Joinville são:","Municípios catarinenses","Regiões do Brasil","Países","Oceanos","Divisão."),
V("Um mapa escolar precisa indicar se está sem escala.",true,"Limites da representação."),
Q("Qual tarefa respeita privacidade?","Localizar SC em mapa público","Traçar ida de criança à escola","Marcar endereço familiar","Divulgar rota diária","Sem dado pessoal.")
],"Localize Brasil, Sul, SC e Florianópolis em referências públicas; desenhe esquema insular/continental sem escala e sem rotas reais."),
L("gj2.2","Climas, temperaturas e vegetação","Clima descreve padrões atmosféricos em períodos longos. Normais climatológicas do INMET resumem observações históricas, tradicionalmente em períodos de 30 anos. Vegetação responde a clima, água, solos e história, não a temperatura isolada.",[
Q("Tempo atmosférico se refere a:","Condições num momento","Padrão de séculos sempre","Divisão de país","Volume de oceano","Distinção."),
Q("Normais climatológicas utilizam tipicamente períodos de:","30 anos","1 dia","1 semana","300 anos","INMET."),
N("Temperaturas hipotéticas 18, 20, 22 °C. Média em °C?","20","(18+20+22)÷3.","°C"),
Q("Vegetação depende de fatores como:","Clima, solo e água","Somente nome de cidade","Cor do mapa","Idade do aluno","Interações."),
Q("Uma normal histórica é:","Referência média de período","Previsão exata para amanhã","Alerta de emergência","Temperatura de cada dia","Contexto."),
V("Uma onda de frio isolada prova mudança de clima.",false,"Análise requer série."),
Q("Um gráfico de chuva mensal usa frequentemente:","Milímetros","Quilogramas","Volts","Hertz","Precipitação."),
N("Série fictícia de chuva 30, 45 e 25 mm. Total em mm?","100","30+45+25.","mm"),
Q("Qual fonte de clima histórica é institucional?","INMET","Comentário sem data","Foto sem local","Caderno sem fonte","Fonte."),
V("Dados de estações diferentes devem ser comparados com método.",true,"Local, período e unidade.")
],"Faça gráfico fictício de temperatura e chuva em três meses. Identifique unidade, fonte simulada e limite."),
L("gj2.3","Água, bacias e usos","A água tem usos como abastecimento, agricultura, indústria e lazer. Uma bacia hidrográfica reúne área drenada para um curso ou sistema de saída. Qualidade e quantidade importam. Saneamento envolve serviços e ações, não uma atividade de experimentação em casa.",[
Q("Uma bacia hidrográfica é área drenada para:","Curso ou sistema de rios","Qualquer país","Uma rua sempre","Um lago obrigatoriamente","Conceito."),
Q("Qual é uso da água?","Abastecimento humano","Formação de calendário","Emissão de luz de papel","Medição de som","ANA."),
Q("Irrigação se relaciona com:","Agricultura","Navegação espacial","Calendário","Óptica","Uso."),
Q("Saneamento pode incluir:","Abastecimento e esgotamento sanitário","Apenas transporte aéreo","Somente indústria","Só iluminação","Serviços."),
V("Água visualmente limpa garante potabilidade.",false,"Qualidade depende de avaliação."),
N("Em cenário fictício, 40 L + 25 L de usos somam quantos litros?","65","40+25.","L"),
Q("Qual atividade pode afetar qualidade de um rio?","Lançamento inadequado de resíduos","Leitura de um mapa","Desenho de uma folha","Contar dias no calendário","Poluição."),
Q("Qual instituição fornece panorama hídrico nacional?","ANA","Arquivo Nacional só","Biblioteca municipal qualquer","Uma oficina","Agência."),
V("Bacias não precisam coincidir com limites municipais.",true,"Limites naturais e administrativos."),
Q("Qual atividade escolar é segura?","Desenhar usos em bacia fictícia","Coletar água desconhecida","Entrar em rio","Abrir esgoto","Papel.")
],"Desenhe uma bacia imaginária e quatro usos da água. Faça tabela de valores fictícios em litros, sem manusear água real."),
L("gj2.4","Mapas temáticos e legenda","Mapas temáticos representam um tema por símbolos, cores, classes ou tamanhos. Legenda, título, unidade, escala e fonte ajudam a interpretar. O desenho de quatro áreas a seguir é fictício; não representa municípios reais.",[
Q("Qual é o objetivo de um mapa temático?","Mostrar um tema espacial","Mostrar tudo sem seleção","Substituir todos os documentos","Mostrar só texto","Tema."),
Q("O que informa significado de símbolos?","Legenda","Moldura apenas","Cor do nome do autor","Peso do papel","Legenda."),
Q("Qual unidade cabe em mapa de precipitação?","mm","kg","V","Hz","Milímetros."),
Q("Qual área do esquema possui valor 25?","C","A","B","D","Leia valor da figura."),
N("Diferença entre D=35 e A=5 no esquema?","30","35−5.",""),
V("O gráfico fictício representa dados reais de SC.",false,"Modelo inventado."),
Q("Fonte do desenho fictício deve indicar:","Simulação","Censo oficial inexistente","Endereço de aluno","Foto de casa","Transparência."),
Q("Qual elemento ajuda a saber relação de distância do mapa?","Escala","Data sozinha","Cor do título","Nome da cidade","Escala."),
V("Dois mapas com classes diferentes precisam ser comparados com cautela.",true,"Legendagem influencia."),
Q("Qual é tarefa adequada?","Criar mapa temático fictício","Traçar rotas de colegas","Usar mapa como alerta real","Visitar local de risco","Papel.")
],"Faça mapa de quatro regiões fictícias e legenda de duas classes. Explique o significado de unidade e fonte.",true,fig.legend)
]);
const a=U("ga2","Redes, economia, cartografia e ambiente","#7c3aed","Analista espacial",[
L("ga2.1","Cartografia temática e escolha de classes","Mapas temáticos codificam valores ou categorias. Classes devem ser explicadas na legenda; escala, fonte e período precisam estar explícitos. Taxas e contagens absolutas respondem perguntas diferentes. Modelos fictícios não representam territórios reais.",[
Q("Mapa temático pode expressar:","Distribuição de fenômeno espacial","Todo conhecimento de um território","Somente distância","Uma verdade sem fonte","Tema."),
Q("Uma legenda de classes informa:","Intervalos e símbolos","ID pessoal de moradores","Horário da escola","Apenas autoria","Interpretar valores."),
Q("Mapa de quantidade absoluta de população difere de densidade porque:","Densidade relaciona população à área","Contagem sempre equivale à taxa","Ambos usam mesma unidade","Um não tem dados","Grandezas."),
N("Região fictícia 200 habitantes em 20 km². Densidade em hab/km²?","10","200÷20.","hab/km²"),
Q("Fonte e data ajudam a:","Avaliar comparabilidade","Garantir ausência de erro","Substituir legenda","Eliminar contexto","Documentação."),
V("Mudar os limites de classes pode alterar percepção do mapa.",true,"Decisão de visualização."),
N("Valores fictícios 5,15,25,35. Amplitude?","30","35−5.",""),
Q("Um mapa de tipo de solo indica geralmente:","Categorias qualitativas","ID de cada pessoa","Tempo de viagem real","Receita econômica individual","Tema categórico."),
Q("Qual é representação adequada de uma taxa municipal?","Legenda com unidade e intervalos","Número sem unidade","Endereço residencial","Símbolo sem legenda","Leitura."),
V("Um mapa escolar sem escala serve para navegação real.",false,"Modelo.")
],"Crie dois mapas fictícios com mesmos quatro valores e classes diferentes. Compare o efeito da classificação."),
L("ga2.2","Fluxos de produção e circulação","Produtos e serviços circulam por redes de transporte, comunicação, comércio e logística. Setores econômicos são categorias de atividades, mas cadeias produtivas interligam setores. Fluxos representados por setas têm origem, destino, volume e período; não descrever rotas pessoais.",[
Q("Setor primário está ligado principalmente a:","Extração e produção agropecuária","Serviços bancários exclusivamente","Fabricação exclusiva","Somente internet","Classificação."),
Q("Setor secundário está ligado principalmente a:","Transformação industrial","Pesca artesanal somente","Venda varejista","Ensino apenas","Transformação."),
Q("Setor terciário inclui geralmente:","Comércio e serviços","Somente agricultura","Somente mineração","Somente extrativismo","Atividades."),
N("Três fluxos fictícios de 20, 30 e 40 toneladas somam quantas toneladas?","90","20+30+40.","t"),
Q("Uma cadeia produtiva pode envolver:","Vários setores econômicos","Só um setor sempre","Nenhum transporte","Só um país sempre","Integração."),
V("Volume de mercadorias e valor monetário são grandezas distintas.",true,"Massa e dinheiro."),
Q("Setas em mapa de fluxos indicam:","Origem e destino","Endereço de criança obrigatoriamente","Temperatura da cidade","Altitude apenas","Representação."),
N("Fluxo fictício de 80 t, 25% a um destino. Quantas toneladas?","20","80×0,25.","t"),
Q("Para comparar comércio entre dois anos, precisamos de:","Unidades, preços e períodos comparáveis","Cor do gráfico","Nome da escola","Foto pessoal","Contexto."),
V("Dados fictícios de circulação não são rotas reais.",true,"Modelo.")
],"Desenhe rede fictícia de produção com três centros A/B/C e fluxos inventados. Compare quantidade e valor e declare que não são rotas reais."),
L("ga2.3","Séries de clima e mudanças espaciais","Temperatura e precipitação variam no espaço e tempo. Dados de estações requerem localização pública, período, unidades e método. Normais de 30 anos são referências climáticas, não previsão instantânea. Um conjunto curto fictício não prova tendência longa.",[
N("Temperaturas fictícias de 17, 20 e 23 °C. Média?","20","60÷3.","°C"),
N("Precipitações fictícias de 40, 50 e 70 mm. Total?","160","40+50+70.","mm"),
Q("Uma série climática histórica deve informar:","Período e método","Apenas nome do leitor","Cor do gráfico","Endereço pessoal","Contexto."),
Q("Normal climatológica é referência de:","Médias de período longo","Temperatura de todo dia igual","Previsão individual","Alerta real","Clima."),
V("Uma semana de valores fictícios prova mudança climática regional.",false,"Não é evidência."),
Q("Altitude, latitude e maritimidade podem influenciar:","Características climáticas","Unidade de moeda","Ordem alfabética","Tamanho de caderno","Geografia física."),
Q("Qual medida expressa variação deste conjunto 15, 19, 24 °C?","Amplitude de 9 °C","Média de 9 °C","Total de 9 °C","Duração de 9 anos","Max−min."),
N("De 120 mm fictícios para 150 mm, aumento em mm?","30","150−120.","mm"),
Q("Estações diferentes podem apresentar:","Condições e séries distintas","Dados sempre idênticos","Mesma altitude universal","Mesmo período garantido","Comparação."),
V("Métodos e referências institucionais são importantes para comparação.",true,"Dados verificáveis.")
],"Crie série fictícia de quatro meses com chuva e temperatura, calcule total, média, amplitude e discuta limites."),
L("ga2.4","Uso da água, qualidade e território","Gestão hídrica considera quantidade, qualidade, demandas e bacias. Usos consuntivos envolvem retirada e consumo parcial ou total, enquanto não consuntivos dependem da água disponível. A distribuição é questão técnica, social e ambiental. Não abrir instalações ou coletar água real.",[
Q("Qual exemplo de uso consuntivo segundo ANA?","Irrigação","Navegação","Lazer em rio","Pesca de passagem","Retirada e consumo."),
Q("Qual exemplo de uso não consuntivo em geral?","Navegação","Consumo doméstico","Irrigação","Retirada para indústria","Depende da disponibilidade."),
N("Uso fictício total de 200 L: 30% para setor A. Quantos litros?","60","200×0,30.","L"),
Q("Qualidade da água pode afetar:","Usos possíveis e ecossistemas","Unidade de tempo","Nome da bacia","Cor da legenda apenas","Condição do recurso."),
V("A água disponível em toda bacia é sempre constante.",false,"Pode variar."),
Q("Gestão da água deve considerar:","Demandas e disponibilidade","Preço de mapa apenas","Cor do rio","Nome do morador","Dimensões diversas."),
N("Setor hipotético consome 40 L de 160 L. Percentual?","25","40÷160×100.","%"),
Q("Um conflito hídrico pode surgir de:","Demandas concorrentes e limitação de recurso","Todos terem água infinita","Mesma cor de mapa","Ausência de uso","Contexto."),
Q("A ANA disponibiliza:","Informações sobre recursos hídricos","Garantia de potabilidade de qualquer água","Mapa de todas as rotas pessoais","Diagnóstico clínico","Fonte institucional."),
V("Tabela fictícia não autoriza cobrança ou decisão de captação real.",true,"Não é projeto.")
],"Faça tabela de demandas de água fictícias e calcule percentuais. Indique limites e não proponha intervenção real.",true)
]);
const s=U("gs2","Camadas espaciais, indicadores e riscos","#b45309","Investigador do território",[
L("gs2.1","Camadas espaciais e leitura crítica","Geoprocessamento organiza informação espacial por camadas, como limites, rios ou equipamentos públicos. Para sobrepor mapas reais, sistema de referência, escala, data e qualidade dos dados precisam ser compatíveis. O esquema a seguir é fictício, não contém coordenadas residenciais.",[
Q("Uma camada espacial pode representar:","Uma categoria de informação geográfica","Qualquer texto sem localização","Senha individual","Somente som","Tema."),
Q("No esquema, qual camada representa cursos de água?","Rios","Pontos","Áreas","Nenhuma","Leia a legenda."),
Q("Camadas precisam compartilhar referência compatível para:","Sobreposição espacial coerente","Eliminar toda incerteza","Provar causalidade automaticamente","Garantir fonte verdadeira","Compatibilidade."),
Q("A precisão de um mapa depende de:","Escala, dados e método","Somente cor","Tamanho do título","Nome do operador","Qualidade."),
N("Área fictícia 500 km²; camada seleciona 20%. Área em km²?","100","500×0,20.","km²"),
V("Uma sobreposição mostra coincidência espacial, não causalidade automática.",true,"Análise requer evidência."),
Q("Dado ausente em camada deve ser:","Sinalizado","Convertido sempre em zero","Inventado","Ignorado sem nota","Transparência."),
Q("Qual fonte de mapa real é adequada?","Instituição com metadados","Imagem sem origem","Endereço privado copiado","Desenho fictício tratado como dado","Metadados."),
N("Região fictícia de 80 km², classe A 30 km². Classe restante?","50","80−30.","km²"),
V("Uma imagem de satélite qualquer autoriza divulgar rota pessoal.",false,"Privacidade.")
],"Desenhe três camadas fictícias com uma base espacial comum. Declare data simulada, unidades e limites.",false,fig.layers),
L("gs2.2","PIB, população e desigualdade","PIB é fluxo de bens e serviços finais produzidos em determinado período. PIB per capita é razão entre PIB e população; não mede diretamente renda individual, distribuição, saúde ou educação. Indicadores devem explicitar metodologia, unidade e ano. Não coletar dados financeiros pessoais.",[
Q("PIB mede principalmente:","Fluxo de produção final em período","Estoque de dinheiro acumulado","Renda de cada habitante","Qualidade de vida integral","IBGE."),
N("PIB fictício R$2.000.000 e população 100 habitantes. PIB per capita em reais?","20000","2.000.000÷100.","R$"),
Q("PIB per capita é:","Razão PIB/população","Renda pessoal de todo cidadão","Mediana de salário obrigatória","Desigualdade por si só","Indicador agregado."),
Q("Qual outro indicador ajuda a investigar distribuição?","Distribuição da renda","Somente longitude","Cor em mapa","Artigo de opinião sem dados","Complementar."),
V("PIB per capita elevado garante que todas as pessoas tenham renda alta.",false,"Não mede distribuição."),
N("No cenário fictício, 120 atendimentos para população de 1.000. Taxa por 100 habitantes?","12","120÷1000×100.","por 100"),
Q("Comparar PIB nominal de anos diferentes requer considerar:","Preços, período e método","Cor do gráfico","Nome do município apenas","Número de folhas","Inflação/comparabilidade."),
Q("Dados individuais financeiros de colegas devem ser:","Não coletados","Coletados com nomes","Publicados no mapa","Usados como exercício","Privacidade."),
N("População fictícia 2400 e 600 pessoas em categoria A. Percentual?","25","600÷2400×100.","%"),
V("Um indicador isolado não esgota a realidade social.",true,"Precisamos de contexto.")
],"Crie tabela de três cidades fictícias, calcule PIB per capita e dois indicadores adicionais. Explique por que média não é renda individual."),
L("gs2.3","Mobilidade, redes urbanas e matriz de fluxos","Mobilidade é deslocamento de pessoas e bens; redes urbanas conectam localidades por diferentes serviços. Matrizes origem-destino agregadas descrevem fluxos por período e método. Não reproduzir trajetos de pessoas, endereços ou geolocalização privada; nossos valores são fictícios.",[
Q("Rede de cidades pode ser estudada por:","Fluxos e relações","Apenas área de cada cidade","Somente cor do mapa","Uma rota individual","Conectividade."),
Q("Matriz origem-destino registra:","Fluxos entre zonas","Senhas de passageiros","Endereço de criança","Massa do planeta","Agregação."),
N("De A para B há 30 viagens fictícias, de A para C 20. Total de origem A?","50","30+20.","viagens"),
N("Das 200 viagens simuladas, 50 são por ônibus. Percentual?","25","50÷200×100.","%"),
Q("Mobilidade pendular é associada a:","Deslocamentos regulares entre locais","Mudança permanente obrigatória","Todo turismo","Ausência de movimento","Conceito."),
V("Fluxo agregado permite identificar automaticamente cada viajante.",false,"Não representar pessoas."),
Q("Uma fonte institucional para influência das cidades é:","REGIC do IBGE","Mapa inventado sem legenda","Comentário anônimo","Foto de ônibus sem data","Fonte."),
Q("Para comparar fluxos, verificar:","Período, unidade e método","Somente cor","Nome do motorista","Marca do celular","Comparabilidade."),
N("Uma rota fictícia reporta 12 km em 30 min. Velocidade média em km/h?","24","12÷0,5.","km/h"),
V("Um mapa escolar de rede não é orientação de trânsito real.",true,"Modelo.")
],"Monte matriz fictícia A/B/C de fluxos agregados e diagrama de rede. Compare dois períodos fictícios e indique limites."),
L("gs2.4","Risco territorial, dados e responsabilidade","Risco de desastre envolve ameaças, exposição e vulnerabilidade; mapas de risco exigem avaliação e dados atualizados. Modelos escolares não são alertas ou plano de ação de emergência. Consulte autoridades em situação real, não visite locais de risco nem tente prever eventos com números inventados.",[
Q("Exposição se relaciona a:","Pessoas e bens presentes em área afetável","Previsão exata do futuro","Sempre nível de chuva","Temperatura absoluta","Dimensão do risco."),
Q("Vulnerabilidade descreve:","Suscetibilidade e capacidade em contexto","Só a altitude","Peso de um mapa","Número de dias do mês","Dimensão do risco."),
Q("Ameaça pode ser:","Fenômeno potencialmente danoso","Certeza de desastre sempre","Nome de um município","Escala monetária","Conceito."),
V("Um mapa fictício serve como alerta de emergência real.",false,"Não tem validade operacional."),
N("Em exemplo fictício, 40 de 200 células marcadas. Percentual?","20","40÷200×100.","%"),
Q("Qual fonte institucional brasileira acompanha riscos e alertas relacionados a desastres?","Cemaden","Um blog sem data","Mapa de um aluno","Foto privada","Fonte pública."),
Q("Uma incerteza relevante em mapa real é:","Data, escala e qualidade do dado","A cor da caneta","Nome do leitor","Preço do arquivo","Limites."),
Q("Na análise de risco, vulnerabilidade pode variar entre grupos por:","Condições sociais e infraestrutura","Todos terem condições iguais","Cor dos mapas","Nome da escola","Contexto."),
N("De 100 células do modelo, 25 com informação ausente. Percentual sem dado?","25","25÷100×100.","%"),
V("Ausência de registro não significa automaticamente ausência de risco.",true,"Avaliação profissional.")
],"Elabore mapa fictício de quatro zonas com informação presente/ausente e três dimensões do risco em legenda. Declare que não é alerta nem planejamento real.",true)
]);
const P=(lib,t,obj,pas,des)=>({n:2,lib,t,obj,mat:"Papel, lápis e régua",pas,seg:SEG+" sem dados pessoais.",des});
export default {unidades:{"6-8":k,"9-12":j,"13-15":a,"16-18":s},projetos:{
"6-8":[P("gk2.4","Meu lugar de papel","Representar água, costa, tempo e serviços.",["Desenhe rio imaginário.","Faça símbolos do tempo.","Desenhe ilha e continente.","Inclua serviços fictícios."],"Identifique limites e regras de cuidado.")],
"9-12":[P("gj2.4","Caderno catarinense de mapas","Relacionar escalas, clima e usos de recursos.",["Localize SC em mapa público.","Faça desenho da configuração de Florianópolis sem rotas.","Crie tabela de chuva fictícia.","Elabore legenda temática."],"Distinga mapa público e desenho fictício.")],
"13-15":[P("ga2.4","Redes e indicadores em papel","Comparar classes, fluxos e água.",["Desenhe duas legendas com mesmos dados.","Crie rede de produção fictícia.","Faça gráfico de clima inventado.","Calcule percentuais hídricos simulados."],"Discuta comparabilidade e não confunda com medições reais.")],
"16-18":[P("gs2.4","Atlas crítico fictício","Integrar camadas, indicadores e risco conceitual.",["Desenhe três camadas espaciais.","Calcule indicadores simulados.","Monte matriz agregada de mobilidade.","Categorize dados ausentes e limites de risco."],"Explique por que mapa fictício não é alerta, navegação ou projeto real.")]
}};
