/** Matemática 13–15, U3. Exercícios originais (BNCC EF08MA12/13, EF09MA05/08). */
const N=(p,r,e,u)=>["num",p,String(r).replace(".",","),e,...(u?[u]:[])];
const V=(p,r,e)=>["vf",p,r,e];
export default {unidades:{"13-15":{n:3,t:"Razão e proporção",cor:"#0f766e",ins:{id:"a3",t:"Proporcional"},licoes:[
{id:"a3.1",t:"Razão e escala",ideia:"Razão é uma comparação por divisão. Uma proporção iguala duas razões. Escala 1:50 significa uma unidade no desenho para cinquenta na realidade, sempre na mesma unidade. Exemplo: 4 cm no desenho correspondem a 200 cm = 2 m. A área muda pelo quadrado do fator linear.",q:[
 N("Razão de 12 para 4: qual é o quociente?",3,"12/4=3."),
 N("Em escala 1:50, 6 cm representam quantos cm?",300,"6×50.","cm"),
 N("Em escala 1:100, 4,5 cm representam quantos metros?",4.5,"450 cm=4,5 m.","m"),
 N("Quarto de 5 m em desenho 1:50. Qual o comprimento desenhado?",10,"500/50=10.","cm"),
 N("Desenho de 3 cm representa 1,2 m. Escala 1:n. Qual é n?",40,"120/3=40."),
 N("Uma miniatura 1:20 tem 9 cm. Qual é o comprimento real em metros?",1.8,"9×20=180 cm.","m"),
 N("Um mapa 1:10000 mostra 2 cm. Qual distância real em metros?",200,"20000 cm=200 m.","m"),
 N("Razão 3:5; a segunda quantidade vale 30. Primeira?",18,"30÷5×3."),
 V("Dobrar todos os lados de um quadrado dobra sua área.",false,"A área quadruplica."),
 N("Uma figura foi reduzida na razão 1:4. Sua área original era 64 cm². Área reduzida?",4,"64/16=4.","cm²")
],m:{t:"Planta em escala",txt:"Desenhe a planta de um retângulo fictício de 3×4 m na escala 1:50. Marque medidas reais e de papel. Calcule as duas áreas e compare o fator.",mat:"Papel quadriculado, régua",seg:"Somente desenho em papel."}},
{id:"a3.2",t:"Regra de três",ideia:"Em grandezas diretamente proporcionais, o quociente y/x permanece constante. Se 3 kg custam R$ 18 num preço fixo por quilo, 5 kg custam 5·6 = R$ 30. Antes de aplicar regra de três, verifique se existe proporcionalidade; uma taxa fixa adicional quebra a relação direta.",q:[
 N("3 kg de material a preço fixo custam R$ 18. Preço de 5 kg?",30,"18/3×5.","R$"),
 N("4 cadernos iguais custam R$ 28. Quanto custam 9?",63,"28/4×9.","R$"),
 N("Um molde exige 120 g para 3 peças. Quantos gramas para 7?",280,"40×7.","g"),
 N("Uma máquina hipotética produz 24 unidades em 6 min a ritmo constante. Em 10 min?",40,"4×10."),
 N("Um veículo didático percorre 72 km em 2 h com velocidade constante. Em 3 h?",108,"36×3.","km"),
 N("Receita para 6 pessoas usa 450 g de farinha. Para 4 pessoas?",300,"75×4.","g"),
 N("Papel de mesma gramatura: 10 folhas pesam 50 g. Quanto pesam 24?",120,"5×24.","g"),
 N("8 litros enchem 40 frascos iguais. Quantos litros para 25?",5,"8/40×25.","L"),
 V("Uma taxa fixa mais um preço por unidade é diretamente proporcional à quantidade.",false,"Com taxa fixa, o quociente não permanece constante."),
 N("Uma impressora teórica faz 36 páginas em 9 min. Quantos minutos para 80 páginas?",20,"36/9=4 páginas/min; 80/4.","min")
],m:{t:"Tabela de proporção",txt:"Monte uma tabela de uma receita fictícia para 2, 4, 6 e 8 pessoas, incluindo uma quantidade em fração. Mostre a razão constante.",mat:"Caderno",seg:"Não use fogão nem prepare alimentos."}},
{id:"a3.3",t:"Grandezas inversas",ideia:"Duas grandezas são inversamente proporcionais quando o produto x·y é constante. Para uma mesma tarefa ideal, dobrar o número de pessoas com o mesmo ritmo reduz o tempo à metade. Isso depende de condições: dividir trabalho nem sempre é possível na prática.",q:[
 N("4 pessoas fazem uma tarefa ideal em 12 h. Com 8 pessoas iguais, quanto tempo?",6,"4×12/8.","h"),
 N("Mesma distância: a 40 km/h, 3 h. A 60 km/h, quanto tempo?",2,"120/60.","h"),
 N("6 máquinas idênticas fazem um lote em 8 h. Com 3 máquinas, tempo?",16,"6×8/3.","h"),
 N("Um volume fixo é repartido em 12 porções de 250 mL. Em 6 porções, cada uma?",500,"12×250/6.","mL"),
 N("Se xy=48 e x=6, qual é y?",8,"48/6."),
 N("Se xy=35 e y=7, qual é x?",5,"35/7."),
 N("Para distância fixa de 180 km, duração a 90 km/h?",2,"180/90.","h"),
 N("Uma equipe ideal de 5 pessoas leva 18 dias. Com 9, quantos dias?",10,"5×18/9."),
 V("Se duas grandezas são inversamente proporcionais, o produto é constante.",true,"A multiplicação x·y dá o mesmo valor."),
 V("Duplicar o número de trabalhadores sempre reduz o tempo à metade na vida real.",false,"Coordenação, espaço e tarefas indivisíveis podem mudar a relação.")
],m:{t:"Direta ou inversa?",txt:"Faça tabelas fictícias de preço por quantidade e de repartição de um total fixo. Calcule quociente ou produto para identificar cada relação.",mat:"Caderno quadriculado",seg:"Atividade teórica."}},
{id:"a3.4",t:"Porcentagem e juros",boss:true,ideia:"Porcentagem é uma fração de 100. Aumentar 20% multiplica por 1,20; descontar 20% multiplica por 0,80. Aumentos sucessivos se multiplicam. Em juros simples, J=C·i·t com taxa e tempo na mesma unidade; em juros compostos M=C(1+i)ᵗ. Exercícios fictícios não são recomendação financeira.",q:[
 N("20% de 150?",30,"150×0,20."),
 N("R$ 80 com desconto de 15%. Preço final?",68,"80×0,85.","R$"),
 N("Aumente R$ 200 em 12%. Novo valor?",224,"200×1,12.","R$"),
 N("Um valor de 500 caiu para 400. Percentual de queda?",20,"100/500×100.","%"),
 N("Um valor de 100 aumenta 10% e depois cai 10%. Valor final?",99,"100×1,10×0,90."),
 N("R$ 300 a juros simples fictícios de 2% ao mês por 4 meses. Juros?",24,"300×0,02×4.","R$"),
 N("No mesmo exemplo, montante (capital + juros)?",324,"300+24.","R$"),
 N("Capital fictício de R$ 100 a juros compostos de 10% por mês, dois meses. Montante?",121,"100×1,1².","R$"),
 N("Um produto de R$ 250 recebe dois descontos sucessivos de 20%. Preço final?",160,"250×0,8×0,8.","R$"),
 V("Dois descontos sucessivos de 20% equivalem a desconto de 40%.",false,"O segundo desconto recai sobre uma base menor; o total é 36%.")
],m:{t:"Comparar descontos",txt:"Crie três ofertas fictícias para o mesmo preço inicial. Compare descontos simples e sucessivos, explique o percentual total e confira com calculadora.",mat:"Caderno e calculadora",seg:"Não faça compras, contratos ou pagamentos."}}
]}},projetos:{"13-15":[{n:2,lib:"a3.4",t:"Decisões em porcentagens",obj:"Comparar propostas inteiramente fictícias com números claros.",mat:"Caderno ou planilha offline",pas:["Escolha um preço-base de R$ 1000.","Calcule 10% e depois 5% de desconto.","Compare com desconto único de 15%.","Monte uma tabela de juros simples e compostos com taxa fictícia de 2% por três períodos.","Explique as hipóteses e os limites de cada comparação."],seg:"Não realize transações.",des:"Encontre o desconto único equivalente a dois descontos de 10%."}]}};
