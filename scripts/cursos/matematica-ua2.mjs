/** Matemática 13–15, U2. Exercícios originais (BNCC EF08MA06/07/08). */
const N=(p,r,e,u)=>["num",p,String(r).replace(".",","),e,...(u?[u]:[])];
const V=(p,r,e)=>["vf",p,r,e];
const M=(p,o,e)=>["mc",p,o,0,e];
export default {unidades:{"13-15":{n:2,t:"Equações",cor:"#b45309",ins:{id:"a2",t:"Equacionador"},licoes:[
{id:"a2.1",t:"Letra no lugar do número",ideia:"A letra pode representar uma incógnita ou um valor variável. Uma expressão não tem sinal de igualdade; uma equação afirma igualdade. Para calcular 3x + 2 com x = 4, substitua e faça 3·4 + 2 = 14. Termos semelhantes têm a mesma parte literal: 2x + 5x = 7x.",q:[
 N("Quanto vale 3x + 5 se x = 2?",11,"3·2 + 5 = 11."),
 N("Quanto vale 4a − 7 se a = −2?",-15,"−8 −7 = −15."),
 N("Quanto vale x² + 1 se x = −3?",10,"9 + 1 = 10."),
 N("Quanto vale 2(x + 3) se x = 4?",14,"2·7 = 14."),
 N("Se 5x − 2x = kx, qual é k?",3,"5 −2 = 3."),
 N("Se 7(a + 2) = 7a + k, qual é k?",14,"Distribua o 7."),
 N("Se 2x² + 4x² = kx², qual é k?",6,"Some coeficientes dos termos semelhantes."),
 M("Qual das alternativas é equação?",["x + 4 = 9","3x + 4 − 1","2x² + 3x","7a − 3 + a"],"A equação afirma igualdade."),
 V("2x + 3y é igual a 5xy para todo x e y.",false,"Termos com partes literais diferentes não se somam assim."),
 N("Calcule (a+b)² se a=2 e b=3.",25,"(2+3)² = 25.")
],m:{t:"Tabela de fórmulas",txt:"Faça tabela para x de −3 a 3 de 2x+1 e x². Compare valores e indique em que valores as expressões coincidem, se houver.",mat:"Caderno quadriculado",seg:"Sem ferramentas."}},
{id:"a2.2",t:"Equação do 1º grau",ideia:"A igualdade é como uma balança: qualquer operação válida deve afetar os dois lados. Para 3x − 5 = 10, somamos 5 nos dois membros e dividimos por 3. Logo x=5. Confira substituindo. Dividir por zero não é permitido; equações podem ter solução única, nenhuma ou infinitas.",q:[
 N("Resolva x + 9 = 21.",12,"Subtraia 9 dos dois lados."),
 N("Resolva 5x = −35.",-7,"Divida ambos por 5."),
 N("Resolva 3x − 7 = 14.",7,"3x=21."),
 N("Resolva 2(x + 4) = 18.",5,"x+4=9."),
 N("Resolva x/4 + 3 = 8.",20,"x/4=5."),
 N("Resolva 5x − 6 = 2x + 9.",5,"3x=15."),
 N("Resolva 7 − 2x = 13.",-3,"−2x=6."),
 N("Resolva (x−1)/3 = 4.",13,"x−1=12."),
 M("Quantas soluções tem x+2=x+7?",["Nenhuma","Uma","Duas","Infinitas"],"Subtrair x dá 2=7, falso."),
 V("Em uma equação, multiplicar os dois lados por zero preserva o conjunto de soluções.",false,"Isso transformaria qualquer igualdade em 0=0 e criaria soluções falsas.")
],m:{t:"Balança algébrica",txt:"Desenhe sucessivas balanças para resolver 4x+3=19 e 3x+8=2x+13. Mostre cada operação e confira por substituição.",mat:"Caderno",seg:"Sem equipamento."}},
{id:"a2.3",t:"Problemas com equação",ideia:"Traduza o texto para matemática: defina x, monte a igualdade, resolva e teste se a resposta faz sentido com unidade e contexto. Exemplo: três cadernos iguais e R$ 4 de embalagem custam R$ 25; 3x+4=25, portanto cada caderno custa R$ 7.",q:[
 N("Quatro lápis iguais mais R$ 3 de embalagem custam R$ 23. Preço de um lápis?",5,"4x+3=23.","R$"),
 N("O dobro de um número mais 7 é 31. Qual número?",12,"2x+7=31."),
 N("Um retângulo tem largura x e comprimento x+4; perímetro 28 cm. Largura?",5,"2x+2(x+4)=28.","cm"),
 N("Dois irmãos têm juntos 28 anos. Um tem 4 a mais que o outro. Idade do mais novo?",12,"x+x+4=28."),
 N("Um percurso tem 3 trechos iguais e outro de 5 km, total 26 km. Cada trecho igual?",7,"3x+5=26.","km"),
 N("Um número dividido por 5, menos 2, dá 6. Qual número?",40,"x/5−2=6."),
 N("Poupança fictícia de R$ 50 mais 4 depósitos iguais totaliza R$ 130. Cada depósito?",20,"50+4x=130.","R$"),
 N("Em triângulo isósceles, ângulo do vértice é 40°. Medida de cada ângulo da base?",70,"2x+40=180.","°"),
 N("Dois números consecutivos somam 45. O menor?",22,"x+(x+1)=45."),
 V("É necessário verificar se a solução de um problema com pessoas pode ser fracionária.",true,"Uma contagem de pessoas precisa ser inteira.")
],m:{t:"Inventor de problemas",txt:"Invente dois problemas de oficina em papel com solução inteira, escreva as equações e peça a um adulto que resolva. Confira a solução juntos.",mat:"Caderno",seg:"Orçamento fictício apenas."}},
{id:"a2.4",t:"Sistemas simples",boss:true,ideia:"Duas equações lineares podem determinar duas incógnitas. Se x+y=11 e x−y=3, somamos as equações para obter 2x=14; então x=7, y=4. Substituição e eliminação são caminhos equivalentes. No plano cartesiano, uma solução é um ponto que satisfaz as duas equações.",q:[
 N("x+y=9 e x−y=3. Qual é x?",6,"Somando, 2x=12."),
 N("x+y=9 e x−y=3. Qual é y?",3,"9−6=3."),
 N("x+y=12 e x=2y. Qual é y?",4,"3y=12."),
 N("2x+y=11 e y=3. Qual é x?",4,"2x=8."),
 N("x+y=15 e x=10. Qual é y?",5,"Subtraia 10."),
 N("2x+y=14 e x+y=9. Qual é x?",5,"Subtraia as duas equações."),
 N("3x+y=17 e x+y=9. Qual é y?",5,"2x=8, x=4, y=5."),
 N("Há 10 moedas fictícias de R$ 1 e R$ 2, total R$ 16. Quantas de R$ 2?",6,"x+y=10, x+2y=16."),
 N("Dois tipos de peças somam 14. Há o dobro de peças A mais 2 que de B, isto é, A=2B+2. Quantas B?",4,"3B+2=14."),
 M("No plano cartesiano, onde duas retas não paralelas se cruzam há:",["Uma solução comum","Duas soluções","Nenhuma solução","Infinitas soluções"],"O ponto de interseção satisfaz as duas.")
],m:{t:"Dois caminhos",txt:"Resolva x+y=13 e 2x+y=21 por substituição e eliminação. Desenhe as duas retas e confira o ponto de encontro.",mat:"Papel quadriculado e régua",seg:"Sem atividade externa."}}
]}},projetos:{"13-15":[{n:1,lib:"a2.4",t:"Orçamento em equações",obj:"Modelar preços fictícios e comprovar a solução.",mat:"Caderno, régua, calculadora para conferir",pas:["Defina duas peças de preços inteiros distintos.","Monte dois pedidos com quantidades diferentes e totais calculados.","Oculte os preços e escreva o sistema.","Resolva por eliminação e por substituição.","Confira os dois totais e explique o resultado."],seg:"Não use dados reais ou faça compras.",des:"Compare um sistema com duas equações equivalentes."}]}};
