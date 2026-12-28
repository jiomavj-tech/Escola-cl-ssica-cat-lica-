/** Matemática 16–18, oficina teórica. Exercícios originais (BNCC EM13MAT103/307/309/313/314/504). */
const N=(p,r,e,u)=>["num",p,String(r).replace(".",","),e,...(u?[u]:[])];
const V=(p,r,e)=>["vf",p,r,e];
export default {unidades:{"16-18":{n:4,t:"Matemática da oficina",cor:"#1d4ed8",ins:{id:"s4",t:"Projetista"},licoes:[
{id:"s4.1",t:"Áreas e volumes compostos",ideia:"Separe uma figura composta em partes sem sobreposição; áreas e volumes somam-se, vazios subtraem-se. Prisma V=Ah; pirâmide V=Ah/3; cilindro V=πr²h e cone V=πr²h/3. A área de faces compartilhadas não entra na área externa. Nos exercícios com π, use 3,14.",q:[
 N("Peça plana em L: retângulo 12×8 cm menos recorte de 4×3 cm. Área?",84,"96−12.","cm²"),
 N("Anel plano com raios 5 e 3 cm; π=3,14. Área?",50.24,"3,14(25−9).","cm²"),
 N("Prisma 8×5×3 cm com cavidade retangular 2×2×3 cm. Volume restante?",108,"120−12.","cm³"),
 N("Cone ideal com raio 3 cm e altura 10 cm, π=3,14. Volume?",94.2,"3,14×9×10/3.","cm³"),
 N("Pirâmide de base quadrada lado 6 cm, altura 9 cm. Volume?",108,"36×9/3.","cm³"),
 N("Cilindro de raio 2 cm e altura 9 cm, com cone de mesma base e altura 3 cm sobre ele. Volume total, π=3,14?",125.6,"113,04+12,56.","cm³"),
 N("Dois cubos de lado 2 cm unidos por uma face. Área externa total?",40,"2×6×4−2×4.","cm²"),
 N("Moldura retangular externa 12×10 cm, abertura 8×6 cm. Área?",72,"120−48.","cm²"),
 N("Um prisma tem base 20 cm²; uma pirâmide com a mesma base e altura 12 cm completa o modelo. Prismático de altura 5 cm. Volume total?",180,"20×5+20×12/3.","cm³"),
 V("Somar áreas de todas as faces de dois sólidos unidos sem descontar faces internas dá a área externa correta.",false,"As faces ocultas não fazem parte da superfície externa.")
],m:{t:"Decomposição e verificação",txt:"Desenhe duas formas compostas fictícias, divida em regiões simples de dois modos diferentes e confirme que os resultados concordam.",mat:"Régua, papel quadriculado",seg:"Somente desenho."}},
{id:"s4.2",t:"Orçamento de material",ideia:"A quantidade geométrica deve ser convertida na unidade de compra, sem confundir metros, metros quadrados e metros cúbicos. Acrescente perdas assumidas explicitamente. Se a embalagem vende inteiro, arredonde para cima depois de dividir pelo conteúdo. Preços e margens a seguir são fictícios e não representam normas, mercado ou orientação comercial.",q:[
 N("Área fictícia de 24 m², mais 10% de margem. Quantos m²?",26.4,"24×1,1.","m²"),
 N("Cada pacote cobre 2,2 m². Quantos pacotes para 26,4 m²?",12,"26,4/2,2."),
 N("Cobertura fictícia de 19 m²; caixa cobre 2,5 m². Quantas caixas inteiras?",8,"19/2,5=7,6; arredonde para cima."),
 N("Uma lista fictícia exige 12 segmentos de 0,75 m. Comprimento total?",9,"12×0,75.","m"),
 N("Para 9 m, margem fictícia de 20%. Total?",10.8,"9×1,2.","m"),
 N("A barra hipotética mede 3 m. Para 10,8 m, mínimo de barras pelo comprimento total?",4,"10,8/3=3,6; para cima."),
 N("8 caixas fictícias de R$ 47,50 cada. Custo?",380,"8×47,5.","R$"),
 N("Total de material fictício R$ 250 e mão de obra R$ 150. Quanto percentual do total é material?",62.5,"250/400×100.","%"),
 N("Área 15 m², consumo fictício 0,2 L/m² e margem de 10%. Volume de insumo?",3.3,"15×0,2×1,1.","L"),
 V("A quantidade pelo comprimento total basta para garantir que todos os cortes cabem nas barras.",false,"A disposição dos cortes e perdas também importa.")
],m:{t:"Lista de material teórica",txt:"Crie orçamento fictício com área, unidade de embalagem e margem de perda explícita. Calcule quantidade mínima, arredondamento e custo. Explique o que o modelo não cobre.",mat:"Caderno ou planilha offline",seg:"Não comprar, cortar ou instalar material."}},
{id:"s4.3",t:"Escalas e plantas",ideia:"Na escala linear 1:n, medidas reais são n vezes as medidas no desenho, áreas são n² vezes e volumes n³. Converta tudo para a mesma unidade. Medidas têm resolução limitada: escrever mais casas decimais não cria precisão. Uma planta escolar em escala não substitui documentação de engenharia ou arquitetura.",q:[
 N("Escala 1:25; comprimento em papel 12 cm. Real em metros?",3,"12×25=300 cm.","m"),
 N("Escala 1:50; real 7,5 m. Comprimento em papel?",15,"750/50.","cm"),
 N("Escala 1:100; área desenhada 24 cm². Área real em m²?",24,"24×10000 cm²=24 m².","m²"),
 N("Escala 1:20; modelo mede 8 cm³. Volume real em litros?",64,"8×8000 cm³=64 L.","L"),
 N("Em escala 1:40, uma diferença de 0,5 mm no papel equivale a quantos mm reais?",20,"0,5×40.","mm"),
 N("Uma planta mostra 6 cm para um segmento real de 3 m. Escala 1:n. Qual n?",50,"300/6."),
 N("Em 1:10, quadrado de área real 900 cm². Área no desenho?",9,"900/100.","cm²"),
 N("Em 1:5, cubo modelo de volume 16 cm³; volume real?",2000,"16×125.","cm³"),
 N("Régua de resolução 1 mm; 1:100. Um incremento de 1 mm representa quanto na realidade?",100,"1×100.","mm"),
 V("Uma planta de estudo em papel substitui um projeto profissional.",false,"O desenho matemático não inclui todos os requisitos técnicos.")
],m:{t:"Escala e resolução",txt:"Represente uma sala fictícia de 4×5 m em 1:50 e 1:100. Compare medidas no papel, áreas e a distância real correspondente a um traço de 1 mm.",mat:"Régua e papel",seg:"Não medir imóveis reais sem necessidade."}},
{id:"s4.4",t:"Projeto completo",boss:true,ideia:"Uma boa modelagem começa com hipóteses e objetivos; segue com cálculos verificáveis, tabelas e desenhos; encerra com conferência independente, unidades, limites e margem declarada. Se o resultado não faz sentido, volte às hipóteses. Aqui construiremos uma caixa fictícia sem executar uma obra ou fornecer especificação construtiva.",q:[
 N("Modelo retangular fechado de 6×4×2 m. Volume geométrico?",48,"6×4×2.","m³"),
 N("Nesse modelo, área total das seis faces?",88,"2(24+12+8)=88.","m²"),
 N("Área fictícia de 88 m², margem de 5%. Área de cálculo?",92.4,"88×1,05.","m²"),
 N("Pacotes hipotéticos cobrem 4 m². Pacotes para 92,4 m²?",24,"23,1, arredonde para cima."),
 N("Cada pacote fictício custa R$ 25. Total para 24?",600,"24×25.","R$"),
 N("Modelo em escala 1:50 com comprimento real de 6 m. Comprimento no papel?",12,"600/50.","cm"),
 N("Se só um quarto de 48 m³ é considerado espaço útil fictício, qual o volume?",12,"48/4.","m³"),
 N("Um segundo orçamento fictício é R$ 660; o primeiro R$ 600. Diferença percentual em relação ao primeiro?",10,"60/600×100.","%"),
 N("Revisão: 22 pacotes de 4 m² cobrem quantos m²?",88,"22×4.","m²"),
 V("O modelo matemático basta para decidir carga estrutural, instalação elétrica ou segurança de uso.",false,"Essas decisões dependem de profissionais e requisitos próprios.")
],m:{t:"Defesa do modelo",txt:"Faça um memorial de cálculo de uma caixa teórica: desenho, hipóteses, área, volume, custo fictício e conferência. Apresente ao pai como uma pequena defesa oral e explicite por que não é projeto de engenharia.",mat:"Caderno, régua, calculadora",seg:"Modelagem em papel; nenhuma construção ou instalação."}}
]}},projetos:{"16-18":[{n:4,lib:"s4.4",t:"Memorial matemático",obj:"Reunir geometria, escala, proporcionalidade, custo e incerteza em projeto exclusivamente escolar.",mat:"Papel quadriculado ou planilha, régua",pas:["Defina um objeto geométrico fictício e escreva hipóteses.","Desenhe vistas em escala 1:20.","Calcule área e volume por decomposição.","Estime embalagem e custo fictício, com margem declarada.","Refaça os cálculos independentemente e identifique possíveis erros.","Apresente conclusão e limite de aplicação."],seg:"Não executar projeto físico, obra ou compra.",des:"Refaça tudo para uma escala diferente, sem mudar o objeto matemático."}]}};
