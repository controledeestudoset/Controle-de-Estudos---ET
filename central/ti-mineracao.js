/* Central de Estudos — Tecnologia da Informação › Mineração de dados e Big Data. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'ti-mineracao', revisado: '2026-12-27',
  fontes: 'Conceitos de mineração de dados, CRISP-DM, Big Data e NoSQL em resumo nosso, conferidos em material de estudo; situações e contas próprias',
  novo: 1,
  resumo: [
    { t: '⛏️ O que é minerar dados', ini: 'é procurar, em muitos dados, padrões que ninguém tinha visto. Por exemplo, notas fiscais com comportamento estranho.', h: `
      <p><b>Mineração de dados:</b> descobrir <b>padrões úteis</b> em grande volume de dados.</p>
      <h4>CRISP-DM: as seis fases</h4>
      <div class="ce-fx"><div><b>Entender o <b>negócio</b></b></div><div><b>Entender os <b>dados</b></b></div><div class="ce-am"><b><b>Preparar</b> os dados</b></div><div class="ce-az"><b><b>Modelar</b></b></div><div class="ce-az"><b><b>Avaliar</b></b></div><div class="ce-vd"><b><b>Implantar</b></b></div></div>`,
      av: ['É um ciclo: dá para <b>voltar</b> a uma fase anterior.', 'A <b>preparação</b> costuma ser a que mais toma tempo.', 'A <b>avaliação</b> confere se o modelo atende ao <b>objetivo do negócio</b>.'] },
    { t: '🎯 Tarefas de mineração', ini: 'cada pergunta pede um tipo de tarefa. Prever um valor é diferente de formar grupos.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tarefa</th><th>Responde</th><th>Exemplo</th></tr></thead><tbody><tr><td><b>Classificação</b></td><td>Em qual <b>classe</b> entra?</td><td>Fraude ou não</td></tr><tr><td><b>Regressão</b></td><td>Qual será o <b>número</b>?</td><td>Valor da venda</td></tr><tr><td><b>Agrupamento</b></td><td>Quem se <b>parece</b>?</td><td>Grupos de clientes</td></tr><tr><td><b>Associação</b></td><td>O que ocorre <b>junto</b>?</td><td>Pão e manteiga</td></tr></tbody></table></div>
      <div class="ce-cp"><div class="ce-az"><b>Supervisionadas</b><small>classificação e regressão</small>Aprendem com exemplos que já têm a <b>resposta</b></div><div class="ce-am"><b>Não supervisionadas</b><small>agrupamento e associação</small><b>Sem</b> resposta pronta</div></div>`,
      av: ['<b>Classificação</b> dá uma classe. <b>Regressão</b> dá um número.', 'No <b>agrupamento</b>, os grupos não têm nome definido antes.', '<b>Detecção de anomalias</b> acha o que foge do padrão (outlier).'] },
    { t: '🧪 Algoritmos e medidas', ini: 'algoritmo é a receita que o computador segue. Cada tarefa tem as suas.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Algoritmo</th><th>Tarefa</th></tr></thead><tbody><tr><td><b>Árvore de decisão</b></td><td>Classificação e regressão</td></tr><tr><td><b>K-means</b></td><td>Agrupamento, em <b>k</b> grupos definidos antes</td></tr><tr><td><b>Apriori</b></td><td>Associação</td></tr></tbody></table></div>
      <h4>Regra “quem leva A leva B”</h4>
      <div class="ce-cp"><div class="ce-az"><b>Suporte</b>Compras com A <b>e</b> B ÷ <b>total</b> de compras</div><div class="ce-am"><b>Confiança</b>Compras com A <b>e</b> B ÷ compras <b>com A</b></div></div>
      <div class="ce-cx ce-az"><b>🧮 100 compras; 20 com café; 15 com café e açúcar</b>Café → açúcar: suporte de 15 ÷ 100 = <b>15%</b>; confiança de 15 ÷ 20 = <b>75%</b>.</div>`,
      av: ['Muda o <b>divisor</b>: suporte usa o total; confiança, só quem levou A.', 'A <b>confiança</b> de café → açúcar pode ser diferente da de açúcar → café.', 'No <b>K-means</b>, o número de grupos é definido <b>antes</b>.'] },
    { t: '🌊 Big Data', ini: 'são dados em tamanho, rapidez e variedade que as ferramentas comuns não dão conta de tratar.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Volume</b><b>Quantidade</b></div><div class="ce-az"><b>Velocidade</b><b>Rapidez</b> com que são gerados e tratados</div><div class="ce-az"><b>Variedade</b><b>Formatos</b> diferentes</div><div class="ce-az"><b>Veracidade</b><b>Confiança</b> no dado</div><div class="ce-az"><b>Valor</b><b>Utilidade</b> para quem usa</div></div>
      <div class="ce-cp"><div class="ce-vd"><b>Estruturado</b>Tabela, com campos fixos</div><div class="ce-am"><b>Semiestruturado</b>Tem marcações, como <b>XML</b> e <b>JSON</b></div><div><b>Não estruturado</b>Foto, vídeo, áudio, texto livre</div></div>`,
      av: ['<b>XML e JSON</b> são <b>semi</b>estruturados.', 'No Hadoop, <b>HDFS</b> guarda, <b>YARN</b> gerencia os recursos e <b>MapReduce</b> processa.', '<b>Veracidade</b> é confiança. <b>Valor</b> é utilidade.'] },
    { t: '🧩 NoSQL', ini: 'são bancos que não dependem só de tabelas. Servem bem para dados grandes ou de formato variável.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Guarda</th><th>Exemplo</th></tr></thead><tbody><tr><td><b>Documento</b></td><td>Documentos, como JSON</td><td>MongoDB</td></tr><tr><td><b>Chave-valor</b></td><td>Uma chave e seu valor</td><td>Redis</td></tr><tr><td><b>Colunas</b></td><td>Famílias de colunas</td><td>Cassandra</td></tr><tr><td><b>Grafo</b></td><td><b>Ligações</b> entre itens</td><td>Neo4j</td></tr></tbody></table></div>
      <div class="ce-cp"><div><b>Escala horizontal</b>Cresce com <b>mais máquinas</b></div><div><b>Escala vertical</b>Uma máquina <b>mais forte</b></div></div>
      <div class="ce-cx ce-am"><b>Teorema CAP</b><b>Consistência</b>, <b>disponibilidade</b> e <b>tolerância a partição</b> não são garantidas todas ao mesmo tempo.</div>`,
      av: ['<b>Esquema flexível</b>: os registros podem ter campos diferentes.', '<b>Consistência eventual</b>: as cópias ficam iguais <b>depois de um tempo</b>.', '<b>Ligações</b> entre itens pedem banco de <b>grafo</b>.'] }
  ],
  bizus: ['Negócio vem antes dos dados.', 'Classe classifica; número pede regressão.', 'Suporte olha o total; confiança olha só quem tem A.', 'Cinco Vs: volume, velocidade, variedade, veracidade, valor.', 'Ligação entre pessoas? Pense em grafo.'],
  jogos: [
    { id: 'wm-j1', tipo: 'liga', t: 'O que vem antes?', op: ['Vem antes', 'Vem depois'], itens: [
      { q: 'Preparar os dados, em relação a modelar', r: 0, e: 'O modelo usa dados já preparados.' }, { q: 'Implantar, em relação a avaliar', r: 1, e: 'Só se implanta o que foi avaliado.' }] },
    { id: 'wm-j2', tipo: 'liga', t: 'Qual é a tarefa?', op: ['Classificação', 'Regressão', 'Agrupamento'], itens: [
      { q: 'Dizer se o e-mail é spam', r: 0, e: 'Escolhe entre classes.' }, { q: 'Prever a temperatura de amanhã', r: 1, e: 'O resultado é um número.' }, { q: 'Separar lojas parecidas, sem rótulo', r: 2, e: 'Junta por semelhança.' }] },
    { id: 'wm-j3', tipo: 'liga', t: 'Qual algoritmo combina?', op: ['K-means', 'Apriori'], itens: [
      { q: 'Formar 4 grupos de municípios', r: 0, e: 'Agrupa em k grupos.' }, { q: 'Achar produtos comprados juntos', r: 1, e: 'Busca associações.' }] },
    { id: 'wm-j4', tipo: 'liga', t: 'Que tipo de dado é?', op: ['Estruturado', 'Semiestruturado', 'Não estruturado'], itens: [
      { q: 'Arquivo XML da nota fiscal', r: 1, e: 'Tem marcações.' }, { q: 'Vídeo de uma câmera', r: 2, e: 'Não tem campos.' }, { q: 'Tabela de um banco relacional', r: 0, e: 'Tem campos fixos.' }] },
    { id: 'wm-j5', tipo: 'liga', t: 'Qual tipo de banco NoSQL?', op: ['Documento', 'Chave-valor', 'Grafo'], itens: [
      { q: 'Rede de amigos', r: 2, e: 'O que importa é a ligação.' }, { q: 'Cadastro em JSON', r: 0, e: 'Guarda documentos.' }, { q: 'Código da sessão e seu conteúdo', r: 1, e: 'Uma chave leva a um valor.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['min', 'O que é minerar dados'], ['tar', 'Tarefas de mineração'], ['alg', 'Algoritmos e medidas'], ['big', 'Big Data'], ['nos', 'NoSQL']],
  tec: [],
  cards: [
    { id: 'wm-c1', f: 'O que é mineração de dados?', v: 'Descobrir <b>padrões úteis</b> em muitos dados' },
    { id: 'wm-c2', f: 'Quais são as fases do CRISP-DM?', v: '1. Negócio<br>2. Dados<br>3. Preparar<br>4. Modelar<br>5. Avaliar<br>6. Implantar' },
    { id: 'wm-c3', f: 'O que faz a fase de avaliação?', v: 'Confere se o modelo atende ao <b>negócio</b>' },
    { id: 'wm-c4', f: 'Classificação × regressão?', v: '• Classificação: <b>classe</b><br>• Regressão: <b>número</b>' },
    { id: 'wm-c6', f: 'O que é associação?', v: 'Achar o que ocorre <b>junto</b>' },
    { id: 'wm-c7', f: 'Supervisionado × não supervisionado?', v: '• Supervisionado: <b>com</b> resposta nos exemplos<br>• Não: <b>sem</b> resposta' },
    { id: 'wm-c8', f: 'O que é outlier?', v: 'Dado que <b>foge do padrão</b>' },
    { id: 'wm-c9', f: 'Como se calcula o suporte?', v: 'A e B ÷ <b>total</b>' },
    { id: 'wm-c10', f: 'Como se calcula a confiança?', v: 'A e B ÷ <b>quem tem A</b>' },
    { id: 'wm-c11', f: 'K-means faz o quê?', v: 'Forma <b>k grupos</b><br>O k é definido antes' },
    { id: 'wm-c12', f: 'Quais são os 5 Vs?', v: '• Volume<br>• Velocidade<br>• Variedade<br>• Veracidade<br>• Valor' },
    { id: 'wm-c13', f: 'XML e JSON são dados de que tipo?', v: '<b>Semiestruturados</b>' },
    { id: 'wm-c14', f: 'Quais são as partes do Hadoop?', v: '• HDFS: <b>guarda</b><br>• YARN: <b>gerencia</b><br>• MapReduce: <b>processa</b>' },
    { id: 'wm-c15', f: 'Quais são os 4 tipos de NoSQL?', v: '• Documento<br>• Chave-valor<br>• Colunas<br>• Grafo' },
    { id: 'wm-c16', f: 'O que diz o teorema CAP?', v: 'Não se garantem <b>os três ao mesmo tempo</b>:<br>• Consistência<br>• Disponibilidade<br>• Tolerância a partição' },
    { id: 'wm-c17', f: 'Escala horizontal × vertical?', v: '• Horizontal: <b>mais máquinas</b><br>• Vertical: máquina <b>mais forte</b>' },
    { id: 'wm-c18', f: 'O que é consistência eventual?', v: 'As cópias ficam iguais <b>depois de um tempo</b>' }
  ],
  questoes: [
    { id: 'wm-ce01', b: 'Cebraspe', tipo: 'CE', s: 'min', d: 2, k: 'wm-c2', q: 'No CRISP-DM, a preparação dos dados vem antes da modelagem.', gab: 'C', com: 'O modelo é construído com os dados <b>já tratados</b>.' },
    { id: 'wm-ce02', b: 'Cebraspe', tipo: 'CE', s: 'min', d: 3, k: 'wm-c2', pg: 'r', q: 'As fases do CRISP-DM devem ser seguidas uma única vez, sem retorno.', gab: 'E', x: ['devem ser seguidas uma única vez, sem retorno', 'admitem retorno a fases anteriores'], com: '<b>O correto seria:</b> o modelo é um <b>ciclo</b>: um resultado ruim pode pedir novos dados.' },
    { id: 'wm-ce03', b: 'Cebraspe', tipo: 'CE', s: 'tar', d: 3, k: 'wm-c4', pg: 'c', q: 'Prever o valor, em reais, das vendas do próximo mês é uma tarefa de classificação.', gab: 'E', x: ['classificação', 'regressão'], com: '<b>O correto seria:</b> o resultado buscado é um <b>número</b>, e não uma classe.' },
    { id: 'wm-ce04', b: 'Cebraspe', tipo: 'CE', s: 'tar', d: 2, k: 'wm-c7', q: 'O agrupamento é tarefa não supervisionada, pois não depende de exemplos com a resposta conhecida.', gab: 'C', com: 'Os grupos surgem da <b>semelhança</b> entre os dados.' },
    { id: 'wm-ce05', b: 'Cebraspe', tipo: 'CE', s: 'alg', d: 3, k: 'wm-c10', pg: 't', q: 'Na regra “quem leva A leva B”, a proporção de compras com B entre as compras que têm A é chamada de suporte.', gab: 'E', x: ['suporte', 'confiança'], com: '<b>O correto seria:</b> o suporte compara com o <b>total</b> de compras.' },
    { id: 'wm-ce06', b: 'Cebraspe', tipo: 'CE', s: 'big', d: 2, k: 'wm-c13', q: 'Arquivos XML e JSON são exemplos de dados semiestruturados.', gab: 'C', com: 'Eles têm <b>marcações</b>, mas não a rigidez de uma tabela.' },
    { id: 'wm-ce07', b: 'Cebraspe', tipo: 'CE', s: 'big', d: 3, k: 'wm-c12', pg: 'c', q: 'No Big Data, a confiança que se pode ter nos dados corresponde ao “V” de variedade.', gab: 'E', x: ['variedade', 'veracidade'], com: '<b>O correto seria:</b> variedade trata dos diferentes <b>formatos</b>.' },
    { id: 'wm-ce08', b: 'Cebraspe', tipo: 'CE', s: 'nos', d: 3, k: 'wm-c16', q: 'Pelo teorema CAP, um sistema distribuído não garante ao mesmo tempo consistência, disponibilidade e tolerância a partição.', gab: 'C', com: 'Em uma falha de rede, é preciso <b>escolher</b> entre consistência e disponibilidade.' },
    { id: 'wm-ce09', b: 'Cebraspe', tipo: 'CE', s: 'nos', d: 2, k: 'wm-c17', pg: 'i', q: 'Na escala horizontal, a capacidade cresce com a troca por uma máquina mais potente.', gab: 'E', x: ['a troca por uma máquina mais potente', 'o acréscimo de mais máquinas'], com: '<b>O correto seria:</b> trocar por uma máquina mais potente é escala <b>vertical</b>.' },
    { id: 'wm-fgv01', b: 'FGV', tipo: 'ME', s: 'alg', d: 3, k: 'wm-c9', pg: 'k-kkk', q: 'Em 200 compras, 50 têm leite, 80 têm pão e 40 têm leite e pão. O suporte da regra “quem leva leite leva pão” é de:',
      alt: ['10%;', '20%;', '25%;', '50%;', '80%.'], gab: 1, com: '40 ÷ 200 = <b>20%</b>.', ex: ['Dividiu 20 por 200.', '', 'Dividiu 50 por 200, olhando só o leite.', 'Dividiu 40 por 80.', 'Dividiu 40 por 50, que é a confiança.'] },
    { id: 'wm-fgv02', b: 'FGV', tipo: 'ME', s: 'alg', d: 3, k: 'wm-c10', pg: 'kkk-k', q: 'Em 500 compras, 100 têm fralda, 150 têm lenço e 60 têm fralda e lenço. A confiança da regra “quem leva fralda leva lenço” é de:',
      alt: ['12%;', '20%;', '40%;', '60%;', '67%.'], gab: 3, com: '60 ÷ 100 = <b>60%</b>.', ex: ['Dividiu 60 por 500, que é o suporte.', 'Dividiu 100 por 500.', 'Dividiu 60 por 150, invertendo a regra.', '', 'Dividiu 100 por 150.'] },
    { id: 'wm-fgv03', b: 'FGV', tipo: 'ME', s: 'tar', d: 3, k: 'wm-c4', pg: 'cc-cc', q: 'Um fisco tem milhares de empresas já fiscalizadas, cada uma marcada como “sonegou” ou “não sonegou”. Com elas, quer indicar em qual das duas situações uma empresa nova deve se encaixar. A tarefa é de:',
      alt: ['agrupamento;', 'associação;', 'classificação;', 'visualização;', 'regressão.'], gab: 2, com: 'Escolhe entre <b>classes</b>, com exemplos já respondidos.', ex: ['Ele não usa rótulos prontos.', 'Ela busca itens que ocorrem juntos.', '', 'Ela só mostra os dados.', 'Ela prevê um número.'] },
    { id: 'wm-fgv04', b: 'FGV', tipo: 'ME', s: 'alg', d: 3, k: 'wm-c11', pg: '-cccc', q: 'Uma equipe quer separar 853 municípios em 6 grupos parecidos, sem ter rótulos prévios. O algoritmo próprio para isso é:',
      alt: ['o K-means;', 'o Apriori;', 'a regressão linear;', 'a árvore de decisão;', 'o MapReduce.'], gab: 0, com: 'A equipe define <b>antes</b> o número de grupos: k = 6.', ex: ['', 'Ele busca associações.', 'Ela prevê um número.', 'Ela aprende com exemplos rotulados.', 'É modelo de processamento, e não de agrupamento.'] },
    { id: 'wm-fgv05', b: 'FGV', tipo: 'ME', s: 'nos', d: 3, k: 'wm-c15', pg: 'ccc-c', q: 'Um sistema de investigação precisa percorrer rapidamente as ligações entre pessoas, empresas e contas. O tipo de banco NoSQL mais adequado é:',
      alt: ['o de chave-valor;', 'o de documento;', 'o de colunas;', 'o de grafo;', 'o relacional.'], gab: 3, com: 'O que importa ali é a <b>ligação</b> entre os itens.', ex: ['Ele é bom para achar um valor pela chave.', 'Ele guarda documentos.', 'Ele é bom para grande volume por colunas.', '', 'Não é um tipo de NoSQL.'] },
    { id: 'wm-fgv06', b: 'FGV', tipo: 'ME', s: 'min', d: 3, k: 'wm-c3', pg: 'c-ccc', q: 'Um modelo ficou pronto e com boa precisão técnica. Antes de usá-lo, a equipe confere se ele de fato responde ao objetivo definido pelo órgão. No CRISP-DM, essa é a fase de:',
      alt: ['entendimento dos dados;', 'avaliação;', 'modelagem;', 'preparação dos dados;', 'implantação.'], gab: 1, com: 'Ela vem <b>depois</b> da modelagem e <b>antes</b> da implantação.', ex: ['Ela conhece e explora os dados.', '', 'Ela constrói o modelo.', 'Ela trata os dados.', 'Ela põe o modelo em uso.'] },
    { id: 'wm-fgv07', b: 'FGV', tipo: 'ME', s: 'nos', d: 3, k: 'wm-c18', pg: 'cccc-', q: 'Em um banco distribuído, um usuário mudou a foto do perfil. Durante alguns segundos, amigos ainda viram a foto antiga. Depois, todos passaram a ver a nova. Esse comportamento é chamado de:',
      alt: ['integridade referencial;', 'escala vertical;', 'atomicidade;', 'normalização;', 'consistência eventual.'], gab: 4, com: 'As cópias se igualam <b>com o tempo</b>.', ex: ['Ela trata das ligações entre tabelas.', 'Ela é o uso de máquina mais forte.', 'Ela é o “tudo ou nada” da transação.', 'Ela organiza tabelas.', ''] },
    { id: 'wm-fcc01', b: 'FCC', tipo: 'ME', s: 'min', d: 2, k: 'wm-c1', pg: 'rr-rr', q: 'A mineração de dados tem por finalidade',
      alt: ['proteger o banco contra invasores.', 'digitar dados em tabelas.', 'descobrir padrões úteis em muitos dados.', 'fazer cópias de segurança.', 'trocar o equipamento de rede.'], gab: 2, com: 'Os padrões ajudam a <b>decidir ou prever</b>.', ex: ['É papel da segurança.', 'É registro de dados.', '', 'É papel do backup.', 'Não tem relação com a mineração.'] },
    { id: 'wm-fcc02', b: 'FCC', tipo: 'ME', s: 'min', d: 2, k: 'wm-c2', pg: '-cccc', q: 'A primeira fase do CRISP-DM é o entendimento',
      alt: ['do negócio.', 'dos dados.', 'do modelo.', 'da rede.', 'do código.'], gab: 0, com: 'Antes de tudo, é preciso saber <b>qual problema</b> resolver.', ex: ['', 'É a segunda fase.', 'A modelagem é a quarta fase.', 'Não é uma fase.', 'Não é uma fase.'] },
    { id: 'wm-fcc03', b: 'FCC', tipo: 'ME', s: 'tar', d: 2, k: 'wm-c6', pg: 'ccc-c', q: 'Descobrir que clientes que compram café costumam levar também açúcar é tarefa de',
      alt: ['regressão.', 'classificação.', 'agrupamento.', 'associação.', 'normalização.'], gab: 3, com: 'O exemplo clássico é a <b>cesta de compras</b>.', ex: ['Ela prevê um número.', 'Ela indica uma classe.', 'Ele junta itens parecidos.', '', 'Ela organiza tabelas.'] },
    { id: 'wm-fcc04', b: 'FCC', tipo: 'ME', s: 'tar', d: 2, k: 'wm-c8', pg: 'c-ccc', q: 'O valor que foge muito do padrão dos demais dados é chamado de',
      alt: ['cluster.', 'outlier.', 'atributo.', 'metadado.', 'rótulo.'], gab: 1, com: 'Pode ser <b>erro</b> ou sinal de fraude.', ex: ['É um grupo de itens parecidos.', '', 'É uma característica do dado.', 'É dado sobre outro dado.', 'É a resposta conhecida do exemplo.'] },
    { id: 'wm-fcc05', b: 'FCC', tipo: 'ME', s: 'big', d: 2, k: 'wm-c12', pg: 'cccc-', q: 'No Big Data, o “V” que trata dos diferentes formatos de dados é',
      alt: ['volume.', 'velocidade.', 'veracidade.', 'valor.', 'variedade.'], gab: 4, com: 'Texto, foto, tabela e áudio podem vir <b>juntos</b>.', ex: ['Trata da quantidade.', 'Trata da rapidez.', 'Trata da confiança no dado.', 'Trata da utilidade.', ''] },
    { id: 'wm-fcc06', b: 'FCC', tipo: 'ME', s: 'big', d: 3, k: 'wm-c14', pg: 'cc-cc', q: 'No Hadoop, o armazenamento distribuído dos arquivos cabe ao',
      alt: ['MapReduce.', 'YARN.', 'HDFS.', 'MongoDB.', 'Apriori.'], gab: 2, com: 'O arquivo é dividido em <b>blocos</b>, em várias máquinas.', ex: ['Ele processa.', 'Ele gerencia os recursos.', '', 'É banco NoSQL, fora do núcleo do Hadoop.', 'É algoritmo de associação.'] },
    { id: 'wm-fcc07', b: 'FCC', tipo: 'ME', s: 'big', d: 1, k: 'wm-c13', pg: '-cccc', q: 'É exemplo de dado não estruturado',
      alt: ['o vídeo de uma câmera.', 'a tabela de um banco relacional.', 'a planilha com colunas fixas.', 'o arquivo XML.', 'o arquivo JSON.'], gab: 0, com: 'Ele <b>não tem campos</b> definidos.', ex: ['', 'É estruturado.', 'É estruturado.', 'É semiestruturado.', 'É semiestruturado.'] },
    { id: 'wm-fcc08', b: 'FCC', tipo: 'ME', s: 'nos', d: 2, k: 'wm-c15', pg: 'ccc-c', q: 'O banco NoSQL que guarda registros em formato semelhante ao JSON é o orientado a',
      alt: ['grafos.', 'colunas.', 'chave-valor.', 'documentos.', 'tabelas relacionais.'], gab: 3, com: 'Exemplo: <b>MongoDB</b>.', ex: ['Eles guardam ligações.', 'Eles usam famílias de colunas.', 'Eles guardam pares de chave e valor.', '', 'Não é um tipo de NoSQL.'] },
    { id: 'wm-ce10', b: 'Cebraspe', tipo: 'CE', s: 'min', d: 1, k: 'wm-c1', q: 'A mineração de dados busca descobrir padrões úteis em grandes volumes de dados.', gab: 'C', com: 'Ela vai além da <b>consulta</b> comum, que já sabe o que procura.' },
    { id: 'wm-ce11', b: 'Cebraspe', tipo: 'CE', s: 'min', d: 2, k: 'wm-c3', pg: 'c', q: 'No CRISP-DM, a fase de avaliação serve para limpar os dados antes da modelagem.', gab: 'E', x: ['limpar os dados antes da modelagem', 'conferir se o modelo atende ao objetivo do negócio'], com: '<b>O correto seria:</b> a limpeza é da <b>preparação</b> dos dados.' },
    { id: 'wm-ce12', b: 'Cebraspe', tipo: 'CE', s: 'tar', d: 1, k: 'wm-c6', q: 'A associação identifica itens que costumam ocorrer juntos.', gab: 'C', com: 'O exemplo clássico é a <b>cesta de compras</b>.' },
    { id: 'wm-ce13', b: 'Cebraspe', tipo: 'CE', s: 'tar', d: 1, k: 'wm-c8', pg: 'i', q: 'Outlier é o valor que melhor representa o padrão dos dados.', gab: 'E', x: ['que melhor representa o padrão dos dados', 'que foge do padrão dos dados'], com: '<b>O correto seria:</b> ele pode indicar <b>erro ou fraude</b>.' },
    { id: 'wm-ce14', b: 'Cebraspe', tipo: 'CE', s: 'alg', d: 2, k: 'wm-c9', q: 'O suporte de uma regra indica a proporção de registros que contêm todos os itens dela.', gab: 'C', com: 'A conta é sobre o <b>total</b> de registros.' },
    { id: 'wm-ce15', b: 'Cebraspe', tipo: 'CE', s: 'alg', d: 2, k: 'wm-c11', pg: 'r', q: 'No K-means, o número de grupos é descoberto pelo próprio algoritmo, sem definição prévia.', gab: 'E', x: ['descoberto pelo próprio algoritmo, sem definição prévia', 'definido antes da execução'], com: '<b>O correto seria:</b> o <b>k</b> é escolhido por quem usa.' },
    { id: 'wm-ce16', b: 'Cebraspe', tipo: 'CE', s: 'big', d: 2, k: 'wm-c14', q: 'No Hadoop, o MapReduce é o modelo de processamento distribuído.', gab: 'C', com: 'O <b>HDFS</b> guarda e o YARN gerencia os recursos.' },
    { id: 'wm-ce17', b: 'Cebraspe', tipo: 'CE', s: 'nos', d: 2, k: 'wm-c15', pg: 'c', q: 'O banco NoSQL de grafo guarda os dados em pares de chave e valor.', gab: 'E', x: ['em pares de chave e valor', 'como nós e ligações'], com: '<b>O correto seria:</b> chave-valor é <b>outro</b> tipo de NoSQL.' },
    { id: 'wm-ce18', b: 'Cebraspe', tipo: 'CE', s: 'nos', d: 2, k: 'wm-c18', q: 'Na consistência eventual, as cópias dos dados podem ficar diferentes por um tempo, mas tendem a se igualar.', gab: 'C', com: 'Troca-se a igualdade imediata por mais <b>disponibilidade</b>.' },
    { id: 'wm-fgv08', b: 'FGV', tipo: 'ME', s: 'min', d: 1, k: 'wm-c1', pg: 'i-iii', q: 'É exemplo de mineração de dados:',
      alt: ['imprimir a lista de clientes;', 'descobrir, em milhões de notas, um padrão até então desconhecido de fraude;', 'consultar o endereço de uma empresa;', 'somar as vendas do dia;', 'fazer cópia de segurança.'], gab: 1, com: 'O que marca a mineração é <b>descobrir</b> o que não se sabia.', ex: ['Isso é relatório.', '', 'Isso é consulta comum.', 'Isso é cálculo comum.', 'Isso é segurança.'] },
    { id: 'wm-fgv09', b: 'FGV', tipo: 'ME', s: 'min', d: 2, k: 'wm-c2', pg: 'xxxx-', q: 'Uma equipe já entendeu o negócio e os dados. Pelo CRISP-DM, a fase seguinte é:',
      alt: ['a implantação;', 'a avaliação;', 'o entendimento do negócio;', 'a modelagem;', 'a preparação dos dados.'], gab: 4, com: 'Depois dela vem a <b>modelagem</b>.', ex: ['Ela é a última.', 'Ela vem depois da modelagem.', 'Essa fase já foi feita.', 'Antes, os dados são preparados.', ''] },
    { id: 'wm-fgv10', b: 'FGV', tipo: 'ME', s: 'tar', d: 2, k: 'wm-c6', pg: 'ccx-x', q: 'Um mercado quer saber quais produtos são comprados na mesma cesta, para aproximá-los nas prateleiras. A tarefa é de:',
      alt: ['regressão;', 'classificação;', 'agrupamento de clientes;', 'associação;', 'normalização.'], gab: 3, com: 'Ela gera regras do tipo <b>"quem leva A leva B"</b>.', ex: ['Ela prevê um número.', 'Ela prevê uma classe.', 'O alvo são os produtos que saem juntos.', '', 'Ela é de banco de dados.'] },
    { id: 'wm-fgv11', b: 'FGV', tipo: 'ME', s: 'tar', d: 2, k: 'wm-c7', pg: '-xxxx', q: 'Uma base de empresas não traz nenhuma resposta conhecida. A equipe quer que o algoritmo ache grupos sozinho. O aprendizado é:',
      alt: ['não supervisionado;', 'por reforço;', 'supervisionado;', 'por regressão;', 'por classificação.'], gab: 0, com: 'Faltam <b>rótulos</b> nos exemplos.', ex: ['', 'Ele usa recompensa.', 'Ele exige respostas conhecidas.', 'Ela exige respostas conhecidas.', 'Ela exige respostas conhecidas.'] },
    { id: 'wm-fgv12', b: 'FGV', tipo: 'ME', s: 'tar', d: 2, k: 'wm-c8', pg: 'iii-i', q: 'Os abastecimentos de uma frota foram de 40, 42, 41, 39 e 400 litros. O outlier é o valor:',
      alt: ['39;', '40;', '42;', '400;', '41.'], gab: 3, com: 'Ele <b>foge muito</b> dos demais e merece verificação.', ex: ['Ele segue o padrão.', 'Ele segue o padrão.', 'Ele segue o padrão.', '', 'Ele segue o padrão.'] },
    { id: 'wm-fgv13', b: 'FGV', tipo: 'ME', s: 'big', d: 2, k: 'wm-c12', pg: 'cc-xx', q: 'Um fisco recebe milhares de notas por segundo e precisa tratá-las na hora. O V do Big Data mais ligado a essa rapidez é:',
      alt: ['veracidade;', 'variedade;', 'velocidade;', 'valor;', 'validade.'], gab: 2, com: 'Trata do <b>ritmo</b> em que os dados chegam e são tratados.', ex: ['Ela é a confiança nos dados.', 'Ela são os formatos.', '', 'Ele é a utilidade.', 'Ela não é um dos cinco.'] },
    { id: 'wm-fgv14', b: 'FGV', tipo: 'ME', s: 'big', d: 2, k: 'wm-c13', pg: 'i-iii', q: 'Quatro arquivos chegaram a um órgão. É semiestruturado:',
      alt: ['a foto de um caminhão;', 'o XML de uma nota fiscal;', 'a tabela de um banco relacional;', 'o áudio de uma ligação;', 'o vídeo de uma câmera.'], gab: 1, com: 'Ele tem <b>marcas</b> que organizam o conteúdo, sem ser tabela.', ex: ['Ela é não estruturada.', '', 'Ela é estruturada.', 'Ele é não estruturado.', 'Ele é não estruturado.'] },
    { id: 'wm-fgv15', b: 'FGV', tipo: 'ME', s: 'big', d: 2, k: 'wm-c14', pg: 'ccxx-', q: 'No Hadoop de um órgão, os arquivos são gravados e o processamento funciona, mas a distribuição de memória e processador entre as tarefas falha. O componente a verificar é:',
      alt: ['HDFS;', 'MapReduce;', 'OLAP;', 'JSON;', 'YARN.'], gab: 4, com: 'Ele <b>gerencia os recursos</b>.', ex: ['Ele guarda os arquivos.', 'Ele processa os dados.', 'Ele é tipo de análise.', 'Ele é formato de dados.', ''] },
    { id: 'wm-fgv16', b: 'FGV', tipo: 'ME', s: 'nos', d: 3, k: 'wm-c16', pg: '-xxxx', q: 'A ligação entre dois servidores de um banco distribuído caiu. O sistema tolera a partição e decidiu continuar respondendo a todos. Pelo teorema CAP, durante a falha ele pode perder:',
      alt: ['a consistência;', 'a tolerância a partição;', 'a disponibilidade;', 'todas as propriedades;', 'nenhuma propriedade.'], gab: 0, com: 'Os dois lados podem mostrar <b>dados diferentes</b>.', ex: ['', 'Ele tolera a falha.', 'Ele segue respondendo.', 'Duas foram mantidas.', 'Não se garantem as três.'] },
    { id: 'wm-fgv17', b: 'FGV', tipo: 'ME', s: 'nos', d: 1, k: 'wm-c17', pg: 'x-xxx', q: 'Para atender mais acessos, um portal passou de 4 para 12 servidores iguais, que dividem o trabalho. A escala foi:',
      alt: ['vertical;', 'horizontal;', 'conceitual;', 'transitiva;', 'atômica.'], gab: 1, com: 'Somaram-se <b>mais máquinas</b>.', ex: ['Ela troca por máquina mais forte.', '', 'Isso é modelo de dados.', 'Isso é dependência entre campos.', 'Isso é valor indivisível.'] },
    { id: 'wm-fcc09', b: 'FCC', tipo: 'ME', s: 'min', d: 1, k: 'wm-c3', pg: 'xxx-x', q: 'No CRISP-DM, verificar se o modelo atende aos objetivos do negócio é próprio da fase de',
      alt: ['preparação dos dados.', 'modelagem.', 'implantação.', 'avaliação.', 'entendimento dos dados.'], gab: 3, com: 'Ela vem <b>antes da implantação</b>.', ex: ['Ela limpa e organiza os dados.', 'Ela cria o modelo.', 'Ela coloca o modelo em uso.', '', 'Ela explora os dados.'] },
    { id: 'wm-fcc10', b: 'FCC', tipo: 'ME', s: 'tar', d: 1, k: 'wm-c4', pg: 'ccxx-', q: 'A tarefa que prevê um valor numérico, como o preço de um imóvel, é a',
      alt: ['classificação.', 'associação.', 'normalização.', 'sumarização.', 'regressão.'], gab: 4, com: 'A <b>classificação</b> prevê uma classe.', ex: ['Ela prevê uma classe.', 'Ela acha itens que ocorrem juntos.', 'Ela é de banco de dados.', 'Ela resume os dados.', ''] },
    { id: 'wm-fcc11', b: 'FCC', tipo: 'ME', s: 'tar', d: 1, k: 'wm-c7', pg: 'cc-xx', q: 'É tarefa não supervisionada',
      alt: ['a classificação.', 'a regressão.', 'o agrupamento.', 'a previsão com rótulos.', 'a detecção de spam com exemplos marcados.'], gab: 2, com: 'Ele forma grupos <b>sem resposta conhecida</b>.', ex: ['Ela usa rótulos.', 'Ela usa valores conhecidos.', '', 'Ela usa rótulos.', 'Ela usa exemplos marcados.'] },
    { id: 'wm-fcc12', b: 'FCC', tipo: 'ME', s: 'alg', d: 2, k: 'wm-c9', pg: '-ccxx', q: 'Em 400 compras, 100 têm A, 80 têm B e 20 têm A e B. O suporte da regra "quem leva A leva B" é de',
      alt: ['5%.', '25%.', '20%.', '45%.', '40%.'], gab: 0, com: '20 ÷ <b>400</b> = 5%.', ex: ['', 'Isso usa 100 ÷ 400, só com A.', 'Essa é a confiança: 20 ÷ 100.', 'Isso soma A e B.', 'Isso não vem dos dados.'] },
    { id: 'wm-fcc13', b: 'FCC', tipo: 'ME', s: 'alg', d: 2, k: 'wm-c10', pg: 'cc-xx', q: 'Em 400 compras, 100 têm A, 80 têm B e 20 têm A e B. A confiança da regra "quem leva A leva B" é de',
      alt: ['5%.', '25%.', '20%.', '45%.', '80%.'], gab: 2, com: '20 ÷ <b>100</b> = 20%.', ex: ['Esse é o suporte.', 'Isso usa 20 ÷ 80, a regra ao contrário.', '', 'Isso soma A e B.', 'Isso não vem dos dados.'] },
    { id: 'wm-fcc14', b: 'FCC', tipo: 'ME', s: 'alg', d: 1, k: 'wm-c11', pg: '-xxxx', q: 'O algoritmo K-means é usado para',
      alt: ['formar k grupos de dados parecidos.', 'achar regras de compra.', 'prever um valor em reais.', 'criptografar arquivos.', 'normalizar tabelas.'], gab: 0, com: 'Cada dado vai para o grupo de <b>centro</b> mais próximo.', ex: ['', 'Isso é associação.', 'Isso é regressão.', 'Isso é segurança.', 'Isso é banco de dados.'] },
    { id: 'wm-fcc15', b: 'FCC', tipo: 'ME', s: 'nos', d: 2, k: 'wm-c16', pg: 'xxxx-', q: 'As três propriedades do teorema CAP são',
      alt: ['volume, velocidade e variedade.', 'atomicidade, isolamento e durabilidade.', 'chave, valor e coluna.', 'suporte, confiança e lift.', 'consistência, disponibilidade e tolerância a partição.'], gab: 4, com: 'Elas não são garantidas <b>as três ao mesmo tempo</b>.', ex: ['Elas são do Big Data.', 'Elas são do ACID.', 'Elas lembram tipos de NoSQL.', 'Elas são de regras de associação.', ''] },
    { id: 'wm-fcc16', b: 'FCC', tipo: 'ME', s: 'nos', d: 1, k: 'wm-c17', pg: 'xxx-x', q: 'Aumentar a memória e o processador de um mesmo servidor é escala',
      alt: ['horizontal.', 'distribuída.', 'eventual.', 'vertical.', 'dimensional.'], gab: 3, com: 'A máquina fica <b>mais forte</b>.', ex: ['Ela acrescenta máquinas.', 'Ela usa várias máquinas.', 'Isso é tipo de consistência.', '', 'Isso é modelo de dados.'] },
    { id: 'wm-fcc17', b: 'FCC', tipo: 'ME', s: 'nos', d: 1, k: 'wm-c18', pg: 'x-xxx', q: 'Em bancos distribuídos, a consistência eventual significa que as cópias',
      alt: ['nunca ficam iguais.', 'ficam iguais depois de algum tempo.', 'são sempre iguais no mesmo instante.', 'são apagadas ao fim do dia.', 'ficam em um só servidor.'], gab: 1, com: 'Nesse intervalo, alguém pode ler um <b>dado antigo</b>.', ex: ['Elas acabam iguais.', '', 'Isso é consistência forte.', 'Elas são mantidas.', 'Elas ficam em vários.'] }
  ]
});
