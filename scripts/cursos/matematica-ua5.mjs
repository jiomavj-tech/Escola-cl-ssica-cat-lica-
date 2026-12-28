/** Matemática 13–15, U5. Exercícios originais; habilidades EF08MA09 e EF09MA09. */
const N=(p,r,e,u)=>["num",p,String(r).replace(".",","),e,...(u?[u]:[])],V=(p,r,e)=>["vf",p,r,e],M=(p,o,e)=>["mc",p,o,0,e];
const L=(id,t,ideia,q,txt,boss=false)=>({id,t,ideia,q,boss,m:{t:"Caderno de álgebra",txt,mat:"Papel, lápis e régua",seg:"Somente papel e exemplos fictícios, sem construção ou medidas de equipamentos reais."}});
export default{unidades:{"13-15":{n:5,t:"Produtos notáveis e equações quadráticas",cor:"#be185d",ins:{id:"a5",t:"Álgebra quadrática"},licoes:[
L("a5.1","Produtos notáveis e fatoração","A distributiva permite expandir (x+a)²=x²+2ax+a² e (x+a)(x−a)=x²−a². Fatorar é escrever uma expressão como produto. Verifique pela expansão e por substituição; por exemplo, x²+6x+9=(x+3)².",[
N("Em (x+4)², qual o coeficiente de x?",8,"2×4=8."),
N("Em (x−5)², qual o coeficiente de x?",-10,"2×(−5)=−10."),
N("Qual termo constante em (x+7)²?",49,"7²=49."),
N("Qual termo constante em (x+9)(x−9)?",-81,"−9²=−81."),
N("Em (x+2)(x+3), qual coeficiente de x?",5,"2+3=5."),
N("Em (x−2)(x−6), qual termo constante?",12,"(−2)(−6)=12."),
N("Em 3x(x+4), qual coeficiente de x?",12,"3×4=12."),
M("Fatoração de x²−16?",["(x−4)(x+4)","(x−8)(x+2)","(x−4)²","(x+4)²"],"Diferença de quadrados."),
V("Para todo x, (x+3)²=x²+9.",false,"Falta o termo 6x."),
N("Com x=2, calcule x²+8x+16.",36,"(2+4)²=36.")
],"Desenhe um quadrado de lado x+3 e decomponha em quatro regiões; escreva área total simbolicamente."),
L("a5.2","Equações quadráticas e raízes","Uma equação quadrática tem forma ax²+bx+c=0, com a≠0. Em R, x²=k tem duas raízes opostas se k>0, uma se k=0 e nenhuma se k<0. Se (x−p)(x−q)=0, pelo produto nulo x=p ou x=q.",[
N("Em x²=49, qual a raiz positiva?",7,"√49=7."),
N("Em x²=81, qual a raiz negativa?",-9,"−√81=−9."),
N("Em 2x²=72, qual a raiz positiva?",6,"x²=36."),
N("Em 5x²=0, qual a única raiz?",0,"x²=0."),
N("Quantas raízes reais tem x²=−16?",0,"Quadrado real é não negativo."),
N("Em (x−2)(x−5)=0, qual a maior raiz?",5,"Raízes 2 e 5."),
N("Em (x+6)(x−1)=0, qual a menor raiz?",-6,"x=−6 ou 1."),
N("Em x(x−9)=0, qual a raiz não nula?",9,"x=0 ou 9."),
V("Se um produto de dois números é zero, ambos precisam ser zero.",false,"Basta um fator ser zero."),
M("Quais raízes resolvem x²−5x+6=0?",["2 e 3","−2 e −3","1 e 6","−1 e 6"],"Fatora (x−2)(x−3).")
],"Resolva três equações fatoráveis; substitua cada raiz na expressão inicial, inclusive a raiz negativa."),
L("a5.3","Discriminante e fórmula quadrática","Para ax²+bx+c=0, a≠0, Δ=b²−4ac. Em R, Δ>0 indica duas raízes distintas, Δ=0 indica uma raiz dupla, Δ<0 nenhuma real. Para Δ≥0, x=(−b±√Δ)/(2a). Calcule com parênteses e confira pela substituição.",[
N("Qual Δ de x²−5x+6=0?",1,"25−24=1."),
N("Qual Δ de x²+4x+4=0?",0,"16−16=0."),
N("Qual Δ de x²+2x+5=0?",-16,"4−20=−16."),
N("Qual Δ de 2x²−7x+3=0?",25,"49−4×2×3=25."),
N("Qual a menor raiz de x²−7x+12=0?",3,"(7−1)/2=3."),
N("Qual a maior raiz de x²−4x−5=0?",5,"(4+6)/2=5."),
N("Qual a raiz dupla de x²−10x+25=0?",5,"10/2=5."),
N("Qual a raiz positiva de 2x²+x−3=0?",1,"Δ=25; (−1+5)/4=1."),
N("Quantas raízes reais tem 3x²+2x+1=0?",0,"Δ=4−12<0."),
V("A fórmula quadrática pode ser usada com a=0.",false,"O denominador 2a seria zero.")
],"Monte uma tabela de três equações com coeficientes, Δ, raízes reais e verificação."),
L("a5.4","Problemas com equações quadráticas","Ao modelar uma área, produto ou relação de medidas, escreva a equação e verifique se as soluções satisfazem o problema. Comprimentos positivos descartam raízes negativas; em outros problemas elas podem ser válidas. A matemática fornece um modelo, não um projeto real de construção.",[
N("Quadrado de área 144 cm². Lado positivo?",12,"x²=144.","cm"),
N("Retângulo de largura x e comprimento x+3, área 40 cm². Largura positiva?",5,"x²+3x−40=(x−5)(x+8).","cm"),
N("Produto de inteiros positivos consecutivos é 72. Qual o menor?",8,"8×9=72."),
N("Quadrado tem área igual a 4 vezes seu lado numérico. Lado não nulo?",4,"x²=4x."),
N("Retângulo de largura x e comprimento x+2 tem área 24 cm². Comprimento positivo?",6,"x=4; x+2=6.","cm"),
N("Produto de dois inteiros positivos pares consecutivos é 80. Qual o menor?",8,"8×10=80."),
N("Área retangular fictícia 15 m², lados x e x+2. Menor lado?",3,"3×5=15.","m"),
N("Um número positivo e seu quadrado somam 30. Qual o número?",5,"5²+5=30."),
N("Quadrado de área 2,25 m². Lado positivo?",1.5,"√2,25=1,5.","m"),
V("Se uma equação de comprimento tem raiz negativa, ela é válida como comprimento.",false,"O contexto exige comprimento positivo.")
],"Desenhe dois retângulos fictícios com lados x e x+k; escolha áreas que produzam raízes inteiras e explique descarte da raiz negativa.",true)
]}},projetos:{"13-15":[{n:4,lib:"a5.4",t:"Álgebra de áreas em papel",obj:"Modelar e validar equações quadráticas de áreas fictícias.",mat:"Papel quadriculado, lápis e régua",pas:["Desenhe um quadrado e dois retângulos fictícios.","Indique incógnita, relação entre lados e área escolhida.","Monte as equações e calcule raízes por fatoração ou Δ.","Verifique por substituição e justifique raízes não admissíveis.","Compare duas estratégias."],seg:"Somente gráficos e áreas fictícias em papel; não é projeto construtivo.",des:"Crie uma equação com duas raízes reais e explique qual satisfaz as condições do modelo."}]}};
