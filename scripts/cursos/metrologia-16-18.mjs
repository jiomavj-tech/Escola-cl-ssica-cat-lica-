/** Simulações didáticas originais; não usadas para aceitação de peças reais.
 * ISO 1101:2017, ISO 21920-1/2:2021, VIM (Inmetro), GUM e JCGM 106,
 * NIST e-Handbook. Referências exatas e limites em docs/PLANO-8-A-18.md.
 */
const Q=(q,a,b,c,d,e)=>["mc",q,[a,b,c,d],0,e];
const N=(q,a,e,u)=>["num",q,String(a),e,u];
const V=(q,a,e)=>["vf",q,a,e];
const L=(id,t,ideia,q,txt,boss=false)=>({id,t,ideia,q,boss,m:{t:"Simulação em papel",txt,mat:"Papel quadriculado, lápis e régua comum",seg:"Somente dados simulados e desenhos. Não use máquinas, peças em movimento, instrumentos de corte nem instalação real."}});
const U=(n,t,cor,ins,licoes)=>({n,t,cor,ins:{id:"s"+n,t:ins},licoes});
const u1=U(1,"Tolerância geométrica","#0f766e","Geômetra",[
L("s1.1","Forma: planeza e circularidade","Uma cota de tamanho não garante forma perfeita. Planeza limita a superfície entre dois planos paralelos cuja separação é a tolerância. Circularidade limita um perfil circular em uma seção entre dois círculos concêntricos. São controles de forma que não exigem referência externa (datum). Os cálculos abaixo usam zonas fictícias explicitadas; amostras de poucos pontos não certificam uma superfície.",
[
Q("Qual propriedade verifica se uma face cabe entre dois planos paralelos?","planeza","circularidade","perpendicularidade","posição","Planeza é um controle de forma de superfície."),
Q("Qual propriedade limita um perfil circular entre dois círculos concêntricos?","circularidade","paralelismo","planicidade de uma face","posição de um eixo","Circularidade trabalha com seção circular."),
N("Em um modelo de planos paralelos, extremos 0,02 e 0,07 mm na mesma direção. Separação mínima desses planos fixos?", "0,05","0,07 − 0,02 = 0,05 mm.","mm"),
N("Perfil simulado: maior raio 15,03 mm e menor raio 14,98 mm em torno do mesmo centro. Diferença?", "0,05","15,03 − 14,98 = 0,05 mm.","mm"),
Q("Uma face de espessura correta ainda pode estar:","empenada","sem qualquer dimensão","sempre perfeitamente plana","automaticamente dentro da planeza","Tamanho e forma são propriedades distintas."),
V("Planeza exige um datum externo para definir a zona de tolerância.",false,"A zona de planeza não depende de datum."),
N("Zona de planeza hipotética 0,08 mm. Qual a separação em µm?",80,"1 mm = 1.000 µm.","µm"),
Q("Dois pontos amostrados cabem em uma zona de 0,04 mm. Para concluir sobre toda a superfície falta:","método de medição adequado","somente escrever o valor nominal","escolher a cor da superfície","somar os valores das duas cotas","Amostragem limitada não prova o todo."),
V("Uma seção circular pode estar boa, mas outras seções do cilindro podem ter defeitos.",true,"Circularidade local não equivale à cilindricidade de toda a peça."),
Q("No modelo fictício, zona mínima necessária é 0,06 mm e limite é 0,05 mm. Ignorando incerteza só neste exercício, o resultado é:","fora do limite","dentro se arredondar","igual ao valor nominal","regular sem medir","0,06 supera 0,05 mm.")
],"Desenhe dois planos como linhas paralelas em corte e cinco pontos. Marque a separação e explique por que amostrar cinco pontos não certifica uma face."),
L("s1.2","Orientação: paralelismo e perpendicularidade","Controles de orientação limitam a inclinação de um elemento em relação a uma referência estabelecida (datum). Paralelismo restringe a orientação a uma direção paralela; perpendicularidade, a 90°. A zona de uma tolerância linear não é automaticamente um ângulo em graus. Exercícios simulam distâncias em seções já referidas ao datum.",
[
Q("Paralelismo exige orientação em relação a:","datum especificado","cor da peça","massa nominal da peça","registro de temperatura apenas","O controle de orientação utiliza uma referência estabelecida."),
Q("Perpendicularidade é associada a qual ângulo ideal?","90°","0°","45°","180°","A orientação ideal é perpendicular."),
N("Em um perfil simulado paralelo ao datum, alturas 20,02 e 20,09 mm. Diferença?", "0,07","20,09 − 20,02 = 0,07 mm.","mm"),
N("Em seção de 100 mm, desnível simulado de 0,2 mm. Qual o desnível em µm?",200,"0,2 × 1.000 = 200 µm.","µm"),
Q("Na especificação perpendicularidade 0,10 mm de uma face, 0,10 mm indica:","largura da zona","ângulo de 0,10 graus","valor de rugosidade Ra","diâmetro nominal do furo","Zona linear não é medida em graus."),
V("Orientação e posição são controles distintos.",true,"Uma superfície pode ter orientação correta mas estar deslocada."),
Q("Se uma face é plana mas inclinada em relação à base de referência, pode falhar em:","paralelismo","massa específica","cota de diâmetro externo","medição de rugosidade somente","Planeza não garante direção relativa ao datum."),
N("Extremos simulados relativos ao datum: −0,03 mm e +0,04 mm. Amplitude?", "0,07","0,04 − (−0,03) = 0,07.","mm"),
Q("Uma referência geométrica estabelecida a partir de um elemento da peça é chamada:","datum","tolerância dimensional","incerteza expandida","calibração de escala","Datum estabelece referência ideal para a especificação."),
V("Uma régua comum permite certificar tolerâncias de micrômetros.",false,"A resolução e o método são inadequados para essa certificação.")
],"No papel, desenhe uma base, duas faces paralelas e uma inclinada. Indique qual face é referenciada à base."),
L("s1.3","Posição: localização e zona diametral","Posição limita a localização de um elemento, por exemplo o eixo de um furo, em relação a localização teoricamente exata e referências indicadas. Em um modelo bidimensional de ponto dentro de círculo de diâmetro t, a distância radial máxima é t/2. Não confunda desvio em X ou Y com distância radial. Simetria geométrica ocorre quando elementos refletidos em uma referência coincidem: pontos simétricos em relação a x=0 têm coordenadas x opostas e y iguais. É conceito de geometria neste estudo, não interpretação de um símbolo normativo.",
[
Q("Em um modelo de ponto, posição trata de:","localização","textura superficial","temperatura ambiente","cor da matéria-prima","A posição restringe onde o elemento está."),
N("Zona circular de diâmetro 0,20 mm. Raio permitido?", "0,10","Raio = diâmetro/2.","mm"),
N("Desvios X=0,03 mm e Y=0,04 mm em relação ao ponto ideal. Distância radial?", "0,05","Raiz de 0,03²+0,04² = 0,05.","mm"),
Q("Ponto a 0,06 mm do centro em zona de diâmetro 0,10 mm, sem incerteza no modelo. Está:","fora da zona","no centro da zona","dentro por 0,04 mm","exatamente no limite radial","Raio permitido 0,05; distância 0,06 excede."),
N("Zona de diâmetro 0,15 mm. Raio em µm?",75,"0,075 mm = 75 µm.","µm"),
Q("Em uma figura no papel, ponto (3, 2) refletido no eixo x=0. Qual é o ponto simétrico?","(-3, 2)","(3, -2)","(-3, -2)","(2, 3)","Refletir em x=0 troca o sinal de x e mantém y."),
V("Um furo de diâmetro conforme pode estar fora da posição prevista.",true,"Tamanho e localização têm requisitos diferentes."),
N("Desvio X=0,06 e Y=0,08 mm. Distância radial simulada?", "0,10","Raiz de 0,0036 + 0,0064 = 0,10 mm.","mm"),
Q("Qual item seria necessário para interpretar uma posição real conforme desenho?","referências e especificação","só uma fotografia colorida","apenas a massa do material","o preço total da peça","O desenho e a referência definem o requisito."),
V("Um círculo de diâmetro 0,20 mm permite deslocamento radial de 0,20 mm.",false,"O raio é 0,10 mm.")
],"Trace no papel um círculo de raio 5 quadros e pontos com coordenadas relativas ao centro; classifique pontos pelo raio."),
L("s1.4","Batimento: interpretação de dados simulados","Batimento circular avalia variação indicada em uma seção em relação ao eixo de referência durante uma rotação controlada; batimento total abrange a superfície especificada ao longo da extensão. Aqui são analisadas leituras já fornecidas, sem fazer girar peças. A amplitude pico a pico é máximo menos mínimo. A causa do desvio não pode ser identificada por uma amplitude isolada.",
[
N("Leituras simuladas: 0,01; 0,04; 0,02; 0,00 mm. Amplitude?", "0,04","0,04 − 0,00 = 0,04 mm.","mm"),
N("Uma série de leituras vai de −0,02 até +0,06 mm. Amplitude?", "0,08","0,06 − (−0,02) = 0,08 mm.","mm"),
Q("O batimento circular é considerado em relação a:","eixo de referência","cor nominal da superfície","largura da folha de laudo","peso médio de todo o lote","O eixo de referência orienta a análise."),
Q("Qual valor expressa amplitude pico a pico?","máximo menos mínimo","máximo mais mínimo sempre","média dividida pela massa","menor valor menos o nominal","Diferença entre extremos."),
N("Uma amplitude de 0,015 mm equivale a quantos µm?",15,"0,015 × 1.000 = 15.","µm"),
V("Só uma leitura isolada permite calcular amplitude ao longo de uma volta.",false,"É preciso uma série apropriada de medições."),
Q("Batimento total considera, além da rotação, a extensão da superfície especificada. Qual análise é mais abrangente?","batimento total","apenas uma seção circular","uma única leitura inicial","a inspeção visual da cor","O total considera a extensão definida."),
V("O valor de batimento isolado não demonstra sozinho a causa do desvio.",true,"Forma, alinhamento e método podem contribuir."),
N("Leituras em µm: −10, 15, 20, −5. Amplitude?",30,"20 − (−10) = 30 µm.","µm"),
Q("Para o exercício, limite 0,05 mm e amplitude 0,08 mm. Ignorando incerteza só no modelo, conclua:","fora do limite","conforme com duas casas","equivalente ao nominal","causa comprovada de vibração","0,08 é maior que 0,05; causa exige evidência.")
],"Faça uma tabela fictícia com oito posições e leituras; calcule amplitude e informe que não representa uma medição real.",true)
]);
const u2=U(2,"Rugosidade e acabamento","#b45309","Analista de superfícies",[
L("s2.1","O que é rugosidade","Superfícies reais têm irregularidades em diferentes escalas. A forma macroscópica, ondulação e rugosidade são separadas conforme o método e filtros definidos. A textura pode afetar atrito, vedação e aparência, mas não se deduz função apenas de um número. A unidade comum do perfil de rugosidade é o micrômetro (µm): 1 µm = 0,001 mm.",
[
Q("Rugosidade descreve principalmente:","irregularidades finas","massa total do objeto","volume interno da peça","posição de um furo","O perfil de textura descreve variações finas da superfície."),
N("0,003 mm correspondem a quantos µm?",3,"0,003 × 1.000 = 3.","µm"),
N("8 µm equivalem a quantos mm?", "0,008","8 / 1.000 = 0,008.","mm"),
Q("Qual instrumento é destinado a medir perfil de rugosidade?","rugosímetro","régua milimetrada comum","balança de cozinha","transferidor escolar","Instrumentos de perfil usam métodos apropriados."),
V("Uma superfície visualmente brilhante garante determinado Ra.",false,"Aparência não é medição quantitativa."),
Q("O método separa textura fina e ondulação por meio de:","filtros definidos","cor do instrumento","peso da embalagem","data da compra","A escala e o filtro influenciam o resultado do perfil."),
N("1,2 µm equivalem a quantos nm?",1200,"1 µm = 1.000 nm.","nm"),
Q("Rugosidade e planeza são:","propriedades distintas","sinônimos de dureza","sempre numericamente iguais","medidas exclusivamente angulares","Controle de textura não substitui controle de forma."),
V("Todos os fins exigem o menor Ra possível.",false,"A especificação depende da função e do custo, não de um mínimo universal."),
Q("Qual registro precisa acompanhar valores comparados?","método e condições","apenas cor da amostra","preço da folha de papel","nome de quem desenhou sem método","Sem condições comparáveis, a conclusão pode ser inválida.")
],"Desenhe perfil de ondulação longa e perfil fino, em escala ampliada fictícia; escreva que não são medições."),
L("s2.2","Ra e Rz: entender parâmetros","Ra representa a média das alturas absolutas do perfil de rugosidade segundo as condições de avaliação. Nesta simulação discreta, calcule a média de valores absolutos já referidos à linha média. Rz descreve altura pico-vale do perfil avaliado segundo regras normativas; não use uma fórmula universal entre Ra e Rz. Não se reproduzem tabelas de normas.",
[
N("Modelo discreto Ra: alturas −2, +2, −4, +4 µm. Média dos módulos?",3,"(2+2+4+4)/4 = 3.","µm"),
N("Modelo Ra: alturas −1, +1, −3, +3 µm. Média absoluta?",2,"(1+1+3+3)/4 = 2.","µm"),
N("Modelo Ra: alturas −2, 0, +2, −4, +4 µm. Média absoluta?", "2,4","(2+0+2+4+4)/5 = 2,4.","µm"),
Q("Na média absoluta, uma altura negativa contribui com:","seu módulo","zero em todos os casos","um valor sempre negativo","o quadrado da temperatura","Ra usa magnitudes das alturas."),
Q("Qual ideia descreve Rz no estudo introdutório?","altura pico-vale","média sempre igual a Ra","desvio de massa nominal","diâmetro externo do perfil","Rz depende da definição e avaliação aplicáveis."),
V("É possível obter Rz exato só multiplicando Ra por uma constante universal.",false,"Perfis diferentes podem ter o mesmo Ra e Rz diferentes."),
N("Perfil fictício: pico +5 µm, vale −3 µm. Altura pico-vale simples?",8,"5 − (−3) = 8 µm; não é cálculo normativo de Rz.","µm"),
N("Perfil fictício: alturas −1, −1, +1, +1 µm. Média absoluta?",1,"(1+1+1+1)/4 = 1.","µm"),
Q("Dois perfis com o mesmo Ra podem ter:","picos diferentes","sempre o mesmo Rz","idêntica geometria em todo ponto","a mesma função em qualquer uso","Uma média não descreve todas as características."),
Q("Para comparar resultados de Ra, confirme:","condições de avaliação","só o número impresso","preço original de cada instrumento","a data de criação do desenho","Método e parâmetros precisam ser compatíveis.")
],"Desenhe dois perfis discretos de média absoluta igual e amplitudes diferentes; calcule as duas médias."),
L("s2.3","Textura indicada no desenho","A documentação técnica pode especificar parâmetro de textura, valor-limite e condições aplicáveis. A ISO 21920-1:2021 trata da indicação por símbolos gráficos, a ISO 21920-2 dos parâmetros. Desenhos antigos podem adotar outras normas. Não certifique leitura de símbolos sem consultar a edição especificada; neste estudo use notas fictícias por extenso.",
[
Q("Uma indicação de textura superficial deve ser lida junto com:","norma e condições","a cor do papel","apenas a escala gráfica","a massa do desenhista","A norma aplicável determina como interpretar indicação."),
Q("Qual referência trata da indicação de textura por perfil?","ISO 21920-1","JCGM 100:2008","ISO 216 para folhas A","SI para unidades básicas","ISO 21920-1:2021 trata da indicação."),
Q("Qual sigla é um parâmetro de textura por perfil?","Ra","kg","Hz","mm²","Ra é parâmetro; os demais são unidades."),
N("Na indicação didática 'Ra máximo 1,6 µm', quanto vale em mm?", "0,0016","1,6/1.000 = 0,0016 mm.","mm"),
Q("Uma tabela usa Rz, outra Ra. Para comparar diretamente os números, é preciso:","evitar equivalência direta","multiplicar ambos sempre por dois","ignorar o parâmetro informado","somar os dois valores de amplitude","Não são intercambiáveis sem informação do perfil."),
V("Uma norma antiga citada no desenho deve ser identificada antes de aplicar outra edição.",true,"O requisito deve ser interpretado conforme documentação aplicável."),
Q("O número sozinho '0,8' num campo de textura é insuficiente sem:","parâmetro e unidade","nome da cidade","cor da caneta","peso da folha","Precisamos saber qual grandeza e unidade."),
N("0,0025 mm equivalem a quantos µm?", "2,5","0,0025 × 1.000 = 2,5.","µm"),
Q("Para identificar a superfície à qual se aplica o limite, verifique:","indicação de chamada","somente a legenda de autoria","escala no canto da folha","número de páginas de um manual","A chamada vincula requisito ao elemento."),
V("Uma nota de aula basta para especificar rugosidade de uma peça crítica real.",false,"Projetos reais exigem normas, função, método e profissional responsável.")
],"Desenhe um retângulo simbólico; escreva por extenso um limite Ra fictício numa face, com unidade e condição de simulação."),
L("s2.4","Comparar acabamentos por requisito","Um resultado de Ra não significa qualidade absoluta. Compare o mesmo parâmetro e condições com um requisito específico. Para os exercícios, use somente valores simulados e uma regra explicitada. Na vida real, incerteza, condições, amostragem e regra de decisão são parte da interpretação, não detalhes opcionais.",
[
Q("Requisito simulado Ra ≤ 1,6 µm, sem incerteza neste modelo. Qual resultado atende?","1,2 µm","2,1 µm","1,8 µm","4,0 µm","1,2 é menor que 1,6."),
Q("No mesmo modelo, Ra = 1,6 µm e limite inclusivo 1,6 µm:","atende ao modelo","não atende por igualdade","atende só se for Rz","exige conversão para kg","A desigualdade ≤ inclui igualdade."),
N("Duas superfícies: Ra 0,8 e 2,0 µm. Diferença entre os valores?", "1,2","2,0 − 0,8 = 1,2.","µm"),
Q("Acabamento A tem Ra 1,1 µm e B tem Rz 1,1 µm. Concluímos:","não são equivalentes","texturas necessariamente iguais","B é melhor em qualquer função","A é mais dura em toda situação","Parâmetros diferentes não se equiparam."),
V("A melhor textura depende da aplicação.",true,"Nem sempre valores menores são desejáveis."),
N("Três resultados simulados Ra: 0,9; 1,1; 1,3 µm. Média?", "1,1","(0,9+1,1+1,3)/3 = 1,1.","µm"),
Q("Limite Ra ≤ 1,6 µm, resultado 1,8 µm sem incerteza no modelo. Classificação?","fora do limite","atende por arredondamento","conforme se a cor for igual","indefinido por ser Ra","1,8 supera 1,6."),
Q("Ao comparar duas medições, uma usa avaliação diferente. Primeiro:","verificar comparabilidade","escolher a menor sempre","somar os números e dividir","considerar ambas aprovadas","Requisitos e condições devem ser consistentes."),
N("Limite 1,6 µm. Resultado 1,1 µm no modelo. Diferença até o limite?", "0,5","1,6 − 1,1 = 0,5.","µm"),
V("Ignorar incerteza no exercício simplificado não autoriza ignorá-la em inspeções reais.",true,"Uma decisão real requer regra e risco adequados.")
],"Crie uma tabela de quatro acabamentos fictícios com mesmo parâmetro e limite, compare e indique o que não foi medido.",true)
]);
const u3=U(3,"Calibração e incerteza","#1d4ed8","Guardião do Padrão",[
L("s3.1","Calibração, verificação e ajuste","Calibração estabelece relações entre padrões, indicações e suas incertezas, e permite obter resultado a partir de uma indicação. Ajuste modifica um sistema para obter indicações apropriadas. Verificação fornece evidência de atendimento a requisitos. Uma calibração não significa aprovação automática. No modelo didático, erro = indicação − referência e correção = −erro.",
[
Q("Qual procedimento relaciona indicação e referência com incertezas?","calibração","ajuste mecânico isolado","compra de outro aparelho","inspeção visual de aparência","Calibração estabelece relações metrológicas."),
Q("Modificar o sistema para indicar valores adequados é:","ajuste","rastreabilidade por si só","calibração sem comparação","declaração de unidade SI","Ajuste modifica o instrumento; não equivale a calibrar."),
Q("Demonstrar atendimento a requisitos especificados é:","verificação","somente calibração","incerteza de referência","mudança de unidade","Verificação produz evidência de conformidade."),
N("Referência 20,00 mm, indicação 20,04 mm. Erro simulado?", "0,04","20,04 − 20,00 = +0,04.","mm"),
N("Erro simulado +0,03 mm. Correção?", "-0,03","Correção tem sinal oposto ao erro no modelo.","mm"),
N("Indicação 10,02 mm; correção −0,02 mm. Resultado corrigido?",10,"10,02 − 0,02 = 10,00.","mm"),
V("Um instrumento calibrado está necessariamente conforme a qualquer requisito.",false,"Calibração não declara aprovação universal."),
N("Referência 50,00 mm; indicação 49,97 mm. Erro simulado?", "-0,03","49,97 − 50,00 = −0,03.","mm"),
Q("Depois de ajustar um instrumento, pode ser necessário:","recalibrar","apagar todos os registros anteriores","supor que a incerteza virou zero","dispensar padrão em qualquer uso","O ajuste modifica a relação e pode exigir nova calibração."),
V("Calibrar e ajustar são termos distintos no VIM.",true,"São operações diferentes.")
],"Monte tabela fictícia com três pares indicação/referência, calcule erros e correções; marque como simulação."),
L("s3.2","Ler um certificado de calibração","Um certificado documenta identificação do item, resultados, condições e informações relevantes, incluindo incerteza quando pertinente. Não use certificados de instrumentos diferentes como se fossem iguais. Exemplo fictício: ponto de 25 mm, indicação 25,03 mm, erro +0,03 mm, incerteza expandida U = 0,02 mm, k = 2. Use a informação apenas nas condições e faixa adequadas.",
[
Q("Qual informação identifica inequivocamente o item do certificado?","identificação ou série","cor da caixa de transporte","preço estimado de venda","nome de outra ferramenta","Identificação vincula documento ao item."),
N("Certificado fictício: indicação 25,03 mm e erro +0,03 mm. Valor corrigido?",25,"25,03 − 0,03 = 25,00.","mm"),
N("Outro ponto: indicação 40,01 mm, erro +0,01 mm. Correção?", "-0,01","É o oposto do erro, no modelo.","mm"),
Q("A incerteza expandida está informada como U=0,02 mm. Que informação esclarece o fator usado?","k","número de patrimônio","cor do instrumento","medida nominal da caixa","k é fator de abrangência."),
V("Pode-se aplicar correção de um ponto a toda faixa sem avaliar o modelo.",false,"Relações podem variar; consulte os pontos e condições."),
N("Resultado corrigido 25,00 mm, U=0,02 mm. Limite superior do intervalo de abrangência?", "25,02","25,00+0,02 = 25,02.","mm"),
N("Mesmo resultado com U=0,02 mm. Limite inferior?", "24,98","25,00−0,02 = 24,98.","mm"),
Q("Certificado de número de série diferente deve:","ser confrontado e esclarecido","ser usado automaticamente","substituir a identificação do item","ser aceito pelo nome da marca","Não prova resultados daquele item."),
Q("Um documento sem informação de incerteza, quando ela é necessária, pede:","esclarecimento","inventar um valor pequeno","usar a resolução como certeza","declarar o instrumento aprovado","Não invente informação essencial."),
V("Um certificado de calibração é diferente de uma garantia ilimitada de precisão futura.",true,"Mudanças, uso e condições podem afetar o desempenho.")
],"Crie certificado didático fictício, com marca de SIMULAÇÃO, identificação inventada e três resultados; não assine como laboratório."),
L("s3.3","Incerteza e regra de decisão","Incerteza caracteriza a dispersão dos valores atribuíveis ao mensurando. Não é o próprio erro nem apenas resolução. No modelo aditivo com componentes independentes já expressas na unidade do resultado, incertezas-padrão podem ser combinadas por raiz da soma de quadrados; U=k·u_c. Para decisão simulada, usa-se explicitamente regra conservadora de aceitar somente se todo intervalo x±U estiver dentro dos limites inclusivos; sobreposição é inconclusiva, não rejeição automática.",
[
N("Componentes independentes 0,03 e 0,04 mm. u_c pela raiz da soma de quadrados?", "0,05","Raiz de 0,0009+0,0016 = 0,05.","mm"),
N("u_c=0,03 mm, k=2. U?", "0,06","U=k×u_c = 2×0,03.","mm"),
N("U=0,04 mm e k=2. u_c?", "0,02","U/k = 0,02.","mm"),
Q("O erro conhecido e a incerteza são:","conceitos diferentes","exatamente o mesmo valor","sempre ambos iguais à resolução","termos exclusivos de massa","Erro é diferença; incerteza descreve dispersão."),
Q("Tolerância inclusiva 9,90 a 10,10 mm; x=10,00, U=0,02 mm. Pela regra da lição:","aceitar no modelo","inconclusivo por cruzar limite","rejeitar por estar fora","ignorar todos os dados","Intervalo 9,98–10,02 contido nos limites."),
Q("Mesma tolerância; x=10,09, U=0,03 mm. Pela regra da lição:","inconclusivo","aceitar por estar no centro","rejeitar automaticamente","corrigir usando a média do lote","Intervalo 10,06–10,12 cruza o limite superior."),
N("x=20,00 mm, U=0,05 mm. Extremo superior?", "20,05","20+0,05 = 20,05.","mm"),
V("Resolução fornecida pelo visor é sempre toda a incerteza.",false,"Há outras contribuições: repetição, padrão, ambiente e método."),
Q("Tolerância 9,90 a 10,10; x=10,14, U=0,01 mm. Intervalo:","inteiramente fora","inteiramente dentro","sobreposto ao limite superior","contido simultaneamente em ambos","10,13–10,15 está fora."),
V("A regra de decisão deve ser definida antes de classificar resultados.",true,"O risco e o papel da incerteza precisam ser acordados.")
],"Trace em papel a faixa 9,90–10,10 mm e três intervalos: dentro, sobreposto, fora; rotule decisão simulada."),
L("s3.4","Rastreabilidade e Inmetro","Rastreabilidade é propriedade do resultado de medição ligada a uma referência por cadeia documentada e contínua de calibrações, cada etapa contribuindo para a incerteza. O Inmetro divulga referências e informações de competência; o escopo de acreditação deve cobrir serviço e faixa pertinentes. Não confunda marca, certificado, registro de série e rastreabilidade.",
[
Q("A rastreabilidade metrológica é propriedade de:","resultado de medição","logotipo da empresa","cor do instrumento","nota fiscal de compra","O resultado pode ser ligado a referência por cadeia documentada."),
Q("A cadeia de calibrações deve ser:","contínua e documentada","apenas a mais barata disponível","limitada a um adesivo","baseada só em opinião do dono","A documentação sustenta o vínculo."),
V("Cada etapa da cadeia pode contribuir para a incerteza.",true,"As etapas têm contribuições metrológicas."),
Q("Para contratar uma calibração acreditada, confira:","escopo do laboratório","somente a marca da régua","preço sem qualquer informação","cor e tamanho do certificado","O escopo informa competência reconhecida para serviço adequado."),
Q("Uma etiqueta sem registros suficientes demonstra rastreabilidade?","não por si só","sim, em toda situação","sim, se for verde","sim, se tiver logotipo","A documentação e cadeia são essenciais."),
N("Resultado rastreável fictício: 30,00 mm, U=0,04 mm. Extremo inferior?", "29,96","30−0,04 = 29,96.","mm"),
Q("Qual dado deve ser preservado no relatório do aluno?","referência identificada","somente a opinião final","um logotipo aleatório","marca de instrumento não usado","Permite examinar de onde vem o resultado."),
V("A mera rastreabilidade não garante que a incerteza seja adequada ao uso.",true,"Rastreabilidade e adequação são aspectos distintos."),
Q("Se falta elo documentado da cadeia, o correto é:","registrar a limitação","inventar número de certificado","afirmar rastreabilidade plena","copiar o certificado de outro item","Não se deve preencher lacunas com dados inventados."),
Q("Qual fonte brasileira institucional divulga o VIM e informações de metrologia?","Inmetro","loja de ferramentas","rede social sem autor","anúncio de equipamento usado","Inmetro disponibiliza documentos técnicos.")
],"Desenhe uma cadeia de referência fictícia com três etapas e indique incertezas e documentos em cada elo.",true)
]);
const u4=U(4,"Controle de qualidade","#7c3aed","Inspetor de Qualidade",[
L("s4.1","Amostragem e representatividade","Amostra é subconjunto da população ou lote. Um plano de amostragem precisa definir o que testar, como selecionar, critérios de aceitação e riscos. Uma amostra de conveniência pode ser enviesada. Encontrar defeitos em uma amostra não autoriza extrapolação exata para todas as unidades; encontrar zero não garante lote perfeito.",
[
N("Lote fictício de 100 fichas, amostra de 20. Percentual amostrado?",20,"20/100×100 = 20.","%"),
N("Amostra de 25 itens, 2 fora do requisito. Percentual na amostra?",8,"2/25×100 = 8.","%"),
Q("Escolher só as peças no topo da caixa pode criar:","viés de seleção","garantia de precisão universal","amostra aleatória obrigatória","certeza sobre todo o lote","Itens do topo podem não representar o lote."),
V("Zero defeitos na amostra garante ausência de defeitos no lote.",false,"Amostragem envolve risco."),
Q("Qual é a população em um lote fictício de 300 cartões?","os 300 cartões","apenas 15 sorteados","somente um defeituoso","o total de medições duplicadas","População é o conjunto de interesse."),
N("Amostra de 40, 36 conformes pela regra fictícia. Percentual conforme?",90,"36/40×100 = 90.","%"),
Q("Para evitar favorecer um grupo conhecido, é útil:","seleção aleatória planejada","pegar só os melhores cartões","descartar registros ruins","usar apenas a primeira caixa","Aleatorização reduz viés de seleção."),
Q("Ao registrar 3 defeituosos em 30 amostras, conclua:","10% na amostra","exatamente 10% em todo o universo","3% de qualquer lote futuro","a causa está comprovada","3/30 = 10% amostral, não estimativa exata do lote."),
V("Um plano de amostragem real exige riscos e critérios adequados.",true,"Os critérios dependem da aplicação."),
Q("Qual dado deve constar no relatório?","tamanho da amostra","somente o melhor resultado","a cor preferida do avaliador","o valor sem unidade nem critério","Tamanho permite interpretar a evidência.")
],"Numere vinte cartões em papel e sorteie cinco; registre critério, seleção e limites da conclusão."),
L("s4.2","Carta de controle: dados simulados","Carta de controle mostra valores ou estatísticas em sequência no tempo, linha central e limites obtidos do comportamento estatístico do processo. Limites de controle não são tolerâncias de produto. Neste exercício limites fictícios são dados; não calcule cartas reais a partir de poucos pontos. Ponto fora do limite ou padrão incomum sugere investigação, não identifica a causa sozinho.",
[
Q("A ordem horizontal de uma carta de controle costuma representar:","tempo ou amostra","massa do equipamento","largura da tolerância","preço de cada produto","A sequência torna mudanças visíveis."),
Q("Limites de controle descrevem:","variação do processo","sempre tolerância do produto","preço mínimo e máximo","norma ortográfica da planilha","São parâmetros estatísticos do processo."),
N("Dados simulados 10, 12, 14. Média?",12,"(10+12+14)/3 = 12.","mm"),
N("Dados simulados 9, 11, 13, 15. Amplitude?",6,"15−9 = 6.","mm"),
Q("Carta fictícia: limite inferior 9, superior 11. Ponto 11,4:","sinal para investigar","conforme por estar acima da média","define causa sem pesquisa","aceitação automática do lote","11,4 supera o limite superior."),
V("Processo estatisticamente estável pode produzir itens fora de especificação.",true,"Controle estatístico não garante capacidade."),
Q("Carta fictícia: limites 9 e 11; tolerância do produto 8 e 12. Ponto 11,5 está:","fora do controle, dentro da tolerância","dentro do controle e fora da tolerância","fora de ambos","no limite inferior de ambos","11,5 supera 11, mas não 12; use distinções."),
N("Linha central 20 e limites 18 e 22. Distância entre limites?",4,"22−18 = 4.","mm"),
V("Não é necessário investigar tendências só porque todos os pontos estão dentro dos limites.",false,"Padrões incomuns também podem sinalizar mudança."),
Q("Ao encontrar ponto fora do controle, a ação didática é:","investigar a causa","apagar ponto para estabilizar","trocar unidades para esconder","concluir defeito de fábrica sem prova","Um sinal requer análise, não apagamento.")
],"Trace carta fictícia com linha central e limites dados, pontos em ordem e um sinal; mantenha separado o limite de especificação."),
L("s4.3","Causa e efeito: investigação","Um diagrama de causa e efeito organiza hipóteses sobre um problema. Categorias de investigação podem incluir método, medição, material, ambiente e pessoas, sem culpar alguém por ausência de evidência. Construa hipóteses testáveis e registre resultados. Correlação, sequência temporal e opinião não provam causalidade por si sós.",
[
Q("Diagrama de causa e efeito organiza:","hipóteses a investigar","provas definitivas de culpados","preços de todos os materiais","somente datas de entrega","O diagrama estrutura possíveis causas."),
Q("Valores mudaram quando a sala aqueceu. Próximo passo?","investigar a relação","declarar temperatura como única causa","ignorar toda informação de contexto","alterar dados para coincidir","Correlação sugere hipótese, não prova."),
Q("O padrão de referência diverge em leituras repetidas. Qual categoria investigar primeiro?","medição","cor de embalagem","vendas da empresa","tamanho da folha de desenho","O sistema de medição pode estar contribuindo."),
V("O objetivo de investigar causa é compreender evidência, não culpar pessoas sem prova.",true,"A investigação deve ser respeitosa e fundamentada."),
Q("Hipótese: técnica de leitura muda o valor. Qual comparação em papel ajuda?","comparar registros simulados por método","trocar todos os dados por estimativas","considerar como verdade só o menor","desconsiderar a condição de leitura","Comparar métodos com dados controlados testa hipótese."),
Q("Qual registro distingue causa provável de causa confirmada?","hipótese e evidência","somente conclusão animada","preço e propaganda","número de série de qualquer objeto","Evidência indica força da explicação."),
V("Dois eventos simultâneos estabelecem necessariamente relação causal.",false,"Podem decorrer de coincidência ou outro fator."),
N("Série simulada A: 2, 3, 4; B: 4, 5, 6. Diferença das médias B−A?",2,"Médias A=3, B=5; 5−3=2.","mm"),
Q("Uma hipótese contradita por dados deve:","ser revista","ser escondida do relatório","ser tratada como confirmada","substituir todos os dados medidos","A investigação aprende com a evidência."),
Q("Qual conclusão é mais responsável sem ensaio adequado?","causa ainda não confirmada","falha comprovada de operador","defeito confirmado na matéria-prima","certificação concluída universalmente","Declare a limitação.")
],"Faça um diagrama de causa e efeito sobre diferença fictícia entre duas medições. Escreva uma hipótese e evidência necessária."),
L("s4.4","Relatório de qualidade","Relatório didático deve dizer objeto, método, unidade, critério, dados, cálculo, incerteza ou limitação, decisão e responsáveis. Uma decisão é rastreável quando se consegue reconstruir sua lógica. Utilize linguagem clara, não altere dados adversos e não confunda simulação escolar com laudo profissional.",
[
Q("O relatório deve vincular resultado a:","critério declarado","opinião do vendedor","só uma imagem decorativa","valor sem identificar grandeza","O critério permite interpretar a decisão."),
N("Amostra fictícia: 5 valores 10, 10, 11, 9, 10 mm. Média?",10,"(10+10+11+9+10)/5 = 10.","mm"),
N("Mesmos dados: amplitude?",2,"11−9 = 2 mm.","mm"),
Q("Regra fictícia: aceitar se x±U cabe em [9,8;10,2] mm. x=10,0, U=0,1:","aceitar no modelo","inconclusivo por sobreposição","fora em toda a faixa","rejeitar sem motivo","Intervalo 9,9–10,1 cabe na especificação."),
Q("Mesma regra: x=10,15, U=0,10 mm. Resultado:","inconclusivo","aceitar sem ressalva","rejeitar automaticamente","certificar para uso industrial","10,05–10,25 cruza o limite 10,2."),
V("Dados simulados precisam ser rotulados para não serem confundidos com ensaios reais.",true,"A transparência protege o leitor."),
Q("Se uma leitura destoa, o relatório deve:","registrar e investigar","apagá-la sem justificativa","ajustá-la para ficar bonita","trocar a unidade de só esse ponto","Não manipule o dado."),
N("Foram examinados 10 cartões; 9 atendem ao critério do exercício. Percentual amostral?",90,"9/10×100 = 90%.","%"),
Q("Qual documento não é substituído pelo exercício?","laudo profissional validado","uma tabela didática própria","um desenho escolar em papel","um caderno de estudos","A simulação não autoriza liberar peças reais."),
V("Um relatório pode concluir 'inconclusivo' se a evidência não sustenta decisão.",true,"Registrar incerteza é melhor que inventar certeza.")
],"Prepare relatório de uma amostra fictícia, com medida, limite, incerteza, decisão e limitações. Entregue para revisão familiar.",true)
]);
const P=(n,lib,t,obj,pas)=>({n,lib,t,obj,mat:"Papel quadriculado, lápis, régua comum e calculadora opcional",pas,seg:"Simulação escolar. Não manipular máquinas ou peças em movimento; sem ensaios reais, sem laudos de conformidade.",des:"Explique uma limitação do modelo e o dado que faltaria para responder."});
export const metrologiaAvancada=[u1,u2,u3,u4];
export const projetosMetrologiaAvancada=[
P(5,"s1.4","Mapa geométrico em papel","Comparar três tipos de tolerância por zonas simuladas.",["Desenhar zonas de planeza, posição e orientação em escala didática.","Marcar pontos fictícios.","Calcular um desvio por modelo.","Declarar limites e resultado somente hipotético."]),
P(6,"s2.4","Perfis de textura fictícios","Distinguir Ra discreto e altura pico-vale.",["Desenhar dois perfis em papel.","Listar alturas com unidade.","Calcular média absoluta e amplitude simples.","Esclarecer que amplitude não é cálculo normativo de Rz."]),
P(7,"s3.4","Certificado e decisão simulados","Ler resultados, erro, correção e incerteza.",["Criar certificado marcado SIMULAÇÃO.","Definir correção e U fictícios.","Traçar intervalo e tolerância.","Aplicar a regra didática e indicar limites."]),
P(8,"s4.4","Relatório de qualidade fictício","Organizar amostragem, carta e investigação.",["Sortear fichas de papel.","Gerar tabela com resultados fictícios.","Traçar carta com limites de controle dados.","Separar tolerância e limites de controle; redigir conclusão limitada."])
];
