/**
 * Conteúdo do Curso de Matemática. Lido por scripts/gerar-oficina.mjs.
 * Pergunta: ["mc", pergunta, [opções], índice certo, explicação], ["vf", afirmação, true/false, explicação]
 * ou ["num", pergunta, "resposta", explicação, "unidade"?] (a criança digita a resposta: não dá para chutar).
 * A opção certa fica em primeiro aqui; o gerador embaralha na hora de montar o app.
 * As unidades de verdade ficam em matematica-u<faixa><n>.mjs (k = 6 a 8, j = 9 a 12, a = 13 a 15, s = 16 a 18)
 * e substituem as unidades "em breve" de mesmo número.
 * Roteiro: Base Nacional Comum Curricular (BNCC), Matemática, 1º ao 9º ano, com a aritmética
 * clássica (tabuada, prova real, prova dos nove, algoritmo de Euclides, números romanos).
 * Os temas de 11 e 12 anos (fatoração, MMC e MDC) vêm do banco de Matemática que já existia no app.
 */
const SOON = (n, t, cor, ins, licoes) => ({ n, t, cor, ins: { id: ins[0], t: ins[1] }, soon: true, licoes: licoes.map((x, i) => ({ id: `${ins[0]}.${i + 1}`, t: x, ...(i === licoes.length - 1 ? { boss: true } : {}) })) });

