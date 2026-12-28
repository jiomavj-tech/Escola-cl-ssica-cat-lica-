/** Segunda unidade de História: fontes, cronologia, cultura escrita e instituições. Textos originais. */
const Q=(p,a,b,c,d,e)=>["mc",p,[a,b,c,d],0,e],V=(p,a,e)=>["vf",p,a,e],N=(p,a,e,u)=>["num",p,String(a),e,u||"sem unidade"];
const SEG="Use nomes fictícios ou documentos públicos; sem fotos pessoais, endereços, relatos sensíveis ou identificação de pessoas reais. Não publique dados pessoais. Não invente fonte; identifique hipótese e interpretação.";
const L=(id,t,ideia,q,txt,boss=false)=>({id,t,ideia,q,boss,m:{t:"Caderno de História",txt,mat:"Papel, lápis e documentos públicos opcionais com adulto",seg:SEG}});
const U=(id,t,cor,ins,licoes)=>({n:2,t,cor,ins:{id,t:ins},licoes});
const k=U("hk2","Datas, registros e transformações","#9a3412","Curador da memória",[
L("hk2.1","Calendários e sequência","Calendários ajudam a organizar dias, meses e anos. Uma história pode ser registrada com datas e colocada em ordem. Povos e tradições usam calendários diferentes; a nossa atividade usa exemplos fictícios no calendário civil.",[
Q("Qual mês vem imediatamente depois de março?","Abril","Janeiro","Junho","Dezembro","Ordem dos meses."),
Q("Qual mês precede outubro?","Setembro","Novembro","Dezembro","Março","Ordem."),
Q("Qual data vem antes?","2 de maio","8 de maio","15 de maio","20 de maio","Mesmo mês, menor dia."),
Q("Em qual unidade medimos o intervalo entre 2020 e 2024?","Anos","Metros","Horas apenas","Quilos","Datas de anos."),
N("Entre 2020 e 2024 decorrem quantos anos?","4","2024−2020.","anos"),
V("Calendários ajudam a colocar fatos em ordem.",true,"Organização temporal."),
Q("Qual informação ajuda a localizar um acontecimento?","Data","Cor do lápis","Peso do caderno","Nome da régua","Data."),
Q("Um evento começa em janeiro e outro em março. Qual vem depois?","O de março","O de janeiro","Ambos sempre juntos","Não há mês","Ordem do ano."),
V("Todos os povos sempre usaram o mesmo calendário.",false,"Há tradições de contagem temporal variadas."),
Q("Para registrar fato imaginado, é melhor:","Dizer que é fictício","Inventar fonte real","Usar dados pessoais","Esconder a data","Honestidade.")
],"Faça calendário fictício de um mês com quatro acontecimentos imaginados e ordene por data."),
L("hk2.2","Legendas de objetos","Uma legenda de museu identifica objeto, data aproximada, origem e uso, quando conhecidos. Não devemos inventar informação que não temos. Um registro pode indicar dúvida: data desconhecida ou origem a confirmar.",[
Q("Qual informação faz parte de uma legenda?","Nome do objeto","Senha pessoal","Endereço de aluno","Número de documento privado","Identificação."),
Q("Objeto sem data conhecida deve receber:","Data desconhecida","Data inventada","Ano de hoje sempre","Nome de colega","Registrar limite."),
Q("Uma fotografia de objeto pode mostrar:","Aparência visível","Todos os donos antigos","Toda a história completa","Data sempre precisa","Limitação."),
Q("Qual fonte ajuda a saber uso antigo?","Relato identificado","Palpite aleatório","Cor da mesa","Peso da folha","Fonte contextualizada."),
V("Uma legenda pode informar que algo está a confirmar.",true,"Honestidade."),
Q("Um objeto desenhado por nós é:","Representação","Prova de existência real","Documento antigo original","Fotografia real","Modelo."),
Q("Uma legenda simples de relógio poderia incluir:","Nome e função","Dados de uma casa real","Senha do dono","Telefone","Informação pertinente."),
Q("Qual seria identificação de origem?","Local documentado","Cor do caderno","Dia da atividade","Nome inventado apresentado como real","Origem."),
V("Uma foto confirma automaticamente toda interpretação sobre um objeto.",false,"Precisamos de outras fontes."),
Q("Qual opção respeita privacidade?","Desenho fictício","Foto de documento pessoal","Endereço completo","Nome de pessoa sem autorização","Sem dados reais.")
],"Desenhe três objetos imaginários e escreva legendas com nome, uso, data fictícia e uma informação desconhecida."),
L("hk2.3","Mudanças no transporte e comunicação","Meios de transporte e comunicação variam no tempo e entre regiões. Carros, trens, cartas e telefones transformaram hábitos em diferentes épocas; tecnologias antigas e novas podem coexistir. Não precisamos fotografar nem entrevistar pessoas reais.",[
Q("Qual meio de comunicação pode ser escrito e enviado em papel?","Carta","Bicicleta","Trem","Prato","Carta."),
Q("Qual meio transporta pessoas sobre trilhos?","Trem","Carta","Rádio","Livro","Trem."),
Q("Qual é exemplo de comunicação sonora a distância?","Rádio","Régua","Mesa","Sino desenhado","Rádio."),
Q("Qual comparação ajuda a estudar mudança histórica?","Dois registros de épocas diferentes","A cor do lápis","Nome da escola","Peso do papel","Fontes datadas."),
V("Todo transporte antigo desapareceu quando surgiu um novo.",false,"Podem coexistir."),
Q("Qual meio permite comunicação por texto digital?","Mensagem eletrônica","Carroça","Copo","Ponte","Comunicação escrita."),
Q("Um caminho entre lugares pode ser mostrado por:","Mapa","Calendário somente","Relógio","Lista de compras","Representação."),
Q("Quem inventa uma cena de antigamente deve identificar:","Que a cena é fictícia","Que é foto real","Que é documento autêntico","Que não tem origem","Distinguir."),
V("Mudanças técnicas podem alterar hábitos das comunidades.",true,"Há efeitos variados."),
Q("Qual atividade é adequada?","Desenhar duas épocas imaginárias","Publicar foto de casa","Coletar telefone de vizinho","Visitar local perigoso","Somente papel.")
],"Compare em desenho uma comunidade de dois períodos imaginários, com transporte e comunicação diferentes. Marque o que permanece."),
L("hk2.4","Bibliotecas e memória coletiva","Bibliotecas e arquivos guardam registros e livros. Museus preservam objetos e outros testemunhos. Buscar informação exige identificar fonte e respeitar o objeto e sua origem. Relatos orais também podem ser fontes, quando documentados com cuidado.",[
Q("Lugar que guarda livros para consulta:","Biblioteca","Garagem","Cozinha","Pátio","Biblioteca."),
Q("Lugar que preserva documentos históricos:","Arquivo","Estádio","Padaria","Oficina","Arquivo."),
Q("Museu pode conservar:","Objetos com história","Somente alimentos","Somente contas privadas","Apenas senhas","Acervos."),
Q("Para localizar um livro, ajuda saber:","Título e autor","Cor de toda estante","Endereço de leitor","Telefone","Identificação bibliográfica."),
V("Relatos orais podem ser fontes históricas.",true,"Quando contextualizados."),
Q("Ao ler fonte pública, precisamos lembrar:","Sua origem","A senha do autor","Data de nascimento do aluno","Peso da mesa","Contexto."),
Q("Qual atitude ajuda a preservar memória?","Cuidar dos registros","Rasgar documentos","Inventar a história","Escrever sobre objeto antigo real","Cuidado."),
Q("Qual fonte é adequada para a atividade?","Catálogo público ou desenho fictício","Documento privado de vizinho","Foto íntima","Número de telefone","Privacidade."),
V("Uma biblioteca pode preservar registros de diferentes culturas.",true,"Diversidade."),
Q("Se não sabemos a autoria de um relato, devemos:","Registrar a dúvida","Atribuir nome aleatório","Inventar fonte famosa","Apagar a dúvida","Honestidade.")
],"Crie uma mini biblioteca fictícia com quatro registros, fichas de identificação e uma questão sobre o passado.",true)
]);
const j=U("hj2","Cidades medievais, livros e mundo atlântico","#1d4ed8","Leitor de cronologias",[
L("hj2.1","Cidades e comércio medieval","Entre os séculos XI e XIV, várias cidades da Europa ocidental cresceram e se organizaram em redes comerciais; corporações de ofício representavam certos grupos de artesãos. A Idade Média não foi uma realidade única: regiões, crenças, condições e períodos eram diversos.",[
Q("Século XI corresponde a:","1001–1100","901–1000","1101–1200","1201–1300","Séculos começam no ano terminado em 01."),
Q("Comércio medieval ligava:","Mercados e cidades","Somente mosteiros isolados","Apenas planetas","Uma cidade única","Redes."),
Q("Corporações de ofício reuniam:","Grupos de trabalhadores de determinados ofícios","Toda população rural","Somente reis","Todos os estudantes","Organização de ofícios."),
Q("Qual fonte pode revelar atividades de mercadores?","Registro comercial datado","Palpite moderno sem documento","Lenda não identificada","Cor de uma ilustração","Documento."),
V("Todas as cidades medievais tinham organização idêntica.",false,"Havia diversidade regional."),
Q("Século XIII corresponde a:","1201–1300","1301–1400","1101–1200","1001–1100","Cronologia."),
Q("Uma feira era frequentemente lugar de:","Trocas comerciais","Cultivo de todos os campos","Votação moderna","Produção de cinema","Contexto."),
Q("Para conhecer trabalho artesanal, também são úteis:","Objetos e registros de ofício","Somente nomes de reis","Somente fotos modernas","Somente opinião","Fontes materiais e escritas."),
V("Vida rural e urbana podiam coexistir.",true,"Não eram períodos exclusivos."),
Q("Qual afirmação é mais cuidadosa?","Cidades variaram em função e tamanho.","Toda cidade cresceu igual.","Nenhuma cidade existia.","Todo artesão era rei.","Evita generalização.")
],"Desenhe uma cidade medieval fictícia, marque mercado e oficina conceituais e indique quais detalhes precisariam de fonte."),
L("hj2.2","Universidades e São Tomás de Aquino","Universidades medievais surgiram em contextos diversos de ensino e organização de estudos. Tomás de Aquino viveu no século XIII, estudou e ensinou em ambientes como Paris e trabalhou relações entre filosofia e teologia. Sua importância católica é reconhecida, sem confundir interpretação de fé com dado histórico.",[
Q("Em qual século viveu Tomás de Aquino?","XIII","X","XV","XVIII","Nasceu por volta de 1224/25."),
Q("Qual cidade aparece na formação acadêmica de Tomás?","Paris","Brasília","Tóquio","Sydney","Paris."),
Q("Universidades medievais eram ligadas a:","Ensino e estudo","Cinema digital","Automóveis","Satélites","Instituições de ensino."),
Q("Tomás integrou qual ordem religiosa?","Dominicanos","Beneditinos","Jesuítas","Franciscanos","Ordem dos Pregadores."),
V("Uma audiência papal de 2010 é fonte contemporânea de Tomás do século XIII.",false,"É fonte posterior de interpretação e ensino."),
Q("Qual área Tomás investigou em relação à fé?","Filosofia e razão","Somente automobilismo","Cinema","Programação digital","Trabalho intelectual."),
Q("Uma obra de Tomás é:","Suma Teológica","Código Eleitoral de 1932","Carta de Caminha","Constituição de 1988","Identificação."),
N("Entre 1225 e 1274 há quantos anos?","49","1274−1225; nascimento aproximado.","anos"),
Q("Qual afirmação expressa avaliação confessional?","Exemplo de união entre fé e razão, segundo a Igreja.","Tomás viveu no século XIII e estudou na Europa medieval.","Ele estudou em Paris, na Europa medieval.","Ele pertenceu à Ordem dos Pregadores.","A avaliação é explicitamente atribuída à Igreja; o título de Doutor também é um dado institucional."),
V("Estudar história cristã exige contextualizar documentos.",true,"Datas, autoria, finalidade.")
],"Faça ficha de São Tomás com data aproximada, lugar de estudo, duas obras ou temas e distinção entre dado histórico e título da Igreja."),
L("hj2.3","Manuscritos, Jikji e Gutenberg","Livros manuscritos eram escritos à mão; impressão cria múltiplas cópias por processos materiais. O Jikji, impresso na Coreia em 1377, é testemunho antigo preservado de tipos metálicos móveis. A Bíblia de Gutenberg, de cerca de 1455, foi marco da impressão europeia e continha a Vulgata latina.",[
Q("Manuscrito é texto:","Escrito à mão","Sempre impresso em massa","Sempre digital","Sempre sem palavras","Manu = mão."),
Q("Onde foi impresso o Jikji de 1377?","Coreia","Brasil","Portugal","França","Coreia."),
Q("A Bíblia de Gutenberg foi impressa aproximadamente em:","1455","1377","1808","1932","Meados do século XV."),
Q("A Bíblia de Gutenberg registra tradução latina conhecida como:","Vulgata","Septuaginta grega","Código Civil","Carta de Caminha","Vulgata."),
V("Gutenberg foi a primeira pessoa no mundo a usar tipos móveis.",false,"Há exemplos asiáticos anteriores."),
N("Diferença aproximada entre 1377 e 1455 em anos?","78","1455−1377.","anos"),
Q("Uma cópia preservada em biblioteca é:","Fonte material","Prova de leitura por todos","Sempre cópia digital","Fonte sem valor","Documento."),
Q("Impressão permitiu ampliar:","Produção e circulação de exemplares","Acesso igual imediato de todos","Fim dos manuscritos no mesmo dia","Desaparecimento de línguas","Transformação gradual."),
V("Manuscritos e livros impressos coexistiram.",true,"Processos sobrepostos."),
Q("Qual instituição documenta o Jikji no registro Memória do Mundo?","UNESCO","Banco Central","IBGE apenas","TSE","Registro de patrimônio.")
],"Trace linha do tempo: 1377, c.1455, e hoje. Compare manuscrito e impresso por representação original em papel."),
L("hj2.4","Mundo atlântico e perspectivas","A expansão marítima europeia criou novas conexões, mas também envolveu conquista, desigualdade e escravização. Povos das Américas e da África possuíam histórias e sociedades próprias. Fontes como mapas, cartas e relatos têm pontos de vista; a fé cristã e a ação de pessoas históricas devem ser contextualizadas.",[
Q("A expansão marítima conectou regiões por:","Rotas oceânicas","Satélites","Trens elétricos","Internet","Navegação histórica."),
Q("Povos das Américas antes da chegada europeia:","Possuíam sociedades e histórias próprias","Não tinham história","Todos falavam uma língua","Eram uma única sociedade","Diversidade."),
Q("Qual fonte ajuda a conhecer rotas antigas?","Mapa histórico","Tela de smartphone sem data","Nome de loja atual","Relato inventado","Fonte."),
Q("A expressão 'descobrimento' pode refletir:","Perspectiva europeia","Perspectiva de todos os povos igualmente","Ausência de contexto","Um dado matemático","Problematizar ponto de vista."),
V("Documentos de navegadores registram apenas uma perspectiva.",true,"Outras fontes ajudam a comparar."),
Q("A escravização de pessoas envolveu:","Violação de liberdade e dignidade","Troca comercial sempre livre","Ausência de sofrimento","Igualdade imediata","História humana."),
Q("Qual atitude ao estudar passado religioso é adequada?","Contextualizar pessoas e instituições","Atribuir ação pessoal a toda religião","Negar toda evidência","Inventar documento","Discernimento."),
Q("Uma fonte indígena pode revelar:","Perspectivas próprias","O mesmo relato europeu obrigatório","Apenas erro","Nenhuma história","Pluralidade."),
V("O encontro de culturas teve efeitos diversos e desiguais.",true,"Contextos e relações de poder."),
Q("Qual questão é histórica?","Quem produziu esta carta e em que contexto?","Qual povo não tem dignidade?","Quem necessariamente estava certo?","Como inventar uma fonte?","Investigar autoria e contexto.")
],"Faça duas colunas com perspectivas hipotéticas de um encontro de culturas, explicitando que são exemplos fictícios, não depoimentos reais. Liste fontes que ajudariam a investigar.",true)
]);
const a=U("ha2","Imprensa, independências e transformações do Brasil","#7c3aed","Analista de fontes",[
L("ha2.1","Imprensa Régia e cultura escrita","Com a corte portuguesa no Brasil, a Impressão Régia foi criada em 1808. A Gazeta do Rio de Janeiro foi publicada naquele ano; o Correio Braziliense era publicado em Londres. Periódicos trazem informações e opiniões, sujeitos a interesses, regras e censura. A Biblioteca Nacional preserva registros desse período.",[
Q("Em que ano foi criada a Impressão Régia no Brasil?","1808","1822","1888","1932","Contexto joanino."),
Q("O primeiro número da Gazeta do Rio de Janeiro é de:","1808","1455","1889","1988","Acervo da Biblioteca Nacional."),
Q("Onde se publicava o Correio Braziliense de 1808?","Londres","São Paulo","Brasília","Paris","Publicação no exterior."),
Q("Qual finalidade de um periódico oficial pode ser?","Divulgar atos e notícias do governo","Ser necessariamente neutro","Conservar apenas objetos","Substituir toda fonte oral","Finalidade editorial."),
V("Uma notícia histórica é automaticamente verdadeira porque foi impressa.",false,"Exige crítica e comparação."),
Q("Qual acervo brasileiro preserva periódicos antigos?","Biblioteca Nacional","Uma oficina privada qualquer","Somente a escola local","Somente um estádio","Hemeroteca."),
N("Entre 1808 e 1822 decorrem quantos anos?","14","1822−1808.","anos"),
Q("Censura editorial pode influenciar:","O que circula publicamente","Número atômico","Geometria do papel","Duração do dia solar","Contexto político."),
Q("Qual é questão de crítica histórica?","Quem escreveu e para qual público?","Qual cor é mais bonita?","Como inventar outra edição?","Qual jornal é infalível?","Autoria e finalidade."),
V("Dois periódicos podem relatar o mesmo acontecimento de maneiras distintas.",true,"Perspectivas e interesses.")
],"Compare duas fichas de periódicos públicos de 1808 usando dados do acervo e uma pergunta sobre finalidade editorial."),
L("ha2.2","Independências em contextos distintos","As independências não foram eventos isolados. A declaração das treze colônias da América do Norte foi adotada em 1776. A Independência do Brasil foi proclamada em 1822 e reconhecida por Portugal em 1825. Cada processo ocorreu em contextos de instituições, relações sociais e desigualdades. Declaração formal não garante direitos iguais imediatamente.",[
Q("Qual ano da Declaração de Independência dos EUA?","1776","1822","1889","1932","Documento do Congresso Continental."),
Q("Qual ano da Independência do Brasil?","1822","1776","1808","1888","Marco de 7 de setembro."),
Q("Reconhecimento português da Independência do Brasil:","1825","1822 antes da proclamação","1889","1932","Processo diplomático posterior."),
N("Diferença entre 1776 e 1822 em anos?","46","1822−1776.","anos"),
V("Independência formal garante imediatamente igualdade de direitos a todos.",false,"Instituições e exclusões persistem."),
Q("Qual fonte documenta a declaração de 1776?","Documento preservado em arquivo","Resumo anônimo sem autoria","Uma foto de hoje sem contexto","Obra de ficção contemporânea","Arquivo Nacional dos EUA."),
Q("Uma declaração política é fonte de:","Aspirações e decisões formais","Prova completa de cumprimento posterior","Todas as experiências sociais","Todos os fatos de uma guerra","Limites."),
Q("Após proclamação, o Brasil estabeleceu:","Império constitucional","República em 1822","Uma colônia norte-americana","Cidade-Estado grega","Império."),
N("Entre 1822 e 1825 decorrem quantos anos?","3","1825−1822.","anos"),
Q("Qual comparação é historicamente adequada?","Analisar contextos e limitações de cada processo","Considerar todos idênticos","Negar diferenças sociais","Confundir datas","Contextualização.")
],"Faça quadro comparativo de 1776 e 1822: declaração, reconhecimento, instituição política e pergunta sobre direitos efetivos."),
L("ha2.3","Urbanização, indústria e trabalho","Industrialização e urbanização ocorreram de formas diferentes em regiões e períodos. Segundo série histórica do IBGE, em 1940 cerca de 31,3% da população brasileira residia em cidades e em 2000 cerca de 81,2%, com critérios censitários próprios. Mudanças econômicas e migrações influenciaram o processo, sem causa única.",[
Q("Urbanização refere-se a:","Aumento da proporção/população urbana e transformação das cidades","Desaparecimento de toda população rural","Aumento automático de renda","Fim da agricultura","Conceito."),
Q("Segundo a série histórica citada, em 1940 a proporção urbana era cerca de:","31,3%","81,2%","100%","0%","IBGE, dados históricos."),
Q("Em 2000, a proporção urbana da série citada era cerca de:","81,2%","31,3%","50%","10%","IBGE."),
N("Diferença entre 81,2% e 31,3% em pontos percentuais?","49,9","81,2−31,3.","p.p."),
V("Urbanização pode ocorrer de modo distinto entre regiões.",true,"Contextos regionais."),
Q("Qual documento é adequado para estudar a série populacional?","Dados censitários com método conhecido","Notícia sem fonte","Cena fictícia","Mapa sem legenda","IBGE."),
Q("Migração rural-urbana pode contribuir para:","Transformações demográficas","Desaparecimento universal do campo","Mudança do calendário","Alteração da gravidade","Processo social."),
Q("Industrialização envolve mudanças em:","Produção e organização do trabalho","Apenas cor das cidades","Apenas nomes de ruas","Somente calendário","Estruturas produtivas."),
V("Uma mudança de proporção prova a causa única da urbanização.",false,"Correlação não determina causa."),
Q("Ao comparar censos, é necessário verificar:","Definições e períodos","Cor do gráfico","Marca do computador","Opinião isolada","Metodologia.")
],"Construa gráfico com 1940 e 2000 e diferença em pontos percentuais. Escreva duas hipóteses de causa e informação necessária para avaliá-las."),
L("ha2.4","Direitos políticos e voto feminino","No Brasil, houve experiências estaduais anteriores; o Código Eleitoral federal de 1932 instituiu a Justiça Eleitoral e reconheceu o direito político das mulheres, com condições da época. A Constituição de 1934 incorporou esse direito. Carlota Pereira de Queiroz foi eleita em 1933 para a Assembleia Constituinte. Direitos formais e participação efetiva não são sinônimos.",[
Q("Em que ano foi promulgado o Código Eleitoral federal com voto feminino?","1932","1822","1888","1988","Decreto 21.076."),
Q("Qual instituição foi criada pelo Código de 1932?","Justiça Eleitoral","Biblioteca Nacional","Império do Brasil","Universidade medieval","Instituição eleitoral."),
Q("Qual Constituição incorporou o sufrágio feminino em seguida?","1934","1824","1891","1988 como primeira","Constituição de 1934."),
Q("Carlota Pereira de Queiroz foi eleita para:","Assembleia Constituinte de 1933","Império em 1822","Senado em 1888","Câmara em 1455","Marco de participação."),
V("Não havia nenhuma iniciativa estadual de voto feminino antes de 1932.",false,"Rio Grande do Norte participou de experiência anterior."),
N("De 1932 a 1934, diferença em anos?","2","1934−1932.","anos"),
Q("Direito formal e participação efetiva são:","Aspectos diferentes a investigar","Sempre idênticos","Sem relação histórica","Obrigatoriamente iguais no mesmo dia","Distinção."),
Q("Qual fonte oficial ajuda a verificar o Código de 1932?","Legislação histórica e acervo eleitoral","Postagem sem referência","Documento inventado","Memória anônima sem contexto","Fonte."),
V("História de direitos políticos inclui lutas e mudanças legais.",true,"Processo histórico."),
Q("Qual pergunta é adequada ao estudo?","Quem podia votar e em que condições na época?","Em quem o aluno deve votar hoje?","Qual grupo não tem dignidade?","Como alterar a lei atual?","Investigação histórica.")
],"Organize linha do tempo 1927, 1932, 1933 e 1934; compare um direito formal e uma evidência de participação efetiva. Não pedir posição política real.",true)
]);
const s=U("hs2","Historiografia, dados e doutrina social contextualizada","#b45309","Historiador crítico",[
L("hs2.1","Periódicos como fontes e perspectivas","Jornais, revistas e periódicos religiosos são fontes para estudar debates públicos. Uma edição informa o que recebeu espaço e como foi enquadrado; não representa automaticamente toda a sociedade. Identifique autoria, data, editor, público e lacunas. A Hemeroteca Digital Brasileira reúne acervos.",[
Q("Qual é fonte primária para estudar um editorial de 1808?","A edição original preservada","Resumo atual sem fonte","Comentário de rede social","Livro de ficção atual","Documento produzido na época."),
Q("Para interpretar artigo sem assinatura, é útil investigar:","Editora, contexto e finalidade","Preferência pessoal do leitor","A cor do monitor","Somente a idade do papel","Crítica externa/interna."),
Q("Se duas notícias divergem, o passo adequado é:","Comparar contexto e evidências","Escolher a que agrada","Declarar ambas falsas de imediato","Alterar o texto","Confrontar fontes."),
Q("O que uma lacuna em acervo permite afirmar?","Não localizado no acervo consultado","O fato nunca ocorreu em nenhum contexto","O jornal jamais existiu","Toda hipótese está provada","Limitar conclusão."),
Q("Uma fonte religiosa deve ser lida considerando:","Confissão, contexto e gênero","Obrigação de aceitar toda interpretação","Ausência de autoria","Só data sem texto","Contextualização."),
V("Uma fonte primária pode expressar viés.",true,"Produção histórica situada."),
Q("Qual é diferença entre fonte e interpretação?","Fonte é vestígio; interpretação analisa.","Fonte é relato completo de todo acontecimento.","Interpretação é necessariamente erro.","Não existe diferença.","Método."),
Q("Qual informação torna a referência rastreável?","Título, data, edição e acervo","Nome do leitor sem data da consulta","Cor da página","Somente opinião","Localização."),
Q("Qual conduta ética é correta?","Distinguir paráfrase e citação","Apagar ressalvas","Inventar edição","Atribuir fala sem prova","Honestidade."),
V("Imprensa religiosa pode ser fonte da história cultural e da educação.",true,"Contextualizar conteúdo.")
],"Prepare ficha comparativa de dois periódicos públicos ou exemplos fictícios explicitamente rotulados. Anote autoria, público, finalidade, lacunas."),
L("hs2.2","Censos, categorias e mudanças sociais","Dados do IBGE permitem examinar urbanização e mudanças demográficas em períodos distintos. Categorias e métodos podem mudar; uma comparação quantitativa requer denominador, data e definição. A série histórica citada indica cerca de 31,3% de população urbana em 1940 e 81,2% em 2000.",[
N("Diferença entre proporções 81,2% e 31,3% em pontos percentuais?","49,9","81,2−31,3.","p.p."),
Q("Ponto percentual expressa:","Diferença entre percentuais","Sempre aumento relativo","Número absoluto de pessoas","Unidade de distância","Distinção."),
Q("Para comparar percentuais, é preciso conhecer:","Denominador e definição","Cor da tabela","Tamanho da fonte","Marca do computador","Contexto estatístico."),
Q("Se critérios de urbano mudam, comparação pode exigir:","Cautela e harmonização","Ignorar mudança","Somar percentuais","Afirmar igualdade automática","Metodologia."),
Q("Qual conclusão é sustentada pela série de dois pontos?","A proporção urbana aumentou na série.","A causa única foi uma fábrica.","Toda região mudou exatamente igual.","A população rural desapareceu.","Descrição limitada."),
V("Correlação temporal por si só demonstra causalidade histórica.",false,"Necessário contexto e outras evidências."),
Q("Uma fonte de contexto para mudanças ocupacionais é:","Censo e registro de trabalho","Relato retrospectivo sem autoria ou data","Palpite de colega","A cor de um mapa","Fontes."),
N("Se em modelo fictício uma população de 1.000 tem 813 urbanos, a proporção percentual é?","81,3","813÷1000×100.","%"),
Q("Qual etiqueta distingue dados inventados?","Simulação fictícia","Censo oficial","Registro histórico encontrado","Medida certificada","Transparência."),
V("Uma média nacional pode ocultar diferenças regionais.",true,"Agregados não esgotam o quadro.")
],"Produza gráfico comparativo da série histórica citada, identifique unidade, fonte, definição, e separe hipótese de resultado descritivo."),
L("hs2.3","Rerum Novarum e questão social no século XIX","Em 15 de maio de 1891, Leão XIII publicou Rerum Novarum, encíclica sobre as condições dos trabalhadores em meio a transformações industriais. O documento discute dignidade e relações de trabalho, deveres de empregadores e trabalhadores, associações e propriedade. Como fonte magisterial, expressa ensinamento católico no contexto de época; não é relatório estatístico nem lei civil.",[
Q("Quem publicou Rerum Novarum?","Leão XIII","Pio XII","João XXIII","Bento XVI","Encíclica de Leão XIII."),
Q("Qual ano da encíclica?","1891","1776","1932","1965","15 de maio de 1891."),
Q("Qual tema central do documento?","Questão social e trabalho","Impressão de Gutenberg","Calendário civil","Navegação antiga","Condições dos trabalhadores."),
Q("Que gênero documental é Rerum Novarum?","Encíclica papal","Censo demográfico","Decreto eleitoral brasileiro","Manuscrito asiático de 1377","Magistério."),
Q("Como estudar o documento historicamente?","Relacionar gênero, contexto industrial e público","Tratá-lo como estatística de toda indústria","Isolá-lo de sua data","Afirmar que substitui lei trabalhista","Contextualização."),
V("Uma encíclica é automaticamente legislação civil do Brasil.",false,"Magistério e direito estatal são distintos."),
Q("Qual dimensão o texto associa ao trabalhador?","Dignidade da pessoa","Valor apenas econômico","Ausência de direitos","Preço do caderno","Relações justas."),
Q("Qual fonte pode complementar a encíclica para investigar condições concretas?","Censos e registros de trabalho","Comentário atual sem documentação","Texto inventado","Um gráfico sem data","Evidência empírica."),
Q("Qual é atitude de estudo confessional responsável?","Distinguir ensinamento, contexto e evidência","Usar a fé para inventar fatos","Negar toda fonte externa","Converter opinião em estatística","Discernimento."),
V("O estudo histórico do documento não esgota sua interpretação teológica.",true,"Domínios complementares.")
],"Escreva ficha de Rerum Novarum: autoria, data, gênero, questão social e fonte complementar necessária. Faça paráfrase própria sem copiar o texto."),
L("hs2.4","Dignitatis Humanae e liberdade religiosa","A declaração Dignitatis Humanae do Concílio Vaticano II, promulgada em 7 de dezembro de 1965, trata da liberdade religiosa ligada à dignidade humana e imunidade de coerção na sociedade civil, sem negar o compromisso católico com a busca e adesão à verdade. Compare gênero, contexto e distinção entre doutrina, instituição e prática histórica; não é assessoria jurídica.",[
Q("Dignitatis Humanae pertence a qual concílio?","Vaticano II","Niceia I","Trento","Constantinopla I","Concílio de 1962–1965."),
Q("Ano de promulgação do documento?","1965","1891","1932","1988","7 de dezembro de 1965."),
Q("Qual tema é central?","Liberdade religiosa e dignidade humana","Número de espécies","Plano de impressão","Orçamento eleitoral","Tema da declaração."),
Q("A imunidade de coerção referida pelo texto concerne à:","Sociedade civil","Negação de toda verdade","Obrigação de mesmo juízo histórico","Medição de população","Liberdade religiosa."),
Q("Qual distinção é importante no estudo católico?","Imunidade de coerção e compromisso com a verdade","Liberdade sempre igual a indiferença","Toda religião idêntica","Toda experiência prova doutrina","Distinção do próprio texto."),
V("Uma declaração conciliar é o mesmo gênero que um censo.",false,"São documentos de naturezas diferentes."),
Q("Qual corresponde a dado histórico verificável?","Promulgação em 7 de dezembro de 1965.","A liberdade é o único tema de toda História.","A declaração substitui a lei de todo país.","Todos interpretam o texto de forma idêntica.","Data."),
Q("Qual pergunta histórica faz sentido?","Quem promulgou e em que contexto?","Qual colega segue a religião certa?","Como pressionar alguém a mudar a fé?","Qual pessoa não tem dignidade?","Contextualização com respeito."),
Q("Qual atividade distingue domínios?","Comparar fonte, ensinamento e aplicação civil documentada","Atribuir legislação definitiva ao documento","Pedir adesão pessoal ao aluno","Expor crenças privadas","Estudo."),
V("Respeitar dignidade e liberdade das pessoas é compatível com estudar a identidade católica da escola.",true,"O estudo não exige revelar crença privada.")
],"Prepare fichas de Rerum Novarum e Dignitatis Humanae, compare data, autoria, gênero, objeto e fontes de contexto. Não pedir relato pessoal ou posição religiosa.",true)
]);
const P=(lib,t,obj,pas,des)=>({n:2,lib,t,obj,mat:"Papel, lápis e documentos públicos opcionais com adulto",pas,seg:SEG,des});
export default {unidades:{"6-8":k,"9-12":j,"13-15":a,"16-18":s},projetos:{
"6-8":[P("hk2.4","Museu e biblioteca imaginários","Criar fichas e ordenar memórias fictícias.",["Desenhe quatro documentos.","Faça legendas.","Organize datas.","Anote duas dúvidas."],"Explique por que não inventar fontes.")],
"9-12":[P("hj2.4","Linha do tempo de livros e cidades","Relacionar cultura escrita e perspectivas históricas.",["Represente cidade imaginária.","Registre Tomás de Aquino e século XIII.","Ordene Jikji 1377 e Bíblia c.1455.","Compare duas perspectivas sem inventar depoimentos reais."],"Separe dado, interpretação e dúvida.")],
"13-15":[P("ha2.4","Dossiê: imprensa, população e direitos","Confrontar cronologia, fontes e dados.",["Registre 1808, 1822, 1932 e 1934.","Compare dois documentos públicos.","Construa gráfico histórico com fonte.","Marque limites de interpretação."],"Explique a diferença entre mudança legal e participação efetiva.")],
"16-18":[P("hs2.4","Dossiê de documentos e sociedade","Contextualizar fontes históricas e católicas.",["Registre um periódico público.","Faça gráfico de dados históricos.","Contextualize Rerum Novarum e Dignitatis Humanae.","Diferencie magistério, evidência empírica e lei civil."],"Registre o que a fonte pode e não pode provar.")]
}};
