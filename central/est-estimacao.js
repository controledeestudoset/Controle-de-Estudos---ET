/* Central de Estudos — Estatística › Estimação. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'est-estimacao', revisado: '2026-12-27',
  fontes: 'Propriedades dos estimadores e intervalos de confiança em resumo nosso, conferidos em material de estudo; dados e contas próprios',
  novo: 1,
  resumo: [
    { t: '📍 Estimador e não viés', ini: 'estimar é usar a amostra para chegar perto de um valor da população, que não conhecemos.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Pontual</b><b>Um só valor</b>. Ex.: a média é 50.</div><div class="ce-am"><b>Intervalar</b>Uma <b>faixa</b>. Ex.: de 45 a 55.</div></div>
      <p><b>Estimador</b> é a fórmula; <b>estimativa</b> é o número que ela dá.</p>
      <div class="ce-cx ce-vd"><b>Não viesado</b>A <b>esperança</b> do estimador é igual ao parâmetro. Na média, ele acerta.</div>`,
      av: ['A variância da amostra é não viesada se dividir por <b>n − 1</b>.', 'A <b>média</b> da amostra é não viesada.', 'Soma com pesos, como 0,2 de X₁ mais 0,8 de X₂: o estimador da média é não viesado se os <b>pesos somam 1</b>.'] },
    { t: '🏅 Qualidades do estimador', ini: 'há mais de uma forma de estimar. Estas qualidades ajudam a escolher a melhor.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Eficiência</b>Entre não viesados, o de <b>menor variância</b></div><div class="ce-az"><b>Consistência</b>Com amostra <b>maior</b>, chega mais perto do parâmetro</div><div class="ce-az"><b>Suficiência</b>Usa <b>toda</b> a informação da amostra sobre o parâmetro</div></div>
      <div class="ce-cx ce-az"><b>🧮 Erro quadrático médio = variância + viés²</b>Variância 5 e viés 3. Erro: 5 + 9 = <b>14</b>.</div>
      <h4>Dois métodos para criar estimadores</h4>
      <div class="ce-cp"><div><b>Máxima verossimilhança</b>Escolhe o valor que torna a amostra observada <b>mais provável</b></div><div><b>Momentos</b>Iguala as médias da <b>amostra</b> às da <b>população</b></div></div>`,
      av: ['O viés entra <b>ao quadrado</b>.', '<b>Consistência</b> fala de amostra grande. <b>Eficiência</b>, de variância.', 'Não viesado <b>não</b> quer dizer sempre certo: ele acerta <b>na média</b>.'] },
    { t: '↔️ Intervalo de confiança da média', ini: 'em vez de um só número, damos uma faixa e dizemos quanta confiança temos no método.', h: `
      <div class="ce-cx ce-az"><b>Com desvio σ conhecido</b><b>média da amostra ± z × σ ÷ raiz de n</b></div>
      <div class="ce-fx"><div><b>90%</b><span>z = 1,64</span></div><div class="ce-az"><b>95%</b><span>z = <b>1,96</b></span></div><div class="ce-am"><b>99%</b><span>z = 2,58</span></div></div>
      <div class="ce-cx ce-az"><b>🧮 Exemplo</b>Média 80, σ = 12, n = 36 e z = 1,96. Margem: 1,96 × 2 = 3,92. Intervalo: de <b>76,08 a 83,92</b>.</div>`,
      av: ['Mais confiança <b>alarga</b>. Amostra maior <b>estreita</b>.', '95% quer dizer: repetindo o método muitas vezes, cerca de 95% dos <b>intervalos</b> conterão o parâmetro.', 'O parâmetro é <b>fixo</b>. O que varia é o intervalo.'] },
    { t: '📐 Tamanho da amostra', ini: 'antes da pesquisa, dá para calcular quantas pessoas ouvir para ter o erro desejado.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Para a média</b>n = (z × σ ÷ erro)²</div><div class="ce-vd"><b>Para a proporção</b>n = z² × p × (1 − p) ÷ erro²</div></div>
      <div class="ce-cx ce-az"><b>🧮 Exemplo</b>z = 2, σ = 15 e erro 5. Conta: (2 × 15 ÷ 5)² = 6² = <b>36</b>.</div>`,
      av: ['Não sabe o p? Use <b>0,5</b>: é o valor que exige a <b>maior</b> amostra.', 'Erro pela metade: amostra <b>4 vezes</b> maior.', 'Deu número quebrado? Arredonde <b>para cima</b>.'] },
    { t: '🧪 t de Student e proporção', ini: 'quase nunca conhecemos o desvio da população. Nesse caso, a tabela usada muda.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Desvio da população</th><th>Usa</th></tr></thead><tbody><tr><td><b>Conhecido</b></td><td><b>z</b>, da normal</td></tr><tr><td><b>Desconhecido</b>, com dados normais</td><td><b>t</b>, com <b>n − 1</b> graus de liberdade</td></tr></tbody></table></div>
      <div class="ce-cp"><div class="ce-az"><b>Conta com t</b>média ± t × <b>desvio da amostra</b> ÷ raiz de n</div><div class="ce-vd"><b>Intervalo da proporção</b>proporção da amostra ± z × raiz de [p × (1 − p) ÷ n]</div></div>`,
      av: ['O t dá intervalo <b>mais largo</b> que o z. Com amostra grande, ficam <b>parecidos</b>.', 'Graus de liberdade do t: <b>n − 1</b>.', 'No intervalo da proporção, p é a proporção <b>da amostra</b>, e a amostra deve ser <b>grande</b>.'] }
  ],
  bizus: ['Não viesado: na média, acerta.', 'Erro quadrático: variância mais viés ao quadrado.', 'Mais confiança, intervalo mais largo.', 'Não sabe a proporção? Use meio.', 'Desvio desconhecido: t, com n menos 1.'],
  jogos: [
    { id: 'ww-j1', tipo: 'liga', t: 'Estimação pontual ou intervalar?', op: ['Pontual', 'Intervalar'], itens: [
      { q: 'A renda média é de 3 mil', r: 0, e: 'É um só valor.' }, { q: 'A renda média está entre 2,8 e 3,2 mil', r: 1, e: 'É uma faixa.' }] },
    { id: 'ww-j2', tipo: 'liga', t: 'Qual é a qualidade?', op: ['Eficiência', 'Consistência'], itens: [
      { q: 'Tem a menor variância', r: 0, e: 'Entre os não viesados.' }, { q: 'Melhora quando a amostra cresce', r: 1, e: 'Chega mais perto do parâmetro.' }] },
    { id: 'ww-j3', tipo: 'liga', t: 'O que acontece com o intervalo?', op: ['Alarga', 'Estreita'], itens: [
      { q: 'Confiança de 90% para 99%', r: 0, e: 'O z fica maior.' }, { q: 'Amostra de 50 para 500', r: 1, e: 'O erro padrão cai.' }] },
    { id: 'ww-j4', tipo: 'liga', t: 'A conta deu isto. Qual é a amostra?', op: ['97', '98'], itens: [
      { q: '96,04', r: 0, e: 'Sempre para cima.' }, { q: '97,3', r: 1, e: 'Sempre para cima.' }] },
    { id: 'ww-j5', tipo: 'liga', t: 'z ou t?', op: ['z', 't'], itens: [
      { q: 'O desvio da população é conhecido', r: 0, e: 'Usa a normal.' }, { q: 'Só há o desvio da amostra, que é pequena', r: 1, e: 'Usa a t, com dados normais.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['est', 'Estimador e não viés'], ['qua', 'Qualidades do estimador'], ['ic', 'Intervalo da média'], ['tam', 'Tamanho da amostra'], ['out', 't de Student e proporção']],
  tec: [],
  cards: [
    { id: 'ww-c1', f: 'Estimação pontual × intervalar?', v: '• Pontual: <b>um valor</b><br>• Intervalar: <b>uma faixa</b>' },
    { id: 'ww-c2', f: 'O que é estimador não viesado?', v: 'Sua <b>esperança</b> é igual ao parâmetro' },
    { id: 'ww-c3', f: 'Variância não viesada: divide por quanto?', v: '<b>n − 1</b>' },
    { id: 'ww-c4', f: 'O que é eficiência?', v: 'Menor <b>variância</b>, entre os não viesados' },
    { id: 'ww-c5', f: 'O que é consistência?', v: 'Amostra <b>maior</b>, mais perto do parâmetro' },
    { id: 'ww-c6', f: 'O que é o erro quadrático médio?', v: 'Variância <b>+ viés²</b>' },
    { id: 'ww-c7', f: 'O que é máxima verossimilhança?', v: 'Escolhe o valor que torna a amostra <b>mais provável</b>' },
    { id: 'ww-c8', f: 'Intervalo da média, com σ conhecido?', v: 'média ± z × σ ÷ <b>raiz de n</b>' },
    { id: 'ww-c9', f: 'O que quer dizer 95% de confiança?', v: '95% dos <b>intervalos</b> conterão o parâmetro' },
    { id: 'ww-c10', f: 'O que muda a largura do intervalo?', v: '• Mais confiança: <b>alarga</b><br>• Mais amostra: <b>estreita</b>' },
    { id: 'ww-c11', f: 'Tamanho da amostra para a média?', v: '(z × σ ÷ erro)<b>²</b><br>Metade do erro: <b>4 vezes</b> mais' },
    { id: 'ww-c12', f: 'Quando usar a t de Student?', v: 'σ <b>desconhecido</b> e dados normais<br>Graus: <b>n − 1</b>' },
    { id: 'ww-c13', f: 'Margem de erro da proporção?', v: 'z × raiz de [p × (1 − p) <b>÷ n</b>]' },
    { id: 'ww-c14', f: 'Amostra para proporção, sem saber p?', v: 'Use <b>p = 0,5</b><br>n = z² × p × (1 − p) ÷ erro²' }
  ],
  questoes: [
    { id: 'ww-ce01', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 2, k: 'ww-c2', q: 'A média da amostra é um estimador não viesado da média da população.', gab: 'C', com: 'A <b>esperança</b> da média amostral é a média da população.' },
    { id: 'ww-ce02', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 3, k: 'ww-c3', pg: 't', q: 'Para que a variância da amostra seja um estimador não viesado, a soma dos quadrados dos desvios em relação à média amostral deve ser dividida por n.', gab: 'E', x: ['por n', 'por n − 1'], com: '<b>O correto seria:</b> dividir por n dá, em média, um valor <b>menor</b> que a variância da população.' },
    { id: 'ww-ce03', b: 'Cebraspe', tipo: 'CE', s: 'qua', d: 2, k: 'ww-c4', q: 'Entre dois estimadores não viesados do mesmo parâmetro, o mais eficiente é o que tem menor variância.', gab: 'C', com: 'Ele <b>oscila menos</b> em torno do parâmetro.' },
    { id: 'ww-ce04', b: 'Cebraspe', tipo: 'CE', s: 'qua', d: 3, k: 'ww-c6', pg: 'k', q: 'Um estimador com variância 9 e viés 2 tem erro quadrático médio igual a 11.', gab: 'E', x: ['11', '13'], com: '<b>O correto seria:</b> a conta é 9 + 2². O resultado 11 esquece de elevar o viés <b>ao quadrado</b>.' },
    { id: 'ww-ce05', b: 'Cebraspe', tipo: 'CE', s: 'ic', d: 2, k: 'ww-c10', q: 'Com os mesmos dados, um intervalo de 99% de confiança é mais largo do que um de 95%.', gab: 'C', com: 'Mais confiança exige uma <b>faixa maior</b>.' },
    { id: 'ww-ce06', b: 'Cebraspe', tipo: 'CE', s: 'ic', d: 2, k: 'ww-c10', pg: 'i', q: 'Mantidas as demais condições, aumentar o tamanho da amostra alarga o intervalo de confiança da média.', gab: 'E', x: ['alarga', 'estreita'], com: '<b>O correto seria:</b> o <b>erro padrão</b> diminui quando a amostra cresce.' },
    { id: 'ww-ce07', b: 'Cebraspe', tipo: 'CE', s: 'tam', d: 3, k: 'ww-c11', q: 'Mantidos a confiança e o desvio padrão, reduzir a margem de erro da média à metade exige uma amostra quatro vezes maior.', gab: 'C', com: 'O erro entra na conta <b>ao quadrado</b>.' },
    { id: 'ww-ce08', b: 'Cebraspe', tipo: 'CE', s: 'out', d: 3, k: 'ww-c12', pg: 'k', q: 'Para estimar a média de uma população normal com variância desconhecida, a partir de 16 elementos, usa-se a distribuição t com 16 graus de liberdade.', gab: 'E', x: ['com 16', 'com 15'], com: '<b>O correto seria:</b> são <b>n − 1</b> graus de liberdade.' },
    { id: 'ww-ce09', b: 'Cebraspe', tipo: 'CE', s: 'tam', d: 3, k: 'ww-c14', q: 'No cálculo da amostra para estimar uma proporção desconhecida, usar 0,5 para essa proporção leva ao maior tamanho de amostra.', gab: 'C', com: 'O produto p × (1 − p) é <b>máximo</b> em 0,5, onde vale 0,25.' },
    { id: 'ww-fgv01', b: 'FGV', tipo: 'ME', s: 'ic', d: 3, k: 'ww-c8', pg: 'kk-kk', q: 'Uma amostra de 100 elementos tem média 50. O desvio padrão da população é 10. Use z = 1,96. O intervalo de 95% de confiança para a média da população vai de:',
      alt: ['30,40 a 69,60;', '47,42 a 52,58;', '48,04 a 51,96;', '49,00 a 51,00;', '49,80 a 50,20.'], gab: 2, com: 'Margem: 1,96 × 10 ÷ 10 = 1,96. Então, 50 ± 1,96 = de <b>48,04 a 51,96</b>.', ex: ['Esqueceu de dividir pela raiz de n.', 'Usou z = 2,58, de 99%.', '', 'Esqueceu de multiplicar por z.', 'Dividiu por 100, sem a raiz.'] },
    { id: 'ww-fgv02', b: 'FGV', tipo: 'ME', s: 'tam', d: 3, k: 'ww-c11', pg: 'kkk-k', q: 'Para estimar a média de uma população com desvio padrão 20, admite-se erro máximo de 2. Use z = 2. O tamanho da amostra deve ser:',
      alt: ['20;', '40;', '100;', '400;', '1.600.'], gab: 3, com: '(2 × 20 ÷ 2)² = 20² = <b>400</b>.', ex: ['Esqueceu de elevar ao quadrado.', 'Multiplicou 2 por 20 e parou.', 'Esqueceu o z.', '', 'Esqueceu de dividir pelo erro.'] },
    { id: 'ww-fgv03', b: 'FGV', tipo: 'ME', s: 'est', d: 3, k: 'ww-c2', pg: 'kk-kk', q: 'De uma população com média desconhecida, tira-se uma amostra com dois valores. O estimador da média soma o primeiro valor multiplicado por k e o segundo multiplicado por 1/4. Para ele ser não viesado, k deve ser igual a:',
      alt: ['1/4;', '1/2;', '3/4;', '4/5;', '5/4.'], gab: 2, com: 'Os pesos devem somar 1: k + 1/4 = 1. Logo, k = <b>3/4</b>.', ex: ['Os pesos somariam 1/2.', 'Os pesos somariam 3/4.', '', 'Os pesos somariam 21/20.', 'Os pesos somariam 3/2.'] },
    { id: 'ww-fgv04', b: 'FGV', tipo: 'ME', s: 'qua', d: 3, k: 'ww-c6', pg: '-kkkk', q: 'O estimador A não tem viés e tem variância 10. O estimador B tem viés 1 e variância 6. Pelo critério do erro quadrático médio, o preferível é:',
      alt: ['B, com erro 7;', 'A, com erro 10;', 'B, com erro 1;', 'A, com erro 0;', 'B, com erro 6.'], gab: 0, com: 'A: 10 + 0 = 10. B: 6 + 1² = <b>7</b>.', ex: ['', 'O erro de B é menor.', 'Considerou só o viés.', 'Considerou só o viés.', 'Ignorou o viés.'] },
    { id: 'ww-fgv05', b: 'FGV', tipo: 'ME', s: 'ic', d: 3, k: 'ww-c8', pg: 'k-kkk', q: 'Um intervalo de confiança para a média, centrado na média da amostra, vai de 40 a 60. Ele foi feito com z = 2. O erro padrão usado foi:',
      alt: ['2,5;', '5;', '10;', '20;', '50.'], gab: 1, com: 'A margem é (60 − 40) ÷ 2 = 10. Então, 10 ÷ 2 = <b>5</b>.', ex: ['Dividiu a margem por 4.', '', 'É a margem de erro.', 'É a largura do intervalo.', 'É a média da amostra.'] },
    { id: 'ww-fgv06', b: 'FGV', tipo: 'ME', s: 'out', d: 3, k: 'ww-c13', pg: 'kk-kk', q: 'Em uma amostra de 100 notas fiscais, 20% tinham erro. Use z = 2. A margem de erro para a proporção de notas com erro é:',
      alt: ['0,0032;', '0,04;', '0,08;', '0,16;', '0,20.'], gab: 2, com: 'Raiz de (0,2 × 0,8 ÷ 100) = 0,04. Então, 2 × 0,04 = <b>0,08</b>.', ex: ['Esqueceu a raiz.', 'Esqueceu de multiplicar por z.', '', 'É 0,2 × 0,8.', 'É a proporção da amostra.'] },
    { id: 'ww-fgv07', b: 'FGV', tipo: 'ME', s: 'qua', d: 3, k: 'ww-c7', pg: 'ccc-c', q: 'Um método de estimação procura o valor do parâmetro que torna mais provável a amostra que foi de fato observada. Esse método é o:',
      alt: ['dos momentos;', 'da amostragem por cotas;', 'do intervalo de confiança;', 'da máxima verossimilhança;', 'do censo.'], gab: 3, com: 'Ele parte dos dados e pergunta: <b>qual valor</b> os explicaria melhor?', ex: ['Ele iguala médias da amostra e da população.', 'Ela é uma forma de escolher a amostra.', 'Ele dá uma faixa de valores.', '', 'Ele examina toda a população.'] },
    { id: 'ww-fcc01', b: 'FCC', tipo: 'ME', s: 'est', d: 2, k: 'ww-c2', pg: 'c-ccc', q: 'O estimador cuja esperança é igual ao parâmetro é chamado de',
      alt: ['consistente.', 'não viesado.', 'suficiente.', 'eficiente.', 'intervalar.'], gab: 1, com: 'Também se diz <b>não tendencioso</b>.', ex: ['Ele melhora quando a amostra cresce.', '', 'Ele usa toda a informação da amostra.', 'Ele tem a menor variância entre os não viesados.', 'O termo indica estimação por faixa.'] },
    { id: 'ww-fcc02', b: 'FCC', tipo: 'ME', s: 'qua', d: 2, k: 'ww-c5', pg: 'cccc-', q: 'A propriedade do estimador de se aproximar do parâmetro conforme a amostra cresce é a',
      alt: ['suficiência.', 'independência.', 'eficiência.', 'simetria.', 'consistência.'], gab: 4, com: 'Basta que viés e variância <b>tendam a zero</b>.', ex: ['Ela trata do uso da informação da amostra.', 'Ela trata da relação entre variáveis.', 'Ela trata da menor variância.', 'Ela trata da forma da curva.', ''] },
    { id: 'ww-fcc03', b: 'FCC', tipo: 'ME', s: 'ic', d: 2, k: 'ww-c8', pg: 'kk-kk', q: 'Com z = 2, desvio padrão da população 15 e amostra de 25 elementos, a margem de erro para a média é',
      alt: ['1,2.', '3.', '6.', '15.', '30.'], gab: 2, com: '2 × 15 ÷ 5 = 2 × 3 = <b>6</b>.', ex: ['Dividiu por 25, sem a raiz.', 'É o erro padrão.', '', 'É o desvio da população.', 'Esqueceu de dividir pela raiz de n.'] },
    { id: 'ww-fcc04', b: 'FCC', tipo: 'ME', s: 'ic', d: 3, k: 'ww-c9', pg: 'cc-cc', q: 'Dizer que um intervalo para a média tem 95% de confiança significa que',
      alt: ['95% dos dados estão dentro do intervalo.', 'a média da amostra tem 95% de chance de estar no intervalo.', 'cerca de 95% dos intervalos feitos por esse método contêm o parâmetro.', 'a amostra tem 95% da população.', 'a margem de erro é de 5%.'], gab: 2, com: 'O parâmetro é <b>fixo</b>; os intervalos é que variam.', ex: ['O intervalo trata da média, e não dos dados.', 'Ela é o centro dele e está sempre dentro.', '', 'A confiança não mede o tamanho da amostra.', 'O número 5% não é a margem.'] },
    { id: 'ww-fcc05', b: 'FCC', tipo: 'ME', s: 'tam', d: 3, k: 'ww-c14', pg: 'kkk-k', q: 'Para estimar uma proporção desconhecida, com erro máximo de 0,05 e z = 2, usando o caso mais desfavorável, a amostra deve ter',
      alt: ['20.', '100.', '200.', '400.', '1.600.'], gab: 3, com: '4 × 0,5 × 0,5 ÷ 0,0025 = 1 ÷ 0,0025 = <b>400</b>.', ex: ['Esqueceu de elevar o erro ao quadrado.', 'Esqueceu o z.', 'Não elevou o z ao quadrado.', '', 'Esqueceu p × (1 − p).'] },
    { id: 'ww-fcc06', b: 'FCC', tipo: 'ME', s: 'out', d: 2, k: 'ww-c12', pg: '-cccc', q: 'Para o intervalo de confiança da média de uma população normal, com desvio padrão desconhecido e amostra pequena, usa-se a distribuição',
      alt: ['t de Student.', 'binomial.', 'de Poisson.', 'exponencial.', 'uniforme.'], gab: 0, com: 'As caudas <b>mais pesadas</b> compensam a incerteza sobre o desvio.', ex: ['', 'Ela conta sucessos.', 'Ela conta ocorrências.', 'Ela mede tempo.', 'Nela, trechos iguais têm a mesma chance.'] },
    { id: 'ww-fcc07', b: 'FCC', tipo: 'ME', s: 'out', d: 3, k: 'ww-c12', pg: 'kk-kk', q: 'Uma amostra de 9 elementos de uma população normal tem desvio padrão amostral 6. Use t = 2,31. A margem de erro para a média é',
      alt: ['1,54.', '2,00.', '4,62.', '6,00.', '13,86.'], gab: 2, com: '2,31 × 6 ÷ 3 = 2,31 × 2 = <b>4,62</b>.', ex: ['Dividiu por 9, sem a raiz.', 'É o erro padrão.', '', 'É o desvio da amostra.', 'Esqueceu de dividir pela raiz de n.'] },
    { id: 'ww-fcc08', b: 'FCC', tipo: 'ME', s: 'est', d: 1, k: 'ww-c1', pg: 'ccc-c', q: 'Usar um único número, calculado com a amostra, para representar o parâmetro é fazer estimação',
      alt: ['intervalar.', 'por censo.', 'por estratos.', 'pontual.', 'por hipótese.'], gab: 3, com: 'O resultado é um só <b>ponto</b>, e não uma faixa.', ex: ['Ela dá uma faixa.', 'O censo examina todos.', 'Os estratos são grupos da população.', '', 'O teste de hipóteses decide sobre uma afirmação.'] },
    { id: 'ww-ce10', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 1, k: 'ww-c1', pg: 'i', q: 'A estimação pontual fornece uma faixa de valores para o parâmetro.', gab: 'E', x: ['uma faixa de valores', 'um único valor'], com: '<b>O correto seria:</b> a faixa é da estimação <b>intervalar</b>.' },
    { id: 'ww-ce11', b: 'Cebraspe', tipo: 'CE', s: 'qua', d: 1, k: 'ww-c5', q: 'Um estimador consistente tende a ficar mais perto do parâmetro conforme a amostra cresce.', gab: 'C', com: 'A <b>eficiência</b>, por outro lado, olha a variância.' },
    { id: 'ww-ce12', b: 'Cebraspe', tipo: 'CE', s: 'qua', d: 2, k: 'ww-c7', pg: 'c', q: 'O método da máxima verossimilhança escolhe o valor do parâmetro que torna a amostra observada menos provável.', gab: 'E', x: ['menos provável', 'mais provável'], com: '<b>O correto seria:</b> <b>máxima</b> verossimilhança é a maior chance de ver aquela amostra.' },
    { id: 'ww-ce13', b: 'Cebraspe', tipo: 'CE', s: 'ic', d: 2, k: 'ww-c8', q: 'Com média amostral 80, desvio padrão populacional 12, amostra de 36 elementos e z = 2, o intervalo para a média vai de 76 a 84.', gab: 'C', com: 'Erro: 2 × 12 ÷ 6 = <b>4</b>.' },
    { id: 'ww-ce14', b: 'Cebraspe', tipo: 'CE', s: 'ic', d: 2, k: 'ww-c9', pg: 'c', q: 'Um intervalo de 95% de confiança para a média contém 95% dos elementos da população.', gab: 'E', x: ['Um intervalo de 95% de confiança para a média contém 95% dos elementos da população', 'Em muitas amostras, cerca de 95% dos intervalos assim construídos conterão a média da população'], com: '<b>O correto seria:</b> a confiança é do <b>método</b>, e não sobre os elementos.' },
    { id: 'ww-ce15', b: 'Cebraspe', tipo: 'CE', s: 'out', d: 2, k: 'ww-c13', q: 'Com proporção amostral 0,5, amostra de 400 elementos e z = 2, a margem de erro da proporção é 0,05.', gab: 'C', com: 'Raiz de 0,25 ÷ 400 = 0,025; vezes 2 dá <b>0,05</b>.' },
    { id: 'ww-fgv08', b: 'FGV', tipo: 'ME', s: 'est', d: 1, k: 'ww-c1', pg: 'xxx-x', q: 'Com a mesma amostra, um relatório diz “a renda média é 3.200 reais” e outro diz “está entre 3.000 e 3.400 reais, com 95% de confiança”. As estimações são, nessa ordem:',
      alt: ['intervalar e pontual;', 'pontuais, as duas;', 'intervalares, as duas;', 'pontual e intervalar;', 'viesada e não viesada.'], gab: 3, com: 'Um <b>valor</b> contra uma <b>faixa</b>.', ex: ['A ordem está trocada.', 'A segunda traz uma faixa.', 'A primeira traz um só valor.', '', 'O texto não trata de viés.'] },
    { id: 'ww-fgv09', b: 'FGV', tipo: 'ME', s: 'est', d: 2, k: 'ww-c3', pg: 'ccxx-', q: 'Uma amostra de 5 elementos tem soma dos quadrados dos desvios, em relação à média amostral, igual a 40. A estimativa não viesada da variância da população é:',
      alt: ['8;', '40;', '200;', '6,7;', '10.'], gab: 4, com: '40 ÷ (5 − 1) = <b>10</b>.', ex: ['Isso divide por 5.', 'Falta dividir.', 'Isso multiplica por 5.', 'Isso divide por 6.', ''] },
    { id: 'ww-fgv10', b: 'FGV', tipo: 'ME', s: 'qua', d: 2, k: 'ww-c4', pg: 'i-iii', q: 'Cinco estimadores não viesados do mesmo parâmetro têm as variâncias abaixo. O mais eficiente é o que tem variância:',
      alt: ['9;', '2;', '6;', '4;', '7.'], gab: 1, com: 'Entre os não viesados, vence a <b>menor variância</b>.', ex: ['Há menor.', '', 'Há menor.', 'Há menor.', 'Há menor.'] },
    { id: 'ww-fgv11', b: 'FGV', tipo: 'ME', s: 'qua', d: 2, k: 'ww-c5', pg: 'cc-xx', q: 'Uma pesquisadora notou que, quanto maior a amostra, mais o seu estimador se concentrava em torno do valor verdadeiro. Essa qualidade é a:',
      alt: ['eficiência;', 'significância;', 'consistência;', 'assimetria;', 'homogeneidade.'], gab: 2, com: 'Ela é vista quando a amostra <b>cresce</b>.', ex: ['Ela compara variâncias.', 'Ela é de teste de hipóteses.', '', 'Ela é da forma da curva.', 'Ela é dos dados.'] },
    { id: 'ww-fgv12', b: 'FGV', tipo: 'ME', s: 'ic', d: 2, k: 'ww-c9', pg: '-xxxx', q: 'Cem equipes tiram, cada uma, uma amostra da mesma população e montam um intervalo de 90% de confiança para a média. É esperado que:',
      alt: ['cerca de 90 deles contenham a média da população;', 'os cem intervalos sejam iguais;', 'todos os intervalos contenham a média da população;', 'cerca de 10 deles contenham a média da população;', 'cada intervalo contenha 90% da população.'], gab: 0, com: 'A confiança é a parcela de intervalos que <b>acertam</b>.', ex: ['', 'Cada amostra gera o seu.', 'Alguns erram.', 'Esses são os que erram.', 'A confiança não trata dos elementos.'] },
    { id: 'ww-fgv13', b: 'FGV', tipo: 'ME', s: 'ic', d: 2, k: 'ww-c10', pg: '-iiii', q: 'Um intervalo para a média ficou largo demais. Para estreitá-lo, mantido o mesmo método, pode-se:',
      alt: ['aumentar a amostra;', 'diminuir a amostra;', 'usar um z maior;', 'aumentar a confiança;', 'somar uma constante aos dados.'], gab: 0, com: 'Mais dados, <b>menos erro</b>.', ex: ['', 'Isso alarga.', 'Isso alarga.', 'Isso alarga.', 'Isso só desloca o intervalo.'] },
    { id: 'ww-fgv14', b: 'FGV', tipo: 'ME', s: 'out', d: 2, k: 'ww-c12', pg: 'ccxx-', q: 'Uma amostra de 20 peças, de população normal, será usada para estimar a média. O desvio padrão da população não é conhecido. Deve-se usar a distribuição:',
      alt: ['normal padrão;', 't, com 20 graus de liberdade;', 'de Poisson;', 'qui-quadrado, com 19 graus de liberdade;', 't, com 19 graus de liberdade.'], gab: 4, com: 'Graus de liberdade: <b>n − 1</b>.', ex: ['Ela pede desvio padrão conhecido.', 'Falta tirar 1.', 'Ela conta ocorrências.', 'Ela serve para a variância.', ''] },
    { id: 'ww-fgv15', b: 'FGV', tipo: 'ME', s: 'tam', d: 2, k: 'ww-c14', pg: 'cc-xx', q: 'Um instituto quer estimar uma proporção sem nenhuma informação prévia, com erro máximo de 0,10 e z = 2. O tamanho da amostra deve ser:',
      alt: ['25;', '400;', '100;', '50;', '200.'], gab: 2, com: '2² × 0,5 × 0,5 ÷ 0,1² = 1 ÷ 0,01 = <b>100</b>.', ex: ['Falta multiplicar por z².', 'Isso vale para erro de 0,05.', '', 'Isso usa z, e não z².', 'Isso é o dobro.'] },
    { id: 'ww-fcc09', b: 'FCC', tipo: 'ME', s: 'est', d: 1, k: 'ww-c3', pg: 'c-cxx', q: 'Para que a variância de uma amostra de n elementos seja estimador não viesado da variância da população, a soma dos quadrados dos desvios é dividida por',
      alt: ['n.', 'n − 1.', 'n + 1.', 'raiz de n.', '2n.'], gab: 1, com: 'Dividir por n daria, em média, um valor <b>baixo demais</b>.', ex: ['Assim há viés.', '', 'Isso baixaria mais o valor.', 'Isso é do erro padrão.', 'Isso não é estimador usual.'] },
    { id: 'ww-fcc10', b: 'FCC', tipo: 'ME', s: 'qua', d: 1, k: 'ww-c4', pg: 'xxx-x', q: 'Entre estimadores não viesados do mesmo parâmetro, o mais eficiente é o que tem',
      alt: ['maior variância.', 'maior média.', 'maior viés.', 'menor variância.', 'menor amostra.'], gab: 3, com: 'Seus valores ficam <b>mais concentrados</b>.', ex: ['Isso é o menos eficiente.', 'As médias são iguais ao parâmetro.', 'Nenhum deles tem viés.', '', 'A comparação é pela variância.'] },
    { id: 'ww-fcc11', b: 'FCC', tipo: 'ME', s: 'qua', d: 2, k: 'ww-c6', pg: 'ccx-x', q: 'Um estimador tem variância 5 e viés 3. O seu erro quadrático médio é',
      alt: ['8.', '34.', '15.', '14.', '2.'], gab: 3, com: '5 + 3² = <b>14</b>.', ex: ['Falta elevar o viés ao quadrado.', 'O quadrado é do viés, e não da variância.', 'Não se multiplicam.', '', 'Não se subtraem.'] },
    { id: 'ww-fcc12', b: 'FCC', tipo: 'ME', s: 'qua', d: 1, k: 'ww-c7', pg: 'xxxx-', q: 'O método da máxima verossimilhança escolhe, para o parâmetro, o valor que',
      alt: ['minimiza a soma dos resíduos.', 'é igual à mediana, sempre.', 'tem maior viés.', 'tem a menor amostra.', 'torna a amostra observada mais provável.'], gab: 4, com: 'Parte-se do que foi <b>observado</b>.', ex: ['Isso lembra os mínimos quadrados.', 'Isso não é a regra.', 'O viés não é o critério.', 'O tamanho não é o critério.', ''] },
    { id: 'ww-fcc13', b: 'FCC', tipo: 'ME', s: 'ic', d: 1, k: 'ww-c10', pg: 'xx-xx', q: 'Mantidos os dados da amostra, elevar o nível de confiança de 90% para 95% faz o intervalo da média',
      alt: ['ficar mais estreito.', 'mudar de centro.', 'ficar mais largo.', 'não se alterar.', 'reduzir-se a um ponto.'], gab: 2, com: 'O <b>z</b> fica maior.', ex: ['Isso ocorre ao baixar a confiança.', 'O centro é a média amostral.', '', 'A largura muda.', 'Ele cresce.'] },
    { id: 'ww-fcc14', b: 'FCC', tipo: 'ME', s: 'tam', d: 2, k: 'ww-c11', pg: '-ccxx', q: 'Para estimar a média de uma população com desvio padrão 30, com erro máximo de 5 e z = 2, a amostra deve ter',
      alt: ['144 elementos.', '36 elementos.', '12 elementos.', '60 elementos.', '720 elementos.'], gab: 0, com: '(2 × 30 ÷ 5)² = 12² = <b>144</b>.', ex: ['', 'Falta o z.', 'Falta elevar ao quadrado.', 'Isso é só 2 × 30.', 'Isso é 144 × 5.'] },
    { id: 'ww-fcc15', b: 'FCC', tipo: 'ME', s: 'out', d: 2, k: 'ww-c13', pg: 'c-cxx', q: 'Em uma amostra de 225 pessoas, 10% usam certo serviço. Com z = 2, a margem de erro da proporção é',
      alt: ['0,02.', '0,04.', '0,30.', '0,08.', '0,0008.'], gab: 1, com: 'Raiz de 0,09 ÷ 225 = 0,02; vezes 2 dá <b>0,04</b>.', ex: ['Falta multiplicar por z.', '', 'Falta dividir pela raiz de n.', 'Isso é o dobro.', 'Falta tirar a raiz.'] }
  ]
});
