/** Terceira unidade de Retórica: análise e revisão de discursos com ética. */
const Q=(p,a,b,c,d,e)=>["mc",p,[a,b,c,d],0,e],V=(p,a,e)=>["vf",p,a,e];
const SEG="Use simulação escolar. Não publique nomes, imagens, vozes ou dados pessoais; não peça opiniões políticas ou religiosas privadas. Respeite o interlocutor e marque exemplos fictícios.";
const L=(id,t,ideia,q,txt,boss=false)=>({id,t,ideia,q,boss,m:{t:"Oficina de expressão",txt,mat:"Papel e lápis",seg:SEG}});
const u={n:3,t:"Exemplos, organização e revisão honesta",cor:"#9d174d",ins:{id:"rt3",t:"Editor de discursos"},licoes:[
L("rt3.1","Exemplum, analogia e entimema","Na tradição aristotélica, exemplos desempenham papel de raciocínio indutivo retórico; entimema é inferência retórica relacionada ao silogismo, frequentemente com conteúdo implícito e premissas plausíveis. Exemplo e analogia ajudam a esclarecer, mas semelhança não prova toda conclusão. Reconstrua premissas com honestidade.",[
Q("Exemplum em discurso é:","Caso que ilustra uma razão","Conclusão sempre demonstrada","Argumento sem relação","Citação necessariamente literal","Exemplo."),
Q("Analogia compara casos por:","Semelhanças pertinentes","Identidade absoluta","Autoridade do falante apenas","Cor da apresentação","Relevância da comparação."),
Q("Entimema na Retórica de Aristóteles relaciona-se a:","Inferência retórica","Uma figura de som somente","Um gênero de poesia","Um testemunho jurídico atual","Raciocínio persuasivo."),
Q("Qual é premissa possível do argumento 'A sala está cheia; convém ampliar o espaço'?","Se a procura excede o espaço, ampliá-lo pode ajudar.","Toda sala cheia é vazia.","A sala sempre foi grande.","A sala não tem leitores.","Relaciona situação e proposta; premissa a avaliar."),
Q("Qual limite tem exemplo único?","Pode não representar toda população.","Prova regra universal.","Elimina toda incerteza.","Substitui todas as fontes.","Evitar generalização."),
V("Uma analogia funciona melhor quando a semelhança é relevante à conclusão.",true,"O paralelo deve sustentar o raciocínio."),
Q("Qual analogia é pertinentemente usada para planejamento de estudos?","Comparar um cronograma a dividir tarefas em etapas.","Comparar prova com cor de sapato.","Dizer que livro pesa, logo é verdadeiro.","Comparar escola com planeta sem relação.","Semelhança de organização."),
Q("Qual pergunta avalia uma analogia?","Em que pontos os casos diferem?","Quem usa palavras mais difíceis?","Como omitir diferenças?","Quem fala mais alto?","Limites da comparação."),
Q("Ao usar caso fictício, indique:","Que o caso é inventado","Que é notícia real","Que é uma prova histórica","Que tem autor desconhecido real","Não enganar."),
V("Um entimema é válido necessariamente por ser persuasivo.",false,"Persuasão e validade são distintas.")
],"Escreva uma razão com entimema fictício, explicite a premissa possível e teste sua conclusão. Produza uma analogia e indique um limite."),
L("rt3.2","Abertura, narração e encerramento","A disposição de um discurso pode incluir abertura, exposição dos fatos ou questão, argumento, refutação e conclusão. Aristóteles e tradições posteriores discutem formas de organização; o gênero e o público determinam o que é necessário. Uma narrativa inicial deve ser pertinente e não falsificar fatos.",[
Q("A abertura pode cumprir a função de:","Apresentar questão e orientar público","Encerrar toda discussão","Inventar autoridade","Ocultar assunto","Introdução."),
Q("Narração em discurso apresenta geralmente:","Contexto e acontecimentos pertinentes","Somente conclusão lógica","Apenas palavras difíceis","Qualquer história sem vínculo","Contextualização."),
Q("A argumentação apresenta:","Razões ligadas à tese","Apenas aplausos","Dados irrelevantes","Agressões","Sustentação."),
Q("Refutação deve responder a:","Objeções pertinentes","A vida privada do oponente","Rumores pessoais","A identidade do interlocutor","Crítica do argumento."),
Q("Encerramento deve preferencialmente:","Sintetizar a proposta e seus limites","Introduzir fatos inéditos sem prova","Repetir todo o discurso","Negar toda objeção","Conclusão."),
V("Todo discurso precisa seguir exatamente a mesma estrutura.",false,"Gênero e situação influenciam."),
Q("Qual abertura é adequada ao tema de biblioteca fictícia?","Discutiremos como ampliar o acesso à leitura.","Vou contar curiosidade sem relação.","Todos precisam concordar comigo.","Nenhum problema existe.","Delimita questão."),
Q("Qual frase funciona como transição?","Expostos os dados, examinemos a proposta.","Sem relação com isso, outra coisa.","Eu nunca mudarei de ideia.","Todos são obrigados a ouvir.","Orienta encadeamento."),
Q("Se dados não confirmam um acontecimento narrado:","Declare a incerteza.","Apresente-o como certeza.","Inventar data completa.","Troque o autor.","Honestidade."),
V("Uma conclusão pode reconhecer que falta informação antes de decidir.",true,"Limites ajudam a decidir.")
],"Planeje discurso fictício em cinco partes, com abertura clara, fatos hipotéticos marcados, razões, objeção e encerramento."),
L("rt3.3","Público, contexto e registros de linguagem","Adaptar linguagem ao público é comunicar com clareza e respeito, não alterar verdade ou explorar fragilidades. Santo Agostinho, em De doctrina christiana IV, discute a elocução adequada ao ensino; a tradição cristã exige verdade e caridade. Diferentes registros podem expressar o mesmo conteúdo.",[
Q("Adequar vocabulário ao público significa:","Tornar o conteúdo compreensível","Modificar fatos","Ocultar limites","Usar medo para obter adesão","Clareza."),
Q("Qual registro é adequado a uma solicitação formal?","Solicito a inclusão do tema na pauta.","Bota isso logo aí.","Quem discorda está errado.","Não quero explicar nada.","Formalidade."),
Q("Qual opção esclarece termo desconhecido?","Definir o conceito antes de usá-lo.","Repetir o jargão mais alto.","Ridicularizar a dúvida.","Omitir o significado.","Acessibilidade."),
Q("Qual é texto de Agostinho sobre ensino e expressão cristã?","De doctrina christiana","Carta de Caminha","Constituição de 1988","Código Eleitoral","Livro IV trata de elocução."),
Q("Segundo compromisso cristão com verdade e caridade, elogio deve ser:","Sincero e proporcional","Manipulador","Atribuído falsamente","Obrigatório para obter vantagem","Não adulação."),
V("Adaptar linguagem permite inventar dados se o público for iniciante.",false,"Verdade não depende do público."),
Q("Qual escolha respeita acessibilidade?","Frases claras e termos explicados","Toda fala mais rápida","Somente linguagem técnica","Ignorar dúvidas","Clareza."),
Q("Se um interlocutor não compreendeu a ideia, convém:","Reformular e perguntar se ficou claro.","Chamar a pessoa de incapaz.","Exigir concordância.","Mudar os fatos.","Respeito."),
Q("Qual conteúdo deve ficar privado?","Informação pessoal não autorizada","Tema público da atividade","Exemplo inventado declarado","Conceito de retórica","Discrição."),
V("Comunicar com caridade e respeito não exige concordar com toda proposição.",true,"Pode haver discordância honesta.")
],"Escreva o mesmo convite fictício em registro simples e formal. Preserve o fato e avalie clareza, respeito e privacidade."),
L("rt3.4","Revisar, conferir e reparar erros","Antes de compartilhar um discurso, verifique dados, fontes, autoria, proporção e privacidade. Se uma afirmação errada causou dano, corrija com clareza e repare conforme possível; não agrave difundindo dados sensíveis. Catecismo 2487–2489 liga responsabilidade, verdade e discrição.",[
Q("Qual prática verifica uma citação?","Conferir fonte e contexto","Adaptar conforme gosto","Copiar sem autoria","Omitir ressalva","Rastreabilidade."),
Q("Se um dado foi apresentado errado, convém:","Corrigir com clareza e explicar o erro","Esconder a versão correta","Culpar leitor","Repetir dado incorreto","Responsabilidade."),
Q("Qual informação precisa de consentimento antes de divulgar?","Dado pessoal identificável","Conceito público","Exemplo fictício rotulado","Título de obra pública","Privacidade."),
Q("A paráfrase fiel deve:","Manter sentido e indicar fonte","Alterar a conclusão","Apagar condições","Apresentar fala falsa","Integridade."),
Q("Uma rubrica de revisão pode incluir:","Clareza, evidência, estrutura e respeito","Somente volume da voz","Quantidade de aplausos","Apenas tamanho de letra","Critérios."),
V("Corrigir uma afirmação falsa é sinal de honestidade intelectual.",true,"A revisão é virtude."),
Q("Qual procedimento torna quadro de dados claro?","Mencionar ano, unidade, fonte e limite","Omitir unidades","Inventar percentuais","Mostrar só cor","Contexto."),
Q("Se um dado privado não é necessário ao argumento:","Omiti-lo com discrição","Publicá-lo para reforçar ethos","Inventar autorização","Usá-lo para constranger","Privacidade."),
Q("Qual conclusão respeita liberdade do interlocutor?","Apresento razões; podemos revisá-las juntos.","Você precisa concordar sem perguntar.","Quem discorda não tem valor.","A verdade depende do grito.","Diálogo."),
V("A retórica responsável distingue convencer de manipular.",true,"Eloquência a serviço da verdade.")
],"Revise discurso fictício com rubrica (0–2 em cinco critérios: clareza, estrutura, fontes, objeções/limites, verdade e respeito). Produza versão final e nota de correção simulada.",true)
]};
const projeto={n:3,lib:"rt3.4",t:"Projeto: edição de discurso",obj:"Refinar um discurso fictício com estrutura, analogia, fontes, público e correção.",mat:"Papel e lápis",pas:["Escreva discurso sobre tema escolar inventado.","Identifique exemplo e premissa implícita.","Adapte linguagem, preserve conteúdo.","Aplique rubrica e revise uma afirmação de modo transparente."],seg:SEG,des:"Compare duas versões e justifique três mudanças. Rubrica de cinco critérios de 0–2, máximo 10."};
export default {unidade:u,projeto};
