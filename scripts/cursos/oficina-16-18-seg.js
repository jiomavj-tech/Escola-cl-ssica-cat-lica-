/* Revisão 16–18: oficina como estudo conceitual e análise de dados fictícios. */
const SEG16="Somente papel e lápis ou simulação estática com responsável. Não operar, ajustar, instalar, medir, desmontar, pressurizar, energizar, movimentar ou testar máquinas, circuitos, cargas, veículos, ferramentas ou produtos reais. Procedimentos profissionais exigem qualificação e avaliação; esta atividade não certifica.";
const m=(p,a,b,c,d,x)=>["mc",p,[a,b,c,d],0,x],v=(p,b,x)=>["vf",p,b,x];
const R16={marcenaria:{
"s1.1":["Chapas e madeira: propriedades","MDF, MDP, compensado e madeira maciça têm estruturas diferentes. Umidade, anisotropia, flexão e união dependem da especificação. Não selecionar materiais estruturais ou fabricar.","Matriz de propriedades","Desenhe quatro estruturas de madeira e painel; registre diferenças de umidade, direção das fibras e rigidez qualitativa. Separe propriedade de garantia de uso.",{
0:m("MDF é painel de:","Fibras de madeira","Lâminas cruzadas","Metal maciço","Vidro laminado","Identificação."),
1:m("MDP é painel de:","Partículas de madeira","Fibras têxteis","Madeira maciça","Chapas metálicas","MDP pertence à família de painéis de partículas; não equivale a todo aglomerado."),
3:m("Uso em ambiente úmido exige consultar:","Classe de uso e especificação","Nome genérico do painel","Preço isolado","Cor da chapa","Não presumir compatibilidade."),
4:m("Anisotropia da madeira significa:","Propriedades variam com a direção","Propriedades iguais em toda direção","Massa nula","Ausência de umidade","Conceito."),
5:v("Restringir variações dimensionais pode gerar tensões.",true,"Depende da geometria."),
6:m("Resistência de ligação em painel depende de:","Produto e projeto","Cor do painel","Espessura sozinha","Nome do fixador","Não escolher fixação real."),
8:m("Uma ligação que permite deslocamento pode acomodar:","Variação dimensional","Massa infinita","Ausência de força","Mudança universal da cor","Conceito."),
9:m("Flecha em uma viga é:","Deslocamento transversal","Massa por área","Velocidade angular","Temperatura","Não dimensionar estruturas.")
}],
"s1.2":["Ergonomia e dimensões no papel","Ergonomia considera usuário, tarefa e espaço, evitando dimensões universais. Estabilidade e acessibilidade reais exigem projeto e avaliação. Trabalhamos com usuários fictícios.","Ergonomia: três usuários fictícios","Monte tabela de três pessoas imaginárias com medidas fornecidas por você e compare alternativas de desenho. Identifique riscos de tombamento sem especificar fixação.",{
0:m("A altura de uma mesa de trabalho depende de:","Usuário e tarefa","Cor da mesa","Preço apenas","Uma regra universal","Ergonomia."),
1:m("Altura do assento deve considerar:","Apoio e conforto","Marca do móvel","Cor do tecido","Nome do ambiente","Avaliação."),
2:m("Bancada de cozinha é adequada conforme:","Tarefa e usuário","Altura única universal","Cor do piso","Preço da chapa","Conceito."),
3:v("Livros e objetos têm dimensões variadas.",true,"Verificar necessidades."),
4:m("Num desenho com assento de 45 cm e tampo 75 cm, a diferença é:","30 cm","20 cm","120 cm","45 cm","75−45, não receita ergonômica."),
6:m("Pessoa de menor estatura pode necessitar:","Adaptação ergonômica","Sempre móvel igual","Móvel mais caro","Cor diferente","Dependente da tarefa."),
7:m("Estante alta e estreita pode apresentar risco de:","Tombamento","Peso nulo","Iluminação excessiva apenas","Vibração elétrica","Avaliação profissional."),
8:m("Circulação real deve levar em conta:","Acessibilidade e uso","Medida única universal","Cor da cadeira","Material da mesa apenas","Dimensionamento profissional."),
9:m("Primeira etapa escolar de ergonomia:","Identificar cenário fictício","Instalar móvel","Testar carga real","Medir pessoas sem consentimento","Só dados imaginários.")
}],
"s1.3":["Ferragens: identificação e requisitos","Ferragens como dobradiças, corrediças e conectores têm funções e dimensões nominais distintas. Instalação, suporte e resistência exigem compatibilidade e avaliação; não manipular nem fixar.","Catálogo de símbolos","Desenhe quatro ferragens esquemáticas e identifique funções. Calcule folga fictícia de gaveta apenas no modelo.",{
0:m("Um círculo fictício de 35 mm de diâmetro tem raio:","17,5 mm","70 mm","35 mm","12,5 mm","Metade."),
2:m("Duas folgas fictícias de 12,5 mm somam:","25 mm","12,5 mm","50 mm","5 mm","2×12,5."),
3:v("Alguns conectores permitem desmontagem conforme projeto.",true,"Identificação."),
4:m("Fixação real na parede exige avaliação de:","Substrato, carga e instalação","Cor da parede","Preço da bucha","Nome da loja","Não instalar."),
5:m("Diâmetro de 8 mm corresponde a raio de:","4 mm","8 mm","16 mm","2 mm","Geometria."),
6:v("Paredes podem abrigar instalações ocultas.",true,"Não perfurar."),
8:m("Sobreposição de porta descreve:","Relação entre porta e lateral","Cor da porta","Peso real","Carga admissível","Geometria."),
9:m("Armário pesado real requer:","Projeto e avaliação profissional","Teste manual do aluno","Bucha escolhida pela cor","Carga improvisada","Não fixar.")
}],
"s1.4":["Nicho: projeto fictício","A representação de um nicho permite calcular dimensões e estimativas econômicas. Nenhuma instalação ou teste estrutural é parte da aula; paredes ocultam riscos e acabamentos químicos exigem avaliação.","Nicho cotado e orçamento","Desenhe nicho fictício de 400×400 mm em escala, espessura de 15 mm; calcule o vão e a estimativa de custos.",{
0:m("Sequência do exercício:","Uso, desenho, lista e orçamento","Corte e instalação","Pintura e teste","Furação e montagem","Somente papel."),
2:v("Uma reserva de orçamento pode cobrir variações de estimativa.",true,"Percentual depende do cenário."),
4:m("Parede real exige avaliar:","Substrato, instalações e carga","Só a cor","Só o preço","Só a altura","Não instalar."),
6:m("Acabamento de MDF depende de:","Produto e especificação","Regra única","Cor do papel","Idade do aluno","Não aplicar."),
7:m("Máquina de corte real é:","Fora da atividade","Usada pelo aluno com adulto","Usada para testar rapidamente","Necessária para nota","Somente papel."),
9:m("Linha de referência horizontal no desenho ajuda a conferir:","Alinhamento","Carga admissível","Segurança da parede","Resistência à umidade","Geometria.")
}],
"s2.1":["Caixaria: geometria e rigidez","Caixas possuem faces e ligações. Diagonais iguais caracterizam retângulo quando a figura é um paralelogramo; resistência depende de projeto. Não montar ou ajustar estruturas.","Comparar diagonais","Desenhe dois paralelogramos fictícios, cote diagonais diferentes e iguais, calcule dimensões internas.",{
1:m("Fundo de uma caixa pode contribuir para:","Rigidez geométrica","Coloração universal","Massa nula","Resistência garantida","Depende do projeto."),
2:v("Num paralelogramo, diagonais iguais indicam retângulo.",true,"Não vale para qualquer quadrilátero."),
5:m("Fixações em painel dependem de:","Tipo de painel e projeto","Cor do papel","Preço apenas","Uma regra universal","Não selecionar."),
7:v("O rodapé pode alterar a forma e o espaço livre de um móvel.",true,"Geometria."),
8:m("Diagonais de 820 e 826 mm diferem por:","6 mm","4 mm","12 mm","3 mm","826−820.")
}],
"s2.2":["Portas: sobreposição e folgas","Portas embutidas e sobrepostas têm relações geométricas diferentes. Folgas e ferragens reais dependem de projeto e catálogo; vidro e móveis pesados exigem avaliação. Não montar.","Vistas de duas portas","Desenhe duas versões fictícias e anote sobreposição, vão e cotas. Compare folgas por aritmética.",{
2:v("Modelos de porta podem ter requisitos de ajuste diferentes.",true,"Depende do projeto."),
3:m("Folga fictícia de 3 mm mais 2 mm resulta em:","5 mm","1 mm","6 mm","2,5 mm","Adição."),
4:m("Marcas em uma figura com altura de 800 mm, a 100 mm das extremidades, distam:","600 mm","800 mm","700 mm","500 mm","800−200."),
5:m("Quantidade de ferragens depende de:","Massa, geometria e fabricante","Só altura","Só preço","Só material nominal","Avaliação profissional."),
6:m("Figura com largura 600+18+18 mm e intervalo central 3 mm: dois campos iguais de:","316,5 mm","300 mm","318 mm","333 mm","(636−3)÷2; só modelo."),
8:m("Porta real raspando:","Avisar; avaliação profissional","Ajustar dobradiça","Forçar abertura","Cortar borda","Não intervir."),
9:m("Vidro pode apresentar risco de:","Corte e quebra","Massa nula","Ausência de fragmentos","Segurança garantida","Não manipular.")
}],
"s2.3":["Gavetas: dimensões e limites","Vão, folgas e faces permitem cálculos geométricos. Resistência, corrediças e carga real dependem de projeto; não montar nem testar.","Modelo de gavetas","Represente largura fictícia 464 mm com duas folgas 12,5 mm; calcule 439 mm e compare um desenho desalinhado.",{
0:m("Para calcular largura interna fictícia, identifique:","Vão e espessuras","Carga real","Marca da ferramenta","Peso do usuário","Geometria."),
2:m("Vão de 150 mm com espaço fictício de 30 mm deixa:","120 mm","180 mm","150 mm","90 mm","Subtração."),
3:m("A escala 1:10 de uma profundidade fictícia de 400 mm é:","40 mm","4 mm","400 mm","4000 mm","Dividir por dez."),
5:m("Frentes desenhadas têm alinhamento comparado por:","Linhas de referência","Ferramentas reais","Teste de carga","Fixadores reais","Só papel."),
6:m("Capacidade de carga real depende de:","Projeto e especificação","Aparência","Cor do móvel","Preço isolado","Não estimar capacidade por aparência."),
7:v("Espessura isolada garante resistência de qualquer fundo de gaveta.",false,"Outros parâmetros importam."),
8:m("Duas frentes fictícias iguais em espaço total de 300 mm com intervalo central de 2 mm:","149 mm","150 mm","148 mm","152 mm","(300−2)÷2."),
9:m("Uma gaveta real se move sozinha:","Não usar; avisar","Ajustar trilho","Testar com carga","Forçar parada","Avaliação necessária.")
}],
"s2.4":["Criado-mudo: ficha de projeto","Comparar requisitos, desenhos, custos e mudanças é parte do planejamento. Atividade fictícia sem cliente real, contrato, fabricação ou entrega.","Proposta ilustrativa","Desenhe modelo imaginário e organize lista de componentes, estimativa fictícia de custos e revisão de mudança de medida.",{
0:m("Primeiro na simulação:","Definir requisito fictício","Cortar chapa","Falar com cliente real","Medir instalação real","Somente cenário."),
1:m("Distribuir figuras numa folha ajuda a:","Comparar aproveitamento","Certificar corte","Validar resistência","Testar máquina","Geometria."),
3:m("Altura de criado-mudo depende de:","Contexto de uso","Regra universal","Cor da cama","Preço apenas","Ergonomia."),
4:m("Sequência escolar:","Requisito, desenho e orçamento","Corte, montagem e teste","Furação e pintura","Transporte e instalação","Só papel."),
8:m("Na entrega fictícia de proposta, explique:","Escopo e limitações","Certificação não obtida","Teste físico inexistente","Garantia universal","Comunicação."),
9:m("Requisito mudou antes de aceitação fictícia:","Recalcular e documentar","Cortar material real","Cobrar cliente real","Alterar sem aviso","Planejamento.")
}],
"s3.1":["Custos e preço: simulação","Custo, margem, mão de obra e depreciação são conceitos econômicos. Valores são fictícios, sem serviço comercial, contratação ou uso de ferramentas.","Planilha fictícia","Calcule custos, acréscimo sobre custo e preço para cenário imaginário. Separe margem sobre custo de margem sobre receita.",{
4:m("Acréscimo de 20% sobre custo fictício de R$660 dá preço:","R$ 792","R$ 780","R$ 680","R$ 825","660×1,20; não confundir com margem sobre receita."),
7:m("Ao analisar desconto fictício, preserve a informação sobre:","Custos e resultado","Só o preço final","Só a cor do produto","Somente prazo","Evita ocultar custos.")
}],
"s3.2":["Aproveitamento de figuras","Em plano de distribuição, áreas, intervalos fictícios e orientação de desenhos permitem comparar aproveitamento. Não gerar programa de corte nem especificar serras.","Distribuição em papel quadriculado","Represente retângulo de 2,75×1,85 m em escala; distribua figuras fictícias com intervalos dados e calcule ocupação.",{
0:m("Distribuição de retângulos em figura busca:","Comparar aproveitamento","Testar serra","Certificar máquina","Validar carga","Só geometria."),
1:m("Intervalo fictício de 4 mm em escala 1:2 vira:","2 mm","4 mm","8 mm","1 mm","Dividir por dois."),
3:m("Comparar duas distribuições exige considerar:","Área ocupada e limites","Cor da mesa","Tipo de serra real","Nome do operador","Não executar."),
5:m("Em largura fictícia de 1850 mm, seis segmentos 300 mm e seis intervalos 4 mm somam:","1824 mm","1800 mm","1850 mm","1830 mm","6×304."),
6:v("Uma margem de borda reduz área disponível no modelo.",true,"Geometria."),
7:m("Legenda de borda descreve:","Limite da figura","Carga segura","Velocidade da serra","Torque de máquina","Representação."),
9:m("Duas figuras de 900 mm separadas por 4 mm ocupam:","1804 mm","1800 mm","1850 mm","1904 mm","Aritmética.")
}],
"s3.3":["Comunicação de requisitos fictícios","Especificar escopo, prazo e mudanças com clareza é uma habilidade de planejamento. O aluno não contata cliente nem realiza trabalho comercial nesta aula.","Diálogo fictício","Escreva breve diálogo imaginário de requisito e mudança, seguido de proposta revisada. Não incluir dados reais.",{
1:m("Dados usados nesta atividade são:","Medidas fictícias fornecidas","Endereço real do cliente","Medição em residência","Dados pessoais do vizinho","Não coletar."),
4:m("Mudança no cenário fictício pede:","Documentar impacto","Cobrar terceiro agora","Refazer objeto real","Ocultar alteração","Comunicação."),
7:m("Ao revisar proposta fictícia, confira:","Escopo e requisitos","Peça fabricada","Carga de uso real","Teste da entrega","Só papel."),
8:m("Se houver defeito em caso fictício, responda:","Reconhecer e encaminhar solução","Negar automaticamente","Executar reparo real","Alterar preço sem aviso","Simulação."),
9:m("Mostrar esboço antes de aceitar proposta fictícia ajuda a:","Alinhar expectativas","Validar carga","Autorizar máquina","Certificar instalação","Comunicação.")
}],
"s3.4":["Proposta completa simulada","Orçamento fictício organiza requisitos, custo, acréscimos, prazo e limites. Não contrata, vende ou fabrica; nenhuma comunicação com cliente real.","Proposta simulada","Crie uma proposta para cenário imaginário, calcule custo e preço com acréscimo, compare mudanças e anote limitações.",{
0:m("Ordem da simulação:","Requisito, desenho, custos, proposta","Corte, montagem, entrega","Teste de carga, cobrança","Instalação, furação, pintura","Só papel."),
1:m("Duas cotações fictícias permitem comparar:","Preço e prazo","Segurança garantida","Carga real","Autorização de operação","Comparação."),
4:m("Acréscimo de 25% sobre custo de R$920 dá:","R$ 1.150","R$ 1.000","R$ 1.200","R$ 1.250","920×1,25."),
6:v("Estimativa de prazo fictício deve registrar dependências e incertezas.",true,"Planejamento."),
7:m("Se alternativa muda custo ou propriedade, deve-se:","Explicar diferenças e limitações","Trocar sem informar","Prometer resistência universal","Esconder preço","Comunicação."),
9:m("Após concluir o cenário, compare:","Estimativa e resultado simulado","Horas de cliente real","Carga testada","Máquina utilizada","Sem serviço real.")
}]
},
mecanica:{
"s1.1":["Rolamentos: função e nomenclatura","Rolamentos reduzem atrito por elementos rolantes. Carga radial/axial, dimensões e códigos variam por fabricante e projeto. Não escolher, instalar, aquecer ou desmontar componentes.","Catálogo fictício de rolamentos","Desenhe anéis e elementos rolantes; compare diâmetros fornecidos numa tabela imaginária e classifique setas radiais e axiais.",{
1:m("Carga perpendicular ao eixo é chamada:","Radial","Axial","Tangencial sempre","Térmica","Conceito."),
2:m("Num desenho de anel fictício, diâmetro interno de 25 mm equivale a raio:","12,5 mm","25 mm","50 mm","5 mm","Geometria."),
3:m("Diâmetro de 17 mm equivale a raio:","8,5 mm","17 mm","34 mm","3,5 mm","Metade."),
4:m("Diâmetro de 8 mm equivale a raio:","4 mm","8 mm","16 mm","2 mm","Metade."),
5:v("Golpes em componentes garantem montagem segura.",false,"Não manipular."),
6:m("Montagem real depende de:","Projeto e fabricante","Força máxima","Cor do anel","Teste escolar","Não montar."),
7:m("Sufixos de rolamento representam:","Características conforme fabricante","Torque universal","Carga garantida","Tamanho do eixo sempre","Consultar catálogo."),
8:m("Seleção real requer considerar:","Cargas, velocidades e condições","Cor do metal","Apenas diâmetro","Preço isolado","Não selecionar."),
9:m("Ruído e aquecimento anormais relatados:","Não usar; encaminhar avaliação","Aumentar graxa","Testar novamente","Bater no anel","Não diagnosticar isoladamente.")
}],
"s1.2":["Transmissões: razão ideal","Polias e correntes transmitem rotação, com relação ideal de dimensões ou dentes. Atrito, escorregamento, tensão e segurança reais dependem de projeto. Não montar ou testar.","Razões em círculos","Desenhe dois pares fictícios de círculos e compare proporções de giro em modelo ideal.",{
0:m("No modelo sem escorregamento, menor diâmetro implica:","Maior velocidade angular","Menor velocidade angular","Massa nula","Torque universal","Modelo."),
1:m("Modelo ideal: giro fictício 1750 e razão 1:2. Resultado:","875","3500","1750","437,5","1750÷2."),
2:v("Atrito e escorregamento podem alterar transmissão real.",true,"Sem teste."),
4:m("Tensão real de correia depende de:","Modelo e fabricante","Uma regra universal","Cor da correia","Preço isolado","Não ajustar."),
5:m("Num desenho, 1,6% de 500 mm:","8 mm","80 mm","16 mm","4 mm","Aritmética; não é especificação."),
6:m("Dois eixos desenhados não paralelos indicam:","Desalinhamento angular","Carga garantida","Velocidade igual","Massa menor","Geometria."),
7:m("Partes móveis podem causar:","Aprisionamento","Segurança absoluta","Somente cor diferente","Resfriamento","Não aproximar."),
8:m("Desgaste de transmissão real deve ser:","Encaminhado a profissional","Reparado pelo aluno","Testado por força","Ajustado com motor ligado","Não intervir."),
9:m("Num modelo de razão 3:1, um valor de 80 unidades corresponde ao outro de:","240","80","160","26,7","3×80; não dimensionar polias.")
}],
"s1.3":["Lubrificação e compatibilidade","Lubrificantes podem reduzir atrito, desgaste e calor; viscosidade, consistência e aditivos variam. Resíduos devem ir à coleta autorizada. Não tocar, misturar, aplicar ou testar produtos.","Ficha de propriedades fictícias","Compare classes e descrições fictícias de lubrificantes por função, compatibilidade documentada e encaminhamento ambiental.",{
1:m("Graxa é lubrificante que contém:","Espessante e fluido base","Somente água","Somente metal","Somente combustível","Conceito."),
2:m("NLGI classifica:","Consistência de graxa","Tensão elétrica","Velocidade angular","Pressão do compressor","Identificação."),
3:m("ISO VG 68 e VG 32 representam:","Classes de viscosidade distintas","Graxa sempre idêntica","Torque de aperto","Velocidade da polia","Nomenclatura."),
6:m("Ficha de lubrificação profissional registra:","Especificações e responsabilidades","Somente preço","Somente cor","Só o dia","Não executar."),
8:m("Contaminação de lubrificante pode:","Aumentar desgaste","Garantir segurança","Criar massa nula","Eliminar todo atrito","Conceito."),
9:m("Resíduo de óleo usado exige:","Coleta autorizada","Descarte no ralo","Descarte no solo","Mistura com água","Adultos seguem regras; não manusear.")
}],
"s1.4":["Registro de condição e prevenção","Energia perigosa pode persistir após parada; bloqueio exige procedimento profissional. Um relatório descreve sintomas e encaminhamentos, não propõe correção física. Não operar ou testar equipamentos.","Registro de conjunto fictício","Crie relatório imaginário de conjunto com três sintomas relatados, componentes e estado de risco; classifique encaminhamento.",{
0:m("Estudante diante de máquina com defeito deve:","Afastar-se e avisar","Bloquear disjuntor real","Testar energia","Desmontar máquina","Não intervir."),
1:m("Bloqueio em ambiente profissional busca:","Prevenir acionamento inesperado","Aumentar velocidade","Melhorar pintura","Alterar peso","Não executar."),
2:v("Desligar botão garante ausência de toda energia residual.",false,"Há várias formas de energia."),
3:m("Sequência escolar é:","Ler relato, classificar, encaminhar","Bloquear, trocar, testar","Ajustar, montar, religar","Medir tensão, testar carga","Papel."),
4:m("Saca-polia é nome de ferramenta associada à:","Extração de componentes","Pintura","Medição de massa","Medição elétrica","Não manipular."),
5:m("Um código sem ficha do fabricante permite confirmar toda dimensão?","Não","Sim, sempre","Sim, se numérico","Sim, se novo","Consultar fonte."),
6:m("Proteções em máquinas são:","Medidas de redução de risco","Garantia absoluta","Acessórios decorativos","Substitutos de avaliação","Não modificar."),
7:v("Prevenir partida inesperada exige procedimento adequado e pessoas qualificadas.",true,"Não intervir."),
8:m("Uma razão ideal de 4:1 aplicada a 1720 unidades produz:","430","6880","860","1720","1720÷4; cálculo abstrato."),
9:m("Vibração excessiva relatada deve levar a:","Afastar-se e avisar","Realinhar polia","Testar correia","Religar máquina","Encaminhar.")
}],
"s2.1":["Pressão e área: física ideal","Pressão é força por área; pascal equivale a N/m². Modelos matemáticos de fluidos não dimensionam atuadores ou equipamentos reais. Pressão armazenada pode causar lesões graves.","Quadro de física fictícia","Calcule pressão, força e áreas fornecidas em exercícios abstratos, sem cilindros reais, ar comprimido, hidráulica ou cargas.",{
1:m("Em modelo de pressão uniforme, força normal é:","Pressão × área","Pressão ÷ massa","Área ÷ pressão","Massa × velocidade","Modelo ideal."),
2:m("1 bar equivale exatamente a:","100.000 Pa","10.000 Pa","1.000 Pa","1.000.000 Pa","Definição."),
3:v("Equipamentos pressurizados podem armazenar energia perigosa.",true,"Não pressurizar."),
4:m("Área de círculo fictício de raio 2 cm é:","12,57 cm²","8 cm²","4 cm²","25,13 cm²","π×2²."),
5:m("Em cálculo abstrato, 3 Pa sobre 4 m² resultam em força de:","12 N","7 N","0,75 N","1,33 N","3×4."),
6:m("Dobrar diâmetro de um círculo multiplica a área por:","4","2","8","16","A=πd²/4."),
7:v("Incremento de pressão em fluido confinado ideal é transmitido a todo o fluido.",true,"Princípio de Pascal."),
8:m("Dois campos de áreas 1 e 5 m² sob mesma pressão fictícia têm razão de forças:","5","1","2","10","F proporcional à área."),
9:m("Ar comprimido real pode causar:","Lesões graves","Segurança absoluta","Somente som baixo","Massa nula","Não usar.")
}],
"s2.2":["Atuadores e válvulas: linguagem esquemática","Símbolos de válvulas podem indicar vias, posições e modos de retorno. Atuadores convertem energia em movimento; esquemas conceituais não são instruções de montagem. Não construir circuitos, pressurizar ou energizar.","Símbolos isolados","Desenhe caixas e setas representando estados lógicos sem conectar circuitos; diferencie via, posição e retorno no glossário.",{
0:m("Simples ação descreve atuador com:","Acionamento em um sentido","Sempre dois acionamentos","Nenhum movimento","Giro contínuo obrigatório","Retorno depende do projeto."),
1:m("Dupla ação descreve atuador com:","Acionamento nos dois sentidos","Uma única direção","Ausência de energia","Sempre rotação","Conceito."),
3:m("A notação 3/2 representa:","Três vias e duas posições","Duas vias e três posições","Três bar","Dois volts","Identificação."),
4:m("A notação 5/2 representa:","Cinco vias e duas posições","Duas vias e cinco posições","Cinco bar","Dois amperes","Não selecionar válvula."),
5:v("Solenoide pode representar acionamento eletromagnético.",true,"Sem energizar."),
6:m("Grandeza de fluxo volumétrico é:","Volume por tempo","Força por área","Massa por volume","Distância por massa","Conceito."),
7:m("Velocidade real de atuador depende de:","Projeto e condições","Uma regra universal","Apenas cor","Preço da válvula","Não ajustar."),
8:v("Condicionamento de ar industrial pode envolver filtragem e regulação.",true,"Lubrificação depende do sistema; não montar."),
9:m("Atuador real com impacto anormal:","Afastar-se e avisar","Ajustar regulador","Testar pressão","Mexer na haste","Avaliação profissional.")
}],
"s2.3":["Símbolos e lógica abstrata","ISO 1219 trata de símbolos e diagramas de sistemas fluídicos. AND e OR são funções lógicas abstratas; nenhuma lógica escolar garante segurança de máquinas. Comando bimanual real requer dispositivos e análise apropriados.","Tabela lógica no papel","Anote tabela-verdade AND/OR de duas proposições abstratas A e B. Use setas apenas como símbolos de estados; não desenhar circuito de acionamento real.",{
2:m("Em um símbolo, triângulo deve ser interpretado segundo:","Legenda e norma","Cor do papel","Preço de componente","Uma regra universal","Símbolos variam."),
3:m("Um diagrama é lido por meio de:","Legenda e relações","Ordem universal de baixo para cima","Cor da tinta","Peso dos componentes","Não montar."),
4:v("Códigos de componentes dependem da convenção adotada.",true,"Consultar legenda."),
5:m("Mola representada em símbolo indica:","Elemento elástico","Carga certificada","Tensão medida","Válvula específica sempre","Só conceito."),
7:m("Na lógica abstrata, A=1 e B=0 produzem em AND:","0","1","2","−1","Somente tabela-verdade."),
8:v("Um comando bimanual real precisa cumprir requisitos de segurança além da simples lógica AND.",true,"Não implementar comando."),
9:m("Na lógica abstrata, A=1 e B=0 produzem em OR:","1","0","2","−1","Sem acionar equipamento.")
}],
"s2.4":["Estados lógicos: análise sem bancada","Pneumática e acionamentos têm energia armazenada, movimentos inesperados e risco de aprisionamento. Esta atividade é apenas uma tabela de estados fictícios sem esquema de ligação ou comando de máquina. Não pressurizar, ligar, montar ou demonstrar.","Tabela de estados fictícios","Crie tabela de quatro estados abstratos, marque dado ausente e estado de risco como encaminhamento profissional. Não use equipamentos ou simule um circuito acionador real.",{
0:m("Equipamento pressurizado real com problema:","Afastar-se e avisar","Desconectar mangueira","Abrir regulador","Desmontar válvula","Não intervir."),
1:m("É seguro definir pressão real de bancada por exercício?","Não","Sim, se baixa","Sim, com adulto","Sim, se nova","Avaliação profissional."),
2:m("Um símbolo de bobina não autoriza:","Energizar componente","Ler legenda","Anotar estado","Identificar conceito","Não conectar."),
3:v("Movimento inesperado de atuador pode causar esmagamento.",true,"Não tocar."),
4:m("Na tabela fictícia, estado A=0, B=1 tem quantas entradas verdadeiras?","1","0","2","3","Classificação abstrata."),
5:m("Na tabela fictícia, estado A=0, B=0 tem quantas entradas verdadeiras?","0","1","2","3","Somente lógica."),
6:m("Dado real de velocidade anormal exige:","Encaminhar avaliação","Ajustar válvula","Testar haste","Elevar pressão","Não intervir."),
7:m("Indutância é fenômeno associado a:","Campo magnético variável","Massa por volume","Força por área","Movimento térmico apenas","Conceito; sem circuitos."),
8:v("Parar uma máquina não garante ausência de energia residual.",true,"Procedimento profissional."),
9:m("Modelo de pressão abstrata 4 Pa e área de 2 m² produz:","8 N","2 N","6 N","4 N","4×2; sem atuador real.")
}],
"s3.1":["Tipos de manutenção: dados fictícios","Corretiva responde a falhas, preventiva usa programação e preditiva interpreta dados. Estratégias dependem de criticidade, condições e segurança. Nenhuma medição real será feita.","Classificar cenários","Leia quatro cenários imaginários, classifique estratégia, calcule MTBF simplificado e registre limitações.",{
1:m("Tarefa programada em intervalo definido é:","Preventiva","Corretiva emergencial","Preditiva por condição","Falha aleatória","Conceito."),
2:m("Analisar tendência de dados históricos de condição é:","Preditiva","Corretiva","Preventiva fixa","Venda de peças","Sem medir."),
3:v("Manutenção preditiva pode usar dados coletados em operação por sistemas apropriados.",true,"Não realizar coleta real."),
7:m("Em cenário simplificado, 1000 h de operação e quatro falhas: razão horas/falha:","250 h","400 h","100 h","1000 h","1000÷4; não garante previsão."),
8:m("TPM pode incluir participação do operador dentro de:","Limites e procedimentos autorizados","Toda intervenção elétrica","Toda manutenção sem proteção","Qualquer operação","Não executar."),
9:m("Criticidade influencia:","Estratégia e prioridades","Cor da máquina","Preço isolado","Nome do operador","Avaliação profissional.")
}],
"s3.2":["Vibração e temperatura: leitura de dados","Vibração e termografia são grandezas avaliadas por métodos e referências apropriados. Um único valor não determina falha; não medir equipamento real ou aproximar-se de partes móveis.","Gráficos fictícios","Trace três séries fictícias de temperatura e vibração, compare tendência e marque valor ausente. Não coletar dados em máquinas.",{
0:m("Vibração pode ter:","Diversas causas","Uma causa única universal","Nenhum risco","Apenas motivo visual","Não diagnosticar."),
2:m("ISO 20816 é família de normas sobre:","Avaliação de vibração de máquinas","Furação de madeira","Pintura de móveis","Medição de corrente elétrica","Escopo depende da parte."),
3:v("Contexto e tendência podem contribuir para interpretar medidas.",true,"Valor isolado não basta."),
5:v("Mudança de temperatura pode indicar necessidade de avaliação.",true,"Não há limite universal de 20°C."),
7:m("Uma componente de 1× a rotação em dados fictícios corresponde à:","Frequência de rotação","Tensão de rede sempre","Temperatura ambiente","Pressão de óleo","Não permite diagnóstico único."),
9:m("Medir máquina real em operação está:","Fora da atividade","Permitido com adulto","Permitido se rápido","Permitido sem proteção","Não aproximar-se.")
}],
"s3.3":["Alinhamento: geometria de eixos","Desalinhamento paralelo e angular descrevem relações entre eixos. Efeitos térmicos, vibração e desgaste são conceitos; não alinhar, ajustar ou medir equipamento real.","Retas e ângulos fictícios","Desenhe eixos coincidentes, paralelos deslocados e interceptantes; calcule distâncias e ângulos fictícios.",{
2:m("Duas retas paralelas deslocadas têm:","Separação constante","Ângulo de 90°","Interseção única","Comprimento infinito obrigatório","Geometria."),
3:v("Acoplamento flexível elimina toda necessidade de avaliação de alinhamento.",false,"Depende do projeto."),
4:m("Instrumentos de alinhamento podem incluir:","Relógio comparador e laser","Pincel e cola","Martelo e serra","Prego e lixa","Só identificação."),
5:m("Pé manco é termo relacionado a:","Apoio desigual","Pintura desigual","Desgaste de pneu","Pressão de água","Conceito."),
6:v("Trabalho real de manutenção exige controle de energias perigosas.",true,"Profissionais; não executar."),
8:m("Relógio comparador é instrumento associado a:","Deslocamento","Temperatura","Corrente","Pressão","Resolução depende do modelo."),
9:m("Dilatação térmica pode alterar:","Dimensões","Massa sempre","Unidade de rotação","Cor obrigatória","Conceito.")
}],
"s3.4":["Plano de manutenção: caso de estudo","O planejamento profissional usa fabricante, histórico, criticidade, responsabilidade e prevenção. Nosso plano é fictício, sem ordens operacionais, diagnóstico real, intervenção elétrica ou pressurizada.","Calendário fictício de avaliação","Monte tabela de eventos de estudo, responsáveis fictícios, tempo e encaminhamento. Calcule horas anuais e identifique informações ausentes.",{
0:m("Um plano fictício inicia por:","Requisitos e histórico","Desmontagem","Teste elétrico","Ajuste de pressão","Somente documentação."),
1:m("Ficha conceitual deve registrar:","Evento, periodicidade e responsável","Detalhes de ligação real","Passos de desmontagem","Valores de ajuste real","Não instruir intervenção."),
2:v("Criticidade pode influenciar planejamento de estoque.",true,"Depende de avaliação."),
5:m("Tarefa real com risco elétrico exige:","Profissionais e NR-10 aplicável","Aluno com multímetro","Teste de tomada","Ajuste de disjuntor","Não intervir."),
7:m("Falha repetida relatada exige:","Investigar profissionalmente causas","Trocar peça por aluno","Testar pressão","Ajustar máquina","Encaminhar."),
8:m("Ficha fictícia de inspeção serve para:","Registrar sinais relatados","Autorizar operação","Substituir proteção","Garantir ausência de falha","Só documentação."),
9:m("Compressor real com condição anormal deve ser:","Encaminhado a profissional","Drenado pelo aluno","Pressurizado para teste","Aberto para inspeção","Não operar.")
}]
}};
const P16={marcenaria:{
7:["Ergonomia de escritório fictício","Comparar cenários de uso e geometria.","Desenhe três layouts de papel; anote requisitos imaginários; compare intervalos.","Indique limites de um modelo ergonômico."],
8:["Estante imaginária","Representar vistas e identificar risco de tombamento.","Faça planta e elevação; anote cotas fictícias; indique instalações ocultas como risco.","Explique por que o desenho não valida fixação real."],
12:["Armário em desenho","Comparar dimensões e estimativa fictícia.","Desenhe faces e cotas; calcule áreas e custos; liste limitações.","Compare duas propostas sem montar nada."],
16:["Proposta de serviço fictício","Praticar orçamento e comunicação.","Crie cenário imaginário; calcule preço e acréscimo; registre escopo e prazo.","Explique alteração hipotética de requisito."]
},mecanica:{
7:["Rolamento em diagrama","Identificar partes e ler dados de catálogo fictício.","Desenhe anéis e setas; anote medidas fictícias; compare direção axial e radial.","Justifique por que não se certifica capacidade por desenho."],
8:["Calendário doméstico fictício","Classificar relatos e encaminhamentos.","Crie tabela de sintomas imaginários; marque riscos; anote avaliação profissional.","Separe tarefa escolar de manutenção real."],
12:["Tabela lógica sem máquina","Praticar estados abstratos e reconhecer risco.","Crie tabela-verdade de proposições A e B; identifique estados; anote que não aciona equipamento.","Explique por que lógica simples não certifica segurança."],
16:["Relato fictício de falha","Analisar dados de caso sem diagnóstico real.","Compare três séries hipotéticas; registre hipóteses como hipóteses; indique encaminhamento.","Explique duas limitações da evidência disponível."]
}};
// Evita instruções implícitas e generalizações em questões conceituais remanescentes.
R16.marcenaria["s1.1"][4][2]=v("MDF comum pode inchar em contato com água.",true,"Produtos variam; classe resistente à umidade não significa impermeabilidade.");
R16.marcenaria["s1.1"][4][7]=m("Camadas cruzadas de compensado podem contribuir para:","Estabilidade dimensional","Impermeabilidade universal","Massa nula","Ausência total de deformação","Conceito.");
R16.marcenaria["s1.2"][4][5]=v("Dimensões ergonômicas dependem da pessoa e tarefa.",true,"Não existe valor universal.");
R16.marcenaria["s1.4"][4][5]=v("Uma parede pode ocultar instalações elétricas e hidráulicas.",true,"Não perfurar.");
R16.marcenaria["s2.2"][4][7]=v("Diferenças de exposição à umidade entre faces podem causar variação de forma.",true,"Depende do material.");
R16.marcenaria["s2.4"][4][7]=m("Em preço fictício, além de material, considere:","Horas e custos indiretos","Somente transporte","Somente cola","Somente lucro","Modelo econômico.");
R16.marcenaria["s3.2"][4][2]=v("Orientação de padrão decorativo pode influenciar arranjo de figuras.",true,"Só representação.");
R16.marcenaria["s3.3"][4][6]=m("Uma condição de pagamento hipotética precisa estar:","Descrita na proposta","Oculta até o fim","Acordada sem registro","Em branco","Nenhuma transação real.");
R16.mecanica["s1.2"][4][3]=v("Tensão excessiva de correia garante melhor desempenho.",false,"Pode causar dano; não ajustar.");
R16.mecanica["s1.3"][4][4]=v("Quantidade arbitrária de graxa garante desempenho ótimo.",false,"Depende de fabricante; não aplicar.");
R16.mecanica["s1.3"][4][7]=v("É seguro aproximar mãos de partes girantes para lubrificar.",false,"Não se aproximar.");
R16.mecanica["s2.3"][4][6]=m("Solenoide é termo associado a:","Acionamento eletromagnético","Medição de massa","Reservatório","Filtro passivo","Só identificação; não ligar.");
R16.mecanica["s3.1"][4][4]=m("Termografia é associada à avaliação de:","Temperatura por radiação infravermelha","Pressão interna","Massa exata","Frequência elétrica","Não medir máquina real.");
R16.mecanica["s3.2"][4][6]=m("Propriedade que relaciona emissão real de radiação ao modelo ideal é:","Emissividade","Gravidade","Viscosidade","Frequência de giro","Cor visível sozinha não determina emissividade.");
R16.mecanica["s3.3"][4][7]=m("Desalinhamento pode contribuir para:","Vibração e desgaste","Segurança garantida","Ausência de calor","Maior precisão sempre","Não medir ou corrigir.");
