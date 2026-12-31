/* Central de Estudos — Matemática Financeira › Taxas de juros. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'mf-taxas', revisado: '2026-12-26',
  fontes: 'Fórmulas consagradas da matemática financeira; exemplos e contas próprios, conferidos por cálculo',
  novo: 1,
  resumo: [
    { t: '📏 Taxas proporcionais', ini: 'é a regra de três das taxas. Se são 12% em 12 meses, dá 1% por mês. Só dividir ou multiplicar.', h: `
      <p>A razão entre as taxas é a <b>mesma razão entre os prazos</b>.</p>
      <div class="ce-fx"><div class="ce-az"><b>24% ao ano</b></div><div><b>12% ao semestre</b></div><div><b>6% ao trimestre</b></div><div class="ce-vd"><b>2% ao mês</b></div></div>`,
      av: ['Nos juros <b>simples</b>, proporcionais são também <b>equivalentes</b>.', 'Nos <b>compostos</b>, não são.', 'Proporcional se acha <b>dividindo ou multiplicando</b>.'] },
    { t: '⚖️ Taxas equivalentes', ini: 'são taxas de prazos diferentes que, no fim, deixam o mesmo dinheiro na conta. Nos juros compostos, é preciso contar os juros sobre juros.', h: `
      <div class="ce-cx ce-az"><b>Equivalentes</b><b>Mesmo capital e mesmo prazo dão o mesmo montante</b>. Nos compostos: <b>1 + i maior = (1 + i menor)<sup>n</sup></b>.</div>
      <div class="ce-cp"><div class="ce-vd"><b>Do menor para o maior</b><b>Eleve</b> à potência. 10% ao mês → 1,1² = 1,21 → <b>21% ao bimestre</b>.</div><div class="ce-am"><b>Do maior para o menor</b>Tire a <b>raiz</b>. 44% ao bimestre → √1,44 = 1,2 → <b>20% ao mês</b>.</div></div>`,
      av: ['44% ao bimestre <b>não é</b> 22% ao mês nos compostos.', 'Opere com <b>1 + i</b>, e não só com a taxa.', 'n é quantas vezes o prazo <b>menor</b> cabe no maior.'] },
    { t: '🏷️ Taxa nominal', ini: 'é a taxa “de vitrine”. O banco anuncia 24% ao ano, mas cobra juros todo mês. O número anunciado não é o que você paga no fim.', h: `
      <div class="ce-cp"><div class="ce-am"><b>Nominal</b><small>24% ao ano, com capitalização mensal</small>Unidade da taxa <b>diferente</b> do período de capitalização</div><div class="ce-vd"><b>Efetiva</b><small>2% ao mês, com capitalização mensal</small>As duas unidades são <b>iguais</b></div></div>`,
      av: ['“2% ao mês”, sem mais nada, é <b>efetiva</b>.', 'Compare as <b>duas unidades</b>: diferentes, é nominal.', 'A nominal <b>não entra direto</b> na fórmula.'] },
    { t: '🔄 Da nominal para a efetiva', ini: 'são dois passos: primeiro divide para achar a taxa de cada período; depois eleva para juntar todos os períodos.', h: `
      <div class="ce-pa"><div><b>Divida</b> a nominal pelo número de capitalizações. 20% ao ano, capitalização semestral → 20% ÷ 2 = <b>10% ao semestre</b></div><div><b>Eleve</b> para chegar ao prazo pedido. 1,1² = 1,21 → <b>21% ao ano</b></div></div>
      <p><b>Potências úteis:</b> 1,01<sup>12</sup> ≈ 1,1268 · 1,03<sup>3</sup> ≈ 1,0927 · 1,05² = 1,1025.</p>`,
      av: ['O erro clássico é <b>parar na divisão</b>.', 'Outro erro é usar a <b>nominal direto</b> na fórmula.', 'Primeiro <b>divide</b>, depois <b>eleva</b>.'] },
    { t: '⏱️ Frequência da capitalização', ini: 'quanto mais vezes por ano os juros entram na conta, mais juros sobre juros você tem. No limite, eles entram a todo instante.', h: `
      <div class="ce-cx ce-az"><b>Mesma taxa nominal</b><b>Mais capitalizações, maior</b> a taxa efetiva.</div>
      <div class="ce-cx ce-az"><b>🧮 Capitalização contínua: M = C × e<sup>i × n</sup></b>Juros a todo instante, com e ≈ 2,718. R$ 1.000 a 10% ao ano por 1 ano, com e<sup>0,1</sup> ≈ 1,1052: M ≈ <b>R$ 1.105,20</b>.</div>`,
      av: ['Com <b>uma</b> capitalização por ano, nominal e efetiva anuais são <b>iguais</b>.', 'Com mais de uma, a <b>efetiva</b> é maior que a nominal.', 'Na contínua, o <b>e</b> substitui o (1 + i).'] }
  ],
  bizus: ['Proporcional: só divide ou multiplica.', 'Equivalente: do menor para o maior, eleve; do maior para o menor, tire a raiz.', 'Unidades diferentes na mesma frase? É nominal.', 'Nominal: primeiro divide, depois eleva.', 'Capitaliza mais vezes, rende mais.'],
  jogos: [
    { id: 'tx-j1', tipo: 'liga', t: 'Qual a taxa proporcional a 24% ao ano?', op: ['2%', '6%', '12%'], itens: [
      { q: 'Ao mês', r: 0, e: '24 ÷ 12.' }, { q: 'Ao trimestre', r: 1, e: '24 ÷ 4.' }, { q: 'Ao semestre', r: 2, e: '24 ÷ 2.' }] },
    { id: 'tx-j2', tipo: 'liga', t: 'Juros compostos: qual a equivalente?', op: ['21%', '44%', '10%'], itens: [
      { q: '10% ao mês → ao bimestre', r: 0, e: '1,1² = 1,21.' }, { q: '20% ao mês → ao bimestre', r: 1, e: '1,2² = 1,44.' }, { q: '21% ao bimestre → ao mês', r: 2, e: '√1,21 = 1,1.' }] },
    { id: 'tx-j3', tipo: 'separa', t: 'Nominal ou efetiva?', op: ['Nominal', 'Efetiva'], itens: [
      { q: '12% ao ano, capitalização mensal', r: 0, e: 'Unidades diferentes.' }, { q: '3% ao mês, capitalização mensal', r: 1, e: 'Mesma unidade.' }, { q: '18% ao ano, capitalização semestral', r: 0, e: 'Unidades diferentes.' }] },
    { id: 'tx-j4', tipo: 'liga', t: 'Qual a efetiva por período de capitalização?', op: ['1%', '5%', '10%'], itens: [
      { q: '12% ao ano, capitalização mensal', r: 0, e: '12 ÷ 12.' }, { q: '20% ao ano, capitalização trimestral', r: 1, e: '20 ÷ 4.' }, { q: '20% ao ano, capitalização semestral', r: 2, e: '20 ÷ 2.' }] },
    { id: 'tx-j5', tipo: 'caca', t: 'Ache a palavra que a banca trocou', itens: [
      { q: 'Com mais capitalizações no ano, a taxa efetiva é [menor].', c: 'maior', e: 'Há mais juros sobre juros.' }, { q: 'Com capitalização anual, as taxas nominal e efetiva anuais são [diferentes].', c: 'iguais', e: 'Só há uma capitalização no ano.' }] }
  ],
  lei: [],
  subs: [['prop', 'Proporcionais'], ['eqv', 'Equivalentes'], ['nom', 'Nominal e efetiva'], ['cap', 'Frequência da capitalização']],
  tec: [],
  cards: [
    { id: 'tx-c1', f: 'Taxas proporcionais são equivalentes em qual regime?', v: 'Só nos juros <b>simples</b>.' },
    { id: 'tx-c2', f: 'Como reconhecer uma taxa <b>nominal</b>?', v: 'A unidade da taxa é <b>diferente</b> da capitalização.' },
    { id: 'tx-c3', f: 'Da nominal para a efetiva: quais passos?', v: '1. <b>Divida</b> pelas capitalizações<br>2. <b>Eleve</b> ao prazo pedido' },
    { id: 'tx-c4', f: 'Compostos: 10% ao mês equivalem a quanto ao bimestre?', v: '<b>21%</b><br>(1,1² = 1,21)' },
    { id: 'tx-c5', f: 'Compostos: do prazo maior para o menor, o que fazer?', v: 'Tirar a <b>raiz</b> de 1 + i.' },
    { id: 'tx-c6', f: 'Mais capitalizações, mesma nominal: a efetiva…', v: '<b>Aumenta</b>.' },
    { id: 'tx-c7', f: 'Montante na capitalização <b>contínua</b>?', v: 'M = <b>C × e<sup>i × n</sup></b>' },
    { id: 'tx-c8', f: 'Como achar a taxa proporcional?', v: '<b>Divida ou multiplique</b> pela razão dos prazos.' }
  ],
  questoes: [
    { id: 'tx-ce01', b: 'Cebraspe', tipo: 'CE', s: 'prop', d: 1, k: 'tx-c1', q: 'No regime de juros simples, as taxas de 1,5% ao mês e 18% ao ano são equivalentes.', gab: 'C', com: '1,5% × 12 = <b>18%</b>. Nos juros simples, taxas proporcionais são também equivalentes.' },
    { id: 'tx-ce02', b: 'Cebraspe', tipo: 'CE', s: 'nom', d: 2, k: 'tx-c3', pg: 'k', q: 'Considerando-se 1,01<sup>12</sup> = 1,1268, a taxa nominal de 12% ao ano, com capitalização mensal, corresponde à taxa efetiva de 12% ao ano.', gab: 'E', x: ['efetiva de 12% ao ano', 'efetiva de 12,68% ao ano'], com: '<b>O correto seria:</b> 12% ÷ 12 = 1% ao mês. Depois, 1,01<sup>12</sup> = 1,1268, ou seja, <b>12,68% ao ano</b>.' },
    { id: 'tx-ce03', b: 'Cebraspe', tipo: 'CE', s: 'eqv', d: 2, k: 'tx-c4', pg: 'k', q: 'No regime de juros compostos, a taxa de 10% ao mês equivale à taxa de 20% ao bimestre.', gab: 'E', x: ['20% ao bimestre', '21% ao bimestre'], com: '<b>O correto seria:</b> 1,1² = 1,21, ou seja, <b>21% ao bimestre</b>. Multiplicar por 2 só vale nos juros simples.' },
    { id: 'tx-ce04', b: 'Cebraspe', tipo: 'CE', s: 'nom', d: 2, k: 'tx-c2', q: 'Se a taxa nominal é de 24% ao ano, com capitalização mensal, a taxa efetiva mensal é de 2%.', gab: 'C', com: 'O primeiro passo é dividir pelo número de capitalizações: 24% ÷ 12 = <b>2% ao mês</b>.' },
    { id: 'tx-ce05', b: 'Cebraspe', tipo: 'CE', s: 'eqv', d: 3, k: 'tx-c5', q: 'No regime de juros compostos, a taxa mensal equivalente a 44% ao bimestre é de 20%.', gab: 'C', com: 'Do prazo maior para o menor, tira-se a raiz: √1,44 = 1,2, ou seja, <b>20% ao mês</b>.' },
    { id: 'tx-ce06', b: 'Cebraspe', tipo: 'CE', s: 'cap', d: 2, k: 'tx-c6', q: 'Mantida a mesma taxa nominal anual, a troca da capitalização semestral pela mensal aumenta a taxa efetiva anual.', gab: 'C', com: 'Com mais capitalizações no ano, há mais juros sobre juros, e a taxa efetiva <b>aumenta</b>.' },
    { id: 'tx-ce07', b: 'Cebraspe', tipo: 'CE', s: 'prop', d: 3, k: 'tx-c1', pg: 'c', q: 'No regime de juros compostos, 2% ao mês e 24% ao ano, aplicadas ao mesmo capital por um ano, produzem o mesmo montante.', gab: 'E', x: ['produzem o mesmo montante', 'produzem montantes diferentes'], com: '<b>O correto seria:</b> os montantes são <b>diferentes</b>. As taxas são proporcionais, mas 1,02<sup>12</sup> é maior que 1,24: nos compostos, proporcional não é equivalente.' },
    { id: 'tx-ce08', b: 'Cebraspe', tipo: 'CE', s: 'nom', d: 3, k: 'tx-c3', q: 'A taxa nominal de 20% ao ano, com capitalização semestral, corresponde à taxa efetiva de 21% ao ano.', gab: 'C', com: '20% ÷ 2 = 10% ao semestre. Depois, 1,1² = 1,21, ou seja, <b>21% ao ano</b>.' },
    { id: 'tx-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cap', d: 3, k: 'tx-c7', pg: 'c', q: 'Na capitalização contínua, à taxa i por período, o montante após n períodos é dado por C × (1 + i × n).', gab: 'E', x: ['C × (1 + i × n)', 'C × e<sup>i × n</sup>'], com: '<b>O correto seria:</b> <b>C × e<sup>i × n</sup></b>. A fórmula do item é a dos juros simples.' },
    { id: 'tx-fgv01', b: 'FGV', tipo: 'ME', s: 'nom', d: 2, k: 'tx-c3', pg: 'kk-kk', q: 'Um banco cobra 36% ao ano, com capitalização mensal. Considerando 1,03³ = 1,0927, a taxa efetiva trimestral é de:',
      alt: ['3,00%;', '9,00%;', '9,27%;', '12,00%;', '27,81%.'], gab: 2, com: '36% ÷ 12 = 3% ao mês. Em três meses, 1,03³ = 1,0927, ou seja, <b>9,27%</b>.', ex: ['É a taxa efetiva mensal.', 'É a taxa proporcional: só multiplica 3% por 3.', '', 'Divide 36% por 3, como se houvesse três trimestres no ano.', 'Multiplica 9,27% por 3 sem necessidade.'] },
    { id: 'tx-fgv02', b: 'FGV', tipo: 'ME', s: 'eqv', d: 2, k: 'tx-c4', pg: 'kkk-k', q: 'No regime de juros compostos, a taxa anual equivalente a 10% ao semestre é de:',
      alt: ['5%;', '10,5%;', '20%;', '21%;', '22%.'], gab: 3, com: 'O ano tem 2 semestres: 1,1² = 1,21, ou seja, <b>21%</b>.', ex: ['Divide por 2, em vez de elevar ao quadrado.', 'É a metade de 21%.', 'É a taxa proporcional, usada nos juros simples.', '', '1,1² é 1,21, e não 1,22.'] },
    { id: 'tx-fgv03', b: 'FGV', tipo: 'ME', s: 'eqv', d: 3, k: 'tx-c5', pg: 'k-kkk', q: 'Um capital aplicado a juros compostos cresceu 69% em dois anos. A taxa anual da aplicação foi de:',
      alt: ['13%;', '30%;', '33%;', '34,5%;', '35%.'], gab: 1, com: '(1 + i)² = 1,69. Então 1 + i = √1,69 = 1,3 e i = <b>30%</b>.', ex: ['√1,69 é 1,3, e não 1,13.', '', '1,33² = 1,7689.', 'Divide 69% por 2, como nos juros simples.', '1,35² = 1,8225.'] },
    { id: 'tx-fgv04', b: 'FGV', tipo: 'ME', s: 'cap', d: 3, k: 'tx-c7', pg: 'kkkk-', q: 'O capital de R$ 10.000,00 foi aplicado por 2 anos à taxa de 10% ao ano, com capitalização contínua. Considerando e<sup>0,2</sup> = 1,2214, o montante é de:',
      alt: ['R$ 2.214,00;', 'R$ 11.052,00;', 'R$ 12.000,00;', 'R$ 12.100,00;', 'R$ 12.214,00.'], gab: 4, com: 'M = C × e<sup>i × n</sup> = 10.000 × e<sup>0,1 × 2</sup> = 10.000 × 1,2214 = <b>R$ 12.214,00</b>.', ex: ['São os juros, e não o montante.', 'É o montante de um único ano.', 'É o montante a juros simples.', 'É o montante com capitalização anual.', ''] },
    { id: 'tx-fgv05', b: 'FGV', tipo: 'ME', s: 'nom', d: 2, k: 'tx-c3', pg: 'kk-kk', q: 'Uma empresa tomou R$ 5.000,00 por um ano, à taxa de 20% ao ano, com capitalização semestral. O valor a pagar no fim do prazo é de:',
      alt: ['R$ 5.500,00;', 'R$ 6.000,00;', 'R$ 6.050,00;', 'R$ 6.655,00;', 'R$ 7.200,00.'], gab: 2, com: '20% ÷ 2 = 10% ao semestre. M = 5.000 × 1,1² = 5.000 × 1,21 = <b>R$ 6.050,00</b>.', ex: ['Conta um único semestre.', 'Usa a nominal como se fosse efetiva anual.', '', 'Conta três semestres.', 'Aplica 20% em cada semestre.'] },
    { id: 'tx-fgv06', b: 'FGV', tipo: 'ME', s: 'prop', d: 2, k: 'tx-c8', pg: 'kkk-k', q: 'No regime de juros simples, a taxa anual proporcional a 4,5% ao bimestre é de:',
      alt: ['9%;', '13,5%;', '18%;', '27%;', '54%.'], gab: 3, com: 'O ano tem 6 bimestres: 4,5% × 6 = <b>27%</b>.', ex: ['É a taxa de 2 bimestres.', 'É a taxa de um semestre.', 'Multiplica por 4, como se a taxa fosse trimestral.', '', 'Multiplica por 12, como se a taxa fosse mensal.'] },
    { id: 'tx-fgv07', b: 'FGV', tipo: 'ME', s: 'cap', d: 2, k: 'tx-c6', pg: 'xxxx-', q: 'Cinco bancos cobram a mesma taxa nominal de 24% ao ano e só diferem na capitalização. A maior taxa efetiva anual é a do banco com capitalização:',
      alt: ['anual;', 'semestral;', 'bimestral;', 'trimestral;', 'mensal.'], gab: 4, com: 'Quanto <b>mais capitalizações</b> no ano, maior a taxa efetiva. A mensal tem 12.', ex: ['Só 1 capitalização: a efetiva fica em 24%.', 'São só 2 capitalizações no ano.', 'São só 6 capitalizações no ano.', 'São só 4 capitalizações no ano.', ''] },
    { id: 'tx-fcc01', b: 'FCC', tipo: 'ME', s: 'prop', d: 1, k: 'tx-c8', pg: 'k-kkk', q: 'No regime de juros simples, a taxa trimestral proporcional a 30% ao ano é',
      alt: ['5%.', '7,5%.', '10%.', '15%.', '120%.'], gab: 1, com: 'O ano tem 4 trimestres: 30% ÷ 4 = <b>7,5%</b>.', ex: ['É a taxa bimestral.', '', 'Divide por 3, como se o ano tivesse 3 trimestres.', 'É a taxa semestral.', 'Multiplica por 4, em vez de dividir.'] },
    { id: 'tx-fcc02', b: 'FCC', tipo: 'ME', s: 'nom', d: 2, k: 'tx-c3', pg: 'kk-kk', q: 'A taxa efetiva anual correspondente a 10% ao ano, com capitalização semestral, é',
      alt: ['5%.', '10%.', '10,25%.', '10,5%.', '21%.'], gab: 2, com: '10% ÷ 2 = 5% ao semestre. Depois, 1,05² = 1,1025, ou seja, <b>10,25%</b>.', ex: ['É a taxa efetiva semestral.', 'É a taxa nominal.', '', '1,05² é 1,1025, e não 1,105.', 'Aplica 10% em cada semestre.'] },
    { id: 'tx-fcc03', b: 'FCC', tipo: 'ME', s: 'eqv', d: 2, k: 'tx-c4', pg: 'kkk-k', q: 'No regime de juros compostos, a taxa trimestral equivalente a 20% ao mês é',
      alt: ['20%.', '44%.', '60%.', '72,8%.', '172,8%.'], gab: 3, com: '1,2³ = 1,728, ou seja, <b>72,8%</b>.', ex: ['É a própria taxa mensal.', 'É a taxa bimestral: 1,2².', 'É a taxa proporcional: 20% × 3.', '', 'É o fator 1,728 lido como taxa: faltou subtrair 1.'] },
    { id: 'tx-fcc04', b: 'FCC', tipo: 'ME', s: 'eqv', d: 3, k: 'tx-c5', pg: 'k-kkk', q: 'No regime de juros compostos, a taxa mensal equivalente a 33,1% ao trimestre é',
      alt: ['9%.', '10%.', '11,03%.', '11%.', '15%.'], gab: 1, com: '(1 + i)³ = 1,331. Como 1,1³ = 1,331, i = <b>10%</b>.', ex: ['1,09³ é cerca de 1,295.', '', 'Divide 33,1% por 3, como nos juros simples.', '1,11³ é cerca de 1,368.', '1,15³ é cerca de 1,521.'] },
    { id: 'tx-fcc05', b: 'FCC', tipo: 'ME', s: 'nom', d: 3, k: 'tx-c3', pg: 'kkk-k', q: 'Um financiamento com capitalização semestral tem taxa efetiva de 44% ao ano. A taxa nominal anual é',
      alt: ['10%.', '20%.', '22%.', '40%.', '44%.'], gab: 3, com: 'Ao semestre: √1,44 = 1,2, ou seja, 20%. A nominal é a proporcional: 20% × 2 = <b>40%</b>.', ex: ['Divide a taxa semestral por 2, em vez de multiplicar.', 'É a taxa efetiva semestral.', 'Divide a efetiva por 2, em vez de tirar a raiz.', '', 'É a taxa efetiva anual.'] },
    { id: 'tx-fcc06', b: 'FCC', tipo: 'ME', s: 'cap', d: 2, k: 'tx-c6', pg: 'rr-ci', q: 'Sobre taxas de juros positivas, é correto afirmar que,',
      alt: ['com capitalização mensal, a taxa nominal anual supera a efetiva anual.', 'com capitalização anual, a taxa efetiva anual supera a nominal anual.', 'para a mesma taxa nominal anual, mais capitalizações no ano elevam a taxa efetiva.', 'nos juros compostos, taxas proporcionais são equivalentes.', 'na taxa nominal, a unidade da taxa é igual ao período de capitalização.'], gab: 2, com: 'Mais capitalizações geram mais juros sobre juros. Por isso, a taxa <b>efetiva aumenta</b>.', ex: ['É o contrário: a efetiva supera a nominal.', 'Com uma capitalização, as duas são iguais.', '', 'Isso só vale nos juros simples.', 'Essa é a taxa efetiva; na nominal, são diferentes.'] },
    { id: 'tx-fcc07', b: 'FCC', tipo: 'ME', s: 'nom', d: 2, k: 'tx-c3', pg: 'k-kkk', q: 'O capital de R$ 2.000,00 foi aplicado por 2 meses à taxa de 12% ao ano, com capitalização mensal. O montante foi de',
      alt: ['R$ 2.040,00.', 'R$ 2.040,20.', 'R$ 2.240,00.', 'R$ 2.480,00.', 'R$ 2.508,80.'], gab: 1, com: '12% ÷ 12 = 1% ao mês. M = 2.000 × 1,01² = 2.000 × 1,0201 = <b>R$ 2.040,20</b>.', ex: ['É o montante a juros simples.', '', 'Aplica a taxa do ano inteiro.', 'Aplica 12% em cada mês, sem juros sobre juros.', 'Aplica 12% em cada mês.'] },
    { id: 'tx-fcc08', b: 'FCC', tipo: 'ME', s: 'prop', d: 2, k: 'tx-c8', pg: 'k-kkk', q: 'No regime de juros simples e com ano comercial de 360 dias, a taxa anual proporcional a 0,1% ao dia é',
      alt: ['3%.', '36%.', '36,5%.', '43,3%.', '360%.'], gab: 1, com: '0,1% × 360 = <b>36%</b>.', ex: ['É a taxa de um mês de 30 dias.', '', 'Usa o ano de 365 dias.', 'É a taxa anual aproximada nos juros compostos.', 'Lê 0,1% ao dia como 1%.'] },
    { id: 'tx-ce10', b: 'Cebraspe', tipo: 'CE', s: 'prop', d: 1, k: 'tx-c8', q: 'A taxa bimestral proporcional a 18% ao ano é de 3%.', gab: 'C', com: 'Um ano tem 6 bimestres: 18 ÷ 6 = <b>3</b>.' },
    { id: 'tx-fgv08', b: 'FGV', tipo: 'ME', s: 'prop', d: 2, k: 'tx-c1', pg: 'ixxx-', q: 'Um cartaz diz que 2% ao mês e 24% ao ano “dão na mesma”. Para o prazo de um ano, a frase é verdadeira:',
      alt: ['só nos juros compostos;', 'nos juros simples e nos compostos;', 'só se não houver inflação;', 'em nenhum regime;', 'só nos juros simples.'], gab: 4, com: 'Nos compostos, 2% ao mês dão <b>mais</b> que 24% ao ano.', ex: ['Está invertido.', 'Nos compostos, há juros sobre juros.', 'A inflação não muda a conta.', 'Nos simples, é verdadeira.', ''] },
    { id: 'tx-fgv09', b: 'FGV', tipo: 'ME', s: 'nom', d: 1, k: 'tx-c2', pg: 'xxxx-', q: 'Entre os anúncios a seguir, o que traz taxa nominal é:',
      alt: ['1% ao mês, com capitalização mensal;', '6% ao semestre, com capitalização semestral;', '10% ao ano, com capitalização anual;', '3% ao trimestre, com capitalização trimestral;', '12% ao ano, com capitalização mensal.'], gab: 4, com: 'A taxa é do <b>ano</b>, e a capitalização é do <b>mês</b>: unidades diferentes.', ex: ['As unidades são iguais: é efetiva.', 'As unidades são iguais: é efetiva.', 'As unidades são iguais: é efetiva.', 'As unidades são iguais: é efetiva.', ''] },
    { id: 'tx-fcc09', b: 'FCC', tipo: 'ME', s: 'prop', d: 1, k: 'tx-c1', pg: '-xixx', q: 'Taxas proporcionais são também equivalentes no regime de juros',
      alt: ['simples.', 'simples e compostos.', 'compostos.', 'contínuos.', 'compostos, quando o prazo é maior que um ano.'], gab: 0, com: 'Nos <b>compostos</b>, a taxa equivalente se acha por potência ou raiz.', ex: ['', 'Nos compostos, não.', 'Está invertido.', 'Na capitalização contínua, há juros sobre juros.', 'O prazo não muda isso.'] },
    { id: 'tx-fcc10', b: 'FCC', tipo: 'ME', s: 'nom', d: 1, k: 'tx-c2', pg: 'xxx-x', q: 'A taxa é nominal quando',
      alt: ['é igual à inflação.', 'o seu período é igual ao da capitalização.', 'não é paga.', 'o seu período é diferente do período da capitalização.', 'só existe nos juros simples.'], gab: 3, com: 'Exemplo: 24% ao <b>ano</b>, capitalizados todo <b>mês</b>.', ex: ['A inflação não define a taxa nominal.', 'Aí a taxa é efetiva.', 'O pagamento não a define.', '', 'Ela aparece na capitalização composta.'] },
    { id: 'tx-fcc11', b: 'FCC', tipo: 'ME', s: 'cap', d: 3, k: 'tx-c7', pg: 'xx-xx', q: 'Um capital de R$ 1.000,00 foi aplicado a 10% ao ano, com capitalização contínua, por 5 anos. Com e<sup>0,5</sup> = 1,65, o montante é de',
      alt: ['R$ 1.500,00.', 'R$ 1.610,51.', 'R$ 1.650,00.', 'R$ 1.105,00.', 'R$ 8.250,00.'], gab: 2, com: 'M = C × e<sup>i × n</sup> = 1.000 × 1,65 = <b>1.650</b>.', ex: ['Esse é o de juros simples.', 'Esse é o de capitalização anual.', '', 'Esse é o de um ano só.', 'Multiplicou de novo pelo prazo.'] }
  ]
});
