import etapa2 from "./historia-expansao.mjs";
/** História: trilha inicial por idade, estudo de fontes públicas, textos e exercícios originais. */
const Q=(q,a,b,c,d,e)=>["mc",q,[a,b,c,d],0,e];
const V=(q,a,e)=>["vf",q,a,e];
const N=(q,a,e,u)=>["num",q,String(a),e,u];
const L=(id,t,ideia,q,txt,boss=false)=>({id,t,ideia,q,boss,m:{t:"Caderno de História",txt,mat:"Papel, lápis, calendário e fontes públicas opcionais com adulto",seg:"Use nomes fictícios ou documentos públicos; não exponha fotos, endereço, nomes completos, documentos pessoais ou relatos sensíveis. Não invente fonte."}});
const U=(id,t,cor,ins,licoes)=>({n:1,t,cor,ins:{id,t:ins},licoes});
const k=U("hk1","Tempo, memória e comunidade","#9a3412","Guardião da memória",[
L("hk1.1","Antes, durante e depois","História investiga acontecimentos e mudanças ao longo do tempo. Podemos organizar eventos em uma linha do tempo, do mais antigo ao mais recente. Relógios e calendários ajudam a reconhecer ordem e duração. Uma data inventada para exercício não é fato histórico.",[
Q("Se ontem foi segunda-feira, hoje é:","terça-feira","domingo","sábado","sexta-feira","Terça vem depois da segunda."),
Q("Ao guardar lembrança de uma festa que passou, recordamos:","passado","futuro","próximo verão","dia que ainda não chegou","O evento já aconteceu."),
Q("A aula acontecerá amanhã. Isso corresponde ao:","futuro","ontem","passado distante","mesmo minuto anterior","Amanhã ainda chegará."),
Q("Qual objeto ajuda a localizar dias do mês?","calendário","colher","cadeira","bola","Calendário organiza datas."),
Q("Qual evento vem antes de terminar de ler um livro?","começar a leitura","guardar depois de terminar","contar o final já lido","fechar o livro após terminar","Começar antecede terminar."),
V("Em uma linha do tempo, podemos pôr acontecimentos na ordem em que ocorreram.",true,"A ordem ajuda a entender sequências."),
Q("Quantos dias há em uma semana?","7","3","5","12","A semana tem sete dias."),
Q("O período entre 2010 e 2020, em anos, é:","10","2","5","20","2020−2010=10 anos."),
Q("Se dois acontecimentos ocorrem simultaneamente, ocorrem:","ao mesmo tempo","em séculos distintos","sempre um ano antes","somente no futuro","Simultaneidade é ocorrer ao mesmo tempo."),
V("Uma data inventada no exercício pode ser apresentada como fato real.",false,"Identifique a simulação.")
],"Faça linha do tempo de quatro acontecimentos fictícios: escola, leitura, almoço e passeio, ordenando antes/depois."),
L("hk1.2","Objetos, fotos e relatos","Fontes históricas são vestígios que ajudam a investigar o passado. Uma carta, fotografia, objeto ou relato de alguém pode fornecer informações. Cada fonte tem limites: uma foto não mostra tudo que aconteceu. Uma memória pode estar incompleta; compare com registros. Não use dados privados nesta aula.",[
Q("Qual pode ser fonte de uma história passada?","uma fotografia","um sonho inventado hoje","um palpite sem evidência","um número escolhido aleatoriamente","Fotografia registra uma cena."),
Q("Relato contado por alguém que se lembra é fonte:","oral","somente de pedra","apenas numérica","sem qualquer linguagem","A história é comunicada oralmente."),
Q("Uma carta antiga pode indicar:","quem escreveu","todo pensamento de quem recebeu","tudo que aconteceu naquele ano","qualquer fato sem relação","O autor pode estar indicado."),
Q("Uma mochila guardada de outra época é uma fonte:","material","exclusivamente sonora","do futuro ainda não vivido","sem nenhum objeto","É objeto que pode ajudar a investigar."),
V("Uma foto mostra tudo o que aconteceu antes e depois daquela cena.",false,"Mostra somente um recorte."),
Q("Se dois relatos são diferentes, podemos:","comparar e perguntar","apagar o que não gostamos","inventar uma terceira certeza","escolher pelo tamanho da letra","Investigação compara informações."),
Q("Uma data no verso de fotografia pode ajudar a saber:","quando foi tirada","o futuro de cada pessoa","seu peso corporal exato","o conteúdo de todas as conversas","A data situa no tempo."),
Q("Qual atitude protege a privacidade?","usar desenho fictício","enviar documentos familiares à internet","divulgar endereço de colega","publicar foto privada sem pedir","Use exemplos fictícios."),
V("Uma memória pode ser importante mesmo se não estiver completa.",true,"É uma fonte que deve ser contextualizada."),
Q("Qual registro é mais adequado à aula de história?","fonte e o que ela mostra","uma invenção sem aviso","um segredo de outra família","um número sem explicação","Identifique a origem da informação.")
],"Inventar uma carta de um personagem fictício e desenhar um objeto dele. Anote o que cada fonte mostraria e o que não saberíamos."),
L("hk1.3","Família, comunidade e mudança","Pessoas, escolas, bairros e comunidades têm histórias. Há práticas que mudam e outras continuam. Diferentes famílias têm costumes distintos; compreendê-los não exige que todos sejam iguais. Trabalhos e atividades ajudam a organizar a comunidade. Tradição da fé é algo que se transmite, como rezar em família; não é o mesmo que uma data comprovada por documento.",[
Q("Qual exemplo mostra mudança ao longo do tempo?","uma escola que ganhou biblioteca","um nome que nunca mudou","a mesma foto guardada intacta","um calendário ainda fechado","Uma nova biblioteca altera o espaço."),
Q("Uma prática que continua de geração em geração pode ser:","tradição","futuro sem passado","uma medida de temperatura","uma divisão matemática","Tradição é transmitida."),
Q("Quem pode participar da história de um bairro?","moradores e trabalhadores","somente um rei famoso","somente quem tem muito dinheiro","ninguém que vive atualmente","A história inclui pessoas diversas."),
Q("Qual atitude respeita costumes diferentes?","ouvir sem zombar","forçar todos a agir igual","inventar relatos sobre vizinhos","ridicularizar crenças alheias","Respeito permite aprender."),
Q("O trabalho de um carteiro pode contar sobre:","vida da comunidade","movimentos de planetas apenas","a cor de toda a cidade","a idade de todas as árvores","Trabalho integra cotidiano e história."),
V("A história da família nunca muda.",false,"Famílias e comunidades passam por transformações."),
Q("O que pode mostrar que uma rua mudou?","mapas ou fotos de épocas distintas","um número sem origem","um desenho de outro país sem data","uma previsão do clima","Comparar fontes evidencia mudanças."),
Q("Uma oração ensinada pelos avós é exemplo de:","tradição religiosa","prova de data de construção de prédio","medida de comprimento","registro meteorológico","É prática de fé transmitida."),
V("Não precisamos divulgar experiências pessoais para aprender História.",true,"Exemplos fictícios e públicos bastam."),
Q("Uma mudança na escola deve ser investigada com:","registros e relatos","apenas um palpite","uma história inventada como real","um segredo de colega","Fontes ajudam a investigar.")
],"Imagine uma escola fictícia antes e depois da construção de uma biblioteca; desenhe mudança e permanência."),
L("hk1.4","Patrimônio: preservar a memória","Patrimônio cultural inclui bens materiais, como edifícios e objetos, e bens imateriais, como saberes, cantos e celebrações transmitidos. Igrejas, museus, arquivos e espaços comunitários podem conservar memórias. Respeite o patrimônio de diferentes povos e a história de sua própria comunidade.",[
Q("Qual é exemplo de patrimônio material?","igreja histórica","modo tradicional de cantar","festa celebrada anualmente","receita transmitida oralmente","Edifício é bem material."),
Q("Qual é exemplo de patrimônio imaterial?","um saber tradicional","uma pedra entalhada","uma porta de madeira","um prédio antigo","Saber é prática ou conhecimento transmitido."),
Q("Qual instituição pode conservar documentos?","arquivo","piscina","posto de combustível","pista de corrida","Arquivos preservam registros."),
Q("Uma igreja antiga pode ter valor:","histórico e religioso","somente valor de tamanho","nenhuma memória","apenas preço de tijolo","Pode reunir sentidos culturais e de fé."),
V("Preservar objeto antigo significa que ele não pode ser estudado.",false,"Preservação permite estudo com cuidado."),
Q("Qual atitude ajuda a preservar monumento?","não riscar","quebrar peças","colocar adesivos sem autorização","levar fragmentos para casa","Evite danificar."),
Q("Uma festa tradicional pode mudar de forma ao longo do tempo?","sim","não, nunca","somente se perder toda memória","não, se tiver música","Patrimônio imaterial é vivo."),
Q("Qual fonte ajuda a saber a história de uma igreja?","registro datado","palpite sem fonte","fábula de outro lugar apresentada como prova","opinião sem data","Registros podem sustentar pesquisa."),
V("As tradições de outros povos merecem respeito.",true,"Diferentes comunidades guardam memórias e saberes."),
Q("Se um fato ainda não foi confirmado, a anotação correta é:","ainda não se sabe","é certeza absoluta","inventar data","omitir toda dúvida","Declare incerteza.")
],"Desenhe uma praça e um bem cultural fictício, material ou imaterial. Escreva como preservá-lo.",true)
]);
const j=U("hj1","Antiguidade e cristianismo histórico","#1d4ed8","Leitor da Antiguidade",[
L("hj1.1","Antiguidade, escrita e fontes","Sociedades antigas desenvolveram diferentes formas de registro; não há uma única trajetória universal. No sul da Mesopotâmia, escrita cuneiforme começou a desenvolver-se por volta do final do quarto milênio a.C.; tabuinhas de argila registram atividades administrativas. Egípcios usaram hieróglifos; a Pedra de Roseta, de 196 a.C., contém decreto em hieróglifos, demótico e grego. Fonte material não conta sozinha todas as histórias.",[
Q("A escrita cuneiforme é associada à antiga:","Mesopotâmia","Roma medieval","América do século XIX","Europa industrial recente","Desenvolveu-se na região mesopotâmica."),
Q("Muitas inscrições cuneiformes estão em:","tabuinhas de argila","papel fotográfico moderno","arquivos digitais originais","plástico feito em indústria recente","Argila preservou registros."),
Q("Hieróglifos são associados à escrita do antigo:","Egito","Brasil imperial","Portugal medieval apenas","Japão contemporâneo","Escrita egípcia antiga."),
Q("Pedra de Roseta data de:","196 a.C.","196 d.C.","1822 d.C.","1888 d.C.","Decreto de 196 a.C."),
Q("Quantos sistemas de escrita estão no decreto da Pedra de Roseta?","3","1","2","4","Hieróglifos, demótico e grego."),
V("A escrita foi desenvolvida de maneira idêntica por todas as sociedades.",false,"Registros variam entre povos e épocas."),
Q("O rio associado ao Egito antigo é o:","Nilo","Amazonas","Danúbio","Tâmisa","O Nilo foi importante para a vida egípcia."),
Q("Uma tabuinha contábil pode revelar:","trocas ou administração","todas as crenças sem pesquisa adicional","pensamentos de toda população","a data de todos os acontecimentos do mundo","Seu conteúdo indica atividade econômica."),
Q("Qual objeto é fonte material antiga?","inscrição em argila","romance atual sobre o passado","opinião atual sem registro","filme fictício atual sobre antiguidade","A inscrição é vestígio da época."),
V("Uma fonte antiga precisa ser interpretada com contexto.",true,"Origem, finalidade e limites importam.")
],"Crie fichas de duas fontes públicas (tabuinha e Pedra de Roseta) com época, material e tipo de informação, sem copiar imagens protegidas."),
L("hj1.2","Grécia antiga: pólis e cidadania","A Grécia antiga era formada por diversas pólis, cidades-Estado com instituições próprias. Atenas desenvolveu democracia antiga, com participação política limitada principalmente aos homens cidadãos livres; mulheres, escravizados e estrangeiros residentes eram excluídos da cidadania política. O discurso fúnebre de Péricles é transmitido por Tucídides (História da Guerra do Peloponeso, II.37); é uma visão idealizada de Atenas, não descrição neutra de toda a sociedade.",[
Q("Uma pólis era:","cidade-Estado","província brasileira moderna","uma escrita egípcia","um mosteiro medieval apenas","Era comunidade política grega."),
Q("Qual pólis é conhecida pela experiência democrática?","Atenas","Roma imperial","Lisboa medieval","Rio de Janeiro colonial","A democracia ateniense é referência histórica."),
Q("A democracia ateniense antiga incluía politicamente:","homens cidadãos livres","todas as pessoas da pólis em igualdade de voto","todos os escravizados","todos os estrangeiros residentes","A cidadania era limitada."),
Q("Quem registra o discurso atribuído a Péricles?","Tucídides","Pedro Álvares Cabral","São Bento de Núrsia","D. Pedro II","Tucídides narra o discurso na obra histórica."),
Q("O discurso apresenta principalmente:","uma visão de Atenas","registro neutro de toda a população","leis brasileiras futuras","prova de que não havia exclusão","É um discurso situado politicamente."),
V("A democracia antiga não era igual à cidadania contemporânea.",true,"Direitos e participação mudaram historicamente."),
Q("Atenas e Esparta eram:","pólis diferentes","uma única cidade sem distinção","duas capitais do Brasil","mosteiros do século XVIII","Tinham instituições próprias."),
Q("A Grécia antiga contribuiu para estudos como:","filosofia","fotografia digital moderna","engenharia de satélites","telefonia celular","Há tradição filosófica antiga."),
Q("Qual ação ajuda a interpretar o discurso de Péricles?","comparar fontes","copiar como fato absoluto","ignorar quem o registrou","tratar como relato do Brasil","Contextualize autoria e finalidade."),
V("Um autor antigo pode usar retórica para defender sua comunidade.",true,"Persuasão é relevante na análise de fonte.")
],"Faça duas colunas: ideal apresentado pelo discurso e limites da cidadania histórica. Cite Tucídides II.37 e contexto."),
L("hj1.3","Roma: República, Império e cronologia","Roma passou por períodos que historiadores chamam de monarquia, república e império. A tradição data a República de 509 a.C.; em 27 a.C. Otávio recebeu título de Augusto, marco do principado. Latim, leis e instituições romanas influenciaram sociedades posteriores. Em 476 d.C. ocorreu deposição do último imperador ocidental tradicionalmente reconhecido nessa periodização, sem extinção imediata de todas instituições romanas; o Império Romano do Oriente continuou.",[
Q("Um marco convencional do começo da República romana é:","509 a.C.","27 d.C.","476 a.C.","1889 d.C.","É data tradicional da República."),
Q("Qual ano marca o título Augusto e início do principado?","27 a.C.","509 d.C.","325 a.C.","1824 d.C.","Otávio recebeu honras em 27 a.C."),
Q("Qual desses anos é mais antigo?","509 a.C.","27 a.C.","325 d.C.","476 d.C.","Nas datas a.C. números maiores são anteriores."),
Q("A língua historicamente associada a Roma é:","latim","português moderno brasileiro","tupi exclusivamente","inglês atual","O latim teve papel central romano."),
Q("Em 476 d.C. ocorreu marco convencional do fim do Império Romano:","ocidental","oriental imediatamente","brasileiro","persa unificado","O Ocidente teve deposição imperial; Oriente persistiu."),
V("A República romana e o Império romano eram regimes políticos idênticos.",false,"Instituições e poder mudaram."),
Q("Qual objeto é fonte para estudar autoridade imperial?","moeda com nome de governante","impressão moderna fictícia sem fonte","notícia sem data do passado inventado","roteiro de filme sem contexto","Moedas registram nomes, imagens e mensagens."),
Q("Qual fonte pode mostrar regras jurídicas romanas?","texto legal antigo","uma previsão do clima","notícia recente sem relação","um objeto sem identificação","Leis ajudam a estudar instituições."),
Q("Uma data convencionada de mudança de época serve para:","organizar a cronologia","provar que tudo mudou no mesmo dia","apagar continuidades históricas","indicar que ninguém discorda","É uma ferramenta de periodização."),
V("O Império Romano do Oriente continuou depois de 476.",true,"A continuidade oriental é fato importante.")
],"Monte linha do tempo com 509 e 27 a.C., 325 e 476 d.C. Marque que datas tradicionais não significam mudança instantânea."),
L("hj1.4","Cristianismo antigo e mosteiros medievais","O cristianismo surgiu no século I no contexto do mundo romano, a partir da comunidade dos seguidores de Jesus. Historiadores investigam documentos, testemunhos e comunidades; a confissão católica de que Jesus é verdadeiro Deus e homem pertence à fé e à teologia. Em 325 realizou-se Concílio de Niceia; o Credo foi completado em Constantinopla em 381. Na Europa medieval, mosteiros como os da tradição de São Bento contribuíram para vida religiosa, trabalho, educação e preservação de manuscritos; não foram os únicos centros culturais.",[
Q("O cristianismo surgiu historicamente no contexto:","do mundo romano","do Brasil imperial","da Europa industrial apenas","do Egito de 3000 a.C.","As primeiras comunidades cristãs surgiram no século I."),
Q("O primeiro concílio ecumênico de Niceia ocorreu em:","325","381","476","1453","Niceia ocorreu em 325 d.C."),
Q("O Credo Niceno-Constantinopolitano relaciona-se também ao concílio de:","381","509 a.C.","1822","1888","Constantinopla em 381 completou o Credo."),
Q("Qual é expressão de fé católica?","Jesus é verdadeiro Deus e homem.","Niceia ocorreu em 325.","O objeto tem data registrada.","O manuscrito foi guardado em acervo.","A primeira é confissão religiosa, não apenas data."),
Q("Mosteiros medievais contribuíram para:","preservação de manuscritos","desenvolvimento da internet moderna","implantação de ferrovias no Brasil colonial","substituição de toda cultura de outros povos","Copistas e estudiosos preservaram obras."),
Q("São Bento de Núrsia está ligado à tradição:","monástica","imperial brasileira","da democracia ateniense","cuneiforme suméria","Sua Regra orientou comunidades religiosas."),
V("Os mosteiros eram os únicos centros culturais medievais.",false,"Havia também outros espaços, tradições e instituições."),
Q("Uma carta ou documento do período cristão antigo é estudado como:","fonte histórica","prova automática de toda crença","data sem contexto","opinião moderna sem ligação","Historiadores examinam origem e conteúdo."),
Q("Qual data ocorreu primeiro?","325","381","476","1453","325 antecede as demais."),
V("Distinguir fato documentado e tradição de fé permite respeitar ambos.",true,"Os domínios e métodos não se confundem.")
],"Faça ficha de Niceia/Constantinopla e de um manuscrito de acervo público, separe data documentada, contexto e significado para a fé.",true)
]);
const a=U("ha1","Brasil: povos, independência e mudanças","#7c3aed","Pesquisador do Brasil",[
L("ha1.1","Povos originários e chegada portuguesa","O território que hoje é Brasil era habitado por numerosos povos indígenas antes de 1500, com línguas, formas de organização e tradições diversas. A expedição portuguesa de Cabral chegou em 1500; a carta de Pero Vaz de Caminha, de 1º de maio, registra a perspectiva de um escrivão português ao rei D. Manuel I. Não representa automaticamente os pontos de vista indígenas. História reúne documentação escrita, arqueologia, tradição oral e pesquisa dos povos originários.",[
Q("Havia habitantes no território antes de 1500?","sim, diversos povos indígenas","não, era território vazio","somente navegadores portugueses","somente colonizadores espanhóis","Povos originários viviam nele muito antes."),
Q("Qual expedição chegou às costas do atual Brasil em 1500?","a de Pedro Álvares Cabral","a de D. Pedro I","a de Augusto romano","a de São Bento","Cabral comandava armada portuguesa."),
Q("Quem escreveu a carta oficial de 1500 ao rei português?","Pero Vaz de Caminha","Tucídides","José Bonifácio","Princesa Isabel","Caminha era escrivão."),
Q("A Carta de Caminha expressa principalmente perspectiva:","portuguesa do escrivão","de todos os povos indígenas igualmente","do Brasil republicano","das comunidades do século XX","É registro de um participante português."),
Q("Qual fonte ajuda a conhecer perspectiva indígena?","tradições orais e relatos indígenas","somente relato europeu sem comparação","palpite de outro país","fato inventado sem origem","Povos são sujeitos da própria história."),
V("A chegada europeia não representa o começo da história de todos os povos daqui.",true,"A ocupação indígena é anterior."),
Q("Para não tratar povos indígenas como um grupo único, reconheça:","diversidade de línguas e culturas","uma língua idêntica em toda região","ausência de organização sempre","falta de história antes dos europeus","Há diversidade entre povos."),
Q("Uma fonte arqueológica pode fornecer dados sobre:","ocupação e materiais","o pensamento exato de todas as pessoas","futuro da política nacional","a intenção de todo navegante","Vestígios materiais são evidências."),
Q("Qual cuidado histórico vale ao ler um relato colonial?","identificar autor e finalidade","aceitar todos os juízos como fatos","ignorar contexto de poder","tomar toda palavra como voz indígena","Contextualize perspectiva."),
V("Documentos preservados são importantes, mas podem deixar vozes ausentes.",true,"Arquivos não contêm todas as perspectivas.")
],"Monte ficha da Carta de Caminha com autor, data, destinatário, perspectiva e limites. Compare com fonte pública indígena."),
L("ha1.2","Colonização, trabalho e resistências","A colonização portuguesa transformou territórios e sociedades, envolvendo alianças, conflitos, exploração e resistência. O trabalho escravizado de indígenas e de africanos trazidos compulsoriamente integrou a economia colonial e imperial. Pessoas escravizadas resistiram, organizaram comunidades e reivindicaram liberdade. Jesuítas e outras instituições cristãs participaram de missões e educação em contextos diversos, incluindo tensões com colonizadores e povos indígenas. Estudar esses processos exige distinguir doutrina cristã, instituições e ações concretas.",[
Q("Colonização portuguesa envolve:","ocupação e relações de poder","apenas troca cultural sem conflito","só viagem de turismo","uma data sem efeitos posteriores","Processo histórico com mudanças e conflitos."),
Q("Pessoas africanas escravizadas foram trazidas:","compulsoriamente","sempre por escolha livre","somente como governantes","sem relação com a economia","O tráfico foi coercitivo."),
Q("Qual exemplo documenta resistência à escravidão?","formação de quilombos","aceitação universal sem conflito","ausência total de registros","um mapa sem relação","Quilombos são forma histórica de resistência."),
Q("O trabalho escravizado tratava pessoas como:","propriedade","cidadãos livres em igualdade","chefes de Estado automaticamente","agentes com contrato livre sempre","Violava liberdade e dignidade."),
Q("As missões cristãs devem ser analisadas como:","ações históricas contextualizadas","prova de que todos agiram do mesmo modo","eventos sem relação com poder","apenas doutrina abstrata sem sujeitos","Instituições e ações variaram."),
V("Pessoas escravizadas foram sujeitos de sua própria história e resistiram.",true,"Fontes documentam iniciativas e reivindicações."),
Q("Qual fonte do Arquivo Nacional permite examinar escravidão e resistência?","processos de liberdade","previsão meteorológica atual","propaganda de equipamento sem relação","roteiro ficcional sem data","Processos registram disputas e reivindicações."),
Q("Para compreender a economia colonial, é importante estudar:","formas de trabalho e comércio","apenas nomes de reis","somente cor das bandeiras","uma única cidade sem contexto","Economia e trabalho relacionam-se."),
V("A confissão de fé de uma pessoa garante que toda sua ação histórica foi justa.",false,"Distinguir crença e comportamento é essencial."),
Q("Qual atitude examina criticamente o período?","comparar fontes de sujeitos diversos","silenciar relatos de resistência","supor que não houve conflitos","atribuir intenção idêntica a todos","Fontes plurais evidenciam complexidade.")
],"Compare duas categorias do acervo do Arquivo Nacional: documentos administrativos e processos de liberdade. Indique o que cada um pode mostrar."),
L("ha1.3","Independência e Império","A Corte portuguesa transferiu-se ao Brasil em 1808. Disputas políticas entre Brasil e Portugal, atuação de grupos sociais e decisões de 1822 contribuíram para a Independência, celebrada em 7 de setembro. O processo não se encerrou num único ato: houve conflitos, negociações e desdobramentos. A Constituição de 1824 organizou o Império como monarquia constitucional. Independência política não aboliu a escravidão.",[
Q("A Corte portuguesa chegou ao Brasil em:","1808","1500","1888","1988","A transferência ocorreu em 1808."),
Q("Qual ano é marco da Independência do Brasil?","1822","1500","1824","1889","A Independência é celebrada em 7 de setembro de 1822."),
Q("Qual constituição organizou o Império brasileiro em 1824?","Constituição de 1824","Constituição de 1891","Constituição de 1988","Declaração de 1948","Constituição do Império."),
Q("O regime político após Independência era:","monarquia constitucional","república federal imediatamente","democracia ateniense","império romano direto","O Brasil tornou-se Império."),
N("De 1808 a 1822 decorreram quantos anos?",14,"1822−1808=14.","anos"),
V("A Independência aboliu a escravidão em 1822.",false,"A abolição legal ocorreu em 1888."),
Q("A Independência envolveu também:","conflitos e negociações","apenas um instante sem consequências","a mesma organização política de 1500","uma votação universal registrada de toda população","Foi processo histórico."),
Q("Uma constituição histórica permite estudar:","instituições e direitos previstos","todos os fatos sociais por si só","o valor moral de cada cidadão","o comportamento real de toda população automaticamente","Texto normativo define instituições; prática pode divergir."),
Q("Qual fonte institucional apresenta documentos da Independência?","Biblioteca Nacional Digital","um perfil anônimo sem evidência","ficção sem fonte como registro","uma previsão do futuro","O acervo reúne documentos do processo."),
V("Uma comemoração cívica não substitui a investigação do processo histórico.",true,"A data é marco; interpretação exige fontes.")
],"Trace linha do tempo 1808, 1822, 1824 e 1888; use BN Digital e Constituição histórica como referências."),
L("ha1.4","Abolição e proclamação da República","A abolição da escravidão resultou de resistências, mobilização abolicionista e disputas ao longo de décadas. Lei Eusébio de Queirós (1850) combateu tráfico; Lei do Ventre Livre (1871), dos Sexagenários (1885) e Lei Áurea (13/05/1888) foram marcos legais. Lei Áurea, assinada por Isabel como regente, extinguiu legalmente a escravidão, mas não eliminou desigualdades. Em 15/11/1889, Decreto nº 1 instituiu provisoriamente República Federativa.",[
Q("Qual lei de 1888 extinguiu legalmente a escravidão no Brasil?","Lei Áurea","Lei do Ventre Livre","Lei Eusébio de Queirós","Constituição de 1824","Lei 3.353 de 13 de maio de 1888."),
Q("Quem sancionou a Lei Áurea como regente?","Princesa Isabel","D. Pedro I","José Bonifácio","Deodoro da Fonseca","A assinatura consta do documento."),
Q("Lei Eusébio de Queirós, 1850, relaciona-se ao combate:","ao tráfico de escravizados","à proclamação republicana","à Constituinte de 1988","à chegada de Cabral","Buscou reprimir o tráfico."),
Q("Lei do Ventre Livre foi promulgada em:","1871","1885","1888","1891","É marco anterior à Lei Áurea."),
V("A abolição resultou exclusivamente do ato de uma pessoa, sem pressão nem resistência.",false,"Houve mobilizações e protagonismos diversos."),
Q("A República foi proclamada em:","1889","1888","1822","1988","Decreto nº 1 de 15 de novembro de 1889."),
N("De 1888 a 1889 decorreram quantos anos?",1,"1889−1888=1.","ano"),
Q("Qual forma de governo foi instituída em 1889 pelo Decreto nº 1?","República Federativa","Monarquia constitucional de 1824","República Romana","governo colonial português","O decreto é fonte primária."),
Q("A abolição da escravidão extinguiu automaticamente todas as desigualdades?","não","sim, sem exceção","sim, por ausência de discriminação posterior","sim, a cidadania ficou universal em 1888","Mudanças sociais exigem outros processos."),
V("Fontes legais devem ser comparadas a fontes sobre a vida das pessoas.",true,"Lei e prática podem divergir.")
],"Monte ficha com Lei Áurea e Decreto nº 1, data, autor institucional, alcance e limites. Explique resistências e mudanças.",true)
]);
const s=U("hs1","Método histórico, documentos e instituições","#9a3412","Analista de fontes",[
L("hs1.1","Fonte primária, contexto e crítica","Fonte primária é vestígio produzido no período ou por sujeitos envolvidos no tema investigado, dependendo da pergunta; fonte secundária analisa e interpreta fontes. Nenhuma fonte é neutra por definição. Crítica histórica examina autoria, data, proveniência, finalidade, público e lacunas. Autenticidade não garante veracidade de toda afirmação. Fato documentado, inferência e interpretação devem ser separados.",[
Q("Qual é fonte primária para estudar a assinatura da Lei Áurea?","manuscrito da lei de 1888","manual escolar atual sem fonte","filme ficcional recente","opinião inventada hoje","Documento original é vestígio contemporâneo."),
Q("Qual é fonte secundária nesse estudo?","artigo historiográfico posterior","assinatura original contemporânea","decreto original de 1888","carta produzida em 1888","Artigo analisa fontes a posteriori."),
Q("O contexto de produção inclui:","autor, data e finalidade","apenas tamanho de papel","somente cor da tinta","preço de uma cópia atual","Contextualização orienta leitura."),
V("Uma fonte autêntica garante a verdade de todas as suas afirmações.",false,"Autenticidade não elimina perspectiva ou erro."),
Q("Um documento oficial diz que uma lei foi promulgada. Isso prova:","o ato legal documentado","que todos a cumpriram imediatamente","que toda população concordou","que não houve desigualdade posterior","O ato legal não esgota a prática."),
Q("Quando uma informação não consta da fonte, deve-se:","declarar limite","inventar trecho ausente","atribuir certeza ao autor","copiar informação de qualquer lugar","Diga o que não pode ser inferido."),
Q("Qual método fortalece uma interpretação?","comparar fontes independentes","escolher só confirmação","omitir objeções documentadas","atribuir palavras sem ler","Confrontar fontes permite testar conclusões."),
Q("Um relato oral deve ser tratado como:","fonte contextualizada","sempre falso por ser oral","sempre completo sem revisão","documento sem autoria em todo caso","Tem valor e limites como fonte."),
V("O mesmo documento pode ser primário para uma pergunta e secundário para outra.",true,"A classificação depende do objeto de pesquisa."),
Q("Uma hipótese histórica bem formulada precisa de:","evidências e argumentação","repetição sem contexto","apoio de autoridade sem fonte","adivinhação de intenções","Conclusões devem ser sustentadas.")
],"Crie ficha de fonte pública com identificação, contexto, fato documentado, inferência possível e informação ausente."),
L("hs1.2","Constituições de 1824, 1891 e 1988","Constituição de 1824 instituiu organização monárquica e estabeleceu religião católica oficial; permitia outros cultos em condições restritas. A Constituição de 1891 definiu república federativa e separação entre Estado e Igreja. A de 1988 ampliou garantias e consagrou liberdade de consciência e crença, proteção dos cultos e relações institucionais sem religião estatal (arts. 5º VI e 19 I). O texto não prova cumprimento universal na prática. Estudo histórico, não orientação jurídica.",[
Q("Qual constituição histórica foi do Império?","1824","1891","1988","1948 da ONU","1824 organizou a monarquia constitucional."),
Q("Qual constituição republicana foi promulgada em 1891?","Constituição de 1891","Constituição de 1824","Carta de Caminha","Lei Áurea de 1888","Primeira constituição republicana."),
Q("Religião oficial do Império na Constituição de 1824 era:","católica","todas as religiões em status idêntico","nenhuma, por separação igual à 1891","apenas religião grega antiga","Artigo 5º estabelecia religião católica oficial."),
Q("A Constituição de 1891 marcou:","separação Estado-Igreja","manutenção do catolicismo oficial como em 1824","retorno ao Império em 1891","criação do Concílio de Niceia","O novo regime deixou de estabelecer religião oficial."),
Q("A Constituição de 1988 protege, no art. 5º VI:","liberdade de consciência e crença","religião estatal obrigatória","censura de todos os cultos","apenas uma crença autorizada","O artigo garante liberdade e proteção ao culto."),
N("De 1824 a 1891, quantos anos?",67,"1891−1824=67.","anos"),
N("De 1891 a 1988, quantos anos?",97,"1988−1891=97.","anos"),
V("O texto constitucional prova que a vida social sempre correspondeu à norma.",false,"É preciso comparar prática e legislação."),
Q("Qual fonte deve ser consultada para verificar redação original de 1891?","acervo oficial do Senado","resumo sem atribuição","memória pessoal de evento inexistente","opinião de quem não leu","O acervo legislativo preserva texto histórico."),
Q("Qual cuidado permite estudar religião e Estado sem misturar níveis?","distinguir doutrina e norma estatal","supor que lei equivale à fé","inventar conflitos onde não há fonte","atribuir a toda pessoa a mesma crença","São dimensões diferentes.")
],"Compare artigos das três constituições em quadro de própria autoria: regime, religião e liberdade. Cite textos públicos e declare limites."),
L("hs1.3","Século XX: democracia, direitos e redemocratização","O século XX teve grandes mudanças políticas e sociais. Após a Segunda Guerra Mundial, a Assembleia Geral das Nações Unidas proclamou a Declaração Universal dos Direitos Humanos em 10 de dezembro de 1948 (resolução 217 A III), como referência de direitos e dignidade. No Brasil, o regime militar de 1964–1985 restringiu direitos e teve repressão e censura; documentos de Estado e testemunhos registram o período. A redemocratização envolveu mobilizações, transição e Constituinte; a Constituição de 5/10/1988 ampliou garantias.",[
Q("A Declaração Universal dos Direitos Humanos foi proclamada em:","1948","1824","1889","1988","A ONU a proclamou em 10/12/1948."),
Q("Qual instituição proclamou a Declaração em 1948?","Assembleia Geral da ONU","Senado do Império brasileiro","Concílio de Niceia","Pólis de Atenas","É resolução 217 A (III) da Assembleia Geral."),
Q("A Declaração foi elaborada após experiência histórica de:","Segunda Guerra Mundial","Independência de 1822 apenas","Antiguidade romana exclusivamente","Revolução agrícola mesopotâmica","A guerra foi contexto decisivo."),
Q("Qual acervo público brasileiro permite estudar documentos do regime militar?","Arquivo Nacional","um romance sem referências","uma rede social anônima","uma pintura fictícia não datada","O Arquivo guarda documentos estatais e outros acervos."),
Q("O regime militar brasileiro de 1964–1985 teve:","restrições de direitos e censura","participação política universal sem restrição","restauração imediata do Império","ausência total de documentos","Fontes registram repressão e censura."),
Q("A Constituição brasileira de 1988 foi promulgada após:","processo de redemocratização","fim da República em 1889","fundação de Roma antiga","Concílio de Constantinopla","Constituinte integra o processo."),
N("De 1948 a 1988 decorreram quantos anos?",40,"1988−1948=40.","anos"),
V("Um documento político deve ser analisado conforme seu contexto.",true,"A época e finalidade importam."),
Q("O conceito de dignidade humana na História dos direitos exprime:","valor da pessoa","qualidade de um produto comercial","hierarquia genética de povos","a riqueza como condição de valor pessoal","A dignidade não depende de riqueza ou origem."),
V("Estudar um período difícil requer evidências e respeito aos envolvidos, sem glorificar violências.",true,"Contextualização e cuidado são necessários.")
],"Faça linha do tempo 1948, 1964, 1985 e 1988, cite ONU e Arquivo Nacional/Senado. Distinga documentos e interpretação."),
L("hs1.4","História cristã: fato, interpretação e tradição","Historiadores podem estudar eventos, textos, práticas, instituições e conflitos das religiões, examinando fontes. Uma confissão de fé é enunciada no âmbito teológico. O Concílio de Niceia em 325 e o de Constantinopla em 381 são fatos datados; o significado do Credo para a Igreja é confessional. A audiência de Bento XVI sobre São Bento (2008) é uma fonte eclesial moderna que interpreta a tradição, não testemunho presencial do século VI. Compare acervos de manuscritos e documentação, sem reduzir a história religiosa à doutrina nem inventar conflito entre fé e evidência.",[
Q("Qual frase é um fato histórico documentado?","Niceia ocorreu em 325.","Toda interpretação de Niceia é idêntica.","A fé substitui toda fonte.","Só existe uma visão possível do passado.","A data do concílio é verificável."),
Q("Qual afirmação é confissão de fé católica?","Jesus é verdadeiro Deus e verdadeiro homem.","O concílio ocorreu em 325.","O texto foi publicado em 2008.","O manuscrito consta do catálogo.","A primeira pertence ao âmbito teológico."),
Q("A audiência de Bento XVI de 2008 sobre São Bento é:","interpretação eclesial contemporânea","testemunho presencial do século VI","carta escrita no Império Romano ocidental antigo","registro arqueológico sem autor","É documento moderno sobre tradição."),
Q("Para estudar manuscritos preservados em mosteiros, qual fonte institucional é útil?","Library of Congress","um comentário anônimo sem fontes","roteiro de filme recente como prova","uma propaganda sem data","Acervos digitalizados permitem consulta."),
Q("O Credo completado em Constantinopla liga-se à data:","381","325 a.C.","1824","1889","Concílio de 381."),
V("A história pode estudar a prática religiosa sem pretender demonstrar ou refutar por si só toda a fé.",true,"Os domínios não se confundem."),
Q("Um relato eclesial de uma época posterior deve ser lido com:","contexto e finalidade","desprezo automático pela autoria","certeza de que presenciou todos os fatos","proibição de comparar documentos","Interprete o gênero e a perspectiva."),
Q("Quando fontes divergem sobre um acontecimento, deve-se:","investigar a divergência","ocultar a fonte contrária","inventar consenso","declarar a opinião mais forte como única prova","Compare contextos e evidências."),
Q("Uma avaliação moral de uma ação histórica deve distinguir:","fato e juízo ético","a cor do papel e o peso do objeto","o arquivo e a senha do usuário","número de páginas e preço","Fato e avaliação ética são planos distintos."),
V("Honestidade histórica e respeito à fé permitem reconhecer erros e virtudes em sujeitos históricos.",true,"Fidelidade à verdade exige crítica responsável.")
],"Escreva ficha em três colunas: fato datado, interpretação de fonte e significado para a tradição cristã. Cite Vaticano/LOC, sem reproduzir texto protegido.",true)
]);
const P=(lib,t,obj,pas)=>({n:1,lib,t,obj,mat:"Caderno, lápis, calendário e documentos públicos/fictícios",pas,seg:"Não publique dados pessoais ou relatos familiares sensíveis, não altere documentos originais.",des:"Anote aquilo que sua fonte não permite concluir."});
export default{
 chave:"historia",nome:"História",titulo:"Curso de História",subtitulo:"Tempo, memória, fontes e civilizações. Investigar fatos com evidência, compreender interpretações e respeitar tradições.",
 cores:{pri:"#9a3412",pri2:"light-dark(#9a3412,#fdba74)",sombra:"#7c2d12",acc:"#eab308",bg:"light-dark(#fff7ed,#20140d)",line:"light-dark(#f4dfc8,#3e2c20)",card:"light-dark(#faead9,#2b1c13)"},
 niveis:[[0,"Aprendiz"],[1200,"Guardião da memória"],[2800,"Leitor de fontes"],[4800,"Investigador"]],meta:["Meta cumprida!","Estude uma fonte hoje"],
 link:{t:"BNCC — História",txt:"Referência curricular do MEC para as aprendizagens selecionadas; trilha inicial por faixa, não cobertura integral.",url:"https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=409",a:"Consultar BNCC (PDF)"},
 regrasTitulo:"Regras de pesquisa histórica", fontesTitulo:"Fontes e arquivos de História",
 regras:["Identifique autor, data, finalidade e acervo de cada fonte.","Diferencie fato documentado, hipótese, interpretação, tradição de fé e juízo ético.","Não invente nem altere documentos históricos; não confunda ficção com prova.","Respeite povos, pessoas, culturas e crenças; compare fontes de sujeitos diversos.","Use documentos públicos ou exemplos fictícios; não divulgue dados pessoais."],
 base:"BNCC/MEC História (habilidades selecionadas), Iphan, Arquivo Nacional, Biblioteca Nacional Digital, Planalto e Senado, acervos Met/British Museum, Perseus (Tucídides II.37, tradução histórica), Vaticano/Library of Congress, ONU. Conteúdo didático original, links para fontes e estudos; sem copiar materiais protegidos ou alegar cobertura integral.",
 material:"Caderno, papel, lápis, calendário e fontes públicas consultadas com adulto; não usar documentos pessoais ou material histórico original.",
 fontes:[
 {t:"Iphan — Arquivo Central e patrimônio",url:"https://www.gov.br/iphan/pt-br/unidades-especiais/centro-de-documentacao-do-patrimonio/arquivo-central-do-iphan"},
 {t:"Iphan — Rede de Bibliotecas",url:"https://www.gov.br/iphan/pt-br/unidades-especiais/centro-de-documentacao-do-patrimonio/rede-de-bibliotecas"},
 {t:"Met — cronologia medieval dos Países Baixos",url:"https://www.metmuseum.org/toah/ht/07/euwl.html"},
 {t:"Vaticano — São Tomás de Aquino (audiência de 2/6/2010)",url:"https://www.vatican.va/content/benedict-xvi/pt/audiences/2010/documents/hf_ben-xvi_aud_20100602.html"},
 {t:"UNESCO — Jikji, Memória do Mundo",url:"https://www.unesco.org/en/memory-world/baegun-hwasang-chorok-buljo-jikji-simche-yojeol-volii-second-volume-anthology-great-buddhist-priests?hub=915"},
 {t:"Library of Congress — Bíblia de Gutenberg",url:"https://www.loc.gov/item/2021666734/"},
 {t:"BN Digital — origens da imprensa brasileira",url:"https://bndigital.bn.gov.br/dossies/coordenacao-de-publicacoes-seriadas/acervo/origens-da-imprensa-no-brasil/"},
 {t:"BN Digital — periódicos religiosos na historiografia",url:"https://bndigital.bn.gov.br/dossies/periodicos-religiosos-na-hemeroteca-digital-brasileira/o-papel-dos-periodicos-na-historiografia/"},
 {t:"National Archives — Declaração de Independência de 1776",url:"https://www.archives.gov/milestone-documents/declaration-of-independence"},
 {t:"FUNAG — correspondência diplomática de 1825 (p. 183)",url:"https://funag.gov.br/loja/download/592-Brasil_-_Estados_Unidos_1824-1829_v.1.pdf#page=183"},
 {t:"IBGE — 60 anos de transformações sociais",url:"https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/13300-asi-estudo-revela-60-anos-de-transformacoes-sociais-no-pais"},
 {t:"TSE — Código Eleitoral e voto feminino de 1932",url:"https://www.tse.jus.br/comunicacao/noticias/2022/Fevereiro/90-anos-da-justica-eleitoral-codigo-eleitoral-de-1932-trouxe-importantes-avancos-como-o-voto-feminino"},
 {t:"Senado — Carlota Pereira de Queiroz, 1933",url:"https://www12.senado.leg.br/noticias/especiais/especial-cidadania/projeto-incentiva-presenca-das-mulheres-na-politica/medica-paulista-foi-a-pioneira-em-1933"},
 {t:"Vaticano — Rerum Novarum (1891)",url:"https://www.vatican.va/content/leo-xiii/pt/encyclicals/documents/hf_l-xiii_enc_15051891_rerum-novarum.html"},
 {t:"Vaticano — Dignitatis Humanae (1965)",url:"https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_decl_19651207_dignitatis-humanae_po.html"},
 {t:"Iphan — patrimônio material",url:"https://www.gov.br/iphan/pt-br/patrimonio-cultural/patrimonio-material/"},
 {t:"Iphan — patrimônio imaterial",url:"https://www.gov.br/iphan/pt-br/patrimonio-cultural/patrimonio-imaterial"},
 {t:"Arquivo Nacional — acervo",url:"https://www.gov.br/arquivonacional/pt-br/acesso-a-informacao/institucional/acervo"},
 {t:"Met — tabuinha administrativa cuneiforme",url:"https://www.metmuseum.org/art/collection/search/327384"},
 {t:"British Museum — Pedra de Roseta, guia p. 22",url:"https://www.britishmuseum.org/sites/default/files/2022-10/Hieroglyphs_unlocking_ancient_Egypt_large_print_guide_The_British_Museum.pdf#page=22"},
 {t:"Tucídides II.37, tradução de Richard Crawley — Perseus",url:"https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0003.tlg001.perseus-eng6/chapter%3A2.37/"},
 {t:"Met — cronologia da Grécia antiga",url:"https://www.metmuseum.org/pt/toah/ht/04/eusb"},
 {t:"Met — cronologia e Império Romano",url:"https://www.metmuseum.org/pt/essays/the-roman-empire-27-b-c-393-a-d"},
 {t:"Vaticano — Niceia 325 e Constantinopla 381",url:"https://www.vatican.va/roman_curia/congregations/cfaith/cti_documents/rc_cti_doc_20250403_comunicato-1700-nicea_po.html"},
 {t:"Vaticano — São Bento, audiência de 2008",url:"https://www.vatican.va/content/benedict-xvi/pt/audiences/2008/documents/hf_ben-xvi_aud_20080409.html"},
 {t:"Library of Congress — manuscritos monásticos",url:"https://guides.loc.gov/monaster-manuscripts/digitized-manuscripts"},
 {t:"IBGE — Brasil Indígena",url:"https://www.ibge.gov.br/brasil-indigena/"},
 {t:"Funai — livro Awapô, saberes e histórias indígenas (p. 84)",url:"https://www.gov.br/funai/pt-br/centrais-de-conteudo/publicacoes/Livro_Awapo_2025__amp__9878__amp__65039_PDF.pdf#page=84"},
 {t:"Museu da Língua Portuguesa — Carta de Caminha",url:"https://acervo.museudalinguaportuguesa.org.br/acervos/museologico/2187/-"},
 {t:"BN Digital — Independência do Brasil",url:"https://bndigital.bn.gov.br/dossies/rede-da-memoria-virtual-brasileira/politica/a-independencia-do-brasil/"},
 {t:"Planalto — Constituição de 1824",url:"https://www.planalto.gov.br/ccivil_03/constituicao/constituicao24.htm"},
 {t:"Arquivo Nacional — legislação abolicionista",url:"https://www.gov.br/arquivonacional/pt-br/sites_eventos/sites-tematicos-1/brasil-oitocentista/temas-oitocentistas/legislacao-abolicionista-no-imperio/"},
 {t:"Planalto — Lei Áurea de 1888",url:"https://www.planalto.gov.br/ccivil_03/leis/lim/lim3353.htm"},
 {t:"Senado — Decreto nº 1 de 1889",url:"https://legis.senado.leg.br/norma/385329/publicacao/15772955"},
 {t:"Senado — Constituição de 1891",url:"https://legis.senado.leg.br/norma/390070/publicacao/15780227"},
 {t:"ONU — Declaração Universal dos Direitos Humanos de 1948",url:"https://brasil.un.org/pt-br/91601-declara%C3%A7%C3%A3o-universal-dos-direitos-humanos"},
 {t:"Planalto — Constituição de 1988, publicação original",url:"https://www.planalto.gov.br/ccivil_03/constituicao/douconstituicao88.pdf"},
 {t:"Senado — história das constituições",url:"https://www.senado.leg.br/noticias/especiais/constituicao25anos/historia-das-constituicoes.htm"}
 ],
 cursos:{"6-8":{faixa:"6 a 8 anos",leitor:true,unidades:[k,etapa2.unidades["6-8"]]},"9-12":{faixa:"9 a 12 anos",unidades:[j,etapa2.unidades["9-12"]]},"13-15":{faixa:"13 a 15 anos",unidades:[a,etapa2.unidades["13-15"]]},"16-18":{faixa:"16 a 18 anos",unidades:[s,etapa2.unidades["16-18"]]}},
 projetos:{
 "6-8":[P("hk1.4","Museu de papel","Registrar memórias fictícias e patrimônio.",["Desenhar quatro acontecimentos imaginados.","Identificar objeto e relato.","Marcar antes e depois.","Desenhar bem material ou tradição."]),...etapa2.projetos["6-8"]],
 "9-12":[P("hj1.4","Linha do tempo e acervos antigos","Situar Antiguidade e cristianismo histórico.",["Ordenar datas a.C. e d.C.","Escolher dois registros antigos em catálogos públicos.","Identificar dados e limites.","Separar datas e significado confessional."]),...etapa2.projetos["9-12"]],
 "13-15":[P("ha1.4","Dossiê de fontes brasileiras","Comparar fontes coloniais, independência, abolição e república.",["Identificar Caminha e perspectiva.","Selecionar fonte pública indígena ou de resistência.","Ordenar 1808, 1822, 1824, 1888 e 1889.","Explicar alcance e limites das leis."]),...etapa2.projetos["13-15"]],
 "16-18":[P("hs1.4","História, interpretação e fé","Redigir ficha histórica em três colunas.",["Escolher documento público datado.","Registrar autoria e finalidade.","Distinguir fato, inferência e significado da fé.","Comparar com outra fonte e declarar limites."]),...etapa2.projetos["16-18"]]
 }};
