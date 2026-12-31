/* Central de Estudos — Economia e Finanças Públicas › Produção e custos. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'eco-producao', revisado: '2026-12-27',
  fontes: 'Teoria da produção e dos custos em resumo nosso, conferida em material de estudo; situações e contas próprias',
  novo: 1,
  resumo: [
    { t: '👷 Produção no curto prazo', ini: 'para produzir, a empresa junta fatores, como trabalhadores e máquinas. Alguns não mudam de um dia para o outro.', h: `
      <div class="ce-cp"><div><b>Curto prazo</b>Pelo menos <b>um</b> fator é fixo</div><div><b>Longo prazo</b><b>Todos</b> os fatores podem mudar</div></div>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Pessoas</th><th>Total</th><th>Marginal</th><th>Médio</th></tr></thead><tbody><tr><td>1</td><td>10</td><td>10</td><td>10</td></tr><tr><td>2</td><td>24</td><td><b>14</b></td><td>12</td></tr><tr><td>3</td><td>30</td><td><b>6</b></td><td>10</td></tr></tbody></table></div>
      <ul><li><b>Produto marginal:</b> o que a <b>última pessoa</b> acrescentou.</li><li><b>Produto médio:</b> total ÷ número de pessoas.</li></ul>`,
      av: ['Rendimentos marginais <b>decrescentes</b>: com os outros fatores <b>fixos</b>, a partir de certo ponto, cada pessoa a mais acrescenta <b>menos</b>.', 'O total é <b>máximo</b> quando o marginal chega a <b>zero</b>.', 'Curto prazo não é medido em <b>meses</b>: é ter fator fixo.'] },
    { t: '🏗️ Produção no longo prazo', ini: 'com tempo, a empresa pode mudar tudo: contratar gente, comprar máquinas e ampliar o prédio.', h: `
      <p><b>Isoquanta:</b> combinações de fatores que geram a <b>mesma produção</b>.</p>
      <h4>Rendimentos de escala, ao dobrar todos os fatores</h4>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Escala</th><th>Produção</th><th>Expoentes</th></tr></thead><tbody><tr><td><b>Crescente</b></td><td><b>Mais</b> que dobra</td><td>Somam mais de 1</td></tr><tr><td><b>Constante</b></td><td>Dobra</td><td>Somam <b>1</b></td></tr><tr><td><b>Decrescente</b></td><td><b>Menos</b> que dobra</td><td>Somam menos de 1</td></tr></tbody></table></div>
      <div class="ce-cx ce-az"><b>🧮 Cobb-Douglas</b>L<sup>0,3</sup> × K<sup>0,7</sup>: os expoentes somam 1, e a escala é <b>constante</b>. L é trabalho, e K é capital.</div>`,
      av: ['Escala mexe em <b>todos</b> os fatores. Rendimento marginal, em <b>um só</b>.', 'Melhor combinação: o último real gasto rende <b>o mesmo</b> em cada fator.', 'Um fator rende mais por real? Use <b>mais dele</b>.'] },
    { t: '🧾 Custo fixo e variável', ini: 'há contas que chegam mesmo com a fábrica parada. Outras só aumentam quando se produz mais.', h: `
      <div class="ce-cp"><div><b>Fixo</b><small>Seguro do prédio</small><b>Não muda</b> com a produção</div><div class="ce-am"><b>Variável</b><small>Matéria-prima</small><b>Sobe</b> com a produção</div></div>
      <p><b>Custo total = fixo + variável</b></p>`,
      av: ['O fixo <b>total</b> não muda. O fixo <b>por unidade</b> cai.', 'No <b>longo prazo</b>, não há custo fixo.', 'Produção <b>zero</b> ainda tem custo fixo no curto prazo.'] },
    { t: '📉 Custo médio e custo marginal', ini: 'o médio diz quanto custa cada unidade. O marginal diz quanto custa fazer mais uma.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Custo médio</b>Custo total ÷ quantidade</div><div class="ce-am"><b>Custo marginal</b>Aumento do custo total com <b>uma unidade a mais</b></div></div>
      <div class="ce-cx ce-az"><b>🧮 Exemplo</b>Fixo 60 e variável de 8 por unidade. Com 20 unidades: 60 + 160 = 220. Médio: 220 ÷ 20 = <b>11</b>. Marginal: <b>8</b>.</div>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Se o marginal é</th><th>O médio</th></tr></thead><tbody><tr><td><b>Menor</b> que o médio</td><td><b>Cai</b></td></tr><tr><td><b>Maior</b> que o médio</td><td><b>Sobe</b></td></tr><tr><td><b>Igual</b> ao médio</td><td>Está no <b>mínimo</b></td></tr></tbody></table></div>`,
      av: ['O marginal corta o médio no <b>mínimo</b> do médio.', 'Pense em notas: uma nota abaixo da média <b>puxa a média para baixo</b>.', 'O custo <b>fixo</b> não entra no marginal.'] },
    { t: '🤔 Custo de oportunidade e escala', ini: 'escolher uma coisa é abrir mão de outra. O economista também conta esse valor como custo.', h: `
      <div class="ce-cx ce-az"><b>Custo de oportunidade</b>Valor da <b>melhor alternativa</b> deixada de lado.</div>
      <div class="ce-cp"><div><b>Lucro contábil</b>Receita menos os gastos <b>pagos ou registrados</b></div><div class="ce-az"><b>Lucro econômico</b>Receita menos esses gastos <b>e</b> o custo de oportunidade</div></div>
      <h4>No longo prazo, quando a produção cresce</h4>
      <div class="ce-cp"><div class="ce-vd"><b>Economia de escala</b>O custo médio <b>cai</b></div><div class="ce-vm"><b>Deseconomia de escala</b>O custo médio <b>sobe</b></div></div>`,
      av: ['Lucro econômico <b>zero não é prejuízo</b>: é o lucro <b>normal</b>.', 'É a <b>melhor</b> alternativa, e não a soma de todas.', 'Economia de escala é sobre o custo <b>médio</b>, e não sobre o total.'] }
  ],
  bizus: ['Curto prazo: algo está fixo.', 'Dobrou tudo e mais que dobrou: escala crescente.', 'Fixo total não muda; fixo médio cai.', 'O marginal corta o médio no mínimo.', 'Lucro econômico zero ainda é lucro normal.'],
  jogos: [
    { id: 'yb-j1', tipo: 'liga', t: 'Curto ou longo prazo?', op: ['Curto', 'Longo'], itens: [
      { q: 'O tamanho da fábrica não pode mudar', r: 0, e: 'Há um fator fixo.' }, { q: 'Dá para construir outra fábrica', r: 1, e: 'Todos os fatores mudam.' }] },
    { id: 'yb-j2', tipo: 'liga', t: 'Os fatores dobraram. Qual é a escala?', op: ['Crescente', 'Constante', 'Decrescente'], itens: [
      { q: 'A produção foi de 10 para 25', r: 0, e: 'Mais que dobrou.' }, { q: 'A produção foi de 10 para 20', r: 1, e: 'Dobrou.' }, { q: 'A produção foi de 10 para 15', r: 2, e: 'Menos que dobrou.' }] },
    { id: 'yb-j3', tipo: 'liga', t: 'Fixo ou variável?', op: ['Fixo', 'Variável'], itens: [
      { q: 'Tecido usado nas camisas', r: 1, e: 'Mais camisas, mais tecido.' }, { q: 'Mensalidade do alarme', r: 0, e: 'Não depende da produção.' }] },
    { id: 'yb-j4', tipo: 'liga', t: 'O custo médio é 10. O que acontece com ele?', op: ['Sobe', 'Cai'], itens: [
      { q: 'A próxima unidade custa 14', r: 0, e: 'O marginal está acima.' }, { q: 'A próxima unidade custa 7', r: 1, e: 'O marginal está abaixo.' }] },
    { id: 'yb-j5', tipo: 'liga', t: 'Entra em qual conta de lucro?', op: ['Contábil e econômico', 'Só no econômico'], itens: [
      { q: 'Salário pago aos empregados', r: 0, e: 'Foi pago e registrado.' }, { q: 'Aluguel que o dono deixou de receber', r: 1, e: 'É custo de oportunidade.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['fun', 'Produção no curto prazo'], ['lon', 'Produção no longo prazo'], ['cus', 'Custo fixo e variável'], ['med', 'Custo médio e marginal'], ['ese', 'Custo de oportunidade e escala']],
  tec: [],
  cards: [
    { id: 'yb-c1', f: 'Curto × longo prazo?', v: '• Curto: <b>algum</b> fator fixo<br>• Longo: <b>todos</b> mudam' },
    { id: 'yb-c2', f: 'Produto marginal × médio?', v: '• Marginal: a <b>última</b> pessoa<br>• Médio: total <b>÷</b> pessoas' },
    { id: 'yb-c3', f: 'O que diz a lei dos rendimentos decrescentes?', v: 'A partir de certo ponto, o produto <b>marginal cai</b>' },
    { id: 'yb-c4', f: 'Quando o produto total é máximo?', v: 'Quando o marginal é <b>zero</b>' },
    { id: 'yb-c5', f: 'O que é isoquanta?', v: 'Fatores que geram a <b>mesma produção</b>' },
    { id: 'yb-c6', f: 'Escala crescente, constante e decrescente?', v: 'Dobrou tudo, a produção:<br>• <b>mais</b> que dobra<br>• dobra<br>• <b>menos</b> que dobra' },
    { id: 'yb-c7', f: 'Cobb-Douglas: como ver a escala?', v: 'Some os <b>expoentes</b> e compare com 1' },
    { id: 'yb-c8', f: 'Um fator rende mais por real. E agora?', v: 'Use <b>mais</b> dele' },
    { id: 'yb-c9', f: 'Custo fixo × variável?', v: '• Fixo: <b>não muda</b> com a produção<br>• Variável: <b>muda</b><br>• Total: soma dos dois' },
    { id: 'yb-c10', f: 'Custo fixo médio, com mais produção?', v: '<b>Cai</b>' },
    { id: 'yb-c11', f: 'Como calcular o custo médio?', v: 'Custo total <b>÷</b> quantidade' },
    { id: 'yb-c12', f: 'O que é custo marginal?', v: 'Custo de <b>mais uma</b> unidade' },
    { id: 'yb-c13', f: 'Onde o marginal corta o médio?', v: 'No <b>mínimo</b> do custo médio' },
    { id: 'yb-c14', f: 'O que é custo de oportunidade?', v: 'A <b>melhor alternativa</b> deixada de lado' },
    { id: 'yb-c15', f: 'Lucro contábil × econômico?', v: 'O econômico também desconta o <b>custo de oportunidade</b>' },
    { id: 'yb-c16', f: 'O que é economia de escala?', v: 'Produz mais, e o custo médio <b>cai</b>' }
  ],
  questoes: [
    { id: 'yb-ce01', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 2, k: 'yb-c1', q: 'Na teoria da produção, o curto prazo é o período em que pelo menos um dos fatores de produção é fixo.', gab: 'C', com: 'No <b>longo prazo</b>, todos podem mudar.' },
    { id: 'yb-ce02', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 3, k: 'yb-c3', pg: 't', q: 'A lei dos rendimentos marginais decrescentes afirma que, com os demais fatores fixos, o acréscimo de um fator faz cair, a partir de certo ponto, o seu produto total.', gab: 'E', x: ['total', 'marginal'], com: '<b>O correto seria:</b> cada unidade a mais acrescenta <b>menos</b>, mas o total ainda pode crescer.' },
    { id: 'yb-ce03', b: 'Cebraspe', tipo: 'CE', s: 'lon', d: 2, k: 'yb-c6', pg: 'x', q: 'Há rendimentos crescentes de escala quando, dobrados todos os fatores, a produção exatamente dobra.', gab: 'E', x: ['exatamente dobra', 'mais que dobra'], com: '<b>O correto seria:</b> se ela exatamente dobra, os rendimentos são <b>constantes</b>.' },
    { id: 'yb-ce04', b: 'Cebraspe', tipo: 'CE', s: 'lon', d: 3, k: 'yb-c7', q: 'Uma função Cobb-Douglas em que o trabalho e o capital têm expoente 0,5 cada um apresenta rendimentos constantes de escala.', gab: 'C', com: '0,5 + 0,5 = <b>1</b>.' },
    { id: 'yb-ce05', b: 'Cebraspe', tipo: 'CE', s: 'cus', d: 3, k: 'yb-c10', pg: 'i', q: 'Quando a produção aumenta, o custo fixo médio permanece constante.', gab: 'E', x: ['permanece constante', 'diminui'], com: '<b>O correto seria:</b> o que não muda é o custo fixo <b>total</b>.' },
    { id: 'yb-ce06', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 3, k: 'yb-c13', q: 'A curva de custo marginal corta a curva de custo médio no ponto em que o custo médio é mínimo.', gab: 'C', com: 'Antes dele, o médio <b>cai</b>; depois, <b>sobe</b>.' },
    { id: 'yb-ce07', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 2, k: 'yb-c13', pg: 'i', q: 'Enquanto o custo marginal é menor que o custo médio, o custo médio sobe.', gab: 'E', x: ['sobe', 'cai'], com: '<b>O correto seria:</b> uma unidade <b>mais barata</b> que a média puxa a média para baixo.' },
    { id: 'yb-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ese', d: 2, k: 'yb-c15', q: 'O lucro econômico desconta da receita também o custo de oportunidade.', gab: 'C', com: 'Por isso, ele costuma ser <b>menor</b> que o contábil.' },
    { id: 'yb-ce09', b: 'Cebraspe', tipo: 'CE', s: 'ese', d: 2, k: 'yb-c16', q: 'Há economia de escala quando o custo médio de longo prazo cai à medida que a produção aumenta.', gab: 'C', com: 'Produzir <b>mais</b> deixa cada unidade mais barata.' },
    { id: 'yb-fgv01', b: 'FGV', tipo: 'ME', s: 'fun', d: 3, k: 'yb-c2', pg: '-kkkk', q: 'Com 4 trabalhadores, uma oficina faz 60 peças por dia. Com 5 trabalhadores, faz 70. O produto marginal do quinto trabalhador é:',
      alt: ['10;', '14;', '15;', '65;', '130.'], gab: 0, com: '70 − 60 = <b>10</b>.', ex: ['', 'É o produto médio com 5 trabalhadores.', 'É o produto médio com 4 trabalhadores.', 'Fez a média dos totais.', 'Somou os totais.'] },
    { id: 'yb-fgv02', b: 'FGV', tipo: 'ME', s: 'cus', d: 3, k: 'yb-c11', pg: 'kk-kk', q: 'Uma empresa tem custo fixo de 200 e custo variável de 15 por unidade. Ao produzir 40 unidades, o seu custo médio é:',
      alt: ['5;', '15;', '20;', '215;', '800.'], gab: 2, com: 'Total: 200 + 15 × 40 = 800. Médio: 800 ÷ 40 = <b>20</b>.', ex: ['É só o custo fixo médio.', 'É só o custo variável médio.', '', 'Somou 200 e 15.', 'É o custo total.'] },
    { id: 'yb-fgv03', b: 'FGV', tipo: 'ME', s: 'med', d: 3, k: 'yb-c12', pg: '-kkkk', q: 'O custo total de uma empresa é 500 para 10 unidades e 540 para 11 unidades. O custo marginal da 11ª unidade é:',
      alt: ['40;', '49;', '50;', '104;', '1.040.'], gab: 0, com: '540 − 500 = <b>40</b>.', ex: ['', 'É, aproximadamente, o custo médio de 11 unidades.', 'É o custo médio de 10 unidades.', 'Somou os totais e dividiu por 10.', 'Somou os custos totais.'] },
    { id: 'yb-fgv04', b: 'FGV', tipo: 'ME', s: 'lon', d: 3, k: 'yb-c6', pg: 'k-kkk', q: 'Em uma empresa, a produção é igual ao produto das quantidades de trabalho e de capital, ou seja, L × K. Se ela dobrar o trabalho e o capital, a produção:',
      alt: ['não mudará;', 'ficará 4 vezes maior;', 'triplicará;', 'dobrará;', 'ficará 8 vezes maior.'], gab: 1, com: '2L × 2K = 4 × L × K. Os rendimentos de escala são <b>crescentes</b>.', ex: ['Os dois fatores aumentaram.', '', 'O efeito é de 2 × 2, e não de 2 + 1.', 'Isso ocorreria com um só fator dobrado.', 'Seriam três fatores dobrados.'] },
    { id: 'yb-fgv05', b: 'FGV', tipo: 'ME', s: 'ese', d: 3, k: 'yb-c15', pg: 'cccc-', q: 'Uma pessoa largou um emprego em que ganhava 40 mil por ano para abrir uma loja. No primeiro ano, a loja teve receita de 100 mil e gastos pagos de 70 mil. O lucro contábil e o econômico foram, em mil:',
      alt: ['30 e 30;', '30 e 70;', '60 e 30;', '−10 e 30;', '30 e −10.'], gab: 4, com: 'Contábil: 100 − 70 = 30. Econômico: 30 − 40 = <b>−10</b>.', ex: ['Esqueceu o salário de que a pessoa abriu mão.', 'Somou os 40, em vez de subtrair.', 'O lucro contábil desconta os gastos pagos.', 'Trocou os dois lucros.', ''] },
    { id: 'yb-fgv06', b: 'FGV', tipo: 'ME', s: 'lon', d: 3, k: 'yb-c8', pg: 'cc-cc', q: 'Em uma fábrica, a última hora de trabalho rende 30 peças e custa 10. A última hora de máquina rende 40 peças e custa 20. Para produzir o mesmo com custo menor, a fábrica deve:',
      alt: ['manter a combinação;', 'usar mais máquina e menos trabalho;', 'usar mais trabalho e menos máquina;', 'usar só máquina, que rende mais peças por hora;', 'aumentar os dois fatores.'], gab: 2, com: 'Trabalho: 30 ÷ 10 = 3 por real. Máquina: 40 ÷ 20 = 2 por real.', ex: ['O rendimento por real ainda é diferente.', 'A máquina rende menos por real.', '', 'É preciso considerar o preço.', 'A produção aumentaria, e o custo também.'] },
    { id: 'yb-fgv07', b: 'FGV', tipo: 'ME', s: 'med', d: 3, k: 'yb-c11', pg: 'kk-kk', q: 'O custo total de uma empresa é dado por 100 + 10q + q². Quando ela produz 10 unidades, o custo médio é:',
      alt: ['10;', '20;', '30;', '40;', '300.'], gab: 2, com: 'Total: 100 + 100 + 100 = 300. Médio: 300 ÷ 10 = <b>30</b>.', ex: ['É só o custo fixo médio.', 'É só o custo variável médio.', '', 'Contou o custo fixo médio duas vezes.', 'É o custo total.'] },
    { id: 'yb-fcc01', b: 'FCC', tipo: 'ME', s: 'cus', d: 2, k: 'yb-c9', pg: '-cccc', q: 'O aluguel mensal de um galpão, que não depende da quantidade produzida, é um custo',
      alt: ['fixo.', 'variável.', 'marginal.', 'de oportunidade.', 'implícito.'], gab: 0, com: 'Ele é pago mesmo com a produção <b>parada</b>.', ex: ['', 'Ele mudaria com a produção.', 'Ele é o custo de mais uma unidade.', 'Ele é o valor da alternativa deixada de lado.', 'O aluguel é pago de fato.'] },
    { id: 'yb-fcc02', b: 'FCC', tipo: 'ME', s: 'cus', d: 3, k: 'yb-c9', pg: 'k-kkk', q: 'Com 50 unidades, uma empresa tem custo total de 900 e custo fixo de 300. O seu custo variável médio é',
      alt: ['6.', '12.', '18.', '24.', '600.'], gab: 1, com: '(900 − 300) ÷ 50 = 600 ÷ 50 = <b>12</b>.', ex: ['É o custo fixo médio.', '', 'É o custo médio total.', 'Somou o fixo médio e o total médio.', 'É o custo variável total.'] },
    { id: 'yb-fcc03', b: 'FCC', tipo: 'ME', s: 'lon', d: 2, k: 'yb-c5', pg: 'ccc-c', q: 'A isoquanta reúne as combinações de fatores que',
      alt: ['têm o mesmo custo.', 'dão o mesmo lucro.', 'usam a mesma quantidade de trabalho.', 'geram a mesma quantidade de produto.', 'têm o mesmo preço.'], gab: 3, com: 'Ela lembra a curva de <b>indiferença</b>, mas para a produção.', ex: ['Essa é a linha de isocusto.', 'O lucro depende também dos preços.', 'As quantidades mudam ao longo da curva.', '', 'Os preços não definem a curva.'] },
    { id: 'yb-fcc04', b: 'FCC', tipo: 'ME', s: 'fun', d: 3, k: 'yb-c4', pg: 'c-ccc', q: 'O produto total atinge o seu máximo quando o produto marginal é',
      alt: ['máximo.', 'zero.', 'igual ao produto médio.', 'crescente.', 'igual ao custo fixo.'], gab: 1, com: 'Enquanto o marginal é <b>positivo</b>, o total ainda cresce.', ex: ['O total ainda está crescendo.', '', 'Nesse ponto, é o médio que está no máximo.', 'O total ainda está crescendo.', 'São medidas diferentes.'] },
    { id: 'yb-fcc05', b: 'FCC', tipo: 'ME', s: 'fun', d: 2, k: 'yb-c2', pg: 'k-kkk', q: 'Uma equipe de 8 pessoas produz 120 peças por dia. O produto médio do trabalho é',
      alt: ['8.', '15.', '112.', '128.', '960.'], gab: 1, com: '120 ÷ 8 = <b>15</b>.', ex: ['É o número de pessoas.', '', 'Subtraiu 8 de 120.', 'Somou 120 e 8.', 'Multiplicou, em vez de dividir.'] },
    { id: 'yb-fcc06', b: 'FCC', tipo: 'ME', s: 'ese', d: 2, k: 'yb-c14', pg: 'cccc-', q: 'O valor da melhor alternativa de que se abre mão ao fazer uma escolha é o custo',
      alt: ['fixo.', 'contábil.', 'médio.', 'variável.', 'de oportunidade.'], gab: 4, com: 'Exemplo: o salário que se deixa de ganhar para <b>estudar</b>.', ex: ['Ele não depende da produção.', 'Ele registra os gastos.', 'Ele é o custo por unidade.', 'Ele muda com a produção.', ''] },
    { id: 'yb-fcc07', b: 'FCC', tipo: 'ME', s: 'med', d: 2, k: 'yb-c12', pg: 'cc-cc', q: 'O custo marginal é',
      alt: ['o custo total dividido pela quantidade.', 'o custo que não muda com a produção.', 'o aumento do custo total com uma unidade a mais.', 'a receita menos o custo.', 'a soma do custo fixo e do variável.'], gab: 2, com: 'Ele olha só para a <b>próxima</b> unidade.', ex: ['Esse é o custo médio.', 'Esse é o custo fixo.', '', 'Esse é o lucro.', 'Esse é o custo total.'] },
    { id: 'yb-fcc08', b: 'FCC', tipo: 'ME', s: 'cus', d: 1, k: 'yb-c9', pg: '-cccc', q: 'O custo total de uma empresa, no curto prazo, é a soma do custo',
      alt: ['fixo e do variável.', 'médio e do marginal.', 'fixo e do lucro.', 'marginal e da receita.', 'médio e do fixo.'], gab: 0, com: 'São as <b>duas partes</b> do custo no curto prazo.', ex: ['', 'Eles são custos por unidade.', 'O lucro não é custo contábil.', 'A receita não é custo.', 'O médio já é calculado a partir do total.'] },
    { id: 'yb-ce10', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 2, k: 'yb-c2', q: 'Se 5 trabalhadores fazem 100 peças e 6 fazem 114, o produto marginal do sexto é 14.', gab: 'C', com: 'É o que a <b>última pessoa</b> acrescenta: 114 − 100.' },
    { id: 'yb-ce11', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 2, k: 'yb-c4', pg: 'c', q: 'O produto total é máximo quando o produto marginal é máximo.', gab: 'E', x: ['máximo.', 'igual a zero.'], com: '<b>O correto seria:</b> enquanto o marginal é positivo, o total <b>ainda cresce</b>.' },
    { id: 'yb-ce12', b: 'Cebraspe', tipo: 'CE', s: 'lon', d: 1, k: 'yb-c5', q: 'Todos os pontos de uma isoquanta representam a mesma quantidade produzida.', gab: 'C', com: 'Muda só a <b>combinação</b> dos fatores.' },
    { id: 'yb-ce13', b: 'Cebraspe', tipo: 'CE', s: 'lon', d: 3, k: 'yb-c8', pg: 'i', q: 'Se a última hora de trabalho rende 4 peças por real, e a última hora de máquina rende 2, a empresa reduz o custo ao trocar trabalho por máquina.', gab: 'E', x: ['trabalho por máquina', 'máquina por trabalho'], com: '<b>O correto seria:</b> usa-se mais do fator que <b>rende mais por real</b>.' },
    { id: 'yb-ce14', b: 'Cebraspe', tipo: 'CE', s: 'cus', d: 1, k: 'yb-c9', pg: 'c', q: 'O custo variável é aquele que não muda com a quantidade produzida.', gab: 'E', x: ['não muda', 'muda'], com: '<b>O correto seria:</b> o que não muda é o <b>fixo</b>.' },
    { id: 'yb-ce15', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 1, k: 'yb-c11', q: 'Se o custo total de 20 unidades é 300, o custo médio é 15.', gab: 'C', com: '300 ÷ 20 = <b>15</b>.' },
    { id: 'yb-ce16', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 1, k: 'yb-c12', pg: 'c', q: 'O custo marginal é o custo total dividido pela quantidade produzida.', gab: 'E', x: ['o custo total dividido pela quantidade produzida', 'o custo de produzir mais uma unidade'], com: '<b>O correto seria:</b> a divisão dá o custo <b>médio</b>.' },
    { id: 'yb-ce17', b: 'Cebraspe', tipo: 'CE', s: 'ese', d: 1, k: 'yb-c14', q: 'O custo de oportunidade de uma escolha é o valor da melhor alternativa deixada de lado.', gab: 'C', com: 'Ele existe mesmo <b>sem pagamento</b> em dinheiro.' },
    { id: 'yb-fgv08', b: 'FGV', tipo: 'ME', s: 'fun', d: 2, k: 'yb-c1', pg: 'xx-xx', q: 'Uma padaria pode contratar mais gente em uma semana, mas leva um ano para ampliar o prédio. Neste mês, para a teoria da produção, ela está:',
      alt: ['no longo prazo, pois pode contratar;', 'no longo prazo, pois tem prédio;', 'no curto prazo, pois o prédio é fator fixo;', 'fora da teoria, pois é pequena;', 'no curto prazo, pois nenhum fator muda.'], gab: 2, com: 'Basta <b>um</b> fator fixo.', ex: ['O prédio ainda não muda.', 'No longo prazo, tudo muda.', '', 'O tamanho não importa.', 'O trabalho muda.'] },
    { id: 'yb-fgv09', b: 'FGV', tipo: 'ME', s: 'fun', d: 2, k: 'yb-c3', pg: 'c-cxx', q: 'Uma cozinha de tamanho fixo contratou mais cozinheiros. Os últimos acrescentaram cada vez menos pratos, embora o total ainda subisse. Isso ilustra:',
      alt: ['a deseconomia de escala;', 'a lei dos rendimentos decrescentes;', 'o lucro econômico zero;', 'o custo de oportunidade;', 'os rendimentos crescentes de escala.'], gab: 1, com: 'O <b>produto marginal</b> cai, com a cozinha fixa.', ex: ['Ela trata do longo prazo.', '', 'Ele trata de receita e custo.', 'Ele trata da alternativa deixada.', 'Neles, todos os fatores mudam.'] },
    { id: 'yb-fgv10', b: 'FGV', tipo: 'ME', s: 'fun', d: 2, k: 'yb-c4', pg: 'ccxx-', q: 'O produto marginal do 1º ao 5º trabalhador é 20, 15, 8, 0 e −4. A produção total é máxima com:',
      alt: ['1 trabalhador;', '5 trabalhadores;', 'mais de 5 trabalhadores;', '2 trabalhadores;', '3 ou 4 trabalhadores.'], gab: 4, com: 'Com 3, o total é 43; o 4º <b>nada acrescenta</b>.', ex: ['O segundo ainda acrescenta 15.', 'O quinto tira 4.', 'O marginal já é negativo.', 'O terceiro ainda acrescenta 8.', ''] },
    { id: 'yb-fgv11', b: 'FGV', tipo: 'ME', s: 'lon', d: 2, k: 'yb-c5', pg: '-xxxx', q: 'Com 4 pessoas e 2 máquinas, ou com 2 pessoas e 5 máquinas, uma gráfica faz 1.000 cartazes por dia. As duas combinações estão na mesma:',
      alt: ['isoquanta;', 'reta orçamentária;', 'curva de demanda;', 'curva de custo fixo;', 'curva de Engel.'], gab: 0, com: 'A <b>produção é a mesma</b> nos dois casos.', ex: ['', 'Ela é do consumidor.', 'Ela liga preço e quantidade.', 'Ela trata de custo.', 'Ela liga renda e consumo.'] },
    { id: 'yb-fgv12', b: 'FGV', tipo: 'ME', s: 'lon', d: 2, k: 'yb-c7', pg: 'xxx-x', q: 'Em uma função Cobb-Douglas, o expoente do trabalho é 0,7, e o do capital é 0,5. Se todos os fatores dobrarem, a produção:',
      alt: ['dobrará;', 'aumentará menos que o dobro;', 'ficará igual;', 'aumentará mais que o dobro;', 'cairá.'], gab: 3, com: 'A soma é <b>1,2</b>, maior que 1.', ex: ['Isso exige soma igual a 1.', 'Isso exige soma menor que 1.', 'Mais fatores elevam a produção.', '', 'Mais fatores elevam a produção.'] },
    { id: 'yb-fgv13', b: 'FGV', tipo: 'ME', s: 'cus', d: 2, k: 'yb-c9', pg: 'iii-i', q: 'Em uma fábrica de sucos, é custo variável:',
      alt: ['o aluguel do galpão;', 'o seguro anual do prédio;', 'o salário fixo do vigia;', 'a fruta usada na produção;', 'a taxa anual de licença.'], gab: 3, com: 'Mais suco exige <b>mais fruta</b>.', ex: ['Ele não muda com a produção.', 'Ele não muda com a produção.', 'Ele não muda com a produção.', '', 'Ela não muda com a produção.'] },
    { id: 'yb-fgv14', b: 'FGV', tipo: 'ME', s: 'cus', d: 2, k: 'yb-c10', pg: 'ccxx-', q: 'Uma gráfica tem custo fixo de 6.000 por mês. Se passar de 1.000 para 3.000 livros, o custo fixo por livro passará de:',
      alt: ['6 para 18;', '6 para 6;', '6 para 3;', '2 para 6;', '6 para 2.'], gab: 4, com: '6.000 ÷ 1.000 = 6; 6.000 ÷ 3.000 = <b>2</b>.', ex: ['Ele cai com mais produção.', 'O total é que não muda.', 'A produção triplicou.', 'A ordem está trocada.', ''] },
    { id: 'yb-fgv15', b: 'FGV', tipo: 'ME', s: 'med', d: 3, k: 'yb-c13', pg: '-xxxx', q: 'Com 100 unidades, o custo médio de uma empresa é 20, e o custo marginal da próxima unidade é 26. Se ela produzir mais uma, o custo médio:',
      alt: ['subirá;', 'ficará em 20;', 'cairá;', 'irá a 26;', 'irá a zero.'], gab: 0, com: 'A unidade nova custa <b>mais</b> que a média.', ex: ['', 'Isso exige marginal igual à média.', 'Isso exige marginal menor que a média.', 'Ele sobe pouco, e não até 26.', 'Isso não ocorre.'] },
    { id: 'yb-fgv16', b: 'FGV', tipo: 'ME', s: 'ese', d: 2, k: 'yb-c14', pg: 'c-cxx', q: 'Marta tem uma sala própria. Pode alugá-la por 1.500 ou por 1.200, a outro interessado, ou usá-la como escritório. Se a usar, o custo de oportunidade será:',
      alt: ['zero, pois a sala é dela;', '1.500;', '2.700;', '1.200;', '300.'], gab: 1, com: 'Conta só a <b>melhor</b> alternativa.', ex: ['Ela deixa de receber o aluguel.', '', 'Ela não poderia alugar aos dois.', 'Essa não é a melhor alternativa.', 'Isso é a diferença entre as ofertas.'] },
    { id: 'yb-fgv17', b: 'FGV', tipo: 'ME', s: 'ese', d: 2, k: 'yb-c16', pg: 'xx-xx', q: 'Uma montadora dobrou a fábrica e a produção, e o custo médio de cada carro caiu de 50 mil para 42 mil. Houve:',
      alt: ['deseconomia de escala;', 'rendimentos marginais decrescentes;', 'economia de escala;', 'aumento do custo fixo médio;', 'prejuízo contábil.'], gab: 2, com: 'Produz mais, e o custo médio <b>cai</b>.', ex: ['Nela, o custo médio sobe.', 'Eles são do curto prazo.', '', 'O texto fala do custo médio total, que caiu.', 'O texto não informa a receita.'] },
    { id: 'yb-fcc09', b: 'FCC', tipo: 'ME', s: 'fun', d: 1, k: 'yb-c1', pg: '-xxxx', q: 'Na teoria da produção, longo prazo é o período em que',
      alt: ['todos os fatores podem mudar.', 'só o trabalho muda.', 'passam mais de dez anos.', 'o capital é fixo.', 'não há custo.'], gab: 0, com: 'Não há <b>fator fixo</b>.', ex: ['', 'Isso é curto prazo.', 'Não há número certo de anos.', 'Isso é curto prazo.', 'Sempre há custo.'] },
    { id: 'yb-fcc10', b: 'FCC', tipo: 'ME', s: 'fun', d: 1, k: 'yb-c3', pg: 'x-xxx', q: 'Pela lei dos rendimentos decrescentes, com os demais fatores fixos, o aumento de um fator faz cair, a partir de certo ponto, o seu',
      alt: ['custo fixo.', 'produto marginal.', 'preço.', 'custo total.', 'uso.'], gab: 1, com: 'O <b>total</b> ainda pode crescer.', ex: ['Ele não muda.', '', 'Ela não trata de preço.', 'Ele aumenta.', 'O uso é que aumenta.'] },
    { id: 'yb-fcc11', b: 'FCC', tipo: 'ME', s: 'lon', d: 1, k: 'yb-c6', pg: 'ccx-x', q: 'Uma empresa dobrou todos os fatores, e a produção passou de 100 para 180. Há rendimentos de escala',
      alt: ['crescentes.', 'constantes.', 'nulos.', 'decrescentes.', 'negativos.'], gab: 3, com: 'A produção subiu <b>menos que o dobro</b>.', ex: ['Isso exige mais de 200.', 'Isso exige 200.', 'A produção subiu.', '', 'A produção subiu.'] },
    { id: 'yb-fcc12', b: 'FCC', tipo: 'ME', s: 'lon', d: 2, k: 'yb-c7', pg: 'xxxx-', q: 'A função Cobb-Douglas com expoentes 0,4 e 0,3 apresenta rendimentos de escala',
      alt: ['crescentes, pois a soma é maior que 1.', 'constantes, pois a soma é 1.', 'constantes, pois os expoentes são fixos.', 'crescentes, pois os expoentes são positivos.', 'decrescentes, pois a soma é menor que 1.'], gab: 4, com: 'A soma é <b>0,7</b>.', ex: ['A soma é 0,7.', 'A soma é 0,7.', 'O que conta é a soma.', 'O que conta é a soma.', ''] },
    { id: 'yb-fcc13', b: 'FCC', tipo: 'ME', s: 'lon', d: 2, k: 'yb-c8', pg: 'ix-xx', q: 'A última unidade de trabalho rende 12 e custa 3. A última de capital rende 20 e custa 10. Para reduzir o custo da mesma produção, deve-se usar',
      alt: ['mais capital e menos trabalho.', 'menos dos dois.', 'mais trabalho e menos capital.', 'a mesma combinação.', 'só o capital.'], gab: 2, com: 'O trabalho rende <b>4</b> por real; o capital, 2.', ex: ['O capital rende menos por real.', 'A produção cairia.', '', 'Os rendimentos por real são diferentes.', 'O capital rende menos por real.'] },
    { id: 'yb-fcc14', b: 'FCC', tipo: 'ME', s: 'cus', d: 1, k: 'yb-c10', pg: 'xx-xx', q: 'Quando a produção aumenta, no curto prazo, o custo fixo médio',
      alt: ['aumenta.', 'fica constante.', 'diminui.', 'fica igual ao marginal.', 'vai a zero de imediato.'], gab: 2, com: 'O mesmo valor é dividido por <b>mais unidades</b>.', ex: ['Ele é dividido por mais unidades.', 'Constante é o custo fixo total.', '', 'Não há essa relação.', 'Ele cai aos poucos.'] },
    { id: 'yb-fcc15', b: 'FCC', tipo: 'ME', s: 'med', d: 2, k: 'yb-c11', pg: 'ccxx-', q: 'Uma empresa tem custo fixo de 400 e custo variável total de 600 para fazer 50 unidades. O custo médio é',
      alt: ['8.', '12.', '1.000.', '4.', '20.'], gab: 4, com: '(400 + 600) ÷ 50 = <b>20</b>.', ex: ['Isso é o fixo médio.', 'Isso é o variável médio.', 'Isso é o custo total.', 'Isso é a diferença entre os médios.', ''] },
    { id: 'yb-fcc16', b: 'FCC', tipo: 'ME', s: 'med', d: 1, k: 'yb-c13', pg: 'x-xxx', q: 'No ponto em que o custo médio é mínimo, o custo marginal é',
      alt: ['zero.', 'igual ao médio.', 'menor que o médio.', 'maior que o médio.', 'máximo.'], gab: 1, com: 'A curva do marginal <b>corta</b> a do médio nesse ponto.', ex: ['Ele é igual ao médio.', '', 'Aí o médio ainda cai.', 'Aí o médio já sobe.', 'Ele continua a subir depois.'] },
    { id: 'yb-fcc17', b: 'FCC', tipo: 'ME', s: 'ese', d: 2, k: 'yb-c15', pg: 'xxx-x', q: 'O lucro econômico difere do lucro contábil porque também desconta',
      alt: ['o custo fixo.', 'os salários pagos.', 'os impostos sobre a venda.', 'o custo de oportunidade.', 'a matéria-prima.'], gab: 3, com: 'Por isso ele é, em regra, <b>menor</b>.', ex: ['O contábil também o desconta.', 'O contábil também os desconta.', 'O contábil também os desconta.', '', 'O contábil também a desconta.'] },
    { id: 'yb-fcc18', b: 'FCC', tipo: 'ME', s: 'ese', d: 1, k: 'yb-c16', pg: '-xxxx', q: 'Há economia de escala quando, com o aumento da produção no longo prazo, o custo médio',
      alt: ['cai.', 'fica constante.', 'sobe.', 'iguala o fixo.', 'iguala o preço.'], gab: 0, com: 'É a marca do <b>monopólio natural</b>.', ex: ['', 'Isso é escala constante.', 'Isso é deseconomia de escala.', 'No longo prazo, não há custo fixo.', 'Isso não define escala.'] }
  ]
});
