/** Matemática 16–18, funções. Conteúdo original (BNCC EM13MAT101/302/304/305/401/402/403/404/503). */
const N=(p,r,e,u)=>["num",p,String(r).replace(".",","),e,...(u?[u]:[])];
const V=(p,r,e)=>["vf",p,r,e];
const M=(p,o,e)=>["mc",p,o,0,e];
export default {unidades:{"16-18":{n:1,t:"Funções",cor:"#6d28d9",ins:{id:"s1",t:"Analista"},licoes:[
{id:"s1.1",t:"Função do 1º grau",ideia:"A função afim f(x)=ax+b associa a cada x do domínio um valor. O coeficiente a é a taxa de variação; b é o valor em zero, se zero pertence ao domínio. Para a≠0 o gráfico é uma reta não horizontal e a raiz é −b/a. No modelo C(q)=12+3q, q é contagem não negativa, portanto não faz sentido aceitar q fracionário ou negativo.",q:[
 N("Calcule f(4) para f(x)=3x−2.",10,"3·4−2=10."),
 N("Qual é a raiz de f(x)=2x−14?",7,"2x−14=0 implica x=7."),
 N("Determine a inclinação da reta que passa por (1,4) e (5,16).",3,"(16−4)/(5−1)=3."),
 N("Reta de inclinação 4 passando por (2,11). Intercepto y?",3,"11−4·2=3."),
 N("C(q)=15+4q (reais). Quantas unidades custam R$ 55?",10,"15+4q=55."),
 N("f(x)=−2x+7. Calcule f(−3).",13,"−2·(−3)+7."),
 N("Duas funções f(x)=2x+8 e g(x)=5x−1 se igualam em qual x?",3,"3x=9."),
 N("Para f(x)=−3x+6, qual é o zero?",2,"−3x+6=0."),
 V("f(x)=4x+1 é diretamente proporcional a x.",false,"Existe termo constante não nulo."),
 N("Uma função afim cresce 18 unidades quando x aumenta 6. Coeficiente angular?",3,"18/6=3.")
],m:{t:"Comparar modelos",txt:"Construa tabelas e gráficos de C1(q)=10+4q e C2(q)=30+2q. Identifique a interseção, e para quais quantidades inteiras cada custo fictício é menor.",mat:"Papel quadriculado, régua",seg:"Sem compra ou transação real."}},
{id:"s1.2",t:"Função do 2º grau",ideia:"Uma função quadrática f(x)=ax²+bx+c (a≠0) tem gráfico parabólico. A concavidade depende do sinal de a; a abscissa do vértice é −b/(2a). Zeros reais dependem de Δ=b²−4ac, e x=(−b±√Δ)/(2a). Escreva o domínio de um problema antes de interpretar o vértice.",q:[
 N("f(x)=x²−5x+6. Qual é a menor raiz real?",2,"(x−2)(x−3)=0."),
 N("Para essa mesma função, qual é a maior raiz?",3,"As raízes são 2 e 3."),
 N("f(x)=x²−6x+5. Abscissa do vértice?",3,"−(−6)/(2)=3."),
 N("Ordenada do vértice de f(x)=x²−6x+5?",-4,"f(3)=9−18+5."),
 N("Qual é o discriminante de 2x²−4x+1?",8,"16−8=8."),
 N("f(x)=−x²+10x. Qual o maior valor real?",25,"Vértice x=5, f(5)=25."),
 N("f(x)=2(x−3)²+4. Qual o valor mínimo?",4,"O quadrado é não negativo."),
 N("Para x²−9=0, qual a raiz positiva?",3,"x²=9."),
 V("Se Δ<0, a equação quadrática não tem zeros reais.",true,"A raiz quadrada de Δ não é real."),
 N("Em A(x)=x(12−x), com 0≤x≤12, qual x maximiza A?",6,"Vértice de −x²+12x.")
],m:{t:"Área máxima",txt:"Simule um retângulo com soma dos lados 12 unidades. Calcule áreas de x=1 a 11, trace a parábola e demonstre o máximo por vértice.",mat:"Caderno quadriculado",seg:"Apenas modelo geométrico, sem obra."}},
{id:"s1.3",t:"Exponencial e logaritmo",ideia:"A função exponencial f(x)=bˣ tem b>0, b≠1 e imagem positiva. Cresce se b>1 e decresce se 0<b<1. A inversa é log_b(y)=x quando bˣ=y (y>0). Em modelos discretos, n pode representar períodos inteiros. Por exemplo, 2³=8 corresponde a log₂8=3.",q:[
 N("Calcule 3⁴.",81,"3×3×3×3=81."),
 N("Calcule log₂(32).",5,"2⁵=32."),
 N("Calcule log₁₀(1000).",3,"10³=1000."),
 N("Calcule log₃(1/9).",-2,"3⁻²=1/9."),
 N("Em 5·2ⁿ=80, encontre n.",4,"2ⁿ=16."),
 N("Em 120·(1/2)ⁿ=15, encontre n.",3,"15/120=1/8."),
 N("Calcule log₂(8×4).",5,"8×4=32."),
 N("Calcule log₅(125/5).",2,"125/5=25."),
 V("A função log₂(x) tem domínio real x>0.",true,"Uma potência de base positiva nunca vale zero ou número negativo."),
 N("Uma quantidade fictícia cresce 50% por período. Começa com 80. Após 2 períodos?",180,"80×1,5²=180.")
],m:{t:"Crescimento comparado",txt:"Monte tabelas de L(n)=100+20n e E(n)=100·1,2ⁿ, n=0 a 5. Desenhe as curvas e explique a diferença entre aumento absoluto e proporcional.",mat:"Caderno e calculadora",seg:"Simulação fictícia, sem investimento."}},
{id:"s1.4",t:"Gráficos de verdade",boss:true,ideia:"Um gráfico só é interpretável se conhecemos eixos, unidades, domínio e contexto. A taxa média de variação entre a e b é [f(b)−f(a)]/(b−a). Diferencie valores medidos, estimativas e extrapolações. Uma função definida por partes pode mudar de regra a partir de um limiar; isso não significa que o gráfico sempre seja uma única reta.",q:[
 N("Entre t=2 h e t=5 h, distância acumulada passa de 10 km para 28 km. Taxa média?",6,"(28−10)/(5−2).","km/h"),
 N("Um modelo de consumo é E(t)=0,5t+2 kWh, t em h. Qual E(6)?",5,"0,5·6+2.","kWh"),
 N("Preço fictício P(q)=5q para q≤10 e P(q)=50+3(q−10) para q>10. Quanto P(14)?",62,"50+3·4.","R$"),
 N("No modelo anterior, qual é P(10)?",50,"5·10.","R$"),
 N("Dados (0,2), (2,8), (4,14) seguem reta. Taxa de variação?",3,"(8−2)/2=3."),
 N("Temperatura simulada passa de 18 °C a 10 °C em 4 h. Taxa média?",-2,"(10−18)/4.","°C/h"),
 N("A função A(t)=t² para t≥0 tem A(3)=9 e A(5)=25. Taxa média de 3 a 5?",8,"(25−9)/2."),
 V("Dois pontos medidos bastam para provar que qualquer fenômeno é linear em todo seu domínio.",false,"Dois pontos determinam uma reta, mas não o comportamento real."),
 M("Para representar preço total por faixas, entre as opções a melhor é:",["Gráfico por trechos","Histograma de frequência de alturas","Mapa de relevo","Diagrama circular de pessoas"],"A regra muda nos limiares de quantidade."),
 N("Num gráfico de barras, eixo começa em 90; duas barras terminam em 95 e 100. Diferença real em unidades?",5,"100−95=5, independente da aparência.")
],m:{t:"Gráfico honesto",txt:"Crie uma tabela fictícia de consumo em 5 instantes; represente por pontos, descreva taxas médias, e escreva as limitações de qualquer interpolação. Identifique eixos e unidades.",mat:"Papel quadriculado ou planilha offline",seg:"Não use medidores elétricos reais."}}
]}},projetos:{"16-18":[{n:1,lib:"s1.4",t:"Laboratório de funções",obj:"Contrastar modelos afim, quadrático e exponencial com tabelas e gráficos.",mat:"Caderno quadriculado e calculadora",pas:["Escolha f(x)=3x+2, g(x)=−x²+8x e h(x)=2ˣ.","Tabule os valores inteiros x=0 a 8.","Faça três gráficos e identifique raiz, vértice e taxa onde aplicável.","Compare as taxas médias entre 0 e 2 e entre 2 e 4.","Indique domínios que tornariam os modelos úteis e seus limites."],seg:"Tudo hipotético.",des:"Estude log₂(h(x)) para conferir a inversa."}]}};
