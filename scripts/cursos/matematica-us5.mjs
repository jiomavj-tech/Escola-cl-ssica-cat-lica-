/** Matemática 16–18, U5. Exercícios originais: PA/PG (EM13MAT507/508), geometria analítica (consulta IMPA/OBMEP). */
const N=(p,r,e,u)=>["num",p,String(r).replace(".",","),e,...(u?[u]:[])],V=(p,r,e)=>["vf",p,r,e],M=(p,o,e)=>["mc",p,o,0,e];
const L=(id,t,ideia,q,txt,boss=false)=>({id,t,ideia,q,boss,m:{t:"Laboratório matemático em papel",txt,mat:"Papel quadriculado, lápis e régua",seg:"Somente modelos fictícios em papel; não use contas financeiras, equipamentos ou obras reais."}});
export default{unidades:{"16-18":{n:5,t:"Sequências e geometria analítica",cor:"#be185d",ins:{id:"s5",t:"Analista de padrões"},licoes:[
L("s5.1","Progressão aritmética","Uma PA de razão r tem diferença constante a(n+1)−a(n)=r; a(n)=a1+(n−1)r, para índice inteiro positivo. O gráfico dos termos está sobre reta, mas o domínio é discreto. A soma dos n primeiros termos é S(n)=n(a1+a(n))/2.",[
N("PA 4, 7, 10, 13. Razão?",3,"7−4=3."),
N("PA 25, 20, 15. Razão?",-5,"20−25=−5."),
N("PA a1=2, r=4. Qual a10?",38,"2+9×4=38."),
N("PA a1=30, r=−3. Qual a8?",9,"30−21=9."),
N("PA a1=6, a5=22. Razão?",4,"(22−6)/4=4."),
N("PA a1=3, r=5. Índice do termo 38?",8,"3+(n−1)5=38; n=8."),
N("Soma dos 10 primeiros termos de 1, 2, 3,…?",55,"10(1+10)/2=55."),
N("PA a1=4, r=2. Soma dos 8 primeiros termos?",88,"a8=18; 8(4+18)/2=88."),
N("PA decrescente 20,17,14,… Qual a6?",5,"20−5×3=5."),
V("O domínio dos índices de uma PA comum inclui qualquer número real.",false,"Os índices são inteiros positivos.")
],"Monte duas PAs fictícias (crescente e decrescente), tabela dos dez primeiros termos e verifique as somas."),
L("s5.2","Progressão geométrica","Em uma PG, cada termo é o anterior multiplicado por q; a(n)=a1·q^(n−1). Para q≠1, S(n)=a1(q^n−1)/(q−1); para q=1, S(n)=na1. PG com q>0 pode ser associada a função exponencial em domínio discreto (q≠1). Aqui os modelos são abstratos, não aplicações financeiras.",[
N("PG 3, 6, 12, 24. Razão?",2,"6/3=2."),
N("PG 64, 16, 4. Razão? Responda em decimal.",0.25,"16/64=1/4."),
N("PG a1=3 e q=2. Qual a6?",96,"3×2⁵=96."),
N("PG a1=64 e q=0,5. Qual a5?",4,"64×(1/2)^4=4."),
N("PG a1=2, q=−3. Qual a4?",-54,"2×(−3)^3=−54."),
N("PG a1=1, q=2. Soma dos cinco primeiros termos?",31,"1+2+4+8+16=31."),
N("PG a1=7, q=1. Soma dos seis primeiros termos?",42,"6×7=42."),
N("PG a1=5, q=3. Qual a4?",135,"5×27=135."),
N("PG a1=32, q=0,5. Índice do termo 2?",5,"32×(1/2)^4=2."),
V("Uma PG de razão −1 e primeiro termo não nulo alterna sinais.",true,"Cada termo é o oposto do anterior.")
],"Compare tabela de PA 2, 4, 6,… com PG 2, 4, 8,… por seis termos, sem contexto de rendimento real."),
L("s5.3","Distância e ponto médio","No plano cartesiano com eixos perpendiculares e mesma unidade, a distância de A(x1,y1) a B(x2,y2) é √[(x2−x1)²+(y2−y1)²]. O ponto médio tem coordenadas ((x1+x2)/2,(y1+y2)/2). A troca de A e B não altera distância nem ponto médio.",[
N("Distância entre (0,0) e (3,4)?",5,"√(9+16)=5."),
N("Distância entre (−1,2) e (2,6)?",5,"Δx=3; Δy=4."),
N("Distância entre (−3,−2) e (5,4)?",10,"√(64+36)=10."),
N("Distância entre (2,−7) e (2,8)?",15,"Diferença vertical 15."),
N("Coordenada x do ponto médio de (2,4) e (8,10)?",5,"(2+8)/2=5."),
N("Coordenada y do ponto médio de (−2,−8) e (4,2)?",-3,"(−8+2)/2=−3."),
N("A=(1,−1), ponto médio M=(4,3). Qual x de B?",7,"2×4−1=7."),
N("A=(1,−1), M=(4,3). Qual y de B?",7,"2×3−(−1)=7."),
N("Distância entre (−5,0) e (0,12)?",13,"√(25+144)=13."),
V("Distância entre A e B muda quando se inverte a ordem dos pontos.",false,"Os quadrados das diferenças permanecem.")
],"Represente três segmentos em papel e calcule distâncias e pontos médios, comparando com o desenho."),
L("s5.4","Equação da reta e posição relativa","Para pontos com x distintos, inclinação m=(y2−y1)/(x2−x1). Uma reta não vertical tem y=mx+b. Retas paralelas distintas têm mesma inclinação; retas perpendiculares não verticais têm produto de inclinações −1. Reta vertical x=c não tem inclinação finita; horizontal y=d tem m=0.",[
N("Inclinação da reta por (0,1) e (2,7)?",3,"(7−1)/(2−0)=3."),
N("Inclinação da reta por (−2,6) e (2,−2)?",-2,"−8/4=−2."),
N("Na reta y=3x−4, ordenada na origem?",-4,"Em x=0, y=−4."),
N("Na reta y=−2x+5, y quando x=4?",-3,"−8+5=−3."),
N("Reta y=4x−12. Qual x na interseção com eixo x?",3,"0=4x−12."),
N("Reta com m=2 que passa em (3,7). Qual b?",1,"7=6+b."),
N("Reta paralela a y=−3x+8. Qual sua inclinação?",-3,"Mesma inclinação."),
N("Reta perpendicular a y=0,5x+4. Qual sua inclinação?",-2,"0,5×(−2)=−1."),
M("Qual equação representa reta vertical por (4,−2)?",["x=4","y=4","y=−2","y=4x−2"],"x constante."),
V("Retas y=2x+1 e y=2x−5 são paralelas distintas.",true,"Mesmo m, interceptos diferentes.")
],"Trace três retas fictícias y=2x+1, y=2x−3 e y=−0,5x+2, rotule inclinações e compare posições relativas.",true)
]}},projetos:{"16-18":[{n:5,lib:"s5.4",t:"Atlas de sequências e retas",obj:"Representar sequências discretas e relações no plano cartesiano.",mat:"Papel quadriculado, lápis, régua",pas:["Crie duas sequências a partir de regras fictícias e calcule termos e somas.","Represente os pares (n,a(n)) sem ligar todos os índices como se fossem contínuos.","Desenhe quatro pontos e calcule distâncias e pontos médios.","Determine equações de retas por dois pares de pontos.","Classifique paralelismo ou perpendicularidade e confira no desenho."],seg:"Dados fictícios, papel, sem levantamento de obra real ou medição física perigosa.",des:"Explique diferença entre um conjunto discreto de pontos de PA e a reta contínua que os contém."}]}};
