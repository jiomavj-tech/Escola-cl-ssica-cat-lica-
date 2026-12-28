/** Matemática 16–18, probabilidade e estatística. Exercícios originais (BNCC EM13MAT102/202/310/311/312/316/406/407). */
const N=(p,r,e,u)=>["num",p,String(r).replace(".",","),e,...(u?[u]:[])];
const V=(p,r,e)=>["vf",p,r,e];
const M=(p,o,e)=>["mc",p,o,0,e];
export default {unidades:{"16-18":{n:3,t:"Probabilidade e estatística",cor:"#0f766e",ins:{id:"s3",t:"Estatístico"},licoes:[
{id:"s3.1",t:"Contagem",ideia:"Princípio multiplicativo: quando uma escolha de m opções é seguida por uma escolha de n opções para cada uma, há mn resultados. Para ordenar n objetos distintos, usamos n!; para escolher k sem ordem e sem repetição, usamos C(n,k)=n!/[k!(n−k)!]. Antes da fórmula, decida se ordem importa e se há repetição.",q:[
 N("3 camisetas e 4 calças. Quantos pares de escolhas?",12,"3×4."),
 N("Quantas ordenações de 4 livros distintos?",24,"4! = 24."),
 N("De 5 pessoas distintas, escolher presidente e secretário, sem acumular cargos. Quantas formas?",20,"5×4."),
 N("De 5 pessoas distintas, escolher uma dupla sem distinguir cargos. Quantas?",10,"5×4/2."),
 N("Quantas sequências de 3 dígitos de 0 a 9 permitindo repetição e zero inicial?",1000,"10³."),
 N("Quantas sequências de 3 dígitos distintos de 0 a 9 permitindo zero inicial?",720,"10×9×8."),
 N("Quantos números de 3 algarismos distintos usando 0 a 9?",648,"9×9×8."),
 N("Quantos grupos de 3 elementos de um conjunto com 6 distintos?",20,"6×5×4/(3×2×1)."),
 N("Em um percurso fictício há 2 opções de entrada e, de cada uma, 3 caminhos de saída. Total de combinações?",6,"2×3."),
 V("Escolher 2 pessoas sem cargos e escolher presidente e vice são sempre a mesma contagem.",false,"A ordem importa no segundo caso.")
],m:{t:"Árvore de escolhas",txt:"Desenhe uma árvore para códigos de três letras A, B, C, com e sem repetição. Compare a árvore com o princípio multiplicativo.",mat:"Caderno",seg:"Códigos fictícios, não senhas reais."}},
{id:"s3.2",t:"Probabilidade",ideia:"Para resultados equiprováveis, P(A)=favoráveis/possíveis. O complemento vale 1−P(A). Para eventos independentes, P(A e B)=P(A)P(B). Sem independência, use P(A)P(B|A). Em retiradas sem reposição a composição muda. Expresse frações simplificadas e compare com dados de experiências sem confundir chance com certeza.",q:[
 N("Dois dados justos: chance da soma 7 (fração simplificada)?","1/6","6 dos 36 pares."),
 N("Dois dados justos: chance de sair dois seis (fração simplificada)?","1/36","1 par em 36."),
 N("Duas moedas justas: chance de ao menos uma cara (fração simplificada)?","3/4","Complemento da dupla coroa: 1−1/4."),
 N("Urna com 3 esferas vermelhas e 2 azuis. Chance de duas vermelhas sem reposição (fração simplificada)?","3/10","3/5×2/4."),
 N("Na mesma urna, chance de duas azuis com reposição (fração simplificada)?","4/25","2/5×2/5."),
 N("Em uma caixa, 4 de 20 peças fictícias são diferentes. Chance de escolher uma diferente em %?",20,"4/20×100.","%"),
 N("P(A)=0,3; complemento de A?",0.7,"1−0,3."),
 N("Eventos independentes com probabilidades 0,5 e 0,2. Probabilidade de ambos?",0.1,"0,5×0,2."),
 V("Em retirada sem reposição, os eventos são automaticamente independentes.",false,"A primeira retirada pode alterar a distribuição da segunda."),
 N("Dado justo: chance de sair número par OU maior que 4 (fração simplificada)?","2/3","{2,4,5,6}: 4/6=2/3.")
],m:{t:"Experiência e teoria",txt:"Use duas moedas ou um simulador offline; anote 40 pares de resultados e compare frequência de ao menos uma cara com 3/4. Não espere igualdade perfeita.",mat:"Moedas e caderno",seg:"Sem apostas ou dinheiro envolvido."}},
{id:"s3.3",t:"Média, moda e desvio",ideia:"Média é soma/n, mediana é o valor central de dados ordenados (média dos centrais se n é par), moda é valor mais frequente. Amplitude=máximo−mínimo. Neste curso usamos variância populacional σ²=Σ(xᵢ−μ)²/n e desvio padrão σ=√σ². Se os dados forem uma amostra para inferência, outro estimador pode usar n−1.",q:[
 N("Média de 2, 4, 6, 8?",5,"20/4."),
 N("Mediana de 2, 3, 9, 10?",6,"(3+9)/2."),
 N("Moda de 2, 4, 4, 7, 9?",4,"4 é o mais frequente."),
 N("Amplitude de −2, 4, 6, 9?",11,"9−(−2)."),
 N("Media de 0, 0, 6?",2,"6/3."),
 N("Variância populacional de 1, 1, 5, 5?",4,"Média 3; desvios ±2; quadrados 4."),
 N("Desvio padrão populacional de 1, 1, 5, 5?",2,"√4=2."),
 N("Variância populacional dos dados 3, 3, 3?",0,"Todos os desvios são zero."),
 N("A média de 5 números é 12; quatro somam 42. Qual é o quinto?",18,"5×12−42."),
 V("Dois conjuntos com a mesma média precisam ter o mesmo desvio padrão.",false,"A dispersão pode ser diferente apesar da mesma média.")
],m:{t:"Dispersão comparada",txt:"Monte duas séries de cinco valores com média 10, mas dispersões diferentes. Calcule mediana, amplitude e desvio padrão populacional de cada série.",mat:"Caderno e calculadora",seg:"Use números fictícios."}},
{id:"s3.4",t:"Ler pesquisas sem ser enganado",boss:true,ideia:"Amostras precisam refletir a população que se pretende estudar; tamanho grande não corrige viés de seleção. Frequências devem informar denominador; diferenças percentuais não são necessariamente diferenças em pontos percentuais. Correlação não prova causalidade. Além de verificar eixos, rótulos e fonte, declare o que o estudo permite e o que não permite; a honestidade no relato é parte da fé vivida.",q:[
 N("Pesquisa fictícia: 45 de 150 entrevistados escolhem A. Percentual?",30,"45/150×100.","%"),
 N("Percentual sobe de 20% para 25%. Diferença em pontos percentuais?",5,"25−20.","p.p."),
 N("No mesmo caso, aumento relativo em %?",25,"(25−20)/20×100.","%"),
 N("Grupo A: 30 de 60; grupo B: 30 de 100. Percentual combinado?",37.5,"60/160×100.","%"),
 V("Pesquisa só entre alunos de uma turma representa automaticamente toda a cidade.",false,"Há viés de seleção potencial."),
 V("Correlação entre duas variáveis demonstra que uma causa a outra.",false,"Fatores de confusão e coincidência podem existir."),
 M("Para comparar as frequências por intervalos de uma variável contínua convém usar:",["Histograma","Mapa político de municípios","Tabela de multiplicação","Diagrama circular de frutas"],"O histograma representa intervalos de valores."),
 N("Em amostra fictícia de 80 pessoas, 12 não respondem. Taxa de não resposta em %?",15,"12/80×100.","%"),
 N("Gráfico com 12 ocorrências em 2000 observações: taxa percentual?",0.6,"12/2000×100.","%"),
 V("Relatar tamanho, data, método de seleção e limitações ajuda a avaliar a confiança nos dados.",true,"Permite interpretar o alcance da evidência.")
],m:{t:"Auditoria de uma pesquisa",txt:"Crie um exemplo de pesquisa fictícia em duas turmas, com tamanhos diferentes. Faça tabela de frequência, destaque viés e escreva duas conclusões válidas e uma inválida, justificando.",mat:"Caderno ou planilha offline",seg:"Sem dados pessoais reais."}}
]}},projetos:{"16-18":[{n:3,lib:"s3.4",t:"Relatório de dados fictícios",obj:"Produzir um relatório com denominadores, medidas de tendência e dispersão e limites explícitos.",mat:"Caderno ou planilha offline",pas:["Crie 20 tempos fictícios de leitura (minutos).","Organize intervalos, frequência e histograma.","Calcule média, mediana, amplitude e desvio padrão populacional.","Compare com uma segunda série fictícia e descreva diferenças.","Escreva uma conclusão que não generalize além dos dados."],seg:"Não colete informações identificáveis.",des:"Mostre o efeito de inserir um valor muito alto."}]}};
