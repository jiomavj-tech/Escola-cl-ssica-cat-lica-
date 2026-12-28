/** Faixa avançada 15–18. IDs próprios; textos tradicionais / domínio público,
 * exercícios e traduções didáticas originais. Catecismo moderno só por links. */
const T=(q,a,e)=>["txt",q,Array.isArray(a)?a:[a],e];
const M=(q,o,e)=>["mc",q,o,0,e];
const L=(t,ideia,q,extras={})=>({t,ideia,q,...extras});
const U=(n,t,cor,licoes)=>({n,t,cor,ins:{id:"lal"+n,t},licoes:licoes.map((l,i)=>({id:"r"+n+"."+ (i+1),...l,...(i===4?{boss:true}: {})}))});
const lectio=(texto,ref,traducao,fonte,missao)=>({lat:texto,html:`<p class="verso">${texto}</p><p class="note">${ref}</p><p><b>Tradução didática:</b> ${traducao}</p><p><a href="${fonte}" target="_blank" rel="noopener">Consultar a fonte</a></p>`,m:{t:"Lectio e análise",txt:missao,mat:"Caderno e texto na tela; consulta externa quando houver internet"}});
const novaJo="https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_evang-ioannem_lt.html";
const novaLc="https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_evang-lucam_lt.html";
const ccc="https://www.vatican.va/latin/latin_catechism.html";
const pater="https://www.vatican.va/archive/catechism_lt/p4s2_lt.htm";
export default [
U(1,"O Prólogo de João: verbo e predicação","#6f1d1b",[
 L("Ler por orações","Releia João 1,1–5, na Vulgata Clementina (1598). Encontre os verbos finitos antes de traduzir, separe as orações e indique sujeitos e predicativos. A gramática mostra relações; a interpretação teológica consulta o contexto e a tradição.",[
 T("Em In principio erat Verbum, qual verbo é finito?","erat","3ª pessoa singular do imperfeito de sum."),
 T("Em Verbum erat apud Deum, que preposição rege Deum?","apud","Apud rege acusativo."),
 T("Caso de principio em in principio?",["ablativo","ablativo singular"],"In + ablativo de lugar/tempo."),
 M("Qual forma corresponde a ‘estava’ neste contexto?",["erat","erit","est","fuit"],"Erat descreve estado passado."),
 T("Gênero gramatical de Verbum?","neutro","Verbum, verbi é neutro.")
 ]),
 L("Predicativo e ordem","Com sum, o predicativo aparece frequentemente no mesmo caso que o sujeito. Deus erat Verbum: ambas as palavras estão no nominativo; a compreensão do texto não se decide pela ordem latina isolada. O contexto de João e o texto grego orientam a tradução tradicional.",[
 T("Caso de Deus em Deus erat Verbum?","nominativo","Sum admite predicativo no nominativo."),
 T("Caso de Verbum em Deus erat Verbum?","nominativo","Ambas as formas são nominativas."),
 T("Verbo de Vita erat lux hominum?","erat","O verbo de ligação está no imperfeito."),
 T("Caso e número de hominum?",["genitivo plural","plural genitivo"],"Homo, hominis: hominum."),
 M("A forma verbal erat isoladamente prova a eternidade?",["Não; é necessário ler o contexto","Sim, pois é um imperativo","Sim, por estar no futuro","Não, pois é um infinitivo"],"Morfologia e interpretação não são idênticas.")
 ]),
 L("Passiva e concordância","Omnia per ipsum facta sunt: sujeito neutro plural, particípio neutro plural, auxiliar plural. Em factum est nihil, as duas formas passam ao singular. Per + acusativo exprime o meio/intermediário.",[
 T("Em omnia facta sunt, escreva o particípio.","facta","Concorda com omnia."),
 T("Em facta sunt, escreva o auxiliar.","sunt","3ª pessoa do plural de sum."),
 T("Que caso rege per?","acusativo","Assim ipsum, não ipso."),
 T("Em sine ipso, que caso rege sine?","ablativo","O pronome aparece em ablativo."),
 T("Passe facta sunt ao neutro singular.","factum est","O auxiliar passa ao singular, e o particípio concorda.")
 ]),
 L("Anáfora e contraste","Em lux in tenebris lucet, et tenebrae eam non comprehenderunt, eam é acusativo feminino singular e retoma lux. Compare as pessoas, os tempos e a ordem: a luz brilha; as trevas não a compreenderam.",[
 T("A que palavra eam se refere?","lux","Lux é feminino singular."),
 T("Tempo de lucet?","presente","Presente do indicativo."),
 T("Tempo de comprehenderunt?",["perfeito","pretérito perfeito"],"3ª pessoa do plural."),
 T("Caso e número de tenebris após in?",["ablativo plural","plural ablativo"],"In com lugar onde."),
 T("Caso de lucem na frase didática Tenebrae lucem non comprehendunt?","acusativo","É o objeto direto.")
 ]),
 L("Lectio: João 1,1–5","Leia a passagem e reconstrua suas orações. A tradução que segue é didática; confira o texto histórico e compare a edição oficial sem misturá-las.",[
 T("Em in principio, qual o lema de principio?",["principium","principium, principii"],"Neutro de 2ª declinação."),
 T("Em quod factum est, que tipo de pronome é quod?",["relativo","pronome relativo"],"Retoma nihil."),
 T("Em In ipso vita erat, escreva o sujeito.","vita","É nominativo feminino."),
 T("Em lux in tenebris lucet, sujeito?","lux","A forma nominativa rege lucet."),
 M("Qual conclusão é linguisticamente válida?",["O texto contrapõe formas de tempos verbais","A gramática elimina toda discussão exegética","Toda tradução precisa ser literal palavra a palavra","A ordem das palavras nunca tem relevância"],"A análise linguística é parte, não substituto, da leitura.")
 ],lectio("In principio erat Verbum, et Verbum erat apud Deum, et Deus erat Verbum. Hoc erat in principio apud Deum. Omnia per ipsum facta sunt, et sine ipso factum est nihil quod factum est. In ipso vita erat, et vita erat lux hominum; et lux in tenebris lucet, et tenebrae eam non comprehenderunt.","João 1,1–5 — Vulgata Clementina, grafia/pontuação didática; cotejo Nova Vulgata","No princípio era o Verbo, o Verbo estava junto de Deus, e o Verbo era Deus. Ele estava no princípio junto de Deus. Tudo foi feito por meio dele, e sem ele nada daquilo que foi feito veio a ser. Nele estava a vida, e a vida era a luz dos homens. A luz brilha nas trevas, e as trevas não a compreenderam.",novaJo,"Ler João 1,1–5 e marcar em duas cores verbos finitos e sujeitos; escrever duas diferenças entre análise morfológica e interpretação do texto. Apresentar a tradução ao professor/pai."))
]),
U(2,"Magnificat: louvor e subordinação","#a1661c",[
 L("Vocabulário no contexto","Em Lucas 1,46–48, leia magnificat, anima, Dominum, exsultavit, spiritus, salutari (variante salvatore), respexit, ancilla. Marque lemas e casos; a ordem latina não equivale à portuguesa.",[
 T("Traduza anima no contexto.","alma","Anima é nominativo, sujeito."),
 T("Traduza Dominum.",["senhor","o senhor"],"Dominus no acusativo singular."),
 T("Traduza ancilla.",["serva","a serva"],"Ancilla, ancillae."),
 T("Na variante salvatore, qual o lema?",["salvator","salvator, salvatoris"],"3ª declinação."),
 T("Traduza humilitatem no contexto.",["humildade","a humildade"],"Humilitas, humilitatis.")
 ]),
 L("Ações e tempos","Magnificat é presente da 1ª conjugação. Exsultavit e respexit são perfeitos. Dicent é futuro da 3ª conjugação (dico). Observe o sujeito antes de traduzir a pessoa.",[
 T("Tempo de magnificat?","presente","3ª pessoa singular."),
 T("Tempo de exsultavit?",["perfeito","pretérito perfeito"],"3ª pessoa singular."),
 T("Tempo de respexit?",["perfeito","pretérito perfeito"],"Perfeito de respicio."),
 T("Tempo de dicent?","futuro","3ª pessoa plural."),
 T("Forma do presente de dico na 3ª pessoa plural?","dicunt","Dicunt é presente; dicent é futuro.")
 ]),
 L("Casos no louvor","Anima mea e spiritus meus são nominativos, mas meus/mea são adjetivos possessivos concordantes. In Deo salutari meo (na variante, salvatore): ablativo; ancillae suae em humilitatem ancillae suae: genitivo.",[
 T("Caso de anima em Magnificat anima mea Dominum?","nominativo","Sujeito de magnificat."),
 T("Caso de Dominum nessa frase?","acusativo","Objeto de magnificat."),
 T("Caso de Deo depois de in, em in Deo salutari meo?","ablativo","Lugar/relação figurada."),
 T("Caso de ancillae em humilitatem ancillae suae?","genitivo","Da sua serva."),
 T("Caso de me em beatam me dicent?","acusativo","Me é objeto e beatam seu predicativo.")
 ]),
 L("Causa e previsão","Quia respexit humilitatem ancillae suae é uma oração causal. Ecce enim ex hoc beatam me dicent omnes generationes introduz futuro e predicação do objeto. Beatam não é sujeito: concorda com me.",[
 T("Traduza quia neste contexto.","porque","Conjunção causal."),
 T("Sujeito de dicent?",["omnes generationes","generationes"],"Nominativo feminino plural."),
 T("Gênero e número de beatam?",["feminino singular","singular feminino"],"Acusativo feminino singular."),
 T("Traduza ex hoc como expressão temporal.",["doravante","a partir de agora","desde agora"],"Expressão idiomática."),
 M("Em beatam me dicent, beatam é:",["Predicativo do objeto","Sujeito do verbo dicent","Ablativo de lugar","Genitivo de posse"],"Beatam concorda com me.")
 ]),
 L("Lectio: início do Magnificat","Leia o cântico, distinguindo vocabulário e estruturas de oração. A fonte bíblica e a tradição litúrgica permitem comparação de redações; a pontuação e grafia variam.",[
 T("Escreva o sujeito de exsultavit.",["spiritus meus","spiritus"],"Nominativo masculino singular."),
 T("Em salutari meo, caso de meo?","ablativo","Concorda com salutari, no ablativo."),
 T("Qual verbo da passagem exprime o futuro?","dicent","Predição."),
 T("Qual palavra introduz a oração causal?","quia","Porque."),
 M("A análise correta de texto devocional deve:",["Distinguir forma gramatical e sentido contextual","Substituir casos por ordem portuguesa automaticamente","Ignorar a edição bíblica","Tratar tradução didática como única fórmula litúrgica"],"O estudo serve à compreensão, não substitui o texto litúrgico.")
 ],lectio("Magnificat anima mea Dominum, et exsultavit spiritus meus in Deo salutari meo; quia respexit humilitatem ancillae suae: ecce enim ex hoc beatam me dicent omnes generationes.","Lucas 1,46–48 — Vulgata Clementina; grafia normalizada (salutari conforme redação histórica, salvatore na Nova Vulgata)","Minha alma engrandece o Senhor e meu espírito exultou em Deus, minha salvação; porque olhou para a humildade de sua serva: eis que, de agora em diante, todas as gerações me chamarão bem-aventurada.",novaLc,"Ler a abertura do Magnificat e fazer um quadro de tempos verbais, sujeitos e casos. Comparar redações Clementina e Nova Vulgata (salutari/salvatore) sem tratar diferença textual como erro automático."))
])
,
U(3,"Salmo 22: paralelismo e regência","#2f5d50",[
 L("Lema e vocabulário","O Salmo 22 da Vulgata Clementina corresponde ao 23 na numeração hebraica usual. Leia as imagens de pastor e caminho: Dominus regit me, et nihil mihi deerit. Identifique o lema com suas formas.",[
 T("Traduza regit no contexto.",["guia","governa","rege","conduz"],"Rego, regere."),
 T("Traduza nihil.","nada","Pronome neutro."),
 T("Traduza mihi.",["a mim","me"],"Dativo de ego."),
 T("Lema de deerit?",["desum","desum, deesse"],"Deerit é futuro de desum."),
 T("Traduza animam.",["alma","a alma"],"Acusativo de anima.")
 ]),
 L("Tempo e pessoa","Regit é presente, deerit é futuro, collocavit e convertit no salmo são perfeitos segundo o contexto. Algumas grafias latinas sem quantidade vocálica podem ser ambíguas.",[
 T("Tempo de regit?","presente","3ª pessoa singular."),
 T("Tempo de deerit?","futuro","De + erit."),
 T("Pessoa de collocavit?",["terceira do singular","3ª pessoa do singular","3a pessoa do singular"],"Forma em -it do perfeito."),
 T("Escreva a 3ª pessoa do plural do futuro de sum.","erunt","3ª pessoa plural."),
 T("No contexto, traduza nihil mihi deerit.",["nada me faltará","nada me faltara"],"Nihil é sujeito, mihi dativo.")
 ]),
 L("Preposições e complementos","In loco pascuae (no lugar de pastagem) usa ablativo locativo; super aquam, acusativo; super semitas, acusativo. Propter nomen, também acusativo; iustitiae é genitivo; suum é possessivo no acusativo.",[
 T("Caso de loco em in loco?","ablativo","Lugar onde."),
 T("Caso de aquam em super aquam?","acusativo","A preposição super aqui rege acusativo."),
 T("Caso de semitas em super semitas?","acusativo","Super aqui rege acusativo."),
 T("Caso de nomen em propter nomen?","acusativo","Propter + acusativo."),
 T("Caso de suum em propter nomen suum?","acusativo","Concorda com nomen.")
 ]),
 L("Coesão poética","O salmo usa sujeitos implícitos e repetição de pronomes. Dominus é sujeito de regit; o eu lírico é objeto me e beneficiário mihi. Em animam meam convertit, meam identifica de quem é a alma.",[
 T("Objeto direto de Dominus regit me?","me","Pronome no acusativo."),
 T("Em nihil mihi deerit, qual o sujeito?","nihil","Nada faltará."),
 T("Em animam meam convertit, caso de animam?","acusativo","Objeto."),
 T("Em super semitas iustitiae, caso de iustitiae?","genitivo","Caminhos de justiça."),
 M("O paralelismo poético exige:",["Ler as orações e imagens relacionadas","Tratar cada palavra como frase isolada","Traduzir sempre na ordem latina","Inventar palavras ausentes"],"A estrutura sintática e o contexto cooperam.")
 ]),
 L("Lectio: início do Salmo","Leia a abertura em voz alta e analise as preposições. Referência histórica identificada; a tradução é pedagógica e a numeração varia.",[
 T("Em Dominus regit me, sujeito?","Dominus","Nominativo singular."),
 T("Em in loco pascuae, caso de pascuae?","genitivo","Pastagem."),
 T("Em animam meam convertit, forma possessiva?","meam","Concorda com animam."),
 T("Escreva a preposição de semitas iustitiae.","super","Super aqui rege acusativo."),
 T("Traduza propter nomen suum.",["por causa do seu nome","por causa de seu nome","por seu nome"],"Propter exprime motivo.")
 ],lectio("Dominus regit me, et nihil mihi deerit; in loco pascuae, ibi me collocavit. Super aquam refectionis educavit me; animam meam convertit. Deduxit me susuper semitas iustitiae, propter nomen suum.","Salmo 22,1–3 — Clementina (numeração Vulgata; corresponde ao 23), grafia normalizada","O Senhor me guia e nada me faltará. Em lugar de pastagem ele me colocou. Conduziu-me junto à água de repouso, restaurou minha alma. Guiou-me pelos caminhos da justiça por causa de seu nome.","https://la.wikisource.org/wiki/Vulgata_Clementina/Liber_Psalmorum","Ler o salmo e construir duas colunas: preposição/regência e sujeito/objeto. Anotar quais imagens se relacionam entre si. Conferir a grafia na edição histórica."))
]),
U(4,"Credo: profissão de fé e aposição","#3b3f8f",[
 L("Símbolos e fontes","O Símbolo dos Apóstolos e o Niceno-Constantinopolitano têm histórias e redações distintas. Compare a abertura do Credo tradicional; a edição latina do Catecismo fornece o enquadramento doutrinal, mas o estudo de gramática não é catequese completa.",[
 T("Traduza credo.","creio","Presente de credo, 1ª pessoa singular."),
 T("Lema de Patrem?",["pater","pater, patris"],"Acusativo singular."),
 T("Lema de factorem?",["factor","factor, factoris"],"Acusativo da 3ª declinação."),
 T("Traduza omnipotentem.",["onipotente","todo-poderoso","todo poderoso"],"Adjetivo de uma terminação no acusativo singular."),
 M("Os Símbolos dos Apóstolos e Niceno-Constantinopolitano:",["São fórmulas distintas da mesma profissão cristã","Têm texto latino idêntico em todas as palavras","São formas verbais do mesmo tempo","São duas declinações do substantivo credo"],"Diferenciar contexto e redação.")
 ]),
 L("Apostos e concordância","Credo in unum Deum, Patrem omnipotentem, factorem caeli et terrae. Os acusativos Patrem e factorem estão em aposição a Deum; não introduzem novos sujeitos. Omnipotentem concorda com Patrem.",[
 T("Caso de unum?","acusativo","Concorda com Deum."),
 T("Caso de Deum?","acusativo","Regência de credo in."),
 T("Caso de Patrem?","acusativo","Aposto de Deum."),
 T("Com que palavra omnipotentem concorda?","Patrem","Masculino singular acusativo."),
 T("Caso de terrae em factorem caeli et terrae?","genitivo","Criador da terra.")
 ]),
 L("Genitivos e adjetivos substantivados","Visibilium omnium et invisibilium são genitivos plurais da 3ª declinação que qualificam o alcance da criação: de todas as realidades visíveis e invisíveis. Visibilis, visibile é adjetivo de duas terminações.",[
 T("Caso e número de visibilium?",["genitivo plural","plural genitivo"],"Tema em -i."),
 T("Caso e número de omnium?",["genitivo plural","plural genitivo"],"Omnis, omne."),
 T("Escreva o nominativo neutro singular de visibilis.","visibile","Duas terminações."),
 T("Escreva o nominativo neutro plural de visibilis.","visibilia","Tema em -i, plural -ia."),
 T("Traduza caeli et terrae.",["do céu e da terra","do ceu e da terra"],"Dois genitivos.")
 ]),
 L("Verbo relativo e sentido","No Credo niceno, qui propter nos homines et propter nostram salutem descendit de caelis retoma Iesum Christum. O relativo concorda em gênero e número com o antecedente; nominativo porque é sujeito de descendit. Propter rege acusativo; de, ablativo.",[
 T("Pronome relativo que retoma Iesum Christum?","qui","Masculino singular nominativo."),
 T("Caso de nostram salutem após propter?","acusativo","Propter + acusativo."),
 T("Caso de caelis após de?","ablativo","De + ablativo."),
 T("Na tradução litúrgica, tempo de descendit?",["perfeito","pretérito perfeito"],"Desceu; grafia descendit também pode ser presente."),
 T("Traduza propter nostram salutem.",["por nossa salvação","por causa da nossa salvação","por causa de nossa salvação"],"Propter com acusativo.")
 ]),
 L("Lectio: abertura do Credo","Leia a profissão de fé tradicional abaixo. Distinga gramática e formulação doutrinal e consulte o Catecismo para a diferença histórica entre os símbolos.",[
 T("Em Credo in unum Deum, qual o verbo?","credo","1ª pessoa singular."),
 T("Que função Patrem exerce em relação a Deum?",["aposto","aposição"],"Mesmo caso."),
 T("Gênero de Patrem?","masculino","Pater, patris."),
 T("Caso de caeli?","genitivo","Criador do céu."),
 M("Para interpretação doutrinal do Credo, a gramática:",["É uma ajuda que se completa com fonte doutrinal","Substitui integralmente o Catecismo","Exige uma tradução inventada","Torna todos os símbolos historicamente iguais"],"A compreensão linguística não substitui fontes.")
 ],lectio("Credo in unum Deum, Patrem omnipotentem, factorem caeli et terrae, visibilium omnium et invisibilium.","Símbolo Niceno-Constantinopolitano — abertura latina tradicional","Creio em um só Deus, Pai todo-poderoso, criador do céu e da terra, de todas as coisas visíveis e invisíveis.",ccc,"Ler a abertura, circular os acusativos e seus apostos, sublinhar os genitivos. Consultar o índice latino do Catecismo sobre profissões de fé e explicar uma diferença histórica entre os símbolos."))
]),
U(5,"Pater Noster: pedidos, imperativo e subjuntivo","#8a3d12",[
 L("Endereçamento e termos","Na forma latina litúrgica do Pai-Nosso, o endereçamento Pater noster, qui es in caelis antecede os pedidos. O Catecismo §§2759–2760 explica a relação com Mt 6 e Lc 11; a redação litúrgica não é idêntica à Vulgata em cada palavra.",[
 T("Caso de Pater em Pater noster?","vocativo","É chamamento."),
 T("Caso de noster nesse contexto?","vocativo","Concorda com Pater."),
 T("Pessoa de es?",["segunda do singular","2ª pessoa do singular","2a pessoa do singular"],"Tu es."),
 T("Caso e número de caelis?",["ablativo plural","plural ablativo"],"In + ablativo de lugar."),
 T("Em qui es, qual o antecedente de qui?","Pater","O Pai é interpelado.")
 ]),
 L("Pedidos no subjuntivo","Sanctificetur nomen tuum, adveniat regnum tuum, fiat voluntas tua. As formas são subjuntivos presentes empregados em pedidos: voz passiva em sanctificetur, ativa em adveniat; fiat é subjuntivo de fio, associado passivamente a facio.",[
 T("Modo de sanctificetur?","subjuntivo","Pedido."),
 T("Voz morfológica de sanctificetur?","passiva","Marca -tur."),
 T("Modo de adveniat?","subjuntivo","3ª pessoa singular."),
 T("Lema de fiat?","fio","Fio, fieri."),
 T("Sujeito de fiat?","voluntas","Nominativo feminino singular.")
 ]),
 L("Imperativo e complementos","Panem nostrum quotidianum da nobis hodie. Dimitte e libera são imperativos singulares; o objeto está no acusativo, o destinatário ou beneficiário pode vir no dativo. Distinga imperativo de subjuntivo.",[
 T("Verbo no imperativo em panem nostrum da nobis?","da","Do, dare."),
 T("Caso de panem?","acusativo","Objeto direto."),
 T("Caso de nobis em da nobis?","dativo","A nós."),
 T("Imperativo singular de dimitto?","dimitte","3ª conjugação."),
 T("Imperativo singular de libero?","libera","1ª conjugação.")
 ]),
 L("Contraste de redações","O Pai-Nosso litúrgico usa quotidianum (ou cotidianum); a Vulgata de Mt 6,11 usa supersubstantialem. Não são diferenças a corrigir automaticamente. Debita, devedores/debitoribus e a expressão in tentationem devem ser lidos no respectivo contexto.",[
 T("Na forma litúrgica, qual palavra qualifica panem como cotidiano?",["quotidianum","cotidianum"],"Variante ortográfica."),
 T("Qual palavra aparece na Vulgata de Mt 6,11 em vez de quotidianum?","supersubstantialem","Redação histórica de Mateus."),
 T("Caso e número de debitoribus? ",["dativo plural","plural dativo"],"Aos devedores, nesta oração."),
 T("Caso de tentationem após in?","acusativo","In + direção."),
 M("Qual afirmação sobre as formas bíblica e litúrgica é correta?",["Podem diferir na redação e têm contexto próprio","Uma delas deve ser automaticamente apagada","A Vulgata é sempre idêntica à fórmula da Missa","A gramática não permite distinguir casos"],"Respeite a edição e o gênero textual.")
 ]),
 L("Lectio: o Pai-Nosso","Leia a forma tradicional em latim, marcando os pedidos e pronomes. O link oficial do Catecismo ajuda a distinguir as formas de oração bíblica e litúrgica; a tradução abaixo é didática.",[
 T("Modo de inducas em ne nos inducas?","subjuntivo","Pedido negativo."),
 T("Caso de nos em libera nos?","acusativo","Objeto."),
 T("Caso de malo após a?","ablativo","Separação."),
 T("Tempo de dimittimus?","presente","1ª pessoa plural."),
 T("Traduza sanctificetur nomen tuum.",["santificado seja o teu nome","seja santificado o teu nome","santificado seja vosso nome","santificado seja o vosso nome"],"Subjuntivo passivo; tradução de um pedido.")
 ],lectio("Pater noster, qui es in caelis, sanctificetur nomen tuum. Adveniat regnum tuum. Fiat voluntas tua, sicut in caelo et in terra. Panem nostrum quotidianum da nobis hodie, et dimitte nobis debita nostra, sicut et nos dimittimus debitoribus nostris. Et ne nos inducas in tentationem, sed libera nos a malo. Amen.","Pai-Nosso — forma litúrgica latina tradicional, baseada em Mt 6,9–13","Pai nosso, que estás nos céus, santificado seja o teu nome. Venha o teu reino. Seja feita a tua vontade, como no céu, assim na terra. Dá-nos hoje o pão de cada dia, perdoa nossas dívidas como perdoamos aos nossos devedores. Não nos deixes cair em tentação, mas livra-nos do mal. Amém.",pater,"Ler o Pai-Nosso em voz alta, anotar as três primeiras petições e suas formas verbais. Comparar com Mt 6,11 e ler a nota do Catecismo sobre a tradição litúrgica."))
]),
U(6,"Catecismo em latim: leitura guiada","#5a2a6e",[
 L("Encontrar o texto oficial","A edição latina do Catecismo é acessível pelo Vaticano e organizada em quatro partes: profissão de fé, celebração do mistério cristão, vida em Cristo e oração cristã. O curso não copia parágrafos modernos: prepara a leitura do original por localização, lemas e sintaxe.",[
 T("Traduza professio fidei.",["profissão de fé","profissao da fé","profissão da fé"],"Professio + genitivo fidei."),
 T("Traduza oratio christiana.",["oração cristã","oracao crista"],"Oratio, orationis."),
 T("Caso de fidei em professio fidei?","genitivo","Genitivo singular de fides, 5ª declinação."),
 T("Lema de orationis?",["oratio","oratio, orationis"],"3ª declinação."),
 M("Qual é a fonte apropriada para consultar a edição latina oficial?",["Vaticano, índice do Catecismo","Comentário anônimo sem fonte","Resumo inventado","A tradução automática isolada"],"Consultar texto autorizado na origem.")
 ],{html:'<p>O original do Catecismo está no <a href="https://www.vatican.va/latin/latin_catechism.html" target="_blank" rel="noopener">índice latino oficial do Vaticano</a>. Para navegação, identifique parte, seção, artigo e números de parágrafos. Este exercício não reproduz parágrafos modernos.</p>'}),
 L("Orações e subordinadas","Texto composto para estudo (não citação do Catecismo): Discipulus magistrum rogat ut eum doceat. Magister discipulo verba explicat. Qui audit, intellegere quaerit. Localize a finalidade, o dativo e o relativo.",[
 T("Em rogat ut eum doceat, qual conjunção?","ut","Introduz finalidade/complemento volitivo."),
 T("Modo de doceat?","subjuntivo","Presente do subjuntivo."),
 T("Caso de discipulo em magister discipulo verba explicat?","dativo","Destinatário."),
 T("Qual pronome abre qui audit?","qui","Relativo nominativo."),
 T("Infinitivo em Qui audit, intellegere quaerit?","intellegere","Complemento de quaerit.")
 ],{lat:"Discipulus magistrum rogat ut eum doceat. Magister discipulo verba explicat. Qui audit, intellegere quaerit."}),
 L("Regência e estrutura de frase","Exemplo original: Verba orationis discipuli legunt; de sensu verborum cum magistro disputant. Post lecturam, sententiam suis verbis exponunt. A análise deve distinguir o que o texto afirma do que o leitor acrescenta.",[
 T("Caso de orationis?","genitivo","Da oração."),
 T("Caso de verba?","acusativo","Objeto de legunt."),
 T("Caso de magistro após cum?","ablativo","Companhia."),
 T("Caso de lecturam após post?","acusativo","Post + acusativo."),
 T("Caso e número de suis verbis em sententiam suis verbis exponunt?",["ablativo plural","plural ablativo"],"Instrumento: com suas próprias palavras.")
 ],{lat:"Verba orationis discipuli legunt; de sensu verborum cum magistro disputant. Post lecturam, sententiam suis verbis exponunt."}),
 L("Disputatio: texto, paráfrase e juízo","Em educação clássica, a leitura inclui análise, exposição fiel e discussão. Escolha uma afirmação do parágrafo indicado e distinga citação, tradução didática e reflexão. Exemplo original: Textum legimus; sensum explicamus; de sensu interrogamus. Non omnia quae leguntur eodem modo probantur.",[
 T("Pessoa de legimus?",["primeira do plural","1ª pessoa do plural","1a pessoa do plural"],"Nós lemos."),
 T("Objeto de explicamus em sensum explicamus?","sensum","Acusativo."),
 T("Voz de leguntur?","passiva","Desinência -ntur."),
 T("Caso de sensu depois de de?","ablativo","De + ablativo."),
 M("Ao registrar uma passagem da fonte, convém:",["Indicar parágrafo e separar citação de paráfrase","Atribuir comentário próprio ao autor","Inventar o que não foi localizado","Confundir edição oficial com tradução didática"],"Fidelidade à fonte e honestidade.")
 ]),
 L("Lectio: roteiro oficial §§2759–2760","Leia os §§2759–2760 na página latina oficial quando houver internet. O exercício offline abaixo usa frases originais e não pretende substituir o texto: Orationem Dominicam discipuli legunt. De petitionibus quaerunt. Post lectionem sententiam exponunt. Identifique relações e explique como você confere a fonte.",[
 T("Caso de orationem em Orationem Dominicam discipuli legunt?","acusativo","Objeto de legunt."),
 T("Sujeito de legunt?",["discipuli","os discipuli"],"Nominativo plural."),
 T("Caso e número de petitionibus após de?",["ablativo plural","plural ablativo"],"De + ablativo."),
 T("Caso de lectionem depois de post?","acusativo","Post rege acusativo."),
 M("O texto de prática acima é:",["Composição didática original, não citação","Transcrição dos §§2759–2760","Tradução oficial da Missa","Fragmento de autoria desconhecida"],"O original moderno é consultado no Vaticano.")
 ],lectio("Orationem Dominicam discipuli legunt. De petitionibus quaerunt. Post lectionem sententiam exponunt.","Composição didática original — roteiro para consultar Catecismo §§2759–2760, não citação","Os discípulos leem a oração do Senhor. Perguntam sobre as petições. Depois da leitura, expõem o sentido.",pater,"Consultar, com internet, §§2759–2760 no Vaticano; anotar número do parágrafo e duas construções reconhecidas. Em seguida explicar oralmente a distinção entre texto bíblico do Pai-Nosso, tradição litúrgica e exercício didático. Se estiver offline, fazer a análise da composição original e retomar a fonte depois."))
])
];
