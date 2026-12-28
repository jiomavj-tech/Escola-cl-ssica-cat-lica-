/** Segunda unidade de Lógica: relações entre classes, dedução, indução e semântica formal. */
const Q=(p,a,b,c,d,e)=>["mc",p,[a,b,c,d],0,e],V=(p,a,e)=>["vf",p,a,e];
const SEG="Use personagens e situações fictícias. Critique a inferência, não as pessoas; não divulgue conversas pessoais nem faça juízos sobre crenças privadas.";
const L=(id,t,ideia,q,txt,boss=false)=>({id,t,ideia,q,boss,m:{t:"Oficina de raciocínio",txt,mat:"Papel e lápis",seg:SEG}});
const U=(id,t,licoes)=>({n:2,t,cor:"#6d28d9",ins:{id,t:"Analista da dialética"},licoes});
const a=U("loa2","Classes, condições e tipos de inferência",[
L("loa2.1","Diagramas de classes e proposições","Representar classes por círculos permite testar relações. Na leitura moderna adotada, 'Todo A é B' significa A incluído em B, sem afirmar que exista A. 'Nenhum A é B' significa interseção vazia. 'Algum A é B' afirma existência. O diagrama é um modelo da forma, não prova empírica.",[
Q("Todo A é B representa:","A incluído em B","B necessariamente incluído em A","A e B sempre disjuntos","A existente necessariamente","Inclusão."),
Q("Nenhum P é Q implica:","Interseção vazia","Classes idênticas","Algum P é Q","P necessariamente existe","Sem elemento comum."),
Q("Algum R é S exige:","Elemento comum existente","R e S vazios","R e S idênticos","Todo R é S","Existe ao menos um."),
Q("Na leitura moderna, Todo A é B com A vazio é:","Verdadeiro","Falso","Sempre inconclusivo","Contradição","Não há A que não seja B."),
V("Nenhum A é B implica que A exista.",false,"Não afirma existência."),
Q("Qual contradiz Todo L é M?","Algum L não é M","Nenhum L é M em todo modelo","Todo M é L","Algum L é M","Existe contraexemplo."),
Q("Qual contradiz Nenhum T é U?","Algum T é U","Todo U é T","Nenhum U é T","Algum T não é U","Interseção não vazia."),
Q("Um círculo com ponto na interseção representa:","Existência de elemento comum","Vazio de todas as classes","Igualdade obrigatória","Ausência de elemento","Ponto indica testemunha."),
Q("Todo A é B e Todo B é C. Conclusão válida:","Todo A é C","Todo C é A","Algum A existe","Nenhum C é B","Inclusão transitiva."),
V("Um desenho de classes pode ajudar a encontrar contraexemplo.",true,"Representação formal.")
],"Desenhe três círculos fictícios A/B/C; represente inclusão, interseção vazia e existência. Teste uma inferência e um contraexemplo."),
L("loa2.2","Condições necessárias e suficientes","Se P então Q: P é condição suficiente para Q e Q é condição necessária para P. A recíproca Q→P não se deduz automaticamente. Um contraexemplo tem P verdadeira e Q falsa. Em lógica proposicional clássica, P→Q equivale a ¬Q→¬P.",[
Q("Se um número é múltiplo de 4, então é par. Ser múltiplo de 4 é condição:","Suficiente para ser par","Necessária para ser par","Idêntica a ser ímpar","Sem relação formal","Todo múltiplo de 4 é par."),
Q("Ser par é condição necessária para:","Ser múltiplo de 4","Ser ímpar","Ser múltiplo de 3 sempre","Ser primo sempre","Se múltiplo de 4, então par."),
Q("Qual é contraexemplo da recíproca: se é par, é múltiplo de 4?","6","8","12","16","6 é par, mas não múltiplo de 4."),
Q("Para negar P→Q, precisamos afirmar:","P e não Q","Não P e Q","Não P e não Q","P e Q","Único caso falso."),
V("De P→Q segue sempre Q→P.",false,"Recíproca não é garantida."),
Q("Contrapositiva de Se chove, o solo molha (modelo):","Se o solo não molha, não chove.","Se não chove, solo não molha.","Se o solo molha, chove.","O solo sempre molha.","¬Q→¬P."),
Q("Qual argumento é modus ponens?","P→Q; P; logo Q","P→Q; Q; logo P","P→Q; ¬P; logo ¬Q","P→Q; logo P","Afirma antecedente."),
Q("Qual argumento é modus tollens?","P→Q; ¬Q; logo ¬P","P→Q; ¬P; logo ¬Q","P→Q; Q; logo P","P→Q; logo Q","Nega consequente."),
Q("Se P é condição necessária e suficiente para Q, há:","Bicondicional","Somente implicação impossível","Contradição","Sem relação","P se e somente se Q."),
V("Uma proposição condicional pode ser avaliada sem conhecer fatos do mundo quando se atribuem valores às letras.",true,"Semântica formal.")
],"Escreva quatro condicionais de matemática simples, identifique condições e produza recíproca e contrapositiva. Teste contraexemplo quando houver."),
L("loa2.3","Dedução, indução e abdução","Dedução válida preserva verdade se as premissas forem verdadeiras. Indução generaliza a partir de evidências, sem garantia necessária. Abdução propõe explicação possível para um fato e compara alternativas. Não confundir argumento provável com prova dedutiva.",[
Q("Todo quadrado é retângulo; A é quadrado; logo A é retângulo. Isso é:","Dedução","Indução estatística","Abdução","Opinião sem premissa","Forma dedutiva."),
Q("Três amostras se repetem; sugere padrão futuro. Isso é:","Indução","Dedução necessária","Tautologia","Contradição","Generalização revisável."),
Q("Um registro faltou; talvez houve erro de arquivamento. Isso é:","Abdução","Dedução garantida","Conjunção","Bicondicional","Hipótese explicativa."),
Q("Indução forte depende de:","Amostra e representatividade","Voz mais alta","Número de adjetivos","Autoridade sem evidência","Qualidade da evidência."),
V("Uma conclusão dedutiva válida pode ser falsa se alguma premissa for falsa.",true,"Validade é condicional à verdade das premissas."),
Q("Qual frase expressa hipótese e não certeza?","Uma explicação possível é erro de registro.","Sem dúvida todos erraram.","O registro prova toda hipótese.","Não há alternativa possível.","Possibilidade explícita."),
Q("Uma hipótese explicativa deve ser:","Comparada com alternativas","Aceita por conveniência","Transformada em fato","Protegida de revisão","Raciocínio."),
Q("De dois exemplos isolados, todo grupo tem a propriedade. Erro possível:","Generalização apressada","Modus ponens","Contraposição","Conjunção","Evidência insuficiente."),
V("Indução não pode ser utilizada em ciência.",false,"É relevante, com limites."),
Q("Se novas evidências contrariam uma hipótese:","Reexaminar a hipótese","Ocultar a evidência","Atacar o pesquisador","Manter certeza obrigatória","Honestidade.")
],"Crie três argumentos fictícios: um dedutivo, um indutivo e um abdutivo. Identifique premissas, conclusão e limites."),
L("loa2.4","Reconstruir um argumento e testá-lo","Uma conclusão pode depender de premissa oculta. Reconstrução torna as razões explícitas; deve ser fiel ao que o interlocutor disse, não inventar a fala dele. Refutação por contraexemplo deve conservar as premissas e tornar a conclusão falsa. Não julgar pessoas.",[
Q("Premissa oculta é:","Suposição não explicitada","Toda conclusão","Sempre uma mentira","Um argumento completo","Reconstrução."),
Q("Argumento: A biblioteca abre domingo; logo irei. Premissa possível não dita:","Se abre domingo, posso ir.","A biblioteca nunca abre.","Todos irão.","Domingo não existe.","Conecta premissa e conclusão."),
Q("Para refutar dedução, contraexemplo precisa:","Premissas verdadeiras e conclusão falsa","Premissas e conclusão sempre falsas","Conclusão verdadeira","Apenas opinião contrária","Validade."),
Q("Reformulação fiel deve:","Preservar sentido e indicar hipóteses","Inventar novas falas","Ocultar premissas","Atacar o autor","Honestidade."),
V("Reconstruir argumento autoriza atribuir uma crença privada ao interlocutor.",false,"Não imputar."),
Q("Qual pergunta busca esclarecer uma premissa?","Qual condição você está supondo?","Por que você é incapaz?","Quem concorda comigo?","Como evitar a questão?","Clarificação."),
Q("Argumento válido e premissas verdadeiras é chamado:","Sólido","Inválido","Contraditório sempre","Indutivo necessariamente","Sound."),
Q("Uma conclusão verdadeira sozinha prova validade do argumento?","Não","Sim sempre","Sim se agradável","Sim se oficial","Pode ocorrer por acaso."),
V("Discordar de uma conclusão não basta para demonstrar invalidade.",true,"Requer analisar inferência."),
Q("Qual resposta demonstra caridade intelectual?","Vou reconstruir sua razão e verificar se entendi.","Vou inventar sua intenção.","Você não merece resposta.","Sua opinião é falsa sem análise.","Respeito.")
],"Pegue um argumento fictício, escreva premissas e conclusão, destaque uma suposição possível sem atribuí-la como fato, teste validade e reescreva com respeito.",true)
]);
const s=U("los2","Equivalências, provas e quantificação",[
L("los2.1","Equivalências e leis de De Morgan","Fórmulas são logicamente equivalentes se têm os mesmos valores em toda atribuição. Na lógica proposicional clássica, ¬(P∧Q) equivale a ¬P∨¬Q; ¬(P∨Q) equivale a ¬P∧¬Q. P→Q equivale a ¬P∨Q. O ou adotado é inclusivo.",[
Q("Equivalente de ¬(P∧Q):","¬P∨¬Q","¬P∧¬Q","P∨Q","P∧¬Q","De Morgan."),
Q("Equivalente de ¬(P∨Q):","¬P∧¬Q","¬P∨¬Q","P∧Q","P∨¬Q","De Morgan."),
Q("Equivalente de P→Q:","¬P∨Q","P∧Q","¬P∧Q","P∨¬Q","Implicação material."),
Q("Equivalente de ¬¬R:","R","¬R","R∧¬R","Sempre falso","Dupla negação clássica."),
Q("P↔Q pode ser escrito como:","(P→Q)∧(Q→P)","(P→Q)∨Q","P∧¬Q","¬P∧Q","Duas implicações."),
V("P∨Q e Q∨P são equivalentes.",true,"Comutatividade."),
Q("Qual fórmula é tautologia clássica?","P∨¬P","P∧¬P","P∧Q","P→¬P","Terceiro excluído."),
Q("Qual fórmula é contradição?","R∧¬R","R∨¬R","R→R","R↔R","Sempre falsa."),
Q("Qual condição define equivalência?","Mesma verdade em toda atribuição","Mesmo texto sem análise","Mesmo número de letras","Uma atribuição igual","Semântica."),
V("Fórmulas equivalentes precisam ter a mesma quantidade de símbolos.",false,"Podem ter formas distintas.")
],"Monte duas tabelas-verdade de equivalências e uma de contradição. Explique como os valores demonstram a equivalência."),
L("los2.2","Derivação formal com regras locais","Uma derivação formal encadeia passos justificados por regras. Em dedução natural, ∧-eliminação extrai um conjuntivo, ∧-introdução une consequências, →-eliminação é modus ponens. Introdução de condicional parte de hipótese temporária e a encerra ao concluir. Não afirmar hipótese temporária como fato.",[
Q("De P∧Q, por ∧-eliminação, segue:","P","¬P","¬Q","P↔Q","Extrair membro."),
Q("De P e Q, por ∧-introdução, obtemos:","P∧Q","¬P∨Q","P→¬Q","¬P∧Q","Unir premissas."),
Q("De P→Q e P, regra que conclui Q:","→-eliminação","∧-eliminação","¬-eliminação","∨-introdução","Modus ponens."),
Q("De P, podemos inferir P∨R por:","∨-introdução","→-eliminação","∧-eliminação","Contraposição","Inclusivo."),
Q("Para provar P→Q por introdução, podemos:","Supor P temporariamente e derivar Q","Afirmar P como fato externo","Supor Q e deduzir P sempre","Ignorar P","Encerrar hipótese."),
V("Hipótese temporária equivale a uma premissa aceita como fato fora da subprova.",false,"Escopo limitado."),
Q("De A→B, B→C e A, o passo intermediário válido é:","B","¬B","C→A","¬C","A→B e A."),
Q("De A→B, B→C e A, conclusão C obtém-se por:","Duas →-eliminações","Uma ∧-eliminação","Negação de A","Afirmação do consequente","Encadeamento."),
Q("Qual procedimento invalida uma derivação?","Usar uma conclusão sem regra ou premissa","Citar cada regra","Indicar escopo","Encerrar hipótese","Passo não justificado."),
V("Uma prova formal justifica a conclusão relativamente às premissas.",true,"Estrutura.")
],"Escreva uma derivação de R a partir de P∧(P→Q) e Q→R, numerando passos, e outra de P→P com hipótese temporária."),
L("los2.3","Quantificadores, domínio e negação","∀ indica todos os elementos do domínio; ∃ indica algum. ¬∀x P(x) equivale a ∃x ¬P(x), e ¬∃x P(x) a ∀x ¬P(x). A ordem dos quantificadores e o domínio importam; adotamos domínio não vazio na lógica de predicados clássica.",[
Q("Negação de ∀x P(x):","∃x ¬P(x)","∀x ¬P(x)","∃x P(x)","¬∃x ¬P(x)","Há contraexemplo."),
Q("Negação de ∃x Q(x):","∀x ¬Q(x)","∃x ¬Q(x)","∀x Q(x)","¬∀x ¬Q(x)","Nenhum testemunho."),
Q("∀x∃y R(x,y) significa:","Cada x tem algum y relacionado.","Um y serve para todos x necessariamente.","Nenhum x possui y.","Existe um x apenas.","A escolha de y pode depender de x."),
Q("∃y∀x R(x,y) significa:","Existe y comum a todos x.","Cada x tem y possivelmente diferente.","Não existe y.","Todo y se relaciona com todo x.","Ordem distinta."),
Q("Domínio dos números naturais, P(x): x>3. A frase ∃x P(x) é:","Verdadeira","Falsa","Contradição","Sem valor de verdade","4 é testemunha."),
V("A ordem ∀x∃y e ∃y∀x é sempre intercambiável.",false,"Escopo muda significado."),
Q("Domínio de inteiros, ∀x ∃y (y=x+1) é:","Verdadeira","Falsa","Sem domínio","Contradição","Para cada x há sucessor."),
Q("Domínio de inteiros, ∃y ∀x (y=x+1) é:","Falsa","Verdadeira","Sempre indeterminada","Igual à anterior","Um y fixo não serve a todo x."),
Q("No domínio de alunos fictícios, 'Todo aluno lê' contradiz:","Algum aluno não lê.","Todo aluno não lê.","Algum aluno lê.","Nenhum livro existe.","Negação universal."),
V("Alterar o domínio pode alterar a verdade de uma fórmula.",true,"Depende dos elementos.")
],"Compare dois domínios fictícios, formule uma universal e uma existencial, negue ambas e teste a ordem dos quantificadores."),
L("los2.4","Contra-modelos e premissas explícitas","Validade é impossibilidade de todas as premissas serem verdadeiras e conclusão falsa. Contra-modelo especifica uma atribuição ou domínio que contradiz validade. Indução e abdução precisam de avaliação diferente, pois não prometem necessidade dedutiva. Pratique argumentos sobre figuras e situações fictícias.",[
Q("Contra-modelo de P→Q, Q ⊢ P exige:","P falsa, Q verdadeira","P verdadeira, Q falsa","P verdadeira, Q verdadeira","P falsa, Q falsa","Premissas verdadeiras e conclusão falsa."),
Q("Contra-modelo de P∨Q ⊢ P pode usar:","P falsa, Q verdadeira","P e Q falsas","P verdadeira, Q falsa","P e Q verdadeiras","Disjunção verdadeira e conclusão falsa."),
Q("De Todo A é B e Algum B é C segue Todo A é C?","Não necessariamente","Sim sempre","Só se B vazio","Sem precisar de premissas","Contra-modelo possível."),
Q("Qual caso torna inválido Todo A é B, Todo C é B ⊢ Todo A é C?","A não vazio e C disjunto de A, ambos em B","A e C sempre idênticos","A vazio e B cheio","C contém todos A","Termo médio não garantido."),
Q("Duas premissas contraditórias em lógica clássica:","Não admitem atribuição conjunta verdadeira","Garantem fatos empíricos","Têm sempre ambas verdadeiras","Provam que o mundo é contraditório","Sem modelo conjunto."),
V("Inconsistência lógica e falsidade empírica são problemas idênticos.",false,"Distinção."),
Q("Quando argumento indutivo é apresentado como certeza dedutiva, deve-se:","Examinar força e grau de suporte","Aceitar como demonstração","Provar pela popularidade","Atacar pessoa","Método."),
Q("Uma objeção formal adequada deve especificar:","Forma e contra-modelo","A personalidade do autor","Crença privada do leitor","O resultado desejado","Crítica do raciocínio."),
Q("Se nenhuma atribuição torna premissas verdadeiras e conclusão falsa, argumento é:","Válido","Inválido","Indutivo sempre","Opinião","Definição."),
V("Se descobrimos premissa oculta, devemos identificá-la como reconstrução, não como citação da pessoa.",true,"Honestidade.")
],"Formalize três argumentos em linguagem proposicional ou de classes. Construa contra-modelos para dois inválidos e mostre por que o válido resiste.",true)
]);
const P=(lib,t,obj,pas,des)=>({n:2,lib,t,obj,mat:"Papel e lápis",pas,seg:SEG,des});
export default {unidades:{"13-15":a,"16-18":s},projetos:{
"13-15":[P("loa2.4","Caderno de contraexemplos","Comparar classes, condições, dedução e indução.",["Desenhe relações de classes.","Teste condicionais fictícias.","Classifique três inferências.","Reconstrua argumento com possível premissa oculta."],"Justifique o limite de uma conclusão.")],
"16-18":[P("los2.4","Dossiê de provas e contra-modelos","Praticar equivalências, derivações e quantificação.",["Faça tabelas-verdade.","Escreva prova com regras.","Compare ordens de quantificadores.","Construa contra-modelos."],"Identifique quais conclusões são demonstradas e quais apenas sustentadas por evidência.")]
}};
