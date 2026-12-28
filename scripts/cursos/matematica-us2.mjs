/** Matemática 16–18, trigonometria. Exercícios originais (BNCC EM13MAT308). */
const N=(p,r,e,u)=>["num",p,String(r).replace(".",","),e,...(u?[u]:[])];
const V=(p,r,e)=>["vf",p,r,e];
const M=(p,o,e)=>["mc",p,o,0,e];
export default {unidades:{"16-18":{n:2,t:"Trigonometria",cor:"#b45309",ins:{id:"s2",t:"Topógrafo"},licoes:[
{id:"s2.1",t:"Seno, cosseno e tangente",ideia:"Num triângulo retângulo, em relação a um ângulo agudo θ, sen θ=oposto/hipotenusa, cos θ=adjacente/hipotenusa e tg θ=oposto/adjacente. As razões não dependem da escala do triângulo. sen²θ+cos²θ=1. Use graus nos exemplos, e os valores exatos ou aproximados declarados.",q:[
 N("Cateto oposto 6, hipotenusa 10. Qual sen θ em decimal?",0.6,"6/10."),
 N("Cateto adjacente 8, hipotenusa 10. Qual cos θ?",0.8,"8/10."),
 N("Cateto oposto 6, adjacente 8. Qual tg θ?",0.75,"6/8."),
 N("Se sen θ=0,6 e hipotenusa=15, cateto oposto?",9,"0,6×15."),
 N("Se cos θ=0,8 e hipotenusa=25, adjacente?",20,"0,8×25."),
 N("Se tg θ=0,5 e adjacente=12, oposto?",6,"0,5×12."),
 N("Num triângulo retângulo, sen 30°=0,5. Hipotenusa 14, oposto a 30°?",7,"14×0,5."),
 N("Com θ agudo e sen θ=0,8, quanto é cos θ?",0.6,"√(1−0,64)=0,6."),
 V("A tangente é a razão entre seno e cosseno quando o cosseno não é zero.",true,"tg θ=sen θ/cos θ."),
 N("Sabendo cos 60°=0,5, cateto adjacente 5 cm. Hipotenusa?",10,"5/0,5.","cm")
],m:{t:"Razões semelhantes",txt:"Construa no papel dois triângulos retângulos semelhantes de lados 3-4-5 e 6-8-10. Compare seno, cosseno e tangente para ângulos correspondentes.",mat:"Régua, esquadro, calculadora",seg:"Apenas desenho."}},
{id:"s2.2",t:"Triângulos quaisquer",ideia:"Em qualquer triângulo, os lados a,b,c são opostos a A,B,C. Lei dos senos: a/sen A=b/sen B=c/sen C. Lei dos cossenos: c²=a²+b²−2ab cos C. A área entre dois lados a,b e ângulo C é ab sen C/2. Com dois lados e ângulo não incluído pode haver ambiguidade; confira a existência do triângulo.",q:[
 N("Lados 5 e 8 com ângulo incluso 60° (cos=0,5). Quadrado do terceiro lado?",49,"25+64−40=49."),
 N("Lados 7 e 10 com ângulo incluso 60°. Quadrado do terceiro lado?",79,"49+100−70=79."),
 N("Lados 6 e 8 com ângulo incluso 90°. Terceiro lado?",10,"√(36+64)."),
 N("Lado a=8 oposto a A=30° (sen=0,5). Qual a razão a/sen A?",16,"8/0,5."),
 N("Se a/sen A=20 e sen B=0,8, qual b?",16,"20×0,8."),
 N("Dois lados 10 e 12, ângulo incluso 30° (sen=0,5). Área?",30,"10×12×0,5/2."),
 N("Dois lados 6 e 9, ângulo incluso 90°. Área?",27,"6×9/2."),
 N("Em triângulo, ângulos são 45° e 75°. Terceiro ângulo?",60,"180−45−75.","°"),
 N("Lados 4 e 7, ângulo incluso 120° (cos=−0,5). Quadrado do terceiro lado?",93,"16+49+28=93."),
 V("Conhecer dois lados e o ângulo não incluído sempre determina um único triângulo.",false,"A configuração pode ter zero, uma ou duas soluções.")
],m:{t:"Leis no papel",txt:"Desenhe um triângulo com lados de 5 e 8 cm formando 60°. Calcule o terceiro lado pela lei dos cossenos e compare com a medida da régua.",mat:"Transferidor, régua",seg:"Atividade em papel."}},
{id:"s2.3",t:"Medir alturas",ideia:"Em um modelo de terreno horizontal, estando a distância d da base e olhando com ângulo α acima da horizontal, a diferença de altura é d·tg α. Some a altura do ponto de observação. Em desníveis, o modelo muda. Erros na posição, ângulo e referência propagam-se. Usaremos apenas diagramas fictícios, sem medir edifícios, subir ou entrar em locais perigosos.",q:[
 N("Distância horizontal 12 m, tg α=0,75; diferença de altura?",9,"12×0,75.","m"),
 N("Nesse modelo, olhos a 1,5 m do chão. Altura total?",10.5,"9+1,5.","m"),
 N("Distância 8 m, tg α=1. Diferença de altura?",8,"8×1.","m"),
 N("Altura diferencial 6 m, tg α=0,5. Distância horizontal?",12,"6/0,5.","m"),
 N("Em desenho, poste 5 m lança sombra 4 m. Altura de outro poste com sombra 12 m, mesma posição solar?",15,"5/4×12.","m"),
 N("Modelo com olhos a 1,6 m; distância 20 m e tg α=0,6. Altura total?",13.6,"20×0,6+1,6.","m"),
 N("Com distância 10 m, estimativas tg α=0,7 e 0,8. Diferença das alturas estimadas?",1,"10×(0,8−0,7).","m"),
 N("Distância 16 m e diferença de altura 4 m. Tangente?",0.25,"4/16."),
 V("O modelo d·tg α sem ajustes funciona automaticamente em terreno inclinado.",false,"A referência horizontal e o desnível precisam ser considerados."),
 V("Duas estimativas distintas podem servir para discutir incerteza.",true,"Compare hipóteses e medidas; não esconda discrepâncias.")
],m:{t:"Altura simulada",txt:"Desenhe no papel três posições de observação de uma torre fictícia com altura 10 m. Para distâncias de 5, 10 e 20 m, calcule as tangentes e compare.",mat:"Papel quadriculado, régua",seg:"Não suba em escadas nem faça medições externas."}},
{id:"s2.4",t:"Telhado e rampa",boss:true,ideia:"Em modelos planos, a inclinação percentual é 100·desnível/projeção horizontal = 100·tg θ. Não é a mesma coisa que o ângulo em graus. O comprimento inclinado é a hipotenusa. Em projetos reais, estrutura, acessibilidade, normas, drenagem e segurança exigem avaliação profissional. Aqui só calculamos exemplos fictícios no papel.",q:[
 N("Modelo inclinado sobe 3 unidades em projeção horizontal de 4. Comprimento inclinado?",5,"√(9+16)=5."),
 N("Modelo com desnível 0,4 m e projeção 5 m. Inclinação percentual?",8,"100×0,4/5.","%"),
 N("Inclinação de 25% e projeção de 8 m. Desnível?",2,"0,25×8.","m"),
 N("Modelo sobe 1,2 m em projeção de 9,6 m. Inclinação percentual?",12.5,"100×1,2/9,6.","%"),
 N("Modelo simétrico tem largura total 8 m e altura central 3 m. Comprimento inclinado de um lado?",5,"√(4²+3²).","m"),
 N("Modelo com hipotenusa 13 m e projeção 12 m. Desnível?",5,"√(169−144).","m"),
 N("Se tg θ=0,15, inclinação em porcentagem?",15,"0,15×100.","%"),
 N("Inclinação de 60% e projeção horizontal 2,5 m. Desnível?",1.5,"0,6×2,5.","m"),
 V("Inclinação de 100% é ângulo de 100°.",false,"Tangente 1 corresponde a 45°."),
 M("Antes de usar um cálculo escolar em uma rampa real é preciso:",["Projeto e avaliação profissional","Apenas arredondar o comprimento","Aumentar sem limite o desnível","Testar diretamente em obra"],"Um cálculo isolado não verifica normas e segurança.")
],m:{t:"Diagrama de inclinação",txt:"Desenhe dois modelos fictícios, um com desnível 0,5 e projeção 5 e outro com desnível 1 e projeção 5. Compare inclinação percentual e comprimento inclinado.",mat:"Papel quadriculado, régua",seg:"Apenas modelo matemático, sem construir."}}
]}},projetos:{"16-18":[{n:2,lib:"s2.4",t:"Caderno de triângulos",obj:"Relacionar desenho, proporcionalidade, Pitágoras e razões trigonométricas.",mat:"Régua, transferidor, papel",pas:["Desenhe um triângulo retângulo 3-4-5 em escala arbitrária.","Calcule três razões e verifique sua identidade fundamental.","Desenhe um triângulo com ângulo incluído de 60° e lados 5 e 8.","Calcule lado e área e compare com desenho.","Escreva a distinção entre inclinação em graus e porcentagem."],seg:"Somente papel; não executar obras.",des:"Avalie o efeito de um erro de 1 cm na medida."}]}};
