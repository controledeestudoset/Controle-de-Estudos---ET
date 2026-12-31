/* Central de Estudos — Tecnologia da Informação › SQL. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'ti-sql', revisado: '2026-12-27',
  fontes: 'Comandos e cláusulas do SQL em resumo nosso, conferidos em material de estudo; tabelas, consultas e contas próprias',
  novo: 1,
  resumo: [
    { t: '🧱 Grupos de comandos', ini: 'SQL é a linguagem usada para conversar com o banco de dados: criar tabelas, gravar e consultar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Grupo</th><th>Serve para</th><th>Comandos</th></tr></thead><tbody><tr><td><b>DDL</b></td><td>A <b>estrutura</b></td><td>CREATE, ALTER, DROP, TRUNCATE</td></tr><tr><td><b>DML</b></td><td>Os <b>dados</b></td><td>INSERT, UPDATE, DELETE</td></tr><tr><td><b>DCL</b></td><td>As <b>permissões</b></td><td>GRANT, REVOKE</td></tr><tr><td><b>TCL</b></td><td>As <b>transações</b></td><td>COMMIT, ROLLBACK</td></tr></tbody></table></div>
      <h4>Três jeitos de apagar</h4>
      <div class="ce-cp"><div class="ce-az"><b>DELETE</b>Apaga <b>linhas</b>; aceita condição</div><div class="ce-am"><b>TRUNCATE</b>Apaga <b>todas as linhas</b>; a tabela continua</div><div class="ce-vm"><b>DROP</b>Apaga a <b>própria tabela</b></div></div>`,
      av: ['O <b>SELECT</b>: muitas questões o põem na <b>DML</b>. Outras usam a <b>DQL</b>. Veja o que o enunciado adota.', '<b>TRUNCATE</b> é <b>DDL</b>, embora apague dados.', '<b>GRANT</b> dá permissão: é DCL.'] },
    { t: '🔍 Consultar e filtrar', ini: 'a consulta diz três coisas: o que mostrar, de qual tabela e com qual filtro.', h: `
      <p><b>SELECT</b> colunas <b>FROM</b> tabela <b>WHERE</b> condição <b>ORDER BY</b> coluna.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Recurso</th><th>O que faz</th></tr></thead><tbody><tr><td><b>DISTINCT</b></td><td>Tira linhas <b>repetidas</b> do resultado</td></tr><tr><td><b>BETWEEN 5 AND 9</b></td><td>De 5 a 9, <b>com as pontas</b></td></tr><tr><td><b>IN (2, 4)</b></td><td>Igual a 2 <b>ou</b> a 4</td></tr><tr><td><b>LIKE</b></td><td>Compara com um <b>modelo de texto</b></td></tr><tr><td><b>ORDER BY</b></td><td>Ordena; o padrão é <b>crescente</b> (ASC)</td></tr></tbody></table></div>
      <h4>No LIKE</h4>
      <div class="ce-cp"><div class="ce-az"><b>%</b><b>Qualquer quantidade</b> de caracteres, até nenhum</div><div class="ce-am"><b>_</b><b>Um só</b> caractere</div></div>`,
      av: ['UPDATE ou DELETE <b>sem WHERE</b> atinge <b>todas</b> as linhas.', '<b>BETWEEN</b> inclui as duas pontas.', 'Sem indicar, o ORDER BY é <b>crescente</b> (ASC).'] },
    { t: '🧮 Contar, somar e agrupar', ini: 'às vezes não interessa cada linha, e sim o total. Por exemplo, quanto cada cidade vendeu.', h: `
      <p><b>Funções:</b> COUNT (conta), SUM (soma), AVG (média), MIN (menor) e MAX (maior).</p>
      <div class="ce-cp"><div class="ce-az"><b>COUNT(*)</b>Conta <b>todas as linhas</b></div><div class="ce-am"><b>COUNT(coluna)</b>Deixa de fora os valores <b>nulos</b></div></div>
      <p><b>GROUP BY:</b> forma os grupos. Sai <b>uma linha por grupo</b>.</p>
      <div class="ce-fx"><div class="ce-az"><b>WHERE</b><span>Filtra <b>linhas</b></span></div><div><b>GROUP BY</b><span>Agrupa</span></div><div class="ce-vd"><b>HAVING</b><span>Filtra <b>grupos</b></span></div></div>`,
      av: ['<b>WHERE</b> é antes de agrupar. <b>HAVING</b>, depois.', 'SUM e AVG também <b>ignoram</b> nulos.', 'Ordem de escrita: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.'] },
    { t: '🔗 Juntar tabelas', ini: 'os dados ficam em várias tabelas. A junção une as linhas que combinam, como cliente e pedido.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Junção</th><th>Traz</th></tr></thead><tbody><tr><td><b>INNER JOIN</b></td><td>Só o que <b>combina</b> nas duas</td></tr><tr><td><b>LEFT JOIN</b></td><td><b>Tudo da esquerda</b>, com ou sem par</td></tr><tr><td><b>RIGHT JOIN</b></td><td><b>Tudo da direita</b>, com ou sem par</td></tr><tr><td><b>FULL OUTER JOIN</b></td><td>Tudo <b>das duas</b></td></tr><tr><td><b>CROSS JOIN</b></td><td><b>Todas as combinações</b></td></tr></tbody></table></div>
      <div class="ce-cx ce-az"><b>🧮 2 clientes. Ana tem 3 pedidos; Beto, nenhum</b><ul><li>INNER traz <b>3</b> linhas</li><li>LEFT, a partir de clientes, traz <b>4</b></li></ul></div>
      <div class="ce-cx ce-az"><b>🧮 CROSS</b>4 linhas × 5 linhas = <b>20</b>.</div>`,
      av: ['Sem par, as colunas da outra tabela vêm com <b>NULL</b>.', 'A esquerda é a tabela escrita <b>antes</b> do JOIN.', 'Só o <b>INNER</b> joga fora quem não tem par.'] },
    { t: '🛡️ Nulo, restrições e visões', ini: 'nulo quer dizer “sem valor informado”. Não é zero nem texto vazio.', h: `
      <div class="ce-cx ce-vm"><b>Para achar nulos</b>Use <b>IS NULL</b>. Com <b>= NULL</b> não funciona, pois a comparação dá “desconhecido”.</div>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Restrição</th><th>Garante</th></tr></thead><tbody><tr><td><b>PRIMARY KEY</b></td><td>Valor único <b>e</b> não nulo</td></tr><tr><td><b>FOREIGN KEY</b></td><td>Ligação com outra tabela</td></tr><tr><td><b>UNIQUE</b></td><td>Valor sem repetição</td></tr><tr><td><b>NOT NULL</b></td><td>Preenchimento obrigatório</td></tr><tr><td><b>CHECK</b></td><td>Uma <b>condição</b>, como valor > 0</td></tr><tr><td><b>DEFAULT</b></td><td>Valor <b>padrão</b>, se nada for informado</td></tr></tbody></table></div>
      <div class="ce-cx"><b>Visão (VIEW)</b>Consulta <b>salva com nome</b>. Em regra, não guarda os dados: busca nas tabelas quando é usada.</div>`,
      av: ['<b>PRIMARY KEY</b> é único <b>e</b> não nulo. <b>UNIQUE</b> garante só a não repetição.', 'Nulo <b>não é</b> zero nem texto vazio.', 'Restrição de <b>condição</b> é CHECK. Valor padrão é DEFAULT.'] }
  ],
  bizus: ['DDL na estrutura; DML nos dados.', 'Sem WHERE, vai em todas.', 'WHERE filtra linha; HAVING filtra grupo.', 'LEFT guarda tudo da esquerda.', 'Nulo se procura com IS NULL.'],
  jogos: [
    { id: 'wo-j1', tipo: 'liga', t: 'De qual grupo é o comando?', op: ['DDL', 'DML', 'DCL'], itens: [
      { q: 'ALTER TABLE', r: 0, e: 'Muda a estrutura.' }, { q: 'UPDATE', r: 1, e: 'Muda os dados.' }, { q: 'GRANT', r: 2, e: 'Dá permissão.' }] },
    { id: 'wo-j2', tipo: 'liga', t: 'O filtro é BETWEEN 10 AND 20. Entra?', op: ['Entra', 'Não entra'], itens: [
      { q: 'Valor 20', r: 0, e: 'As pontas entram.' }, { q: 'Valor 21', r: 1, e: 'Passou da ponta.' }] },
    { id: 'wo-j3', tipo: 'liga', t: 'WHERE ou HAVING?', op: ['WHERE', 'HAVING'], itens: [
      { q: 'Só vendas do ano de 2026', r: 0, e: 'Filtra cada linha.' }, { q: 'Só cidades com soma acima de 1000', r: 1, e: 'Filtra o grupo já somado.' }] },
    { id: 'wo-j4', tipo: 'liga', t: 'Qual junção usar?', op: ['INNER JOIN', 'LEFT JOIN'], itens: [
      { q: 'Todos os clientes, mesmo sem pedido', r: 1, e: 'Mantém tudo da esquerda.' }, { q: 'Só clientes que têm pedido', r: 0, e: 'Traz só o que combina.' }] },
    { id: 'wo-j5', tipo: 'liga', t: 'Qual restrição usar?', op: ['CHECK', 'UNIQUE', 'DEFAULT'], itens: [
      { q: 'O preço deve ser maior que zero', r: 0, e: 'É uma condição.' }, { q: 'O e-mail não pode repetir', r: 1, e: 'Impede repetição.' }, { q: 'Sem informar, a situação será “ativo”', r: 2, e: 'É o valor padrão.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['gru', 'Grupos de comandos'], ['con', 'Consultar e filtrar'], ['agr', 'Contar, somar e agrupar'], ['jun', 'Juntar tabelas'], ['nul', 'Nulo, restrições e visões']],
  tec: [],
  cards: [
    { id: 'wo-c1', f: 'DDL × DML?', v: '• DDL: <b>estrutura</b><br>• DML: <b>dados</b>' },
    { id: 'wo-c2', f: 'Para que serve a DCL?', v: 'Dar e tirar <b>permissões</b><br>GRANT e REVOKE' },
    { id: 'wo-c3', f: 'DELETE, TRUNCATE e DROP?', v: '• DELETE: linhas, com condição<br>• TRUNCATE: todas as linhas<br>• DROP: a <b>tabela</b>' },
    { id: 'wo-c4', f: 'UPDATE sem WHERE?', v: 'Muda <b>todas</b> as linhas' },
    { id: 'wo-c5', f: 'BETWEEN inclui as pontas?', v: '<b>Sim</b>' },
    { id: 'wo-c6', f: 'No LIKE, % × _?', v: '• <b>%</b>: qualquer quantidade<br>• <b>_</b>: um caractere' },
    { id: 'wo-c7', f: 'O que faz o DISTINCT?', v: 'Tira linhas <b>repetidas</b>' },
    { id: 'wo-c8', f: 'COUNT(*) × COUNT(coluna)?', v: '• COUNT(*): todas as linhas<br>• COUNT(coluna): <b>sem os nulos</b>' },
    { id: 'wo-c9', f: 'WHERE × HAVING?', v: '• WHERE: <b>linhas</b><br>• HAVING: <b>grupos</b>' },
    { id: 'wo-c10', f: 'O que faz o GROUP BY?', v: '<b>Uma linha</b> por grupo' },
    { id: 'wo-c11', f: 'INNER × LEFT JOIN?', v: '• INNER: só o que combina<br>• LEFT: <b>tudo da esquerda</b>' },
    { id: 'wo-c12', f: 'CROSS JOIN: quantas linhas?', v: '<b>Multiplique</b> as linhas das tabelas' },
    { id: 'wo-c13', f: 'Como achar valores nulos?', v: '<b>IS NULL</b>' },
    { id: 'wo-c14', f: 'O que garante o CHECK?', v: 'Que o valor atende a uma <b>condição</b>' },
    { id: 'wo-c15', f: 'O que é uma VIEW?', v: 'Consulta <b>salva com nome</b>' },
    { id: 'wo-c16', f: 'COMMIT × ROLLBACK?', v: '• COMMIT: <b>confirma</b><br>• ROLLBACK: <b>desfaz</b>' },
    { id: 'wo-c17', f: 'UNIQUE × PRIMARY KEY?', v: 'As duas impedem repetição<br>A primária também <b>proíbe nulo</b>' },
    { id: 'wo-c18', f: 'ORDER BY sem mais nada?', v: 'Ordem <b>crescente</b>' }
  ],
  questoes: [
    { id: 'wo-ce01', b: 'Cebraspe', tipo: 'CE', s: 'gru', d: 2, k: 'wo-c1', q: 'Os comandos CREATE e ALTER pertencem à DDL, a linguagem de definição de dados.', gab: 'C', com: 'Eles mexem na <b>estrutura</b>, e não nas linhas gravadas.' },
    { id: 'wo-ce02', b: 'Cebraspe', tipo: 'CE', s: 'gru', d: 3, k: 'wo-c3', pg: 'c', q: 'O comando DROP TABLE apaga somente as linhas da tabela, que continua existindo.', gab: 'E', x: ['somente as linhas da tabela, que continua existindo', 'as linhas e a própria tabela'], com: '<b>O correto seria:</b> quem apaga todas as linhas e mantém a tabela é o <b>TRUNCATE</b>.' },
    { id: 'wo-ce03', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'wo-c4', pg: 'x', q: 'O comando UPDATE executado sem a cláusula WHERE altera apenas a primeira linha da tabela.', gab: 'E', x: ['apenas a primeira linha', 'todas as linhas'], com: '<b>O correto seria:</b> sem condição, <b>nenhuma linha</b> fica de fora.' },
    { id: 'wo-ce04', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'wo-c5', q: 'A condição BETWEEN 10 AND 20 inclui os valores 10 e 20.', gab: 'C', com: 'As duas <b>pontas</b> entram no resultado.' },
    { id: 'wo-ce05', b: 'Cebraspe', tipo: 'CE', s: 'agr', d: 3, k: 'wo-c9', pg: 'i', q: 'A cláusula HAVING filtra os dados antes do agrupamento.', gab: 'E', x: ['antes', 'depois'], com: '<b>O correto seria:</b> quem filtra antes do agrupamento é o <b>WHERE</b>.' },
    { id: 'wo-ce06', b: 'Cebraspe', tipo: 'CE', s: 'agr', d: 3, k: 'wo-c8', q: 'Se a coluna e-mail tiver valores nulos, COUNT(email) dará resultado menor do que COUNT(*).', gab: 'C', com: 'COUNT(email) <b>não conta</b> as linhas com e-mail nulo.' },
    { id: 'wo-ce07', b: 'Cebraspe', tipo: 'CE', s: 'jun', d: 3, k: 'wo-c11', q: 'Um LEFT JOIN de clientes com pedidos traz também os clientes que não fizeram pedido.', gab: 'C', com: 'Nesses clientes, as colunas do pedido vêm com <b>NULL</b>.' },
    { id: 'wo-ce08', b: 'Cebraspe', tipo: 'CE', s: 'nul', d: 3, k: 'wo-c13', pg: 'c', q: 'Para listar as linhas com telefone nulo, deve-se usar a condição telefone = NULL.', gab: 'E', x: ['telefone = NULL', 'telefone IS NULL'], com: '<b>O correto seria:</b> comparar algo com nulo, usando o sinal de igual, dá resultado <b>desconhecido</b>.' },
    { id: 'wo-ce09', b: 'Cebraspe', tipo: 'CE', s: 'nul', d: 2, k: 'wo-c15', q: 'Uma visão (VIEW) comum é uma consulta salva com nome, que busca os dados nas tabelas quando é usada.', gab: 'C', com: 'Por isso, ela mostra os dados <b>atuais</b> das tabelas.' },
    { id: 'wo-fgv01', b: 'FGV', tipo: 'ME', s: 'jun', d: 3, k: 'wo-c11', pg: 'kk-kk', q: 'A tabela Cliente tem 5 clientes. Três deles fizeram 2 pedidos cada um, e os outros dois não fizeram pedidos. Um LEFT JOIN de Cliente com Pedido, ligado pelo código do cliente, traz:',
      alt: ['5 linhas;', '6 linhas;', '8 linhas;', '10 linhas;', '30 linhas.'], gab: 2, com: '3 × 2 = 6 linhas com par, mais 2 sem par: <b>8</b>.', ex: ['Contou só os clientes.', 'Seria o resultado do INNER JOIN.', '', 'Contou 2 pedidos para cada um dos 5 clientes.', 'Multiplicou 5 clientes por 6 pedidos, como no CROSS JOIN.'] },
    { id: 'wo-fgv02', b: 'FGV', tipo: 'ME', s: 'agr', d: 3, k: 'wo-c9', pg: 'c-ccc', q: 'Uma tabela tem uma linha por venda, com cidade e valor. Um analista quer listar só as cidades cuja soma das vendas passou de 1000. A condição sobre a soma deve ficar na cláusula:',
      alt: ['WHERE;', 'HAVING;', 'GROUP BY;', 'ORDER BY;', 'FROM.'], gab: 1, com: 'O filtro é sobre o <b>grupo</b> já somado.', ex: ['Ela filtra linhas, antes do agrupamento.', '', 'Ela forma os grupos, mas não os filtra.', 'Ela só ordena.', 'Ela indica a tabela.'] },
    { id: 'wo-fgv03', b: 'FGV', tipo: 'ME', s: 'agr', d: 3, k: 'wo-c8', pg: 'kkkk-', q: 'Uma tabela tem 10 linhas. Na coluna nota, 3 linhas estão nulas, e as demais têm nota 6. O resultado de AVG(nota) é:',
      alt: ['4,2;', 'nulo;', '7;', '10;', '6.'], gab: 4, com: 'A média ignora os nulos: 42 ÷ 7 = <b>6</b>.', ex: ['Dividiu 42 por 10, contando os nulos.', 'Só daria nulo, se todas as notas fossem nulas.', 'É a quantidade de notas preenchidas.', 'É a quantidade de linhas.', ''] },
    { id: 'wo-fgv04', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'wo-c6', pg: 'cc-cc', q: 'Um servidor quer listar os códigos que começam com a letra A e têm exatamente três caracteres. Usando LIKE, o modelo correto é:',
      alt: ['A%;', '%A;', 'A__;', 'A_;', '_A_.'], gab: 2, com: 'Cada <b>_</b> vale por um caractere: A + dois.', ex: ['Aceita qualquer tamanho.', 'Procura os que terminam em A.', '', 'Só aceita dois caracteres.', 'Procura os que têm A no meio.'] },
    { id: 'wo-fgv05', b: 'FGV', tipo: 'ME', s: 'gru', d: 3, k: 'wo-c3', pg: '-cccc', q: 'Uma tabela de testes deve perder todas as linhas, mas sua estrutura precisa continuar pronta para receber novos dados. O comando da DDL que faz isso é:',
      alt: ['TRUNCATE TABLE;', 'DROP TABLE;', 'ALTER TABLE;', 'CREATE TABLE;', 'REVOKE.'], gab: 0, com: 'A tabela fica <b>vazia</b>, mas existe.', ex: ['', 'Apaga também a estrutura.', 'Muda a estrutura, sem apagar as linhas.', 'Cria uma tabela.', 'Tira uma permissão.'] },
    { id: 'wo-fgv06', b: 'FGV', tipo: 'ME', s: 'gru', d: 3, k: 'wo-c16', pg: 'ccc-c', q: 'Dentro de uma transação, um operador alterou valores errados e ainda não confirmou a operação. Para desfazer a alteração, ele deve usar:',
      alt: ['COMMIT;', 'GRANT;', 'DISTINCT;', 'ROLLBACK;', 'DROP.'], gab: 3, com: 'Ele volta ao estado <b>anterior</b> à transação.', ex: ['Confirma a alteração.', 'Dá uma permissão.', 'Tira repetidas do resultado de uma consulta.', '', 'Apaga um objeto do banco.'] },
    { id: 'wo-fgv07', b: 'FGV', tipo: 'ME', s: 'nul', d: 3, k: 'wo-c14', pg: 'c-ccc', q: 'Ao criar a tabela Produto, o analista quer que o próprio banco recuse preços menores ou iguais a zero. A restrição adequada é:',
      alt: ['DEFAULT;', 'CHECK;', 'FOREIGN KEY;', 'UNIQUE;', 'NOT NULL.'], gab: 1, com: 'Ela testa uma <b>condição</b> a cada gravação.', ex: ['Define um valor padrão.', '', 'Liga a outra tabela.', 'Impede valores repetidos.', 'Só obriga o preenchimento.'] },
    { id: 'wo-fcc01', b: 'FCC', tipo: 'ME', s: 'gru', d: 2, k: 'wo-c2', pg: 'cccc-', q: 'Para conceder a um usuário permissão de consultar uma tabela, usa-se o comando',
      alt: ['COMMIT.', 'SELECT.', 'INSERT.', 'ALTER.', 'GRANT.'], gab: 4, com: 'Para <b>retirar</b> a permissão, usa-se REVOKE.', ex: ['Confirma uma transação.', 'Consulta os dados.', 'Inclui linhas.', 'Muda a estrutura.', ''] },
    { id: 'wo-fcc02', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'wo-c7', pg: 'cc-cc', q: 'Para que o resultado de uma consulta não traga linhas repetidas, usa-se',
      alt: ['BETWEEN.', 'ORDER BY.', 'DISTINCT.', 'COUNT.', 'LIKE.'], gab: 2, com: 'Ele é escrito logo <b>depois do SELECT</b>.', ex: ['Filtra por intervalo.', 'Ordena o resultado.', '', 'Conta linhas ou valores.', 'Compara com um modelo de texto.'] },
    { id: 'wo-fcc03', b: 'FCC', tipo: 'ME', s: 'con', d: 1, k: 'wo-c18', pg: '-kkkk', q: 'Se nada mais for indicado, a cláusula ORDER BY apresenta os dados em ordem',
      alt: ['crescente.', 'aleatória.', 'de gravação.', 'de tamanho do texto.', 'decrescente.'], gab: 0, com: 'Para inverter, escreve-se <b>DESC</b>.', ex: ['', 'A cláusula existe para ordenar.', 'A cláusula usa os valores da coluna indicada.', 'A cláusula usa os valores da coluna indicada.', 'É preciso escrever DESC.'] },
    { id: 'wo-fcc04', b: 'FCC', tipo: 'ME', s: 'agr', d: 2, k: 'wo-c10', pg: 'ccc-c', q: 'A cláusula usada para formar grupos e obter um total por departamento é',
      alt: ['WHERE.', 'ORDER BY.', 'HAVING.', 'GROUP BY.', 'DISTINCT.'], gab: 3, com: 'Sai <b>uma linha</b> por departamento.', ex: ['Filtra linhas.', 'Ordena o resultado.', 'Filtra grupos já formados.', '', 'Tira linhas repetidas.'] },
    { id: 'wo-fcc05', b: 'FCC', tipo: 'ME', s: 'jun', d: 2, k: 'wo-c11', pg: 'c-ccc', q: 'A junção que traz somente as linhas com correspondência nas duas tabelas é',
      alt: ['LEFT JOIN.', 'INNER JOIN.', 'FULL OUTER JOIN.', 'RIGHT JOIN.', 'CROSS JOIN.'], gab: 1, com: 'Quem não tem par <b>fica de fora</b>.', ex: ['Traz também as da esquerda sem par.', '', 'Traz também as sem par das duas.', 'Traz também as da direita sem par.', 'Traz todas as combinações.'] },
    { id: 'wo-fcc06', b: 'FCC', tipo: 'ME', s: 'jun', d: 3, k: 'wo-c12', pg: 'kkk-k', q: 'Uma tabela tem 6 linhas, e outra tem 7. O CROSS JOIN entre elas resulta em',
      alt: ['6 linhas.', '7 linhas.', '13 linhas.', '42 linhas.', '49 linhas.'], gab: 3, com: '6 × 7 = <b>42</b> combinações.', ex: ['É só a primeira tabela.', 'É só a segunda tabela.', 'Somou, em vez de multiplicar.', '', 'Multiplicou 7 por 7.'] },
    { id: 'wo-fcc07', b: 'FCC', tipo: 'ME', s: 'nul', d: 3, k: 'wo-c17', pg: 'cccc-', q: 'Diferentemente da restrição UNIQUE, a PRIMARY KEY',
      alt: ['permite valores repetidos.', 'ordena o resultado das consultas.', 'só pode ser usada em coluna de texto.', 'apaga as linhas repetidas.', 'também impede valores nulos.'], gab: 4, com: 'Na tabela, só há <b>uma</b> chave primária.', ex: ['As duas impedem a repetição.', 'Quem ordena é o ORDER BY.', 'Não há essa limitação.', 'Ela recusa a gravação repetida.', ''] },
    { id: 'wo-fcc08', b: 'FCC', tipo: 'ME', s: 'gru', d: 2, k: 'wo-c1', pg: 'cc-cc', q: 'É comando da DML, a linguagem de manipulação de dados,',
      alt: ['DROP.', 'CREATE.', 'INSERT.', 'GRANT.', 'ALTER.'], gab: 2, com: 'Ele inclui <b>linhas</b> na tabela.', ex: ['É da DDL.', 'É da DDL.', '', 'É da DCL.', 'É da DDL.'] },
    { id: 'wo-ce10', b: 'Cebraspe', tipo: 'CE', s: 'gru', d: 1, k: 'wo-c2', q: 'O comando REVOKE retira permissões e pertence à DCL.', gab: 'C', com: 'Quem concede é o <b>GRANT</b>.' },
    { id: 'wo-ce11', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'wo-c6', pg: 'i', q: 'No operador LIKE, o símbolo % representa exatamente um caractere.', gab: 'E', x: ['exatamente um caractere', 'qualquer quantidade de caracteres'], com: '<b>O correto seria:</b> um caractere é o <b>sublinhado</b> ( _ ).' },
    { id: 'wo-ce12', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 1, k: 'wo-c7', q: 'SELECT DISTINCT cidade mostra cada cidade uma só vez.', gab: 'C', com: 'Ele tira as linhas <b>repetidas</b> do resultado.' },
    { id: 'wo-ce13', b: 'Cebraspe', tipo: 'CE', s: 'agr', d: 1, k: 'wo-c10', pg: 'c', q: 'O GROUP BY coloca as linhas do resultado em ordem crescente.', gab: 'E', x: ['coloca as linhas do resultado em ordem crescente', 'reúne as linhas em grupos, com uma linha por grupo'], com: '<b>O correto seria:</b> quem ordena é o <b>ORDER BY</b>.' },
    { id: 'wo-ce14', b: 'Cebraspe', tipo: 'CE', s: 'jun', d: 2, k: 'wo-c12', q: 'O CROSS JOIN de uma tabela de 3 linhas com outra de 5 linhas resulta em 15 linhas.', gab: 'C', com: 'Cada linha se combina com <b>todas</b> as da outra: 3 × 5.' },
    { id: 'wo-ce15', b: 'Cebraspe', tipo: 'CE', s: 'nul', d: 1, k: 'wo-c14', pg: 'c', q: 'A restrição CHECK impede que a coluna tenha valores repetidos.', gab: 'E', x: ['impede que a coluna tenha valores repetidos', 'exige que o valor atenda a uma condição'], com: '<b>O correto seria:</b> quem impede repetição é a <b>UNIQUE</b>.' },
    { id: 'wo-ce16', b: 'Cebraspe', tipo: 'CE', s: 'gru', d: 1, k: 'wo-c16', pg: 'i', q: 'O comando COMMIT desfaz as alterações da transação.', gab: 'E', x: ['desfaz', 'confirma'], com: '<b>O correto seria:</b> quem desfaz é o <b>ROLLBACK</b>.' },
    { id: 'wo-ce17', b: 'Cebraspe', tipo: 'CE', s: 'nul', d: 2, k: 'wo-c17', q: 'A chave primária impede valores repetidos e também valores nulos.', gab: 'C', com: 'A <b>UNIQUE</b>, sozinha, não proíbe o nulo.' },
    { id: 'wo-ce18', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 1, k: 'wo-c18', pg: 'i', q: 'Sem indicação de sentido, o ORDER BY ordena do maior para o menor.', gab: 'E', x: ['do maior para o menor', 'do menor para o maior'], com: '<b>O correto seria:</b> para inverter, usa-se <b>DESC</b>.' },
    { id: 'wo-fgv08', b: 'FGV', tipo: 'ME', s: 'gru', d: 2, k: 'wo-c1', pg: 'ii-ii', q: 'Um analista só pode usar comandos da DDL. Entre estas tarefas, ele pode:',
      alt: ['inserir um contribuinte;', 'mudar o endereço de um cliente;', 'criar uma tabela nova;', 'apagar uma venda;', 'conceder uma permissão.'], gab: 2, com: 'A DDL cuida da <b>estrutura</b>.', ex: ['Isso é da DML.', 'Isso é da DML.', '', 'Isso é da DML.', 'Isso é da DCL.'] },
    { id: 'wo-fgv09', b: 'FGV', tipo: 'ME', s: 'gru', d: 1, k: 'wo-c2', pg: 'ccxx-', q: 'Uma servidora mudou de setor e não deve mais consultar a tabela de salários. O comando para tirar essa permissão é:',
      alt: ['DROP;', 'DELETE;', 'ROLLBACK;', 'GRANT;', 'REVOKE.'], gab: 4, com: 'Ele é o contrário do <b>GRANT</b>.', ex: ['Ele apaga a tabela.', 'Ele apaga linhas.', 'Ele desfaz a transação.', 'Ele dá permissão.', ''] },
    { id: 'wo-fgv10', b: 'FGV', tipo: 'ME', s: 'gru', d: 2, k: 'wo-c4', pg: 'xx-xx', q: 'A tabela Produto tem 200 linhas. Um operador executou: UPDATE Produto SET preco = 10. O resultado é:',
      alt: ['erro, pois falta o WHERE;', 'só a primeira linha muda;', 'as 200 linhas ficam com preço 10;', 'só as linhas nulas mudam;', 'a tabela é apagada.'], gab: 2, com: 'Sem WHERE, a mudança vale para <b>todas</b>.', ex: ['O WHERE não é obrigatório.', 'Não há esse limite.', '', 'Não há esse filtro.', 'O UPDATE não apaga.'] },
    { id: 'wo-fgv11', b: 'FGV', tipo: 'ME', s: 'con', d: 2, k: 'wo-c5', pg: 'xxx-x', q: 'Uma coluna tem os valores 5, 10, 15, 20 e 25. A condição BETWEEN 10 AND 20 seleciona:',
      alt: ['só o 15;', '10 e 15;', '15 e 20;', '10, 15 e 20;', 'todos os valores.'], gab: 3, com: 'As <b>pontas</b> entram.', ex: ['As pontas também entram.', 'O 20 também entra.', 'O 10 também entra.', '', 'O 5 e o 25 ficam fora.'] },
    { id: 'wo-fgv12', b: 'FGV', tipo: 'ME', s: 'con', d: 2, k: 'wo-c7', pg: 'c-cxx', q: 'A tabela Venda tem 500 linhas, feitas em 12 cidades. Para listar só as 12 cidades, sem repetir, a consulta é:',
      alt: ['SELECT cidade FROM Venda;', 'SELECT DISTINCT cidade FROM Venda;', 'SELECT COUNT(cidade) FROM Venda;', 'SELECT * FROM Venda;', 'DELETE cidade FROM Venda.'], gab: 1, com: 'O DISTINCT <b>tira as repetições</b>.', ex: ['Ela traz 500 linhas.', '', 'Ela traz só um número.', 'Ela traz todas as linhas e colunas.', 'Esse comando apaga e está mal escrito.'] },
    { id: 'wo-fgv13', b: 'FGV', tipo: 'ME', s: 'agr', d: 2, k: 'wo-c10', pg: '-xxxx', q: 'A tabela Multa tem 90 linhas, de 3 setores. A consulta SELECT setor, SUM(valor) FROM Multa GROUP BY setor traz:',
      alt: ['3 linhas;', '1 linha;', '90 linhas;', '30 linhas;', '93 linhas.'], gab: 0, com: 'Sai <b>uma linha por grupo</b>.', ex: ['', 'Isso seria sem o GROUP BY.', 'Elas foram agrupadas.', 'O número de linhas é o de grupos.', 'As linhas não se somam aos grupos.'] },
    { id: 'wo-fgv14', b: 'FGV', tipo: 'ME', s: 'jun', d: 2, k: 'wo-c12', pg: '-xxxx', q: 'Por engano, um analista fez CROSS JOIN entre Cliente, com 100 linhas, e Pedido, com 50 linhas. O resultado tem:',
      alt: ['5.000 linhas;', '100 linhas;', '150 linhas;', '50 linhas;', '2 linhas.'], gab: 0, com: 'As linhas se <b>multiplicam</b>: 100 × 50.', ex: ['', 'Falta combinar com a outra tabela.', 'Isso soma as linhas.', 'Falta combinar com a outra tabela.', 'Isso é 100 ÷ 50.'] },
    { id: 'wo-fgv15', b: 'FGV', tipo: 'ME', s: 'nul', d: 2, k: 'wo-c13', pg: 'xx-xx', q: 'Para achar os contribuintes sem e-mail cadastrado, valor nulo, a condição correta é:',
      alt: ['email = NULL;', 'email = 0;', 'email IS NULL;', 'email LIKE NULL;', 'email <> NULL.'], gab: 2, com: 'O nulo não se compara com o sinal de <b>igual</b>.', ex: ['Essa comparação não dá verdadeiro.', 'Nulo não é zero.', '', 'O LIKE compara textos.', 'Essa comparação não dá verdadeiro.'] },
    { id: 'wo-fgv16', b: 'FGV', tipo: 'ME', s: 'nul', d: 2, k: 'wo-c15', pg: 'ccx-x', q: 'Todo dia, uma equipe escreve a mesma consulta longa. Ela quer salvá-la com um nome e usá-la como se fosse uma tabela. O recurso é:',
      alt: ['o índice;', 'o CHECK;', 'o TRUNCATE;', 'a VIEW;', 'o GRANT.'], gab: 3, com: 'A visão comum <b>não guarda cópia</b> dos dados.', ex: ['Ele acelera a busca.', 'Ele valida valores.', 'Ele apaga as linhas.', '', 'Ele dá permissão.'] },
    { id: 'wo-fgv17', b: 'FGV', tipo: 'ME', s: 'nul', d: 2, k: 'wo-c17', pg: 'xxxx-', q: 'A coluna e-mail não pode se repetir, mas pode ficar vazia, e a tabela já tem chave primária. A restrição adequada ao e-mail é:',
      alt: ['PRIMARY KEY;', 'CHECK;', 'FOREIGN KEY;', 'NOT NULL;', 'UNIQUE.'], gab: 4, com: 'Ela impede a repetição e <b>aceita nulo</b>.', ex: ['Ela proíbe nulo, e só há uma por tabela.', 'Ele verifica uma condição.', 'Ela aponta para outra tabela.', 'Ele obriga o preenchimento.', ''] },
    { id: 'wo-fgv18', b: 'FGV', tipo: 'ME', s: 'con', d: 2, k: 'wo-c18', pg: 'x-xxx', q: 'Uma coluna tem 30, 10 e 20. A consulta usa ORDER BY valor, sem mais nada. A ordem do resultado é:',
      alt: ['30, 20, 10;', '10, 20, 30;', '30, 10, 20;', '20, 10, 30;', 'aleatória.'], gab: 1, com: 'O padrão é <b>crescente</b> (ASC).', ex: ['Isso exige DESC.', '', 'Essa é a ordem de origem.', 'Ela não segue sentido algum.', 'A cláusula define a ordem.'] },
    { id: 'wo-fcc09', b: 'FCC', tipo: 'ME', s: 'gru', d: 1, k: 'wo-c3', pg: 'ccxx-', q: 'O comando que apaga a própria tabela, com estrutura e dados, é o',
      alt: ['DELETE.', 'TRUNCATE.', 'UPDATE.', 'REVOKE.', 'DROP.'], gab: 4, com: 'Os outros dois que apagam <b>mantêm a estrutura</b>.', ex: ['Ele apaga linhas.', 'Ele apaga todas as linhas e mantém a tabela.', 'Ele altera dados.', 'Ele tira permissões.', ''] },
    { id: 'wo-fcc10', b: 'FCC', tipo: 'ME', s: 'gru', d: 1, k: 'wo-c4', pg: 'xx-xx', q: 'O comando UPDATE sem a cláusula WHERE altera',
      alt: ['nenhuma linha.', 'só a primeira linha.', 'todas as linhas da tabela.', 'só a última linha.', 'a estrutura da tabela.'], gab: 2, com: 'O mesmo cuidado vale para o <b>DELETE</b>.', ex: ['Ele altera sem filtro.', 'Não há esse limite.', '', 'Não há esse limite.', 'Isso é do ALTER.'] },
    { id: 'wo-fcc11', b: 'FCC', tipo: 'ME', s: 'con', d: 1, k: 'wo-c5', pg: 'x-xxx', q: 'A condição "idade BETWEEN 18 AND 30" equivale a',
      alt: ['idade > 18 AND idade < 30.', 'idade >= 18 AND idade <= 30.', 'idade = 18 OR idade = 30.', 'idade < 18 OR idade > 30.', 'idade >= 18 AND idade < 30.'], gab: 1, com: 'O intervalo inclui as <b>duas pontas</b>.', ex: ['Isso exclui as pontas.', '', 'Isso pega só dois valores.', 'Isso é o contrário.', 'Isso exclui o 30.'] },
    { id: 'wo-fcc12', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'wo-c6', pg: 'xxx-x', q: 'Para listar os nomes que terminam em "SA", usa-se a condição',
      alt: ['nome LIKE “SA%”.', 'nome LIKE “_SA”.', 'nome = “%SA”.', 'nome LIKE “%SA”.', 'nome LIKE “SA_”.'], gab: 3, com: 'O % antes aceita <b>qualquer começo</b>.', ex: ['Isso acha os que começam com SA.', 'Isso exige só um caractere antes.', 'O sinal de igual não usa o %.', '', 'Isso acha SA mais um caractere.'] },
    { id: 'wo-fcc13', b: 'FCC', tipo: 'ME', s: 'agr', d: 2, k: 'wo-c8', pg: '-xxxx', q: 'Uma tabela tem 50 linhas, e a coluna fone está nula em 8 delas. COUNT(*) e COUNT(fone) resultam, respectivamente, em',
      alt: ['50 e 42.', '50 e 50.', '42 e 50.', '42 e 42.', '50 e 8.'], gab: 0, com: 'O COUNT da coluna <b>ignora os nulos</b>.', ex: ['', 'O segundo ignora os nulos.', 'A ordem está trocada.', 'O primeiro conta todas.', 'Oito são os nulos.'] },
    { id: 'wo-fcc14', b: 'FCC', tipo: 'ME', s: 'agr', d: 1, k: 'wo-c9', pg: '-ccxx', q: 'A cláusula que filtra grupos já formados é a',
      alt: ['HAVING.', 'ORDER BY.', 'WHERE.', 'FROM.', 'DISTINCT.'], gab: 0, com: 'Ela aceita funções como <b>SUM e COUNT</b>.', ex: ['', 'Ela ordena.', 'Ela filtra linhas antes do grupo.', 'Ela indica a tabela.', 'Ela tira repetições.'] },
    { id: 'wo-fcc15', b: 'FCC', tipo: 'ME', s: 'nul', d: 1, k: 'wo-c13', pg: 'xx-xx', q: 'Para selecionar as linhas em que a coluna data está preenchida, usa-se',
      alt: ['data = NULL.', 'data IS NULL.', 'data IS NOT NULL.', 'data <> 0.', 'data LIKE NULL.'], gab: 2, com: 'É a negação do <b>IS NULL</b>.', ex: ['Essa comparação não dá verdadeiro.', 'Isso acha as vazias.', '', 'Nulo não é zero.', 'O LIKE compara textos.'] },
    { id: 'wo-fcc16', b: 'FCC', tipo: 'ME', s: 'nul', d: 1, k: 'wo-c14', pg: 'ccx-x', q: 'A restrição que só aceita valores que atendam a uma condição é a',
      alt: ['UNIQUE.', 'DEFAULT.', 'PRIMARY KEY.', 'CHECK.', 'FOREIGN KEY.'], gab: 3, com: 'Exemplo: <b>CHECK (idade >= 18)</b>.', ex: ['Ela impede repetição.', 'Ela dá um valor padrão.', 'Ela identifica a linha.', '', 'Ela aponta para outra tabela.'] },
    { id: 'wo-fcc17', b: 'FCC', tipo: 'ME', s: 'nul', d: 1, k: 'wo-c15', pg: 'xxxx-', q: 'No SQL, a VIEW comum é',
      alt: ['uma cópia de segurança.', 'um tipo de usuário.', 'um comando que apaga dados.', 'uma chave estrangeira.', 'uma consulta salva com nome.'], gab: 4, com: 'Serve também para mostrar só <b>parte</b> dos dados.', ex: ['Ela não guarda cópia.', 'Ela não é usuário.', 'Ela não apaga nada.', 'Ela não é chave.', ''] },
    { id: 'wo-fcc18', b: 'FCC', tipo: 'ME', s: 'gru', d: 1, k: 'wo-c16', pg: 'c-cxx', q: 'O comando que confirma de modo definitivo as alterações de uma transação é o',
      alt: ['ROLLBACK.', 'COMMIT.', 'REVOKE.', 'SELECT.', 'ALTER.'], gab: 1, com: 'Depois dele, o ROLLBACK <b>não desfaz</b> mais.', ex: ['Ele desfaz.', '', 'Ele tira permissões.', 'Ele consulta.', 'Ele muda a estrutura.'] }
  ]
});
