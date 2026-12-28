/** Matemática 13–15, U4. Exercícios originais (BNCC EF09MA13/14/19, EF08MA20/21). */
const N=(p,r,e,u)=>["num",p,String(r).replace(".",","),e,...(u?[u]:[])];
const V=(p,r,e)=>["vf",p,r,e];
const M=(p,o,e)=>["mc",p,o,0,e];
export default {unidades:{"13-15":{n:4,t:"Geometria e medidas",cor:"#1d4ed8",ins:{id:"a4",t:"Construtor"},licoes:[
{id:"a4.1",t:"Teorema de Pitágoras",ideia:"Em todo triângulo retângulo, a²+b²=c²; a e b são os catetos e c é a hipotenusa, oposta ao ângulo reto. Se os catetos medem 6 e 8, a hipotenusa mede √(36+64)=10. O recíproco permite verificar se um triângulo é retângulo; não vale para qualquer triângulo.",q:[
 N("Catetos 3 e 4 cm. Hipotenusa?",5,"√(9+16)=5.","cm"),
 N("Catetos 5 e 12 m. Hipotenusa?",13,"√(25+144)=13.","m"),
 N("Catetos 8 e 15 cm. Hipotenusa?",17,"√289=17.","cm"),
 N("Hipotenusa 10 cm e cateto 6 cm. Outro cateto?",8,"√(100−36)=8.","cm"),
 N("Hipotenusa 25 m, cateto 7 m. Outro cateto?",24,"√(625−49)=24.","m"),
 N("Retângulo de 9×12 cm. Diagonal?",15,"√(81+144)=15.","cm"),
 M("Qual tripla forma triângulo retângulo?",["7, 24, 25","5, 8, 10","4, 5, 6","3, 3, 5"],"49+576=625."),
 V("A hipotenusa é o maior lado de um triângulo retângulo.",true,"É oposta ao ângulo de 90°."),
 N("No plano, distância de (0,0) a (12,5)?",13,"Catetos 12 e 5."),
 N("Uma placa de 20×21 cm tem diagonal de quantos cm?",29,"√(400+441)=29.","cm")
],m:{t:"Verificar o esquadro no papel",txt:"Desenhe triângulos 3-4-5 e 6-8-10 com régua e verifique o ângulo reto com esquadro. Explique por que são semelhantes.",mat:"Caderno, régua e esquadro",seg:"Trabalho apenas em papel."}},
{id:"a4.2",t:"Círculo e o número pi",ideia:"O comprimento da circunferência é C=2πr=πd. A área do círculo é A=πr². π é irracional; 3,14 é uma aproximação. Use π=3,14 nos exercícios numéricos a seguir. Atenção: dobrar o raio dobra o comprimento, mas quadruplica a área.",q:[
 N("Raio 5 cm. Diâmetro?",10,"d=2r.","cm"),
 N("Diâmetro 10 cm. Comprimento, usando π=3,14?",31.4,"π×10.","cm"),
 N("Raio 3 cm. Área, usando π=3,14?",28.26,"3,14×9.","cm²"),
 N("Raio 4 m. Comprimento, usando π=3,14?",25.12,"2×3,14×4.","m"),
 N("Diâmetro 20 cm. Área, usando π=3,14?",314,"r=10; π×100.","cm²"),
 N("Comprimento 31,4 cm com π=3,14. Diâmetro?",10,"31,4/3,14.","cm"),
 N("Área 50,24 cm² com π=3,14. Raio?",4,"√(50,24/3,14)=4.","cm"),
 V("π é exatamente 3,14.",false,"3,14 é aproximação."),
 N("Raio dobra. A área fica multiplicada por quanto?",4,"(2r)²=4r²."),
 N("Uma roda ideal tem diâmetro 0,5 m. Distância em 10 voltas, π=3,14?",15.7,"10×3,14×0,5.","m")
],m:{t:"Medida de circunferências",txt:"Em três círculos desenhados no papel, meça a circunferência com barbante e estime π dividindo comprimento pelo diâmetro. Compare com 3,14.",mat:"Papel, barbante, régua e compasso escolar",seg:"Atenção à ponta do compasso; sem corte."}},
{id:"a4.3",t:"Volume",ideia:"Volume mede espaço ocupado. Um prisma reto tem V=A da base × altura. Um paralelepípedo mede comprimento×largura×altura; um cilindro reto mede πr²h. 1 dm³ = 1 litro; 1 m³ = 1000 litros. Converter comprimentos antes de calcular evita misturar unidades.",q:[
 N("Bloco 2×3×4 cm. Volume?",24,"2×3×4.","cm³"),
 N("Cubo de aresta 5 cm. Volume?",125,"5³.","cm³"),
 N("Prisma com área da base 12 cm² e altura 7 cm. Volume?",84,"12×7.","cm³"),
 N("Cilindro de raio 2 cm, altura 10 cm, π=3,14. Volume?",125.6,"3,14×4×10.","cm³"),
 N("Paralelepípedo 1×0,5×0,4 m. Volume?",0.2,"1×0,5×0,4.","m³"),
 N("Converta 0,2 m³ em litros.",200,"0,2×1000.","L"),
 N("Converta 7500 cm³ em litros.",7.5,"7500/1000.","L"),
 N("Prisma de volume 360 cm³ e base 45 cm². Altura?",8,"360/45.","cm"),
 N("Cilindro de raio 5 cm, altura 4 cm, π=3,14. Volume?",314,"3,14×25×4.","cm³"),
 V("Dobrar cada dimensão de um cubo multiplica o volume por 8.",true,"(2a)³=8a³.")
],m:{t:"Modelos de sólidos",txt:"Compare três caixas fictícias de dimensões diferentes desenhando vistas e calculando volume. Transforme cm³ em litros e explique o que a conversão significa.",mat:"Caderno e régua",seg:"Não suba em estruturas nem manipule cargas."}},
{id:"a4.4",t:"Projeto da caixa d’água",boss:true,ideia:"Uma caixa d’água idealizada tem capacidade geométrica calculada pelas dimensões internas. Capacidade útil pode ser menor: folga, formato, conexões e requisitos de instalação influenciam. Vamos apenas fazer modelos matemáticos em papel, não dimensionamento real nem instalação. Litros = metros cúbicos × 1000.",q:[
 N("Reservatório ideal retangular 1×1×0,6 m. Capacidade geométrica?",600,"0,6 m³×1000.","L"),
 N("Se esse reservatório ideal está a 75%, quantos litros contém?",450,"600×0,75.","L"),
 N("Recipiente ideal 2×0,5×0,8 m. Volume?",0.8,"2×0,5×0,8.","m³"),
 N("Nesse recipiente, altura útil de água de 0,5 m. Capacidade útil?",500,"2×0,5×0,5=0,5 m³.","L"),
 N("Cilindro ideal, raio 0,5 m, altura 1 m, π=3,14. Capacidade?",785,"3,14×0,25×1×1000.","L"),
 N("De 800 L geométricos, 10% fica vazio. Quantos litros úteis?",720,"800×0,9.","L"),
 N("Uma caixa cúbica teórica de 1 m³ contém quantos litros?",1000,"1×1000.","L"),
 N("Um recipiente ideal com base de 2 m² contém 1200 L. Altura da água?",0.6,"1,2 m³/2 m².","m"),
 N("Uma caixa de 900 L útil está pela metade. Quantos litros faltam para completar?",450,"900/2.","L"),
 V("O cálculo do volume geométrico por si só é projeto seguro de instalação de reservatório.",false,"É necessário projeto profissional para cargas, abastecimento e segurança.")
],m:{t:"Projeto em papel",txt:"Desenhe dois reservatórios fictícios em planta e corte, anote dimensões internas, calcule capacidades geométrica e útil com folga de 10%. Compare e apresente os cálculos.",mat:"Papel quadriculado, régua",seg:"Simulação em papel; jamais subir em caixa d’água ou realizar instalação."}}
]}},projetos:{"13-15":[{n:3,lib:"a4.4",t:"Maquete de capacidade",obj:"Aplicar escala e volume em modelos geométricos fictícios.",mat:"Papel quadriculado, régua, compasso escolar",pas:["Desenhe uma caixa retangular e um cilindro ideal em escala 1:20.","Indique as medidas reais fictícias e sua escala.","Calcule as duas capacidades em m³ e litros.","Reserve 10% de espaço vazio e determine as capacidades úteis.","Explique por que um modelo matemático não autoriza instalação real."],seg:"Desenho apenas, sem reservatórios reais ou ferramentas.",des:"Compare como dobrar a escala linear altera a área e o volume."}]}};
