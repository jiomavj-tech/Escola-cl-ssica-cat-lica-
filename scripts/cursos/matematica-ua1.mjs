/** Matemática 13–15, U1. Exercícios originais; revisão dos inteiros e racionais,
 * potências e notação científica (BNCC EF08MA01/02, EF09MA02/03/04). */
const N=(p,r,e,u)=>["num",p,String(r).replace(".",","),e,...(u?[u]:[])];
const V=(p,r,e)=>["vf",p,r,e];
const M=(p,o,e)=>["mc",p,o,0,e];
export default {unidades:{"13-15":{n:1,t:"Números inteiros e racionais",cor:"#6d28d9",ins:{id:"a1",t:"Mestre dos Sinais"},licoes:[
{id:"a1.1",t:"Negativos e a reta numérica",ideia:"O zero é uma referência, não uma fronteira do número. À direita os valores crescem; à esquerda diminuem. A distância até zero é o módulo: |−7| = 7. Por exemplo, a −3 °C faltam 8 graus para chegar a 5 °C. Todo inteiro é racional; frações com denominador não nulo também são racionais. √2 não é racional.",q:[
 N("Um termômetro passa de −6 °C a 3 °C. De quantos graus é o aumento?",9,"3 − (−6) = 9.","°C"),
 N("Qual é o módulo de −17?",17,"A distância de −17 a zero é 17."),
 N("Qual é o oposto de 8?",-8,"O simétrico de 8 na reta é −8."),
 N("Um elevador desce do 4º andar ao −2. Quantos andares percorre?",6,"4 − (−2) = 6."),
 M("Qual número é o menor?",["−12","−10","−3","17"],"−12 fica mais à esquerda."),
 N("Entre −4 e 5, qual é a distância?",9,"5 − (−4) = 9."),
 V("−1/2 é racional.",true,"É a razão entre os inteiros −1 e 2."),
 V("√2 pode ser representada exatamente como fração de inteiros.",false,"√2 é irracional."),
 N("Escreva −3/4 em decimal.",-0.75,"−3 ÷ 4 = −0,75."),
 N("Qual é o ponto médio entre −8 e 2?",-3,"(−8 + 2)/2 = −3.")
],m:{t:"Reta de medidas",txt:"Desenhe uma reta de −10 a 10 e marque 5 temperaturas fictícias. Ordene-as e calcule três distâncias, explicando por que distância não é negativa.",mat:"Régua e caderno",seg:"Sem atividade externa."}},
{id:"a1.2",t:"Contas com sinais",ideia:"Somar significa combinar deslocamentos. Subtrair um número é somar seu oposto. No produto ou quociente, sinais iguais dão positivo e diferentes dão negativo. Nas frações, use denominador comum na soma e multiplique pelo inverso na divisão. Exemplo: −3/4 + 1/2 = −1/4.",q:[
 N("Calcule −7 + 12.",5,"Avançar 12 a partir de −7."),
 N("Calcule −4 − (−9).",5,"−4 + 9 = 5."),
 N("Calcule (−6) × (−3).",18,"Sinais iguais dão produto positivo."),
 N("Calcule 56 ÷ (−7).",-8,"Sinais diferentes dão negativo."),
 N("Calcule −3/4 + 1/2 em decimal.",-0.25,"−3/4 + 2/4 = −1/4."),
 N("Calcule (−2/3) × 9.",-6,"−18/3 = −6."),
 N("Calcule 5/6 ÷ (−5/12).",-2,"5/6 × (−12/5) = −2."),
 N("Calcule −8 + 3 × (−4).",-20,"Multiplique antes de somar: −8 −12."),
 V("−3 − 5 = −8.",true,"Subtrair 5 equivale a somar −5."),
 N("Saldo fictício de −R$ 24; entra R$ 35 e sai R$ 18. Saldo final?",-7,"−24 + 35 −18.","R$")
],m:{t:"Conta simbólica",txt:"Faça um extrato fictício com quatro entradas e quatro saídas; marque o saldo após cada uma. Confira cada cálculo de cabeça e no papel.",mat:"Caderno",seg:"Não use dados bancários reais."}},
{id:"a1.3",t:"Potências e raízes",ideia:"Uma potência repete a multiplicação; 2³ = 8. Para base não nula, a⁰ = 1 e a⁻ⁿ = 1/aⁿ. Parênteses importam: (−3)² = 9, mas −3² = −9. A raiz quadrada principal é não negativa: √49 = 7. √2 fica entre 1 e 2, pois 1² < 2 < 2².",q:[
 N("Calcule (−4)².",16,"(−4) × (−4) = 16."),
 N("Calcule −4² (sem parênteses).",-16,"A potência vem antes do sinal externo."),
 N("Calcule 2⁵.",32,"2 × 2 × 2 × 2 × 2 = 32."),
 N("Calcule 8⁰.",1,"Toda base não nula à potência zero é 1."),
 N("Calcule 2⁻³ em decimal.",0.125,"1/2³ = 1/8."),
 N("Calcule √144.",12,"12² = 144."),
 N("Calcule √(81 + 19).",10,"√100 = 10."),
 N("Calcule 3² × 3³.",243,"3⁵ = 243."),
 N("Calcule 5⁴ ÷ 5².",25,"5² = 25."),
 M("Entre quais inteiros está √50?",["7 e 8","6 e 7","8 e 9","5 e 6"],"49 < 50 < 64.")
],m:{t:"Quadrados perfeitos",txt:"Desenhe quadrados em papel quadriculado de lados 1 a 12, conte áreas em unidades e monte uma tabela de quadrados e raízes.",mat:"Papel quadriculado",seg:"Sem ferramentas."}},
{id:"a1.4",t:"Notação científica",boss:true,ideia:"Em notação científica positiva, escrevemos c × 10ⁿ com 1 ≤ c < 10. Números grandes têm expoente positivo; números entre 0 e 1, negativo. Exemplo: 450000 = 4,5 × 10⁵. Ao multiplicar potências de 10, somam-se os expoentes. Use notação para comparar ordens de grandeza, não para fingir precisão de uma medida.",q:[
 N("Em 7,2 × 10⁴, qual é o valor decimal completo?",72000,"Desloque 4 posições à direita."),
 N("Em 3,5 × 10⁻³, escreva o valor decimal.",0.0035,"Desloque 3 posições à esquerda."),
 N("Escreva 8400000 = 8,4 × 10ⁿ. Qual é n?",6,"A vírgula vai seis posições."),
 N("Escreva 0,00062 = 6,2 × 10ⁿ. Qual é n?",-4,"Deslocamento de quatro posições."),
 N("Qual é o coeficiente de 93000 em notação científica?",9.3,"9,3 × 10⁴."),
 N("10³ × 10⁴ = 10ⁿ. Qual é n?",7,"Some os expoentes."),
 N("10⁻² ÷ 10³ = 10ⁿ. Qual é n?",-5,"−2 −3 = −5."),
 N("Qual é o valor de (2 × 10²) × (3 × 10¹)?",6000,"6 × 10³."),
 V("0,84 × 10⁵ tem o formato normalizado da notação científica.",false,"O coeficiente precisa estar entre 1 e 10, sem incluir 10."),
 N("Um fio mede 0,0005 m. Quantos micrômetros são? (1 µm = 10⁻⁶ m)",500,"0,0005 ÷ 0,000001 = 500.","µm")
],m:{t:"Atlas de grandezas",txt:"Escolha quatro medidas fictícias (espessura, largura, distância, população), escreva em notação científica e confira a conversão de volta. Indique as unidades.",mat:"Caderno e calculadora para conferir",seg:"Use dados fictícios."}}
]}}};