export default {
  chave: "matematica",
  nome: "Matemática",
  titulo: "Curso de Matemática",
  subtitulo: "Contas de cabeça e no papel, frações, equações, proporções, medidas e geometria, com problemas da casa e da oficina. Na prova, boa parte das respostas se escreve: não dá para chutar. \"Tudo dispuseste com medida, número e peso\" (Sb 11,20).",
  cores: { pri: "#6d28d9", pri2: "light-dark(#5b21b6,#c4b5fd)", sombra: "#4c1d95", acc: "#f59e0b", bg: "light-dark(#f8f6fd,#100d17)", line: "light-dark(#e2dcf3,#2b2438)", card: "light-dark(#f1edfb,#1a1524)" },
  niveis: [[0, "Contador"], [1200, "Calculista"], [2800, "Medidor"], [4800, "Geômetra"], [8000, "Aritmético"], [12000, "Discípulo de Euclides"]],
  meta: ["Meta cumprida!", "Resolva os problemas de hoje"],
  link: { t: "Portal da Matemática (OBMEP)", txt: "Videoaulas e exercícios gratuitos do IMPA e da OBMEP, do 6º ano ao ensino médio, com material para quem ensina. Bom para o pai preparar a aula e para os temas de 11 e 12 anos.", url: "https://portaldaobmep.impa.br/", a: "Abrir o Portal da Matemática" },
  regras: [
    "Primeiro a conta no papel, depois a calculadora para conferir.",
    "Mostre o caminho da conta, não só a resposta: o caminho é o que o pai corrige.",
    "Errou? Ache o passo errado e refaça. Errar faz parte de aprender.",
    "Para 6 a 12 anos, use papel, lápis e régua escolar; sem pontas ou ferramentas. Nos anos posteriores, só materiais escolares de desenho e supervisão adequada; sem máquinas, lâminas ou obras reais.",
    "Receitas e preços são exemplos fictícios; não acione fogão ou forno nem faça compras.",
    "Use dados fictícios ou fontes públicas não identificáveis; sem registrar contas, endereços, placas ou informações pessoais.",
  ],
  base: "Base: Base Nacional Comum Curricular (BNCC), Matemática, do 1º ao 9º ano: números, álgebra, geometria, grandezas e medidas, probabilidade e estatística. A aritmética clássica entra junto: tabuada, cálculo mental, prova real e prova dos nove, algoritmo de Euclides e números romanos. Fatoração, MMC e MDC reaproveitam o banco de Matemática que já existia no app. Para os anos finais, o Portal da Matemática da OBMEP tem aulas gratuitas. Na trilha de 13 a 15 anos, as habilidades selecionadas de números, álgebra, proporção e geometria são do 8º e 9º anos; incluindo fatoração de expressões e equações quadráticas (EF08MA09 e EF09MA09); não é cobertura integral da BNCC. Na trilha de 16 a 18 anos, o roteiro inclui habilidades selecionadas do Ensino Médio em funções, relações métricas, estatística, progressões aritméticas e geométricas (EM13MAT507/508), e geometria analítica. Não equivale ao currículo integral. Consulte a BNCC no portal oficial do MEC.",
  material: "Material: caderno quadriculado, lápis e borracha, régua de 30 cm, fita métrica, esquadro, transferidor escolar, desenhos de relógios e tabelas; compasso escolar apenas nos anos posteriores com orientação; exemplos em papel e dados fictícios.",
  cursos: {
    "6-8": { faixa: "6 a 8 anos", leitor: true, unidades: [
      SOON(1, "Números até 1000", "#6d28d9", ["k1", "Contador"], ["Contar e agrupar de 10 em 10", "Unidade, dezena e centena", "Maior, menor e igual", "Par e ímpar"]),
      SOON(2, "Somar e tirar", "#b45309", ["k2", "Somador"], ["Juntar e acrescentar", "Somar com vai um", "Tirar e comparar", "Problemas de somar e tirar"]),
      SOON(3, "Vezes e dividir", "#0f766e", ["k3", "Tabuadista"], ["Grupos iguais", "Tabuada do 2, 5 e 10", "Repartir igualmente", "Dobro e metade"]),
      SOON(4, "Formas, horas e medidas", "#1d4ed8", ["k4", "Medidor Mirim"], ["Formas planas e sólidos", "Ler as horas", "Medir com a régua", "Litro, quilo e a receita"]),
    ] },
    "9-12": { faixa: "9 a 12 anos", unidades: [
      SOON(1, "Números grandes e romanos", "#6d28d9", ["j1", "Senhor dos Milhões"], ["Classes e ordens", "Arredondar e estimar", "Números romanos", "Números da nossa terra"]),
      SOON(2, "As quatro operações", "#b45309", ["j2", "Calculista"], ["Multiplicar no papel", "Dividir no papel", "Expressões e parênteses", "Prova real e prova dos nove"]),
      SOON(3, "Múltiplos, divisores e primos", "#0f766e", ["j3", "Herdeiro de Euclides"], ["Múltiplos e divisores", "Critérios de divisibilidade", "Primos e fatoração", "MMC e MDC"]),
      SOON(4, "Frações", "#be185d", ["j4", "Mestre das Frações"], ["O que é fração", "Frações equivalentes", "Comparar frações", "Somar e tirar frações"]),
      SOON(5, "Decimais e porcentagem", "#1d4ed8", ["j5", "Decimal Exato"], ["Números decimais", "Contas com decimais", "Porcentagem", "Medidas e conversões"]),
      SOON(6, "Geometria", "#15803d", ["j6", "Geômetra"], ["Ângulos", "Triângulos e quadriláteros", "Perímetro e área", "Planta do quarto"]),
      SOON(7, "Dados e chances", "#9a3412", ["j7", "Pesquisador"], ["Tabelas e gráficos", "Média", "Chance e probabilidade", "Pesquisa da família"]),
    ] },
    "13-15": { faixa: "13 a 15 anos", unidades: [
      SOON(1, "Números inteiros e racionais", "#6d28d9", ["a1", "Mestre dos Sinais"], ["Negativos e a reta numérica", "Contas com sinais", "Potências e raízes", "Notação científica"]),
      SOON(2, "Equações", "#b45309", ["a2", "Equacionador"], ["Letra no lugar do número", "Equação do 1º grau", "Problemas com equação", "Sistemas simples"]),
      SOON(3, "Razão e proporção", "#0f766e", ["a3", "Proporcional"], ["Razão e escala", "Regra de três", "Grandezas inversas", "Porcentagem e juros"]),
      SOON(4, "Geometria e medidas", "#1d4ed8", ["a4", "Construtor"], ["Teorema de Pitágoras", "Círculo e o número pi", "Volume", "Projeto da caixa d'água"]),
      SOON(5, "Produtos notáveis e equações quadráticas", "#be185d", ["a5", "Álgebra quadrática"], ["Produtos notáveis e fatoração", "Equações quadráticas e raízes", "Discriminante e fórmula quadrática", "Problemas com equações quadráticas"]),
    ] },
    "16-18": { faixa: "16 a 18 anos", unidades: [
      SOON(1, "Funções", "#6d28d9", ["s1", "Analista"], ["Função do 1º grau", "Função do 2º grau", "Exponencial e logaritmo", "Gráficos de verdade"]),
      SOON(2, "Trigonometria", "#b45309", ["s2", "Topógrafo"], ["Seno, cosseno e tangente", "Triângulos quaisquer", "Medir alturas", "Telhado e rampa"]),
      SOON(3, "Probabilidade e estatística", "#0f766e", ["s3", "Estatístico"], ["Contagem", "Probabilidade", "Média, moda e desvio", "Ler pesquisas sem ser enganado"]),
      SOON(4, "Matemática da oficina", "#1d4ed8", ["s4", "Projetista"], ["Áreas e volumes compostos", "Orçamento de material", "Escalas e plantas", "Projeto completo"]),
      SOON(5, "Sequências e geometria analítica", "#be185d", ["s5", "Analista de padrões"], ["Progressão aritmética", "Progressão geométrica", "Distância e ponto médio", "Equação da reta e posição relativa"]),
    ] },
  },
  projetos: { "6-8": [], "9-12": [], "13-15": [], "16-18": [] },
};
