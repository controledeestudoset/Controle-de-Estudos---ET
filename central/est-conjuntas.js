/* Central de Estudos — Estatística › Distribuições conjuntas. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'est-conjuntas', revisado: '2026-12-27',
  fontes: 'Fórmulas de distribuição conjunta, covariância e correlação em resumo nosso, conferidas em material de estudo; dados e contas próprios',
  novo: 1,
  resumo: [
    { t: '🧩 Tabela conjunta e marginais', ini: 'às vezes olhamos duas variáveis ao mesmo tempo. A tabela conjunta mostra a chance de cada par.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Y = 0</th><th>Y = 1</th><th>Total</th></tr></thead><tbody><tr><td><b>X = 0</b></td><td>0,3</td><td>0,2</td><td><b>0,5</b></td></tr><tr><td><b>X = 1</b></td><td>0,1</td><td>0,4</td><td><b>0,5</b></td></tr><tr><td><b>Total</b></td><td><b>0,4</b></td><td><b>0,6</b></td><td><b>1</b></td></tr></tbody></table></div>
      <div class="ce-cp"><div class="ce-az"><b>Conjunta</b>As células de <b>dentro</b>. P(X = 1 e Y = 1) = <b>0,4</b>.</div><div class="ce-vd"><b>Marginal</b>Os <b>totais</b>. P(Y = 1) = 0,2 + 0,4 = <b>0,6</b>.</div></div>`,
      av: ['Todas as células somam <b>1</b>.', 'Marginal de X: some sobre <b>todos os valores de Y</b>.', 'A conjunta é <b>“e”</b>: os dois ao mesmo tempo.'] },
    { t: '🔍 Condicional', ini: 'na condicional, já sabemos o valor de uma variável. Por isso, só uma linha ou coluna interessa.', h: `
      <div class="ce-cx ce-az"><b>Condicional = conjunta ÷ marginal do que já se sabe</b>É a chance de um valor, <b>sabendo</b> o outro.</div>
      <div class="ce-cx ce-az"><b>🧮 Na tabela do primeiro bloco: sabendo que X = 1, qual é a chance de Y = 1?</b><ul><li>Conjunta: 0,4</li><li>Marginal de X = 1: 0,5</li><li>0,4 ÷ 0,5 = <b>0,8</b></li></ul></div>
      <div class="ce-cx ce-vd"><b>🧮 Esperança condicional</b>É a média de Y usando só as chances <b>condicionais</b>. No exemplo: 0 × 0,2 + 1 × 0,8 = <b>0,8</b>.</div>`,
      av: ['Divida pela marginal do que <b>já se sabe</b>.', '<b>Conjunta</b> 0,4 e <b>condicional</b> 0,8 são coisas diferentes.', 'As condicionais, para um X fixo, somam <b>1</b>.'] },
    { t: '🤝 Independência', ini: 'duas variáveis são independentes quando saber o valor de uma não ajuda a prever a outra.', h: `
      <div class="ce-cx ce-az"><b>Independentes se</b>Conjunta = <b>marginal × marginal</b>, em <b>todas</b> as células.</div>
      <div class="ce-cx ce-az"><b>🧮 Teste, na tabela do primeiro bloco</b><ul><li>P(X = 1) × P(Y = 1) = 0,5 × 0,6 = 0,3</li><li>A célula conjunta vale 0,4</li><li>São diferentes: <b>não são</b> independentes</li></ul></div>`,
      av: ['<b>Basta uma célula falhar</b> para não haver independência.', 'Uma célula que dá certo <b>não prova</b> independência.', 'Compare com o <b>produto</b> das marginais, e não com a soma.'] },
    { t: '↗️ Covariância', ini: 'a covariância mostra se duas variáveis andam para o mesmo lado ou para lados opostos.', h: `
      <div class="ce-cx ce-az"><b>Cov(X, Y) = E(XY) − E(X) × E(Y)</b>Média do produto <b>menos</b> o produto das médias. Na mesma tabela: E(XY) = 0,4, e 0,4 − 0,5 × 0,6 = <b>0,1</b>.</div>
      <div class="ce-cp"><div class="ce-vd"><b>Positiva</b>Tendem a subir <b>juntas</b></div><div class="ce-vm"><b>Negativa</b>Uma sobe, e a outra tende a <b>cair</b></div><div><b>Zero</b>Sem relação <b>linear</b></div></div>
      <p><b>Constantes:</b> Cov(aX, bY) = <b>a × b</b> × Cov(X, Y).</p>`,
      av: ['Independentes têm covariância <b>zero</b>.', 'Mas covariância zero <b>não prova</b> independência.', 'Somar constante <b>não muda</b> a covariância.'] },
    { t: '📈 Correlação e variância da soma', ini: 'a correlação é a covariância em uma escala fixa. Assim, dá para dizer se a relação é forte ou fraca.', h: `
      <div class="ce-cx ce-az"><b>Correlação = Cov(X, Y) ÷ (desvio de X × desvio de Y)</b>Vai de <b>−1 a 1</b> e não tem unidade. Em <b>1 ou −1</b>, todos os pontos estão em uma <b>reta</b>, que sobe ou que desce.</div>
      <div class="ce-cp"><div class="ce-am"><b>Soma</b>V(X + Y) = V(X) + V(Y) <b>+ 2</b> × Cov</div><div class="ce-az"><b>Diferença</b>V(X − Y) = V(X) + V(Y) <b>− 2</b> × Cov</div></div>`,
      av: ['<b>Independentes</b>: nos dois casos, basta <b>somar</b> as variâncias.', 'Trocar metros por centímetros <b>não muda</b> a correlação.', 'Na diferença, V(Y) continua <b>somando</b>.'] }
  ],
  bizus: ['Marginal está na margem: é o total.', 'Condicional: célula dividida pelo total.', 'Independentes: a célula é o produto dos totais.', 'Média do produto menos produto das médias.', 'Correlação nunca passa de 1.'],
  jogos: [
    { id: 'ws-j1', tipo: 'liga', t: 'Conjunta ou marginal?', op: ['Conjunta', 'Marginal'], itens: [
      { q: 'P(X = 1 e Y = 0)', r: 0, e: 'Fala das duas variáveis.' }, { q: 'P(X = 1)', r: 1, e: 'Fala de uma só: é o total.' }] },
    { id: 'ws-j2', tipo: 'liga', t: 'A conjunta é 0,2. Quanto vale a condicional?', op: ['0,4', '0,8'], itens: [
      { q: 'A marginal do que se sabe é 0,5', r: 0, e: '0,2 ÷ 0,5.' }, { q: 'A marginal do que se sabe é 0,25', r: 1, e: '0,2 ÷ 0,25.' }] },
    { id: 'ws-j3', tipo: 'liga', t: 'As marginais são 0,5 e 0,4. É independente?', op: ['Pode ser', 'Não é'], itens: [
      { q: 'A célula vale 0,2', r: 0, e: 'É o produto. Falta testar as outras células.' }, { q: 'A célula vale 0,3', r: 1, e: 'O produto seria 0,2.' }] },
    { id: 'ws-j4', tipo: 'liga', t: 'Qual é o sinal esperado da covariância?', op: ['Positivo', 'Negativo'], itens: [
      { q: 'Horas de estudo e nota', r: 0, e: 'Tendem a subir juntas.' }, { q: 'Preço e quantidade procurada', r: 1, e: 'Uma sobe, e a outra tende a cair.' }] },
    { id: 'ws-j5', tipo: 'liga', t: 'O que indica a correlação?', op: ['Reta que sobe', 'Reta que desce', 'Sem relação linear'], itens: [
      { q: '1', r: 0, e: 'Todos os pontos na reta crescente.' }, { q: '−1', r: 1, e: 'Todos os pontos na reta decrescente.' }, { q: '0', r: 2, e: 'Ainda pode haver outra relação.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['tab', 'Tabela conjunta e marginais'], ['con', 'Condicional'], ['ind', 'Independência'], ['cov', 'Covariância'], ['cor', 'Correlação e variância da soma']],
  tec: [],
  cards: [
    { id: 'ws-c1', f: 'Quanto somam as células da tabela conjunta?', v: '<b>1</b>' },
    { id: 'ws-c2', f: 'O que é a probabilidade marginal?', v: 'O <b>total</b> da linha ou da coluna' },
    { id: 'ws-c3', f: 'Como calcular a condicional?', v: 'Conjunta <b>÷</b> marginal do que se sabe' },
    { id: 'ws-c4', f: 'Como testar a independência?', v: 'Conjunta = marginal <b>×</b> marginal<br>Em <b>todas</b> as células' },
    { id: 'ws-c5', f: 'Como calcular a covariância?', v: 'E(XY) <b>−</b> E(X) × E(Y)' },
    { id: 'ws-c6', f: 'Covariância zero prova independência?', v: '<b>Não</b><br>Só o contrário é verdade' },
    { id: 'ws-c7', f: 'Cov(aX, bY)?', v: '<b>a × b</b> × Cov(X, Y)' },
    { id: 'ws-c8', f: 'Como calcular a correlação?', v: 'Covariância ÷ <b>produto dos desvios</b>' },
    { id: 'ws-c9', f: 'O que diz a correlação?', v: '• Vai de <b>−1 a 1</b><br>• Sinal: o sentido<br>• Perto de 1 ou −1: <b>forte</b>' },
    { id: 'ws-c10', f: 'V(X + Y) e V(X − Y)?', v: 'Some as variâncias<br>• Soma: <b>+ 2 Cov</b><br>• Diferença: <b>− 2 Cov</b>' },
    { id: 'ws-c11', f: 'Mudar a unidade altera a correlação?', v: '<b>Não</b>' },
    { id: 'ws-c12', f: 'O que é esperança condicional?', v: 'Média com as chances <b>condicionais</b>' }
  ],
  questoes: [
    { id: 'ws-ce01', b: 'Cebraspe', tipo: 'CE', s: 'tab', d: 2, k: 'ws-c1', q: 'Em uma distribuição conjunta de duas variáveis discretas, a soma das probabilidades de todos os pares de valores é igual a 1.', gab: 'C', com: 'Um dos pares <b>certamente</b> ocorre.' },
    { id: 'ws-ce02', b: 'Cebraspe', tipo: 'CE', s: 'tab', d: 3, k: 'ws-c2', pg: 't', q: 'A probabilidade marginal de um valor de X é obtida multiplicando as probabilidades conjuntas desse valor com todos os valores de Y.', gab: 'E', x: ['multiplicando', 'somando'], com: '<b>O correto seria:</b> a marginal é o <b>total</b> da linha ou da coluna.' },
    { id: 'ws-ce03', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'ws-c3', q: 'Se P(X = 1 e Y = 1) = 0,12 e P(Y = 1) = 0,4, então a probabilidade de X = 1, dado que Y = 1, é igual a 0,3.', gab: 'C', com: '0,12 ÷ 0,4 = <b>0,3</b>.' },
    { id: 'ws-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ind', d: 2, k: 'ws-c4', q: 'Se X e Y são independentes, P(X = 2) = 0,5 e P(Y = 3) = 0,4, então P(X = 2 e Y = 3) = 0,2.', gab: 'C', com: '0,5 × 0,4 = <b>0,2</b>.' },
    { id: 'ws-ce05', b: 'Cebraspe', tipo: 'CE', s: 'cov', d: 3, k: 'ws-c6', pg: 'i', q: 'Covariância igual a zero garante que duas variáveis sejam independentes.', gab: 'E', x: ['garante', 'não garante'], com: '<b>O correto seria:</b> pode haver uma relação que <b>não é linear</b>. O contrário é que vale: independentes têm covariância zero.' },
    { id: 'ws-ce06', b: 'Cebraspe', tipo: 'CE', s: 'cov', d: 3, k: 'ws-c5', pg: 'k', q: 'Se E(X) = 2, E(Y) = 5 e E(XY) = 13, a covariância entre X e Y é igual a 6.', gab: 'E', x: ['6', '3'], com: '<b>O correto seria:</b> a conta é 13 − 2 × 5. O resultado 6 vem de <b>somar</b> as médias, em vez de multiplicá-las.' },
    { id: 'ws-ce07', b: 'Cebraspe', tipo: 'CE', s: 'cor', d: 2, k: 'ws-c9', q: 'O coeficiente de correlação linear entre duas variáveis nunca é maior que 1.', gab: 'C', com: 'Ele vai de <b>−1 a 1</b>.' },
    { id: 'ws-ce08', b: 'Cebraspe', tipo: 'CE', s: 'cor', d: 3, k: 'ws-c10', pg: 'k', q: 'Se V(X) = 4, V(Y) = 9 e a covariância entre X e Y é 2, então V(X + Y) é igual a 13.', gab: 'E', x: ['13', '17'], com: '<b>O correto seria:</b> a conta é 4 + 9 + 2 × 2. O resultado 13 <b>ignora</b> a covariância.' },
    { id: 'ws-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cor', d: 3, k: 'ws-c11', q: 'Trocar a unidade de uma variável de metros para centímetros não altera a sua correlação com outra variável.', gab: 'C', com: 'A covariância e o desvio crescem <b>na mesma proporção</b>.' },
    { id: 'ws-fgv01', b: 'FGV', tipo: 'ME', s: 'tab', d: 3, k: 'ws-c2', pg: 'kkk-k', q: 'X e Y assumem só os valores 0 e 1. Sabe-se que P(0, 0) = 0,1, P(0, 1) = 0,3, P(1, 0) = 0,2 e P(1, 1) = 0,4, com X escrito primeiro. A probabilidade de Y = 1 é:',
      alt: ['0,3;', '0,4;', '0,6;', '0,7;', '0,9.'], gab: 3, com: 'Some os pares com Y = 1: 0,3 + 0,4 = <b>0,7</b>.', ex: ['Usou só o par (0, 1).', 'Usou só o par (1, 1).', 'É a probabilidade de X = 1.', '', 'É a chance de pelo menos uma valer 1.'] },
    { id: 'ws-fgv02', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'ws-c3', pg: 'kk-kk', q: 'Em um cadastro, 30% das empresas são de grande porte. As que são de grande porte e também irregulares somam 6% do cadastro. Entre as de grande porte, a proporção de irregulares é:',
      alt: ['1,8%;', '6%;', '20%;', '24%;', '36%.'], gab: 2, com: '0,06 ÷ 0,30 = <b>20%</b>.', ex: ['Multiplicou 30% por 6%.', 'É a parcela do cadastro inteiro.', '', 'Subtraiu 6 de 30.', 'Somou 30 e 6.'] },
    { id: 'ws-fgv03', b: 'FGV', tipo: 'ME', s: 'ind', d: 3, k: 'ws-c4', pg: 'k-kkk', q: 'X e Y são independentes e assumem só os valores 0 e 1, com P(X = 1) = 0,6 e P(Y = 1) = 0,5. A probabilidade de X = 0 e Y = 1 é:',
      alt: ['0,10;', '0,20;', '0,30;', '0,50;', '0,90.'], gab: 1, com: 'P(X = 0) = 0,4. Então, 0,4 × 0,5 = <b>0,20</b>.', ex: ['Subtraiu 0,5 de 0,6.', '', 'É a chance de X = 1 e Y = 1.', 'É a chance de Y = 1.', 'Somou 0,4 e 0,5.'] },
    { id: 'ws-fgv04', b: 'FGV', tipo: 'ME', s: 'cov', d: 3, k: 'ws-c5', pg: '-kkkk', q: 'X e Y assumem só os valores 0 e 1, com P(X = 1) = 0,5, P(Y = 1) = 0,4 e P(X = 1 e Y = 1) = 0,3. A covariância entre X e Y é:',
      alt: ['0,1;', '0,2;', '0,3;', '0,5;', '0,6.'], gab: 0, com: 'E(XY) = 0,3, pois o produto só vale 1 no par (1, 1). Então, 0,3 − 0,5 × 0,4 = <b>0,1</b>.', ex: ['', 'É o produto das médias.', 'É a média do produto.', 'Somou 0,3 e 0,2.', 'É a chance de Y = 1, dado que X = 1.'] },
    { id: 'ws-fgv05', b: 'FGV', tipo: 'ME', s: 'cor', d: 3, k: 'ws-c8', pg: 'k-kkk', q: 'Duas variáveis têm covariância 6 e desvios padrão 3 e 4. A correlação entre elas é:',
      alt: ['0,04;', '0,50;', '0,86;', '2,00;', '6,00.'], gab: 1, com: '6 ÷ (3 × 4) = 6 ÷ 12 = <b>0,50</b>.', ex: ['Dividiu pelas variâncias, 9 e 16.', '', 'Dividiu pela soma dos desvios.', 'Dividiu só por 3.', 'É a covariância.'] },
    { id: 'ws-fgv06', b: 'FGV', tipo: 'ME', s: 'cor', d: 3, k: 'ws-c10', pg: 'k-kkk', q: 'Duas variáveis têm variâncias 10 e 6 e covariância 3. A variância da diferença entre elas é:',
      alt: ['4;', '10;', '13;', '16;', '22.'], gab: 1, com: '10 + 6 − 2 × 3 = <b>10</b>.', ex: ['Subtraiu as variâncias.', '', 'Subtraiu a covariância uma só vez.', 'Ignorou a covariância.', 'Somou, como se fosse a variância da soma.'] },
    { id: 'ws-fgv07', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'ws-c12', pg: 'kkk-k', q: 'Quando X = 1, a variável Y só pode valer 0 ou 2. Sabe-se que P(X = 1 e Y = 0) = 0,1 e P(X = 1 e Y = 2) = 0,3. A esperança de Y, dado que X = 1, é:',
      alt: ['0,6;', '0,75;', '1,0;', '1,5;', '2,0.'], gab: 3, com: 'P(X = 1) = 0,4. A chance de Y = 2 vira 0,3 ÷ 0,4 = 0,75. Então, 2 × 0,75 = <b>1,5</b>.', ex: ['Esqueceu de dividir por 0,4.', 'É a chance de Y = 2, e não a média.', 'Fez a média simples de 0 e 2.', '', 'É o maior valor de Y.'] },
    { id: 'ws-fcc01', b: 'FCC', tipo: 'ME', s: 'tab', d: 2, k: 'ws-c2', pg: 'c-ccc', q: 'Na tabela de uma distribuição conjunta, o total de cada linha dá a probabilidade',
      alt: ['condicional.', 'marginal.', 'conjunta.', 'acumulada.', 'nula.'], gab: 1, com: 'O nome vem da <b>margem</b> da tabela.', ex: ['Ela é uma célula dividida pelo total.', '', 'Ela está nas células de dentro.', 'Ela soma os valores até certo ponto.', 'O total só seria zero se a linha toda fosse zero.'] },
    { id: 'ws-fcc02', b: 'FCC', tipo: 'ME', s: 'ind', d: 2, k: 'ws-c4', pg: 'cccc-', q: 'Duas variáveis discretas são independentes quando, para todos os pares, a probabilidade conjunta é igual',
      alt: ['à soma das marginais.', 'à metade de cada marginal.', 'à diferença das marginais.', 'à maior das marginais.', 'ao produto das marginais.'], gab: 4, com: 'Basta <b>um</b> par falhar para não haver independência.', ex: ['A conta é de multiplicar.', 'A conta usa as duas.', 'A conta é de multiplicar.', 'A conta usa as duas.', ''] },
    { id: 'ws-fcc03', b: 'FCC', tipo: 'ME', s: 'cov', d: 2, k: 'ws-c6', pg: 'kk-kk', q: 'Se duas variáveis são independentes, a covariância entre elas é igual a',
      alt: ['−1.', '−0,5.', '0.', '0,5.', '1.'], gab: 2, com: 'E(XY) fica igual a <b>E(X) × E(Y)</b>.', ex: ['É um valor extremo da correlação.', 'A covariância é nula nesse caso.', '', 'A covariância é nula nesse caso.', 'É um valor extremo da correlação.'] },
    { id: 'ws-fcc04', b: 'FCC', tipo: 'ME', s: 'cov', d: 3, k: 'ws-c7', pg: 'kkkk-', q: 'Se a covariância entre X e Y é 4, a covariância entre 2X e 3Y é',
      alt: ['4.', '8.', '12.', '20.', '24.'], gab: 4, com: '2 × 3 × 4 = <b>24</b>.', ex: ['Ignorou as constantes.', 'Usou só o 2.', 'Usou só o 3.', 'Somou 2 e 3 antes de multiplicar.', ''] },
    { id: 'ws-fcc05', b: 'FCC', tipo: 'ME', s: 'cor', d: 2, k: 'ws-c9', pg: '-cccc', q: 'Um coeficiente de correlação igual a −0,9 indica relação linear',
      alt: ['forte e inversa.', 'fraca e inversa.', 'forte e direta.', 'fraca e direta.', 'inexistente.'], gab: 0, com: 'O sinal dá o <b>sentido</b>; a distância do zero dá a <b>força</b>.', ex: ['', 'O valor está perto de −1.', 'O sinal é negativo.', 'O valor está perto de −1.', 'O valor seria zero.'] },
    { id: 'ws-fcc06', b: 'FCC', tipo: 'ME', s: 'cor', d: 3, k: 'ws-c10', pg: 'kk-kk', q: 'X e Y são independentes, com variâncias 5 e 7. A variância de X − Y é',
      alt: ['2.', '6.', '12.', '24.', '35.'], gab: 2, com: 'A covariância é zero, e as variâncias <b>somam</b>: 5 + 7 = 12.', ex: ['Subtraiu as variâncias.', 'Fez a média das variâncias.', '', 'Dobrou a soma.', 'Multiplicou as variâncias.'] },
    { id: 'ws-fcc07', b: 'FCC', tipo: 'ME', s: 'con', d: 3, k: 'ws-c3', pg: '-kkkk', q: 'Se P(X = 1) = 0,8 e a probabilidade de Y = 1, dado que X = 1, é 0,25, então P(X = 1 e Y = 1) é igual a',
      alt: ['0,20.', '0,25.', '0,31.', '0,55.', '0,80.'], gab: 0, com: 'Conjunta = marginal × condicional: 0,8 × 0,25 = <b>0,20</b>.', ex: ['', 'É a condicional.', 'Dividiu 0,25 por 0,8.', 'Subtraiu 0,25 de 0,8.', 'É a marginal.'] },
    { id: 'ws-fcc08', b: 'FCC', tipo: 'ME', s: 'cor', d: 1, k: 'ws-c9', pg: 'ccc-c', q: 'Quando a correlação linear é igual a 1, os pontos do gráfico',
      alt: ['formam um círculo.', 'ficam espalhados ao acaso.', 'ficam todos em uma reta decrescente.', 'ficam todos em uma reta crescente.', 'formam uma parábola.'], gab: 3, com: 'É a relação linear <b>perfeita</b> e direta.', ex: ['Não haveria reta.', 'A correlação ficaria perto de zero.', 'A correlação seria −1.', '', 'A relação não seria uma reta.'] },
    { id: 'ws-ce10', b: 'Cebraspe', tipo: 'CE', s: 'cov', d: 2, k: 'ws-c7', pg: 'c', q: 'Se a covariância entre X e Y é 3, a covariância entre 5X e Y também é 3.', gab: 'E', x: ['também é 3', 'é 15'], com: '<b>O correto seria:</b> o fator <b>multiplica</b>: 5 × 3.' },
    { id: 'ws-ce11', b: 'Cebraspe', tipo: 'CE', s: 'cor', d: 2, k: 'ws-c8', q: 'Se a covariância entre duas variáveis é −8 e os desvios padrão são 4 e 5, a correlação entre elas é −0,4.', gab: 'C', com: '−8 ÷ (4 × 5) = <b>−0,4</b>.' },
    { id: 'ws-ce12', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'ws-c12', pg: 'c', q: 'A esperança condicional de Y, dado X = 1, é calculada com as probabilidades marginais de Y.', gab: 'E', x: ['marginais de Y', 'condicionais de Y, dado X = 1'], com: '<b>O correto seria:</b> só interessa o que ocorre <b>quando X = 1</b>.' },
    { id: 'ws-fgv08', b: 'FGV', tipo: 'ME', s: 'tab', d: 1, k: 'ws-c1', pg: 'c-cxx', q: 'X e Y assumem só os valores 1 e 2. Três das quatro probabilidades conjuntas são 0,15, 0,25 e 0,35. A quarta é:',
      alt: ['0,75;', '0,25;', '0,15;', '0,35;', '0,50.'], gab: 1, com: 'Todas somam 1: 1 − 0,75 = <b>0,25</b>.', ex: ['Isso é a soma das três.', '', 'A soma daria 0,90.', 'A soma daria 1,10.', 'A soma daria 1,25.'] },
    { id: 'ws-fgv09', b: 'FGV', tipo: 'ME', s: 'cov', d: 2, k: 'ws-c6', pg: 'xxx-x', q: 'Um analista calculou covariância zero entre duas variáveis e concluiu que elas são independentes. A conclusão:',
      alt: ['está certa, pois zero prova independência;', 'está certa, se as médias forem iguais;', 'está errada, pois elas são sempre dependentes;', 'não é garantida, pois pode haver relação não linear;', 'está certa, se as variâncias forem iguais.'], gab: 3, com: 'Só o <b>contrário</b> vale: independência dá covariância zero.', ex: ['Ela não prova isso.', 'As médias não resolvem.', 'Elas podem ser independentes.', '', 'As variâncias não resolvem.'] },
    { id: 'ws-fgv10', b: 'FGV', tipo: 'ME', s: 'cov', d: 2, k: 'ws-c7', pg: '-ccxx', q: 'A covariância entre X e Y é 2. Define-se A = 4X e B = −3Y. A covariância entre A e B é:',
      alt: ['−24;', '2;', '24;', '−6;', '8.'], gab: 0, com: '4 × (−3) × 2 = <b>−24</b>.', ex: ['', 'Os fatores mudam o valor.', 'Falta o sinal.', 'Falta o fator 4.', 'Falta o fator −3.'] },
    { id: 'ws-fgv11', b: 'FGV', tipo: 'ME', s: 'cor', d: 2, k: 'ws-c9', pg: 'iiii-', q: 'Entre os coeficientes de correlação abaixo, o que indica a relação linear mais forte é:',
      alt: ['0,70;', '−0,20;', '0,05;', '0,60;', '−0,85.'], gab: 4, com: 'Vale a distância até zero; o <b>sinal</b> só dá o sentido.', ex: ['Está mais longe de 1 em módulo.', 'É relação fraca.', 'É quase nenhuma relação.', 'Está mais longe de 1 em módulo.', ''] },
    { id: 'ws-fgv12', b: 'FGV', tipo: 'ME', s: 'cor', d: 2, k: 'ws-c11', pg: 'cc-xx', q: 'A correlação entre a renda, em reais, e o gasto, em reais, é 0,6. Se a renda passar a ser medida em milhares de reais, a correlação será:',
      alt: ['600;', '0,0006;', '0,6;', '6;', '−0,6.'], gab: 2, com: 'A correlação <b>não tem unidade</b>.', ex: ['Ela nunca passa de 1.', 'Ela não se divide por mil.', '', 'Ela nunca passa de 1.', 'O sentido não muda.'] },
    { id: 'ws-fcc09', b: 'FCC', tipo: 'ME', s: 'tab', d: 1, k: 'ws-c1', pg: '-ccxx', q: 'Na tabela de uma distribuição conjunta, a soma das probabilidades de todas as células é igual a',
      alt: ['1.', '0,5.', '0.', '2.', '100.'], gab: 0, com: 'As células cobrem <b>todos os casos</b>.', ex: ['', 'Falta metade dos casos.', 'Algum par sempre ocorre.', 'Probabilidade total não passa de 1.', 'Em forma decimal, é 1.'] },
    { id: 'ws-fcc10', b: 'FCC', tipo: 'ME', s: 'cov', d: 2, k: 'ws-c5', pg: 'c-cxx', q: 'Se E(X) = 4, E(Y) = 3 e E(XY) = 10, a covariância entre X e Y é',
      alt: ['2.', '−2.', '22.', '3.', '12.'], gab: 1, com: '10 − 4 × 3 = <b>−2</b>.', ex: ['O sinal está trocado.', '', 'Isso soma em vez de subtrair.', 'Isso usa a soma das médias.', 'Isso é só o produto das médias.'] },
    { id: 'ws-fcc11', b: 'FCC', tipo: 'ME', s: 'cor', d: 2, k: 'ws-c8', pg: 'ccx-x', q: 'Duas variáveis têm variâncias 4 e 25 e covariância 7. O coeficiente de correlação linear é',
      alt: ['0,07.', '0,28.', '1,40.', '0,70.', '0,35.'], gab: 3, com: 'Desvios 2 e 5: 7 ÷ 10 = <b>0,70</b>.', ex: ['Isso divide pelas variâncias.', 'Isso divide só por 25.', 'Ele não passa de 1.', '', 'Isso divide por 20.'] },
    { id: 'ws-fcc12', b: 'FCC', tipo: 'ME', s: 'cor', d: 1, k: 'ws-c11', pg: 'xx-xx', q: 'Ao trocar a unidade de uma variável de quilogramas para gramas, o coeficiente de correlação linear com outra variável',
      alt: ['é multiplicado por mil.', 'é dividido por mil.', 'não se altera.', 'torna-se negativo.', 'torna-se zero.'], gab: 2, com: 'A <b>covariância</b> é que mudaria.', ex: ['Isso ocorre com a covariância.', 'A troca não o divide.', '', 'O sentido não muda.', 'A relação não some.'] },
    { id: 'ws-fcc13', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'ws-c12', pg: 'ccxx-', q: 'Dado X = 2, a variável Y vale 1, com probabilidade 0,4, ou 6, com probabilidade 0,6. A esperança de Y, dado X = 2, é',
      alt: ['3,5.', '7.', '2,0.', '3,6.', '4,0.'], gab: 4, com: '1 × 0,4 + 6 × 0,6 = <b>4,0</b>.', ex: ['Isso é a média simples.', 'Isso é a soma dos valores.', 'Isso é o valor de X.', 'Falta a parcela do valor 1.', ''] }
  ]
});
