/**
 * Conteúdo do Curso de Educação Financeira. Lido por scripts/gerar-oficina.mjs.
 * Pergunta: ["mc", pergunta, [opções], índice certo, explicação] ou ["vf", afirmação, true/false, explicação].
 * A opção certa fica em primeiro aqui; o gerador embaralha na hora de montar o app.
 * As unidades de verdade ficam em financas-u<faixa><n>.mjs (k = 6 a 8, j = 9 a 12, a = 13 a 15, s = 16 a 18)
 * e substituem as unidades "em breve" de mesmo número.
 * Roteiro dos temas: Matriz de Competências de Letramento Financeiro do programa Aprender Valor (Banco Central),
 * com a doutrina católica sobre o dinheiro (Catecismo, 2401 a 2463, e o 5º mandamento da Igreja, 2043).
 */
const SOON = (n, t, cor, ins, licoes) => ({ n, t, cor, ins: { id: ins[0], t: ins[1] }, soon: true, licoes: licoes.map((x, i) => ({ id: `${ins[0]}.${i + 1}`, t: x, ...(i === licoes.length - 1 ? { boss: true } : {}) })) });

export default {
  chave: "financas",
  nome: "Educação financeira",
  titulo: "Curso de Educação Financeira",
  subtitulo: "Ganhar com trabalho, gastar com cabeça, guardar, repartir e não cair em golpe: dinheiro tratado com honestidade, como ensina a Igreja, com atividades educativas em papel ou simulação, com orientação.",
  cores: { pri: "#15803d", pri2: "light-dark(#116a33,#86efac)", sombra: "#0e4f27", acc: "#eab308", bg: "light-dark(#f6faf7,#0d140f)", line: "light-dark(#d9e8de,#23332a)", card: "light-dark(#edf6f0,#16201a)" },
  niveis: [[0, "Aprendiz"], [1200, "Poupador"], [2800, "Planejador"], [4800, "Administrador Mirim"], [8000, "Gestor Júnior"], [12000, "Mordomo Fiel"]],
  meta: ["Meta cumprida!", "Faça a conta de hoje"],
  link: { t: "Caderno de educação financeira (Banco Central)", txt: "Caderno de Educação Financeira do Banco Central, 2ª edição revisada de 2026: orçamento, crédito, consumo, poupança e prevenção. Referência ao orientador, sem atividade financeira real.", url: "https://www.bcb.gov.br/content/cidadaniafinanceira/documentos_cidadania/cuidando_do_seu_dinheiro_gestao_de_Financas_Pessoais/caderno_cidadania_financeira.pdf", a: "Abrir o caderno (PDF)" },
  regras: [
    "Este curso não exige usar dinheiro real, cartão, abrir contas, investir, tomar crédito ou acessar aplicativos bancários.",
    "Senha, código que chega por mensagem e foto de documento não se passam para ninguém, nem para quem diz ser do banco.",
    "Compra pela internet, aposta, jogo com dinheiro e \"investimento que dobra o dinheiro\": nunca sem o pai, e aposta é proibida para menores de 18 anos.",
    "Nenhum dinheiro se pega emprestado, nem se empresta, sem falar com os pais.",
    "Nas missões, use valores fictícios; não registre CPF, saldos, contracheques, faturas, senhas ou dados de familiares.",
    "Erro com dinheiro se conta logo para o pai. Esconder piora.",
  ],
  base: "Base: Matriz de Competências de Letramento Financeiro do programa Aprender Valor, do Banco Central; Caderno de Educação Financeira do Banco Central; regras públicas do Banco Central, da CVM e do Tesouro Direto; Código de Defesa do Consumidor. Na parte da fé: Catecismo da Igreja Católica (7º mandamento, 2401 a 2463, e os mandamentos da Igreja, 2041 a 2043), a parábola dos talentos (Mt 25,14-30), a oferta da viúva (Mc 12,41-44) e a carta de São Paulo sobre dar com alegria (2Cor 9,7). Taxas, limites e leis mudam: confira o valor do ano antes de ensinar um número.",
  material: "Material: três espaços desenhados (gastar, guardar, doar), valores fictícios, caderno, lápis, calculadora e modelos inventados. Não é necessário abrir conta nem usar dinheiro real.",
  fontes:[
 {t:"MTE — décimo terceiro, regra de 2026",url:"https://www.gov.br/trabalho-e-emprego/pt-br/noticias-e-conteudo/2026/dezembro/decimo-terceiro-salario-saiba-quem-tem-direito-como-calcular-e-quando-receber/"},
 {t:"FGTS — recolhimento do empregado e aprendiz",url:"https://www.caixa.gov.br/beneficios-trabalhador/fgts/perguntas-frequentes/paginas/default.aspx"},
 {"t":"CVM — liquidez e preço de mercado","url":"https://www.gov.br/investidor/pt-br/investir/antes-de-investir/entenda-as-caracteristicas-dos-investimentos/liquidez"},
 {"t":"CVM — risco e retorno","url":"https://www.gov.br/investidor/pt-br/investir/antes-de-investir/entenda-as-caracteristicas-dos-investimentos/risco-e-a-relacao-risco-x-retorno"},
 {"t":"FGC — garantia ordinária","url":"https://fgc.org.br/pt/sobre-garantia-fgc"},
 {"t":"Tesouro Direto — regras e regulamento","url":"https://www.tesourodireto.com.br/sobre-o-tesouro/regras-e-regulamento"},
 {"t":"Tesouro Reserva — ficha histórica, não indicação","url":"https://tesourodireto.com.br/tesouro-reserva"},
 {"t":"Banco Central — ativos virtuais","url":"https://www.bcb.gov.br/meubc/faqs/s/moedas-virtuais"},
 {"t":"CVM — escopo dos tokens de valores mobiliários","url":"https://www.gov.br/cvm/pt-br/assuntos/noticias/2023/publicado-decreto-sobre-ativos-virtuais"},
 {"t":"Receita Federal — tributação 2026","url":"https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026"},
 {"t":"Receita — exemplos da Lei 15.270/2025","url":"https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/exemplos-de-aplicacao-da-lei-15-270-2025"},
 {"t":"INSS — tabela por competência","url":"https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal/tabela-de-contribuicao-mensal"},
 {"t":"Lei 8.245/1991 — locação arts.22,37–38","url":"https://www.planalto.gov.br/ccivil_03/leis/l8245compilado.htm"},
 {t:"Lei Complementar 238/2026 — arts. 2–3, limites e condição",url:"https://planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm"},
 {t:"MEMP — Teto do MEI",url:"https://www.gov.br/memp/pt-br/prospera-mei/teto-do-mei"},
 {t:"Receita Federal — declaração anual do MEI",url:"https://www.gov.br/pt-br/servicos/declarar-receita-bruta-anual-para-o-mei"},
 {t:"CVM — alerta sobre fraudes",url:"https://www.gov.br/investidor/pt-br/investir/cuidados-ao-investir/evitando-problemas/bandeira-vermelha-os-principais-sinais-de-fraude"},
 {t:"BCB — limite do saldo rotativo desde 3/1/2024",url:"https://www.bcb.gov.br/meubc/faqs/p/limitacao-dos-juros-e-encargos-financeiros-no-saldo-devedor-da-fatura-do-cartao"},
 {t:"SUSEP — glossário, franquia e condições",url:"https://www.gov.br/susep/pt-br/conteudo-do-glossario/e-f"},
 {t:"Câmara — MP 1.394/2026, vigência e tramitação",url:"https://www.camara.leg.br/mpemdia/mp?ano=2026&id=1394"},
 {t:"Fazenda — apostas de quota fixa, situação atual",url:"https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas/apostas-de-quota-fixa"},
 {t:"BCB — regra de remuneração da poupança",url:"https://www.bcb.gov.br/estatisticas/remuneradepositospoupanca"},
 {t:"BCB — segurança no Pix",url:"https://www.bcb.gov.br/estabilidadefinanceira/pix-seguranca"},
 {t:"BCB — Caderno de cidadania financeira",url:"https://www.bcb.gov.br/content/cidadaniafinanceira/documentos_cidadania/cuidando_do_seu_dinheiro_gestao_de_Financas_Pessoais/caderno_cidadania_financeira.pdf"},
 {t:"BCB — cédulas produzidas, segunda família do real",url:"https://bcb.gov.br/cedulasemoedas/cedulasemitidas"}
 ],
  cursos: {
    "6-8": { faixa: "6 a 8 anos", leitor: true, unidades: [
      SOON(1, "O dinheiro e o trabalho", "#15803d", ["k1", "Pequeno Trabalhador"], ["De onde vem o dinheiro", "Moedas e notas", "Preço e troco", "Feirinha de casa"]),
      SOON(2, "Guardar e repartir", "#b45309", ["k2", "Cofrinho Cheio"], ["Quero ou preciso?", "Os três potes", "Esperar vale a pena", "Meta do cofrinho"]),
      SOON(3, "Comprar com cuidado", "#1d4ed8", ["k3", "Comprador Esperto"], ["Comparar preços", "Propaganda", "Cuidar das coisas", "Lista de compras"]),
      SOON(4, "Dinheiro e bondade", "#7c3aed", ["k4", "Mão Aberta"], ["Ajudar quem precisa", "Dízimo e oferta", "Não pegar o que é dos outros", "Bazar da família"]),
    ] },
    "9-12": { faixa: "9 a 12 anos", unidades: [
      SOON(1, "Dinheiro, trabalho e preço", "#15803d", ["j1", "Trabalhador Honesto"], ["Para que serve o dinheiro", "Pix, cartão, boleto e dinheiro vivo", "Preço, valor, troco e desconto", "Pesquisa de preços no mercado"]),
      SOON(2, "Planejar e orçar", "#b45309", ["j2", "Planejador"], ["Quero ou preciso?", "Metas de curto, médio e longo prazo", "Receitas e despesas da casa", "Orçamento da mesada"]),
      SOON(3, "Poupar e repartir", "#1d4ed8", ["j3", "Mordomo dos Talentos"], ["Por que poupar", "Banco, conta e poupança", "Dízimo, esmola e generosidade", "Plano dos três potes"]),
      SOON(4, "Consumo, golpes e negócio", "#7c3aed", ["j4", "Comprador Esperto"], ["Propaganda e compra por impulso", "À vista ou a prazo", "Golpes e senhas", "Banca de brigadeiro"]),
    ] },
    "13-15": { faixa: "13 a 15 anos", unidades: [
      SOON(1, "Juros e inflação", "#15803d", ["a1", "Senhor dos Juros"], ["Juros simples", "Juros compostos e o tempo", "Inflação e poder de compra", "Simulador de poupança"]),
      SOON(2, "Crédito e dívidas", "#b45309", ["a2", "Livre de Dívidas"], ["Cartão de crédito e fatura", "Empréstimo, financiamento e CET", "Quando a dívida vira problema", "Comparar três propostas"]),
      SOON(3, "Trabalho, renda e negócio", "#1d4ed8", ["a3", "Empreendedor"], ["Carteira assinada, informal e autônomo", "Custo, preço e lucro", "MEI e nota fiscal", "Plano de negócio da bancada"]),
      SOON(4, "Risco, golpes e apostas", "#7c3aed", ["a4", "Guardião do Bolso"], ["Golpes digitais e dados pessoais", "Reserva de emergência e seguro", "Apostas não são investimento", "Plano de proteção da família"]),
    ] },
    "16-18": { faixa: "16 a 18 anos", unidades: [
      SOON(1, "Investir com segurança", "#15803d", ["s1", "Investidor Prudente"], ["Risco, retorno e liquidez", "Poupança, CDB e Tesouro Direto", "Impostos, taxas e FGC", "Reserva e primeiro investimento"]),
      SOON(2, "Bolsa, fundos e armadilhas", "#b45309", ["s2", "Olho Vivo"], ["Ações, fundos e diversificação", "Pirâmides e promessas de ganho fácil", "Criptoativos e risco", "Carteira de treino"]),
      SOON(3, "Vida adulta", "#1d4ed8", ["s3", "Adulto Preparado"], ["Holerite, INSS, FGTS e 13º", "Imposto de Renda", "Morar: aluguel ou compra", "Orçamento do primeiro emprego"]),
      SOON(4, "Dinheiro, fé e vocação", "#7c3aed", ["s4", "Mordomo Fiel"], ["Os bens são para todos", "Justo salário e honestidade", "Generosidade que custa", "Plano de vida"]),
    ] },
  },
  projetos: {
    "6-8": [],
    "9-12": [],
    "13-15": [],
    "16-18": [],
  },
};
