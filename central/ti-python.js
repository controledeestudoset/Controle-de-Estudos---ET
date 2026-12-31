/* Central de Estudos — Tecnologia da Informação › Python e R. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'ti-python', revisado: '2026-12-27',
  fontes: 'Sintaxe e bibliotecas de Python e de R em resumo nosso, conferidas em material de estudo; códigos e contas próprios',
  novo: 1,
  resumo: [
    { t: '🐍 Python: o básico', ini: 'Python é uma linguagem para dar ordens ao computador, com escrita próxima da língua comum.', h: `
      <ul><li><b>Recuo (indentação):</b> é <b>obrigatório</b> e marca o que está dentro de cada bloco.</li><li><b>Tipagem dinâmica:</b> não se declara o tipo; ele vem do <b>valor</b>.</li><li><b>#</b> inicia comentário.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Operador</th><th>Faz</th><th>Exemplo</th></tr></thead><tbody><tr><td><b>/</b></td><td>Divisão</td><td>9 / 2 = 4.5</td></tr><tr><td><b>//</b></td><td>Divisão <b>arredondada para baixo</b></td><td>9 // 2 = 4</td></tr><tr><td><b>%</b></td><td><b>Resto</b></td><td>9 % 2 = 1</td></tr><tr><td><b>**</b></td><td><b>Potência</b></td><td>3 ** 2 = 9</td></tr></tbody></table></div>`,
      av: ['<b>=</b> guarda um valor. <b>==</b> compara.', 'Tipagem <b>forte</b>: somar texto com número, como <b>"2" + 3</b>, dá <b>erro</b>.', 'Dinâmica e forte <b>não se contradizem</b>: o Python é as duas.'] },
    { t: '🧺 Coleções', ini: 'para guardar vários valores juntos, há quatro tipos principais de coleção.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Coleção</th><th>Escreve-se</th><th>Dá para mudar?</th></tr></thead><tbody><tr><td><b>Lista</b></td><td>[1, 2, 2]</td><td><b>Sim</b></td></tr><tr><td><b>Tupla</b></td><td>(1, 2, 2)</td><td><b>Não</b></td></tr><tr><td><b>Conjunto</b> (set)</td><td>{1, 2}</td><td>Sim, e <b>não repete</b> valores</td></tr><tr><td><b>Dicionário</b></td><td>{"uf": "SP"}</td><td>Sim; guarda <b>chave e valor</b></td></tr></tbody></table></div>
      <div class="ce-cp"><div><b>len(x)</b>Dá a <b>quantidade</b> de itens</div><div><b>x.append(5)</b>Põe o 5 no <b>fim</b> da lista</div></div>`,
      av: ['<b>Tupla</b> não muda depois de criada.', '<b>Conjunto</b> não repete valores.', 'Lista usa <b>[ ]</b>, tupla usa <b>( )</b>, conjunto e dicionário usam <b>{ }</b>.'] },
    { t: '🔢 Posições, laços e funções', ini: 'em Python, a contagem das posições começa no zero, e não no um.', h: `
      <h4>Seja x = [10, 20, 30, 40]</h4>
      <div class="ce-cp"><div class="ce-az"><b>x[0]</b>10, o <b>primeiro</b></div><div class="ce-az"><b>x[-1]</b>40, o <b>último</b></div><div class="ce-am"><b>x[1:3]</b>[20, 30]: o <b>fim não entra</b></div><div class="ce-am"><b>range(4)</b>0, 1, 2, 3: o <b>4 não entra</b></div></div>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Palavra</th><th>Serve para</th></tr></thead><tbody><tr><td><b>if / elif / else</b></td><td>Escolher um caminho</td></tr><tr><td><b>for</b></td><td>Repetir para <b>cada item</b></td></tr><tr><td><b>while</b></td><td>Repetir <b>enquanto</b> a condição valer</td></tr><tr><td><b>break</b></td><td><b>Sair</b> do laço</td></tr><tr><td><b>continue</b></td><td><b>Pular</b> para a próxima volta</td></tr><tr><td><b>def</b></td><td>Criar uma <b>função</b></td></tr></tbody></table></div>`,
      av: ['A contagem começa no <b>0</b>.', 'Em x[1:3], entram as posições 1 e 2.', '<b>break</b> sai do laço. <b>continue</b> só pula para a próxima volta.'] },
    { t: '📚 Bibliotecas do Python', ini: 'biblioteca é um conjunto de ferramentas prontas. Basta importar e usar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Biblioteca</th><th>Para quê</th></tr></thead><tbody><tr><td><b>pandas</b></td><td>Tabelas de dados (<b>DataFrame</b>)</td></tr><tr><td><b>NumPy</b></td><td><b>Vetores e matrizes</b> de números</td></tr><tr><td><b>Matplotlib</b></td><td><b>Gráficos</b></td></tr><tr><td><b>scikit-learn</b></td><td><b>Aprendizado de máquina</b></td></tr><tr><td><b>TensorFlow</b></td><td><b>Redes neurais</b></td></tr></tbody></table></div>
      <h4>No pandas</h4>
      <div class="ce-cp"><div><b>read_csv() e to_csv()</b><b>Lê</b> e <b>grava</b> um arquivo CSV</div><div><b>head()</b>Mostra as <b>primeiras</b> linhas; o padrão são 5</div><div><b>groupby()</b><b>Agrupa</b></div></div>`,
      av: ['<b>DataFrame</b> tem linhas e colunas. <b>Series</b> é <b>uma só</b> coluna.', '<b>NumPy</b> é de vetores e matrizes. <b>pandas</b> é de tabelas.', '<b>Matplotlib</b> faz gráfico. <b>scikit-learn</b> faz aprendizado de máquina.'] },
    { t: '📈 Linguagem R', ini: 'R foi criada para estatística e gráficos. Algumas regras são o oposto das do Python.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Python</th><th>R</th></tr></thead><tbody><tr><td><b>Primeira posição</b></td><td>0</td><td><b>1</b></td></tr><tr><td><b>Guardar valor</b></td><td>x = 5</td><td>x <b>&lt;-</b> 5</td></tr><tr><td><b>Bloco</b></td><td>Recuo</td><td><b>Chaves</b> { }</td></tr></tbody></table></div>
      <div class="ce-cp"><div><b>c(4, 7, 9)</b>Cria um <b>vetor</b>, com valores do <b>mesmo tipo</b></div><div><b>data.frame</b>É a tabela; cada coluna pode ter um tipo</div><div><b>NA</b>Valor <b>ausente</b></div></div>
      <p><b>Pacotes:</b> <b>ggplot2</b> faz gráficos; <b>dplyr</b> trata dados.</p>`,
      av: ['No R, a contagem começa no <b>1</b>. No Python, no <b>0</b>.', '<b>mean(x, na.rm = TRUE)</b> calcula a média sem os ausentes. Sem isso, o resultado é <b>NA</b>.', 'No R, o bloco vai entre <b>chaves</b>, e não pelo recuo.'] }
  ],
  bizus: ['O recuo faz parte do código.', 'Tupla é trancada; lista é livre.', 'Começa no zero, e o fim não entra.', 'pandas para tabela; Matplotlib para gráfico.', 'No R, o primeiro é o 1.'],
  jogos: [
    { id: 'wf-j1', tipo: 'liga', t: 'Quanto dá em Python?', op: ['3', '1', '9'], itens: [
      { q: '10 // 3', r: 0, e: 'É a divisão arredondada para baixo.' }, { q: '10 % 3', r: 1, e: 'É o resto.' }, { q: '3 ** 2', r: 2, e: 'É a potência.' }] },
    { id: 'wf-j2', tipo: 'liga', t: 'Qual coleção usar?', op: ['Tupla', 'Conjunto', 'Dicionário'], itens: [
      { q: 'Valores que não podem mudar', r: 0, e: 'Tupla é imutável.' }, { q: 'Tirar os repetidos', r: 1, e: 'Conjunto não repete.' }, { q: 'Achar o nome pelo CPF', r: 2, e: 'O CPF é a chave.' }] },
    { id: 'wf-j3', tipo: 'liga', t: 'x = [7, 8, 9]. Quanto vale?', op: ['7', '8', '9'], itens: [
      { q: 'x[0]', r: 0, e: 'O zero é o primeiro.' }, { q: 'x[1]', r: 1, e: 'O um é o segundo.' }, { q: 'x[-1]', r: 2, e: 'O menos um é o último.' }] },
    { id: 'wf-j4', tipo: 'liga', t: 'Qual biblioteca?', op: ['pandas', 'Matplotlib', 'scikit-learn'], itens: [
      { q: 'Fazer um gráfico de linhas', r: 1, e: 'Ela desenha gráficos.' }, { q: 'Ler uma tabela de arquivo CSV', r: 0, e: 'Usa read_csv().' }, { q: 'Treinar um classificador', r: 2, e: 'É de aprendizado de máquina.' }] },
    { id: 'wf-j5', tipo: 'liga', t: 'É do Python ou do R?', op: ['Python', 'R'], itens: [
      { q: 'A primeira posição é a 1', r: 1, e: 'No Python, é a 0.' }, { q: 'O bloco é marcado pelo recuo', r: 0, e: 'No R, usam-se chaves.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['bas', 'Python: o básico'], ['col', 'Coleções'], ['pos', 'Posições, laços e funções'], ['bib', 'Bibliotecas do Python'], ['r', 'Linguagem R']],
  tec: [],
  cards: [
    { id: 'wf-c1', f: 'O que marca o bloco em Python?', v: 'O <b>recuo</b> (indentação)' },
    { id: 'wf-c2', f: 'Como é a tipagem do Python?', v: '<b>Dinâmica</b> e <b>forte</b>' },
    { id: 'wf-c3', f: 'O que fazem //, % e **?', v: '• //: divisão para baixo<br>• %: <b>resto</b><br>• **: <b>potência</b>' },
    { id: 'wf-c4', f: 'Lista × tupla?', v: '• Lista: dá para mudar<br>• Tupla: <b>não muda</b>' },
    { id: 'wf-c5', f: 'O que é dicionário?', v: 'Pares de <b>chave e valor</b>' },
    { id: 'wf-c6', f: 'O que o conjunto (set) não aceita?', v: 'Valores <b>repetidos</b>' },
    { id: 'wf-c7', f: 'Qual é a primeira posição em Python?', v: 'A <b>zero</b>' },
    { id: 'wf-c8', f: 'x[1:3] pega quais posições?', v: 'A 1 e a 2<br>O <b>fim não entra</b>' },
    { id: 'wf-c9', f: 'range(4) gera o quê?', v: '0, 1, 2, <b>3</b>' },
    { id: 'wf-c10', f: 'break × continue?', v: '• break: <b>sai</b> do laço<br>• continue: <b>pula</b> a volta' },
    { id: 'wf-c11', f: 'Para que serve o pandas?', v: '<b>Tabelas</b> de dados (DataFrame)' },
    { id: 'wf-c12', f: 'NumPy, Matplotlib e scikit-learn?', v: '• NumPy: vetores e matrizes<br>• Matplotlib: gráficos<br>• scikit-learn: aprendizado' },
    { id: 'wf-c13', f: 'O que faz o read_csv()?', v: '<b>Lê</b> o CSV e cria um DataFrame' },
    { id: 'wf-c14', f: 'Qual é a primeira posição no R?', v: 'A <b>um</b>' },
    { id: 'wf-c15', f: 'O que faz c() no R?', v: 'Cria um <b>vetor</b>' },
    { id: 'wf-c16', f: 'O que é NA no R?', v: 'Valor <b>ausente</b>' },
    { id: 'wf-c17', f: 'Para que serve o ggplot2?', v: 'Fazer <b>gráficos</b> no R' }
  ],
  questoes: [
    { id: 'wf-ce01', b: 'Cebraspe', tipo: 'CE', s: 'bas', d: 2, k: 'wf-c1', q: 'Em Python, o recuo das linhas é obrigatório para indicar os comandos que pertencem a um bloco.', gab: 'C', com: 'Recuo errado gera <b>erro</b> ou muda o sentido do código.' },
    { id: 'wf-ce02', b: 'Cebraspe', tipo: 'CE', s: 'bas', d: 3, k: 'wf-c2', pg: 'x', q: 'Em Python, é obrigatório declarar o tipo da variável antes de usá-la.', gab: 'E', x: ['obrigatório', 'desnecessário'], com: '<b>O correto seria:</b> a tipagem é <b>dinâmica</b>: o tipo vem do valor guardado.' },
    { id: 'wf-ce03', b: 'Cebraspe', tipo: 'CE', s: 'col', d: 2, k: 'wf-c4', pg: 'i', q: 'Em Python, a tupla é uma coleção mutável.', gab: 'E', x: ['mutável', 'imutável'], com: '<b>O correto seria:</b> a coleção que aceita mudança é a <b>lista</b>.' },
    { id: 'wf-ce04', b: 'Cebraspe', tipo: 'CE', s: 'col', d: 3, k: 'wf-c6', q: 'Em Python, converter a lista [3, 3, 5] em conjunto (set) resulta em uma coleção com dois elementos.', gab: 'C', com: 'O conjunto guarda o 3 <b>uma só vez</b>.' },
    { id: 'wf-ce05', b: 'Cebraspe', tipo: 'CE', s: 'pos', d: 3, k: 'wf-c9', pg: 'k', q: 'Em Python, range(5) gera os números de 1 a 5.', gab: 'E', x: ['1 a 5', '0 a 4'], com: '<b>O correto seria:</b> a contagem começa no zero, e o número final <b>não entra</b>.' },
    { id: 'wf-ce06', b: 'Cebraspe', tipo: 'CE', s: 'pos', d: 2, k: 'wf-c10', q: 'Em Python, o comando break encerra o laço em que está.', gab: 'C', com: 'Já o continue só <b>pula</b> para a próxima volta.' },
    { id: 'wf-ce07', b: 'Cebraspe', tipo: 'CE', s: 'bib', d: 2, k: 'wf-c11', q: 'A biblioteca pandas trabalha com o DataFrame, estrutura organizada em linhas e colunas.', gab: 'C', com: 'Ela lembra uma <b>planilha</b>.' },
    { id: 'wf-ce08', b: 'Cebraspe', tipo: 'CE', s: 'r', d: 3, k: 'wf-c14', pg: 'c', q: 'Na linguagem R, o primeiro elemento de um vetor ocupa a posição zero.', gab: 'E', x: ['zero', 'um'], com: '<b>O correto seria:</b> a contagem a partir do zero é do <b>Python</b>.' },
    { id: 'wf-ce09', b: 'Cebraspe', tipo: 'CE', s: 'r', d: 3, k: 'wf-c16', q: 'Na linguagem R, a função mean aplicada a um vetor com valor NA resulta em NA, salvo se for pedido que os ausentes sejam ignorados.', gab: 'C', com: 'O pedido é feito com <b>na.rm = TRUE</b>.' },
    { id: 'wf-fgv01', b: 'FGV', tipo: 'ME', s: 'pos', d: 3, k: 'wf-c8', pg: '-cccc', q: 'Em Python, x = [5, 10, 15, 20, 25]. A expressão x[1:4] resulta em:',
      alt: ['[10, 15, 20];', '[5, 10, 15, 20];', '[10, 15];', '[5, 10, 15];', '[10, 15, 20, 25].'], gab: 0, com: 'Entram as posições <b>1, 2 e 3</b>.', ex: ['', 'São as posições de 0 a 3.', 'Faltou a posição 3.', 'São as posições 0, 1 e 2.', 'Incluiu a posição 4, que não entra.'] },
    { id: 'wf-fgv02', b: 'FGV', tipo: 'ME', s: 'bas', d: 3, k: 'wf-c3', pg: 'k-kkk', q: 'Em Python, o resultado da expressão 17 // 5 + 17 % 5 é:',
      alt: ['3;', '5;', '6;', '5.4;', '6.8.'], gab: 1, com: '17 // 5 = 3 e 17 % 5 = 2. Soma: <b>5</b>.', ex: ['É só o valor de 17 // 5.', '', 'Multiplicou 3 por 2.', 'Somou 3.4 e 2, usando a divisão comum.', 'Somou 3.4 duas vezes.'] },
    { id: 'wf-fgv03', b: 'FGV', tipo: 'ME', s: 'pos', d: 3, k: 'wf-c9', pg: 'kk-kk', q: 'Em Python, a variável total começa em 0. O laço for i in range(1, 5) soma i a total em cada volta. Ao final, total vale:',
      alt: ['4;', '6;', '10;', '15;', '20.'], gab: 2, com: 'Entram 1, 2, 3 e 4: soma <b>10</b>.', ex: ['É o número de voltas.', 'Parou no 3.', '', 'Incluiu o 5, que não entra.', 'Multiplicou 4 por 5.'] },
    { id: 'wf-fgv04', b: 'FGV', tipo: 'ME', s: 'col', d: 3, k: 'wf-c5', pg: 'ccc-c', q: 'Um programa em Python precisa guardar o nome de cada contribuinte e achá-lo rapidamente pelo CPF. A estrutura mais adequada é:',
      alt: ['a string;', 'o conjunto;', 'a tupla;', 'o dicionário;', 'o número inteiro.'], gab: 3, com: 'O CPF é a <b>chave</b>, e o nome é o valor.', ex: ['Ela guarda um texto.', 'Ele não liga um valor a outro.', 'Ela não busca por chave.', '', 'Ele guarda um só valor.'] },
    { id: 'wf-fgv05', b: 'FGV', tipo: 'ME', s: 'bib', d: 3, k: 'wf-c13', pg: 'c-ccc', q: 'Uma analista recebeu a base de arrecadação em um arquivo CSV e quer carregá-la em um DataFrame do pandas. A função usada para isso é:',
      alt: ['to_csv()', 'read_csv()', 'groupby()', 'append()', 'head()'], gab: 1, com: 'Ela <b>lê</b> o arquivo e monta a tabela.', ex: ['Ela grava o CSV.', '', 'Ela agrupa os dados.', 'Ela acrescenta item a uma lista.', 'Ela mostra as primeiras linhas.'] },
    { id: 'wf-fgv06', b: 'FGV', tipo: 'ME', s: 'bib', d: 3, k: 'wf-c12', pg: 'cccc-', q: 'Um projeto em Python precisa treinar um modelo que classifique empresas por risco. A biblioteca voltada a essa tarefa é:',
      alt: ['a Matplotlib;', 'a ggplot2;', 'a math;', 'a dplyr;', 'a scikit-learn.'], gab: 4, com: 'Ela reúne algoritmos de <b>aprendizado de máquina</b>.', ex: ['Ela faz gráficos.', 'Ela é do R e faz gráficos.', 'Ela oferece funções matemáticas.', 'Ela é do R e trata dados.', ''] },
    { id: 'wf-fgv07', b: 'FGV', tipo: 'ME', s: 'r', d: 3, k: 'wf-c15', pg: 'cc-cc', q: 'Em R, o vetor v foi criado com c(8, 6, 4, 2). O valor de v[2] é:',
      alt: ['2;', '4;', '6;', '8;', '14.'], gab: 2, com: 'No R, a contagem começa no <b>um</b>.', ex: ['Leu o próprio número da posição, e não o conteúdo.', 'Contou a partir do zero, como no Python.', '', 'É o valor de v[1].', 'Somou os dois primeiros.'] },
    { id: 'wf-fcc01', b: 'FCC', tipo: 'ME', s: 'bas', d: 2, k: 'wf-c3', pg: 'cc-cc', q: 'Em Python, o operador usado para potência é',
      alt: ['//.', '%.', '**.', '==.', '+.'], gab: 2, com: 'Exemplo: 2 ** 3 = <b>8</b>.', ex: ['Faz a divisão arredondada para baixo.', 'Dá o resto.', '', 'Compara valores.', 'Soma.'] },
    { id: 'wf-fcc02', b: 'FCC', tipo: 'ME', s: 'pos', d: 2, k: 'wf-c7', pg: '-cccc', q: 'Em Python, o primeiro elemento da lista x é obtido com',
      alt: ['x[0].', 'x[1].', 'x[-1].', 'x(0)', 'x[2].'], gab: 0, com: 'O <b>zero</b> é a primeira posição.', ex: ['', 'É o segundo elemento.', 'É o último elemento.', 'Lista não usa parênteses para a posição.', 'É o terceiro elemento.'] },
    { id: 'wf-fcc03', b: 'FCC', tipo: 'ME', s: 'col', d: 2, k: 'wf-c4', pg: 'ccc-c', q: 'Em Python, a coleção que não pode ser alterada depois de criada é',
      alt: ['a lista.', 'o dicionário.', 'o conjunto (set)', 'a tupla.', 'o DataFrame.'], gab: 3, com: 'Ela costuma ser escrita entre <b>parênteses</b>.', ex: ['Ela aceita mudança.', 'Ele aceita mudança.', 'Ele aceita inclusão e retirada.', '', 'Ele aceita mudança.'] },
    { id: 'wf-fcc04', b: 'FCC', tipo: 'ME', s: 'bib', d: 2, k: 'wf-c12', pg: 'c-ccc', q: 'A biblioteca do Python usada principalmente para fazer gráficos é a',
      alt: ['NumPy.', 'Matplotlib.', 'pandas.', 'scikit-learn.', 'TensorFlow.'], gab: 1, com: 'Ela faz gráficos de <b>linhas</b>, barras e pontos.', ex: ['Ela trata vetores e matrizes.', '', 'Seu foco são as tabelas de dados.', 'Ela é de aprendizado de máquina.', 'Ela é de redes neurais.'] },
    { id: 'wf-fcc05', b: 'FCC', tipo: 'ME', s: 'r', d: 2, k: 'wf-c17', pg: 'cccc-', q: 'O pacote da linguagem R usado para fazer gráficos é o',
      alt: ['pandas.', 'NumPy.', 'dplyr.', 'scikit-learn.', 'ggplot2.'], gab: 4, com: 'Ele monta o gráfico em <b>camadas</b>.', ex: ['Ele é do Python e trata tabelas.', 'Ele é do Python e trata vetores.', 'Ele é do R, mas trata dados.', 'Ele é do Python e treina modelos.', ''] },
    { id: 'wf-fcc06', b: 'FCC', tipo: 'ME', s: 'pos', d: 1, k: 'wf-c10', pg: 'cc-cc', q: 'Em Python, a palavra que encerra o laço imediatamente é',
      alt: ['continue.', 'def.', 'break.', 'if.', 'import.'], gab: 2, com: 'O programa segue <b>depois</b> do laço.', ex: ['Pula para a próxima volta.', 'Cria uma função.', '', 'Testa uma condição.', 'Traz uma biblioteca.'] },
    { id: 'wf-fcc07', b: 'FCC', tipo: 'ME', s: 'bas', d: 3, k: 'wf-c2', pg: '-cccc', q: 'Em Python, a expressão "5" + 2 resulta em',
      alt: ['erro.', '7.', '52.', '5.', '10.'], gab: 0, com: 'A tipagem é <b>forte</b>: texto e número não se somam.', ex: ['', 'O texto não vira número sozinho.', 'O número não vira texto sozinho.', 'O 2 não é ignorado.', 'O sinal não é de multiplicação.'] },
    { id: 'wf-fcc08', b: 'FCC', tipo: 'ME', s: 'r', d: 3, k: 'wf-c16', pg: 'ccc-c', q: 'Na linguagem R, o valor ausente é representado por',
      alt: ['c()', '0.', 'TRUE.', 'NA.', 'break.'], gab: 3, com: 'Vem de “not <b>available</b>”, não disponível.', ex: ['Cria um vetor.', 'O zero é um valor.', 'Indica verdadeiro.', '', 'Encerra um laço.'] },
    { id: 'wf-ce10', b: 'Cebraspe', tipo: 'CE', s: 'bas', d: 1, k: 'wf-c3', q: 'Em Python, a expressão 14 % 4 resulta em 2.', gab: 'C', com: 'O operador % dá o <b>resto</b>: 14 = 3 × 4 + 2.' },
    { id: 'wf-ce11', b: 'Cebraspe', tipo: 'CE', s: 'col', d: 1, k: 'wf-c5', pg: 'c', q: 'Em Python, o dicionário guarda apenas uma sequência de valores, sem chaves.', gab: 'E', x: ['apenas uma sequência de valores, sem chaves', 'pares de chave e valor'], com: '<b>O correto seria:</b> o valor é achado pela <b>chave</b>.' },
    { id: 'wf-ce12', b: 'Cebraspe', tipo: 'CE', s: 'pos', d: 1, k: 'wf-c7', pg: 'c', q: 'Em Python, x[1] devolve o primeiro elemento da lista x.', gab: 'E', x: ['primeiro', 'segundo'], com: '<b>O correto seria:</b> o primeiro é <b>x[0]</b>.' },
    { id: 'wf-ce13', b: 'Cebraspe', tipo: 'CE', s: 'pos', d: 1, k: 'wf-c8', q: 'Em Python, o fatiamento x[0:2] traz os elementos das posições 0 e 1.', gab: 'C', com: 'A posição do <b>fim</b> não entra.' },
    { id: 'wf-ce14', b: 'Cebraspe', tipo: 'CE', s: 'bib', d: 1, k: 'wf-c12', pg: 'i', q: 'No Python, o NumPy é a biblioteca de gráficos, e o Matplotlib é a de vetores e matrizes.', gab: 'E', x: ['o NumPy é a biblioteca de gráficos, e o Matplotlib é a de vetores e matrizes', 'o NumPy é a biblioteca de vetores e matrizes, e o Matplotlib é a de gráficos'], com: '<b>O correto seria:</b> as funções foram <b>trocadas</b>.' },
    { id: 'wf-ce15', b: 'Cebraspe', tipo: 'CE', s: 'bib', d: 1, k: 'wf-c13', q: 'No pandas, a função read_csv lê um arquivo CSV e devolve um DataFrame.', gab: 'C', com: 'CSV é texto com valores <b>separados</b>, em geral por vírgula.' },
    { id: 'wf-ce16', b: 'Cebraspe', tipo: 'CE', s: 'r', d: 1, k: 'wf-c15', q: 'Na linguagem R, a função c() reúne valores em um vetor.', gab: 'C', com: 'Exemplo: <b>c(2, 4, 6)</b>.' },
    { id: 'wf-ce17', b: 'Cebraspe', tipo: 'CE', s: 'r', d: 1, k: 'wf-c17', pg: 'c', q: 'Na linguagem R, o pacote ggplot2 é usado para ler arquivos CSV.', gab: 'E', x: ['ler arquivos CSV', 'fazer gráficos'], com: '<b>O correto seria:</b> o <b>ggplot2</b> monta o gráfico em camadas.' },
    { id: 'wf-fgv08', b: 'FGV', tipo: 'ME', s: 'bas', d: 1, k: 'wf-c1', pg: 'xx-xx', q: 'Em Python, um servidor escreveu "if x > 5:" e, na linha de baixo, sem recuo, o comando print(x). Ao rodar:',
      alt: ['o programa imprime x normalmente;', 'o programa ignora o if;', 'ocorre erro, pois falta o recuo do bloco;', 'o Python põe o recuo sozinho;', 'o programa pede chaves { }.'], gab: 2, com: 'O <b>recuo</b> marca o bloco.', ex: ['O código nem chega a rodar.', 'O if não é ignorado.', '', 'O recuo cabe a quem escreve.', 'O Python não usa chaves para blocos.'] },
    { id: 'wf-fgv09', b: 'FGV', tipo: 'ME', s: 'bas', d: 2, k: 'wf-c2', pg: '-xxxx', q: 'Em Python, a variável v recebeu 10 e, depois, recebeu "dez". Não houve erro. Isso é possível porque a tipagem é:',
      alt: ['dinâmica;', 'estática;', 'fraca;', 'inexistente;', 'manual.'], gab: 0, com: 'O tipo vem do <b>valor</b> guardado na hora.', ex: ['', 'Nela, o tipo seria fixo.', 'Ela é forte.', 'Os valores têm tipo.', 'O tipo não é declarado à mão.'] },
    { id: 'wf-fgv10', b: 'FGV', tipo: 'ME', s: 'col', d: 2, k: 'wf-c4', pg: 'x-xxx', q: 'Em Python, um programa precisa de uma coleção à qual serão acrescentados e retirados itens, em ordem. A escolha adequada é:',
      alt: ['a tupla;', 'a lista;', 'o número inteiro;', 'o texto;', 'o valor lógico.'], gab: 1, com: 'A lista <b>pode ser alterada</b>.', ex: ['Ela não pode ser alterada.', '', 'Ele não é coleção.', 'Ele não pode ser alterado.', 'Ele não é coleção.'] },
    { id: 'wf-fgv11', b: 'FGV', tipo: 'ME', s: 'col', d: 2, k: 'wf-c6', pg: 'xxxx-', q: 'Em Python, a lista de cidades é ["Natal", "Recife", "Natal", "Belém"]. O valor de len(set(cidades)) é:',
      alt: ['4;', '2;', '0;', '1;', '3.'], gab: 4, com: 'O conjunto tira a <b>repetição</b> de Natal.', ex: ['Isso conta a repetida.', 'Há três nomes diferentes.', 'O conjunto não fica vazio.', 'Há três nomes diferentes.', ''] },
    { id: 'wf-fgv12', b: 'FGV', tipo: 'ME', s: 'pos', d: 2, k: 'wf-c7', pg: 'xxx-x', q: 'Em Python, x = ["jan", "fev", "mar"]. O comando que mostra "mar" é:',
      alt: ['print(x[1]);', 'print(x[3]);', 'print(x[0]);', 'print(x[2]);', 'print(x(3)).'], gab: 3, com: 'A contagem começa em <b>zero</b>.', ex: ['Ele mostra "fev".', 'Essa posição não existe.', 'Ele mostra "jan".', '', 'A posição usa colchetes.'] },
    { id: 'wf-fgv13', b: 'FGV', tipo: 'ME', s: 'pos', d: 2, k: 'wf-c10', pg: 'xx-xx', q: 'Em Python, um laço percorre 1, 2, 3 e 4 e imprime cada número. Quando o número é 3, executa continue antes de imprimir. A saída é:',
      alt: ['1, 2;', '1, 2, 3, 4;', '1, 2, 4;', '3;', '4.'], gab: 2, com: 'O continue <b>pula a volta</b> e segue o laço.', ex: ['Isso ocorreria com break.', 'O 3 foi pulado.', '', 'O 3 é o único que não sai.', 'O 1 e o 2 também saem.'] },
    { id: 'wf-fgv14', b: 'FGV', tipo: 'ME', s: 'bib', d: 1, k: 'wf-c11', pg: 'ccx-x', q: 'Uma analista quer filtrar linhas e somar colunas de uma tabela de notas fiscais em Python. A biblioteca mais indicada é:',
      alt: ['Matplotlib;', 'ggplot2;', 'scikit-learn;', 'pandas;', 'math.'], gab: 3, com: 'Ela trabalha com o <b>DataFrame</b>.', ex: ['Ela faz gráficos.', 'Ele é da linguagem R.', 'Ela treina modelos.', '', 'Ela traz funções matemáticas.'] },
    { id: 'wf-fgv15', b: 'FGV', tipo: 'ME', s: 'r', d: 2, k: 'wf-c14', pg: '-xxxx', q: 'Em R, v foi criado com c(10, 20, 30). Em Python, x é a lista [10, 20, 30]. Os valores de v[1] e de x[1] são, nessa ordem:',
      alt: ['10 e 20;', '20 e 20;', '10 e 10;', '20 e 10;', '30 e 20.'], gab: 0, com: 'O R conta a partir de <b>1</b>; o Python, de <b>0</b>.', ex: ['', 'No R, a posição 1 é a primeira.', 'No Python, a posição 1 é a segunda.', 'A ordem está trocada.', 'No R, o 30 é v[3].'] },
    { id: 'wf-fgv16', b: 'FGV', tipo: 'ME', s: 'r', d: 1, k: 'wf-c16', pg: 'x-xxx', q: 'Em uma base aberta no R, a renda de um morador aparece como NA. Isso indica que:',
      alt: ['a renda é zero;', 'o valor está ausente;', 'a renda é negativa;', 'a pessoa não existe;', 'a renda é a média.'], gab: 1, com: 'NA é diferente de <b>zero</b>.', ex: ['Zero é um valor conhecido.', '', 'Ele não indica sinal.', 'Falta só o dado.', 'Ele não é cálculo.'] },
    { id: 'wf-fgv17', b: 'FGV', tipo: 'ME', s: 'r', d: 1, k: 'wf-c17', pg: 'xxxx-', q: 'Um estatístico usa a linguagem R e quer fazer um gráfico de linhas da arrecadação. O pacote próprio para isso é:',
      alt: ['pandas;', 'NumPy;', 'read_csv;', 'Matplotlib;', 'ggplot2.'], gab: 4, com: 'Ele é do <b>R</b>.', ex: ['Ele é do Python e trata de tabelas.', 'Ele é do Python e trata de vetores.', 'Ela é função do pandas.', 'Ela é do Python.', ''] },
    { id: 'wf-fcc09', b: 'FCC', tipo: 'ME', s: 'bas', d: 1, k: 'wf-c1', pg: 'x-xxx', q: 'Em Python, os comandos que pertencem a um bloco são indicados',
      alt: ['por chaves.', 'pelo recuo das linhas.', 'por ponto e vírgula.', 'pela palavra end.', 'por letras maiúsculas.'], gab: 1, com: 'O padrão é de <b>quatro espaços</b>.', ex: ['Elas são de outras linguagens.', '', 'Ele não marca bloco.', 'Ela é de outras linguagens.', 'Elas não marcam bloco.'] },
    { id: 'wf-fcc10', b: 'FCC', tipo: 'ME', s: 'col', d: 1, k: 'wf-c5', pg: 'ccx-x', q: 'Em Python, a coleção formada por pares de chave e valor é',
      alt: ['a lista.', 'a tupla.', 'o conjunto.', 'o dicionário.', 'o texto.'], gab: 3, com: 'Exemplo: <b>{"uf": "RN"}</b>.', ex: ['Ela guarda itens em ordem.', 'Ela guarda itens fixos em ordem.', 'Ele guarda itens sem repetição.', '', 'Ele guarda letras.'] },
    { id: 'wf-fcc11', b: 'FCC', tipo: 'ME', s: 'col', d: 1, k: 'wf-c6', pg: 'cc-xx', q: 'Em Python, a coleção que não aceita valores repetidos é',
      alt: ['a lista.', 'a tupla.', 'o conjunto.', 'o texto.', 'o vetor NumPy.'], gab: 2, com: 'Em inglês, <b>set</b>.', ex: ['Ela aceita.', 'Ela aceita.', '', 'Ele aceita letras repetidas.', 'Ele aceita.'] },
    { id: 'wf-fcc12', b: 'FCC', tipo: 'ME', s: 'pos', d: 2, k: 'wf-c8', pg: 'xxxx-', q: 'Em Python, com x = [2, 4, 6, 8, 10], a expressão x[2:4] resulta em',
      alt: ['[4, 6].', '[4, 6, 8].', '[8, 10].', '[6, 8, 10].', '[6, 8].'], gab: 4, com: 'Entram as posições <b>2 e 3</b>.', ex: ['Isso conta a partir de um.', 'Isso conta a partir de um e inclui o fim.', 'A posição 2 é o 6.', 'A posição 4 não entra.', ''] },
    { id: 'wf-fcc13', b: 'FCC', tipo: 'ME', s: 'pos', d: 1, k: 'wf-c9', pg: '-xxxx', q: 'Em Python, range(3) gera os números',
      alt: ['0, 1 e 2.', '0, 1, 2 e 3.', '1, 2 e 3.', '3, 2 e 1.', 'só o 3.'], gab: 0, com: 'São <b>três</b> números, a partir do zero.', ex: ['', 'O fim não entra.', 'Ele começa no zero.', 'Ele cresce.', 'Ele gera três números.'] },
    { id: 'wf-fcc14', b: 'FCC', tipo: 'ME', s: 'bib', d: 1, k: 'wf-c11', pg: '-xxxx', q: 'O DataFrame, estrutura de linhas e colunas, é próprio da biblioteca',
      alt: ['pandas.', 'scikit-learn.', 'Matplotlib.', 'random.', 'os.'], gab: 0, com: 'Ele lembra uma <b>planilha</b>.', ex: ['', 'Ela treina modelos.', 'Ela faz gráficos.', 'Ela sorteia números.', 'Ela trata de arquivos e pastas.'] },
    { id: 'wf-fcc15', b: 'FCC', tipo: 'ME', s: 'bib', d: 1, k: 'wf-c13', pg: 'x-xxx', q: 'A função read_csv, do pandas, serve para',
      alt: ['gravar um gráfico.', 'ler um arquivo CSV.', 'treinar um modelo.', 'apagar um arquivo.', 'enviar um e-mail.'], gab: 1, com: 'Para gravar, há a <b>to_csv</b>.', ex: ['Ela não faz gráficos.', '', 'Ela não treina modelos.', 'Ela só lê.', 'Ela não envia nada.'] },
    { id: 'wf-fcc16', b: 'FCC', tipo: 'ME', s: 'r', d: 1, k: 'wf-c14', pg: 'xxxx-', q: 'Na linguagem R, com v criado por c(7, 8, 9), o valor 7 é obtido por',
      alt: ['v[0].', 'v(1).', 'v{1}.', 'v[7].', 'v[1].'], gab: 4, com: 'No R, a primeira posição é a <b>1</b>.', ex: ['Isso valeria no Python.', 'A posição usa colchetes.', 'A posição usa colchetes.', 'Dentro dos colchetes vai a posição.', ''] },
    { id: 'wf-fcc17', b: 'FCC', tipo: 'ME', s: 'r', d: 1, k: 'wf-c15', pg: 'xxx-x', q: 'Na linguagem R, para criar um vetor com 1, 5 e 9, usa-se',
      alt: ['[1, 5, 9].', 'list{1, 5, 9}.', 'range(1, 9).', 'c(1, 5, 9).', 'set(1, 5, 9).'], gab: 3, com: 'O c lembra <b>combinar</b>.', ex: ['Isso é lista do Python.', 'Essa escrita não é válida.', 'Isso é do Python.', '', 'Isso não cria vetor.'] }
  ]
});
