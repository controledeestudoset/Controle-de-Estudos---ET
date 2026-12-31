/* Central de Estudos — Estatística › ANOVA, correlação e regressão. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'est-regressao', revisado: '2026-12-27',
  fontes: 'Fórmulas da ANOVA e da regressão linear em resumo nosso, conferidas em material de estudo; dados e contas próprios',
  novo: 1,
  resumo: [
    { t: '👥 ANOVA: comparar vários grupos', ini: 'ANOVA quer dizer análise de variância. Ela serve para saber se a média muda de um grupo para outro.', h: `
      <p>Usa-se, em geral, com <b>três ou mais</b> grupos.</p>
      <div class="ce-cp"><div class="ce-vd"><b>H₀</b>Todas as médias são <b>iguais</b></div><div class="ce-am"><b>H₁</b><b>Pelo menos uma</b> é diferente</div></div>
      <div class="ce-cx ce-az"><b>O que ela supõe</b><ul><li>Observações <b>independentes</b></li><li>Dados <b>normais</b> em cada grupo</li><li><b>Variâncias iguais</b> entre os grupos (homocedasticidade)</li></ul></div>`,
      av: ['Rejeitar H₀ <b>não</b> quer dizer que todas são diferentes.', 'Também não diz <b>qual</b> difere.', 'Compara <b>médias</b>, apesar de o nome falar em variância.'] },
    { t: '📋 Tabela da ANOVA', ini: 'a variação total é dividida em duas partes: a que vem dos grupos e a que sobra, chamada de erro.', h: `
      <p>São <b>k</b> grupos e <b>N</b> elementos no total. Neste exemplo, 3 grupos e 12 elementos.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Parte</th><th>Soma dos quadrados</th><th>Graus</th></tr></thead><tbody><tr><td><b>Grupos</b></td><td>60</td><td><b>k − 1</b> = 2</td></tr><tr><td><b>Erro</b></td><td>90</td><td><b>N − k</b> = 9</td></tr><tr><td><b>Total</b></td><td><b>150</b></td><td><b>N − 1</b> = 11</td></tr></tbody></table></div>
      <div class="ce-pa"><div><b>Quadrado médio:</b> soma dos quadrados ÷ graus. Grupos: 60 ÷ 2 = <b>30</b>. Erro: 90 ÷ 9 = <b>10</b></div><div><b>F:</b> quadrado médio dos <b>grupos</b> ÷ quadrado médio do <b>erro</b>. Aqui, 30 ÷ 10 = <b>3</b></div></div>`,
      av: ['Graus: grupos <b>k − 1</b>, erro <b>N − k</b>, total <b>N − 1</b>.', 'O F divide <b>quadrados médios</b>, e não somas.', '<b>F alto</b> indica diferença entre os grupos.'] },
    { t: '📈 A reta de regressão', ini: 'a regressão usa uma variável para prever outra, por meio de uma reta.', h: `
      <p><b>y previsto = a + b × x</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Letra</th><th>O que é</th></tr></thead><tbody><tr><td><b>y</b></td><td>O que se quer <b>prever</b> (dependente)</td></tr><tr><td><b>x</b></td><td>O que <b>explica</b> (independente)</td></tr><tr><td><b>a</b></td><td>Valor previsto quando <b>x = 0</b></td></tr><tr><td><b>b</b></td><td>Quanto y muda quando x sobe <b>uma unidade</b></td></tr></tbody></table></div>
      <div class="ce-cx ce-az"><b>🧮 Exemplo: y = 7 + 2x</b>Com x = 4, o previsto é 7 + 8 = <b>15</b>. Se o real foi 18, o resíduo é 18 − 15 = <b>3</b>.</div>`,
      av: ['Resíduo é <b>observado − previsto</b>, nessa ordem.', '<b>b</b> é quanto y muda quando x sobe <b>uma unidade</b>.', '<b>y</b> é a dependente. <b>x</b> é a que explica.'] },
    { t: '✏️ Mínimos quadrados', ini: 'por uma nuvem de pontos passam muitas retas. Este método escolhe a melhor delas.', h: `
      <p>A reta escolhida é a que torna <b>mínima a soma dos quadrados dos resíduos</b>.</p>
      <div class="ce-cp"><div class="ce-az"><b>b</b>Covariância de x e y ÷ <b>variância de x</b></div><div class="ce-vd"><b>a</b>Média de y − b × média de x</div></div>
      <div class="ce-cx ce-az"><b>🧮 Covariância 6, variância de x igual a 3, médias x = 4 e y = 10</b><ul><li>b = 6 ÷ 3 = <b>2</b></li><li>a = 10 − 2 × 4 = <b>2</b></li><li>Reta: y = 2 + 2x</li></ul></div>`,
      av: ['Divide-se pela variância de <b>x</b>, e não de y.', 'A reta sempre passa pelo ponto das <b>médias</b>, quando tem o termo a.', 'O sinal de <b>b</b> é o mesmo da covariância e da correlação.'] },
    { t: '🎯 Qualidade do ajuste: R²', ini: 'depois de achar a reta, falta saber se ela explica bem os dados.', h: `
      <div class="ce-cx ce-az"><b>R², o coeficiente de determinação</b>Parte da variação de y <b>explicada</b> pela reta. Vai de <b>0 a 1</b>. R² = explicada ÷ total, ou 1 − erro ÷ total.</div>
      <div class="ce-cx ce-az"><b>🧮 Exemplo</b>Com uma só variável x, R² = correlação ao quadrado. Correlação de −0,9: R² = 0,81, e a reta explica <b>81%</b> da variação.</div>
      <p><b>Teste do b:</b> H₀ diz que b = 0, ou seja, não há relação <b>linear</b>. Com uma só variável x, <b>F = t²</b>.</p>`,
      av: ['O R² <b>perde o sinal</b>. Para saber o sentido, olhe o <b>b</b>.', 'Relação entre variáveis não prova que uma <b>causa</b> a outra.', 'Correlação de −0,9 é <b>forte</b>, embora negativa.'] }
  ],
  bizus: ['ANOVA: pelo menos uma média difere.', 'F: grupos em cima, erro embaixo.', 'Resíduo: observado menos previsto.', 'Inclinação: covariância sobre variância de x.', 'R² é a correlação ao quadrado.'],
  jogos: [
    { id: 'wz-j1', tipo: 'liga', t: 'H₀ ou H₁ da ANOVA?', op: ['H₀', 'H₁'], itens: [
      { q: 'Todas as médias são iguais', r: 0, e: 'A igualdade fica na nula.' }, { q: 'Pelo menos uma média é diferente', r: 1, e: 'Basta uma.' }] },
    { id: 'wz-j2', tipo: 'liga', t: 'São 4 grupos e 24 elementos. Quantos graus?', op: ['3', '20', '23'], itens: [
      { q: 'Grupos', r: 0, e: '4 − 1.' }, { q: 'Erro', r: 1, e: '24 − 4.' }, { q: 'Total', r: 2, e: '24 − 1.' }] },
    { id: 'wz-j3', tipo: 'liga', t: 'Na reta y = 5 + 4x, quanto vale?', op: ['4', '5', '13'], itens: [
      { q: 'O previsto para x = 0', r: 1, e: 'É o termo a.' }, { q: 'O previsto para x = 2', r: 2, e: '5 + 8.' }, { q: 'O aumento de y por unidade de x', r: 0, e: 'É o termo b.' }] },
    { id: 'wz-j4', tipo: 'liga', t: 'Qual é o sinal do b?', op: ['Positivo', 'Negativo'], itens: [
      { q: 'Covariância de 5', r: 0, e: 'O sinal é o mesmo.' }, { q: 'Correlação de −0,7', r: 1, e: 'O sinal é o mesmo.' }] },
    { id: 'wz-j5', tipo: 'liga', t: 'Quanto vale o R²?', op: ['0,25', '0,49'], itens: [
      { q: 'Correlação de 0,5', r: 0, e: '0,5 × 0,5.' }, { q: 'Correlação de −0,7', r: 1, e: 'O quadrado tira o sinal.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['anv', 'ANOVA: comparar grupos'], ['tab', 'Tabela da ANOVA'], ['ret', 'Reta de regressão'], ['mmq', 'Mínimos quadrados'], ['aju', 'Qualidade do ajuste']],
  tec: [],
  cards: [
    { id: 'wz-c1', f: 'ANOVA: quais são as hipóteses?', v: '• H₀: médias <b>iguais</b><br>• H₁: <b>pelo menos uma</b> difere' },
    { id: 'wz-c2', f: 'O que a ANOVA supõe?', v: '• Independência<br>• Normalidade<br>• <b>Variâncias iguais</b>' },
    { id: 'wz-c3', f: 'ANOVA: graus de liberdade?', v: '• Grupos: <b>k − 1</b><br>• Erro: <b>N − k</b><br>• Total: N − 1' },
    { id: 'wz-c4', f: 'ANOVA: como se divide a soma total?', v: 'Total = <b>grupos + erro</b>' },
    { id: 'wz-c5', f: 'ANOVA: como calcular o F?', v: 'Quadrado médio dos <b>grupos</b> ÷ do <b>erro</b>' },
    { id: 'wz-c6', f: 'Na reta y = a + bx, o que é o b?', v: 'Quanto y muda quando x sobe <b>1</b>' },
    { id: 'wz-c7', f: 'Como prever o y?', v: 'Troque o <b>x</b> na reta' },
    { id: 'wz-c8', f: 'O que é resíduo?', v: '<b>Observado − previsto</b>' },
    { id: 'wz-c9', f: 'O que fazem os mínimos quadrados?', v: 'Tornam mínima a soma dos <b>quadrados dos resíduos</b>' },
    { id: 'wz-c10', f: 'Como calcular b e a?', v: '• b: covariância ÷ <b>variância de x</b><br>• a: média de y − b × média de x' },
    { id: 'wz-c11', f: 'Por qual ponto a reta passa?', v: 'Pelo das <b>médias</b> de x e y' },
    { id: 'wz-c12', f: 'O que é o R²?', v: 'Parte da variação de y <b>explicada</b> pela reta' },
    { id: 'wz-c13', f: 'R² e correlação?', v: 'R² = <b>correlação ao quadrado</b><br>Com uma só variável x' },
    { id: 'wz-c14', f: 'R² pela soma dos quadrados?', v: '1 − <b>erro ÷ total</b>' },
    { id: 'wz-c15', f: 'Regressão simples: F e t?', v: 'F = <b>t²</b>' }
  ],
  questoes: [
    { id: 'wz-ce01', b: 'Cebraspe', tipo: 'CE', s: 'anv', d: 2, k: 'wz-c1', q: 'Na análise de variância com um fator, a hipótese nula afirma que as médias de todos os grupos são iguais.', gab: 'C', com: 'A <b>igualdade</b> fica na nula.' },
    { id: 'wz-ce02', b: 'Cebraspe', tipo: 'CE', s: 'anv', d: 3, k: 'wz-c1', pg: 'x', q: 'Rejeitar a hipótese nula da análise de variância permite concluir que todas as médias são diferentes entre si.', gab: 'E', x: ['todas as médias são diferentes entre si', 'pelo menos uma das médias é diferente'], com: '<b>O correto seria:</b> o teste não diz <b>quantas</b> nem quais médias diferem.' },
    { id: 'wz-ce03', b: 'Cebraspe', tipo: 'CE', s: 'tab', d: 3, k: 'wz-c3', q: 'Em uma análise de variância com 4 grupos e 20 elementos no total, o erro tem 16 graus de liberdade.', gab: 'C', com: 'N − k = 20 − 4 = <b>16</b>.' },
    { id: 'wz-ce04', b: 'Cebraspe', tipo: 'CE', s: 'tab', d: 3, k: 'wz-c5', pg: 'i', q: 'A estatística F da análise de variância é o quadrado médio do erro dividido pelo dos grupos.', gab: 'E', x: ['do erro dividido pelo dos grupos', 'dos grupos dividido pelo do erro'], com: '<b>O correto seria:</b> a variação <b>entre os grupos</b> fica em cima.' },
    { id: 'wz-ce05', b: 'Cebraspe', tipo: 'CE', s: 'ret', d: 2, k: 'wz-c6', q: 'Na reta de regressão y = 10 + 3x, cada unidade a mais em x aumenta em 3 unidades o valor previsto de y.', gab: 'C', com: 'O número que acompanha o x é a <b>inclinação</b>.' },
    { id: 'wz-ce06', b: 'Cebraspe', tipo: 'CE', s: 'ret', d: 3, k: 'wz-c7', pg: 'k', q: 'Pela reta de regressão y = 10 + 3x, o valor previsto de y para x = 5 é 65.', gab: 'E', x: ['65', '25'], com: '<b>O correto seria:</b> a conta é 10 + 3 × 5. O resultado 65 vem de <b>somar</b> 10 e 3 antes de multiplicar.' },
    { id: 'wz-ce07', b: 'Cebraspe', tipo: 'CE', s: 'mmq', d: 3, k: 'wz-c11', q: 'A reta de mínimos quadrados com intercepto passa pelo ponto formado pelas médias de x e de y.', gab: 'C', com: 'Isso vem da fórmula <b>a = média de y − b × média de x</b>.' },
    { id: 'wz-ce08', b: 'Cebraspe', tipo: 'CE', s: 'aju', d: 2, k: 'wz-c13', q: 'Em uma regressão linear simples, se a correlação entre as variáveis é 0,8, o coeficiente de determinação é 0,64.', gab: 'C', com: '0,8 × 0,8 = <b>0,64</b>.' },
    { id: 'wz-ce09', b: 'Cebraspe', tipo: 'CE', s: 'aju', d: 2, k: 'wz-c12', pg: 'i', q: 'Um coeficiente de determinação igual a 0,75 indica que a reta explica 25% da variação de y.', gab: 'E', x: ['25%', '75%'], com: '<b>O correto seria:</b> os 25% são a parte que ficou <b>sem explicação</b>.' },
    { id: 'wz-fgv01', b: 'FGV', tipo: 'ME', s: 'tab', d: 3, k: 'wz-c5', pg: 'kk-kk', q: 'Uma análise de variância tem 3 grupos e 23 elementos no total. A soma dos quadrados é 60 para os grupos e 80 para o erro. A estatística F é:',
      alt: ['0,13;', '0,75;', '7,5;', '15;', '30.'], gab: 2, com: 'Grupos: 60 ÷ 2 = 30. Erro: 80 ÷ 20 = 4. Então, 30 ÷ 4 = <b>7,5</b>.', ex: ['Inverteu a divisão.', 'Dividiu as somas, sem os graus de liberdade.', '', 'Esqueceu de dividir 60 por 2.', 'É o quadrado médio dos grupos.'] },
    { id: 'wz-fgv02', b: 'FGV', tipo: 'ME', s: 'mmq', d: 3, k: 'wz-c10', pg: 'cc-cc', q: 'Duas variáveis têm covariância 12. A variância de x é 4, e as médias são 5 para x e 20 para y. A reta de mínimos quadrados para prever y é:',
      alt: ['y = 3 + 5x;', 'y = 20 + 3x;', 'y = 5 + 3x;', 'y = −10 + 6x;', 'y = 35 + 3x.'], gab: 2, com: 'b = 12 ÷ 4 = 3. a = 20 − 3 × 5 = <b>5</b>.', ex: ['Inverteu os coeficientes.', 'Usou a média de y no lugar do a.', '', 'Dividiu pelo desvio padrão de x.', 'Somou 15, em vez de subtrair.'] },
    { id: 'wz-fgv03', b: 'FGV', tipo: 'ME', s: 'aju', d: 3, k: 'wz-c14', pg: 'kkk-k', q: 'Em uma regressão linear, a soma total dos quadrados é 200, e a soma dos quadrados do erro é 50. O coeficiente de determinação é:',
      alt: ['0,25;', '0,33;', '0,50;', '0,75;', '0,87.'], gab: 3, com: '1 − 50 ÷ 200 = 1 − 0,25 = <b>0,75</b>.', ex: ['É a parte não explicada.', 'Dividiu 50 por 150.', 'Tirou a raiz de 0,25.', '', 'Tirou a raiz de 0,75.'] },
    { id: 'wz-fgv04', b: 'FGV', tipo: 'ME', s: 'ret', d: 3, k: 'wz-c8', pg: '-kkkk', q: 'Uma reta de regressão é y = 4 + 2x. Para x = 12, o valor observado de y foi 30. O resíduo desse ponto é:',
      alt: ['2;', '−2;', '4;', '28;', '58.'], gab: 0, com: 'Previsto: 4 + 24 = 28. Então, 30 − 28 = <b>2</b>.', ex: ['', 'Inverteu a subtração.', 'É o termo a.', 'É o valor previsto.', 'Somou o observado e o previsto.'] },
    { id: 'wz-fgv05', b: 'FGV', tipo: 'ME', s: 'anv', d: 3, k: 'wz-c1', pg: 'ccc-c', q: 'Um órgão quer saber se o tempo médio de atendimento é o mesmo em quatro regiões, a partir de uma amostra de cada uma. O método mais indicado é:',
      alt: ['o qui-quadrado de independência;', 'o teste t para uma só média;', 'a amostragem por cotas;', 'a análise de variância;', 'o coeficiente de correlação.'], gab: 3, com: 'São <b>mais de duas</b> médias a comparar.', ex: ['Ele trata de contagens, e não de médias.', 'Há quatro médias.', 'Ela é uma forma de escolher a amostra.', '', 'Ele relaciona duas variáveis numéricas.'] },
    { id: 'wz-fgv06', b: 'FGV', tipo: 'ME', s: 'ret', d: 3, k: 'wz-c6', pg: 'c-ccc', q: 'Uma loja ajustou a reta vendas = 50 + 8 × propaganda, com os dois valores em milhares de reais. O número 8 indica que:',
      alt: ['sem propaganda, a venda prevista é de 8 mil;', 'mil reais a mais em propaganda elevam em 8 mil a venda prevista;', 'a correlação é igual a 8;', 'a propaganda explica 8% das vendas;', 'a venda cresce 8% ao mês.'], gab: 1, com: 'Ele é a variação de y por <b>unidade</b> de x.', ex: ['Sem propaganda, ela é de 50 mil.', '', 'A correlação vai de −1 a 1.', 'Isso caberia ao coeficiente de determinação.', 'A reta não trata de taxa mensal.'] },
    { id: 'wz-fgv07', b: 'FGV', tipo: 'ME', s: 'aju', d: 3, k: 'wz-c15', pg: 'kkk-k', q: 'Em uma regressão linear simples, a estatística t do teste da inclinação foi 3. A estatística F da análise de variância dessa regressão é:',
      alt: ['1,73;', '3;', '6;', '9;', '27.'], gab: 3, com: 'F = t² = 3 × 3 = <b>9</b>.', ex: ['Tirou a raiz de 3.', 'Repetiu o valor de t.', 'Dobrou o valor de t.', '', 'Elevou ao cubo.'] },
    { id: 'wz-fcc01', b: 'FCC', tipo: 'ME', s: 'tab', d: 3, k: 'wz-c3', pg: '-kkkk', q: 'Uma análise de variância compara 5 grupos, com 30 elementos no total. Os graus de liberdade dos grupos são',
      alt: ['4.', '5.', '25.', '29.', '30.'], gab: 0, com: 'k − 1 = 5 − 1 = <b>4</b>.', ex: ['', 'É o número de grupos.', 'São os graus do erro.', 'São os graus do total.', 'É o número de elementos.'] },
    { id: 'wz-fcc02', b: 'FCC', tipo: 'ME', s: 'mmq', d: 2, k: 'wz-c9', pg: 'cccc-', q: 'O método dos mínimos quadrados escolhe a reta que torna mínima a soma',
      alt: ['dos valores de x.', 'dos valores de y.', 'dos resíduos, sem elevar ao quadrado.', 'das médias de x e y.', 'dos quadrados dos resíduos.'], gab: 4, com: 'Elevar ao quadrado impede que erros positivos e negativos <b>se anulem</b>.', ex: ['Eles são dados e não mudam.', 'Eles são dados e não mudam.', 'Eles se anulariam.', 'Elas não dependem da reta.', ''] },
    { id: 'wz-fcc03', b: 'FCC', tipo: 'ME', s: 'ret', d: 2, k: 'wz-c6', pg: 'cc-cc', q: 'Na reta de regressão y = a + bx, o termo b representa',
      alt: ['o valor previsto quando x é zero.', 'o resíduo.', 'a inclinação da reta.', 'a média de y.', 'a variável a prever.'], gab: 2, com: 'Ele também é chamado de <b>coeficiente angular</b>.', ex: ['Esse é o termo a.', 'Ele é o observado menos o previsto.', '', 'Ela não é um termo da reta.', 'Essa é a y.'] },
    { id: 'wz-fcc04', b: 'FCC', tipo: 'ME', s: 'aju', d: 2, k: 'wz-c12', pg: '-cccc', q: 'O coeficiente de determinação mede',
      alt: ['a parte da variação de y explicada pela reta.', 'o valor de y quando x é zero.', 'a média dos resíduos.', 'a prova de que x causa y.', 'o número de grupos comparados.'], gab: 0, com: 'Quanto mais perto de <b>1</b>, melhor o ajuste.', ex: ['', 'Esse é o termo a.', 'Ela é zero na reta de mínimos quadrados com intercepto.', 'A regressão não prova causa.', 'Ele pertence à análise de variância.'] },
    { id: 'wz-fcc05', b: 'FCC', tipo: 'ME', s: 'tab', d: 3, k: 'wz-c4', pg: 'kk-kk', q: 'Em uma análise de variância, a soma total dos quadrados é 150, e a do erro é 90. A soma dos quadrados dos grupos é',
      alt: ['0,6.', '1,67.', '60.', '120.', '240.'], gab: 2, com: '150 − 90 = <b>60</b>.', ex: ['Dividiu 90 por 150.', 'Dividiu 150 por 90.', '', 'Fez a média dos valores.', 'Somou os valores.'] },
    { id: 'wz-fcc06', b: 'FCC', tipo: 'ME', s: 'mmq', d: 3, k: 'wz-c10', pg: 'kk-kk', q: 'A covariância entre x e y é 10, a variância de x é 5, e a de y é 40. A inclinação da reta de mínimos quadrados para prever y é',
      alt: ['0,25.', '0,5.', '2.', '4.', '50.'], gab: 2, com: 'b = covariância ÷ variância de x = 10 ÷ 5 = <b>2</b>.', ex: ['Dividiu pela variância de y.', 'Inverteu a divisão.', '', 'Dividiu 40 por 10.', 'Multiplicou, em vez de dividir.'] },
    { id: 'wz-fcc07', b: 'FCC', tipo: 'ME', s: 'anv', d: 2, k: 'wz-c2', pg: 'ccc-c', q: 'Entre os pressupostos da análise de variância, está',
      alt: ['a dependência entre as observações.', 'a diferença entre as médias.', 'o uso de dois grupos, no máximo.', 'a igualdade das variâncias dos grupos.', 'a correlação igual a 1.'], gab: 3, com: 'O nome técnico é <b>homocedasticidade</b>.', ex: ['Elas devem ser independentes.', 'Isso é o que se testa.', 'Ela aceita mais de dois.', '', 'Ela não é exigida.'] },
    { id: 'wz-fcc08', b: 'FCC', tipo: 'ME', s: 'ret', d: 1, k: 'wz-c6', pg: 'c-ccc', q: 'Em uma reta de regressão com inclinação negativa, quando x aumenta, o valor previsto de y',
      alt: ['aumenta.', 'diminui.', 'não muda.', 'fica igual a x.', 'fica sempre negativo.'], gab: 1, com: 'A reta <b>desce</b> da esquerda para a direita.', ex: ['Isso ocorre com inclinação positiva.', '', 'Isso ocorre com inclinação zero.', 'A reta não faz isso.', 'O sinal da inclinação não define o de y.'] },
    { id: 'wz-ce10', b: 'Cebraspe', tipo: 'CE', s: 'anv', d: 2, k: 'wz-c2', pg: 'c', q: 'A análise de variância supõe que as populações comparadas tenham variâncias diferentes.', gab: 'E', x: ['diferentes', 'iguais'], com: '<b>O correto seria:</b> supõe também <b>independência</b> e normalidade.' },
    { id: 'wz-ce11', b: 'Cebraspe', tipo: 'CE', s: 'tab', d: 1, k: 'wz-c4', q: 'Na análise de variância com um fator, a soma total dos quadrados é a dos grupos mais a do erro.', gab: 'C', com: 'Com duas delas, acha-se a <b>terceira</b>.' },
    { id: 'wz-ce12', b: 'Cebraspe', tipo: 'CE', s: 'ret', d: 1, k: 'wz-c8', pg: 'i', q: 'O resíduo é o valor previsto pela reta menos o valor observado.', gab: 'E', x: ['o valor previsto pela reta menos o valor observado', 'o valor observado menos o valor previsto pela reta'], com: '<b>O correto seria:</b> ponto <b>acima</b> da reta tem resíduo positivo.' },
    { id: 'wz-ce13', b: 'Cebraspe', tipo: 'CE', s: 'mmq', d: 1, k: 'wz-c9', q: 'O método dos mínimos quadrados escolhe a reta com a menor soma dos quadrados dos resíduos.', gab: 'C', com: 'O quadrado impede que resíduos positivos e negativos <b>se anulem</b>.' },
    { id: 'wz-ce14', b: 'Cebraspe', tipo: 'CE', s: 'mmq', d: 2, k: 'wz-c10', pg: 'c', q: 'Se a covariância entre x e y é 6, a variância de x é 3 e a de y é 12, a inclinação da reta para prever y é 0,5.', gab: 'E', x: ['0,5', '2'], com: '<b>O correto seria:</b> divide-se pela variância de <b>x</b>: 6 ÷ 3.' },
    { id: 'wz-ce15', b: 'Cebraspe', tipo: 'CE', s: 'aju', d: 2, k: 'wz-c14', q: 'Se a soma dos quadrados do erro é 30 e a soma total é 120, o coeficiente de determinação é 0,75.', gab: 'C', com: '1 − 30 ÷ 120 = <b>0,75</b>.' },
    { id: 'wz-ce16', b: 'Cebraspe', tipo: 'CE', s: 'aju', d: 2, k: 'wz-c15', pg: 'c', q: 'Na regressão linear simples, a estatística F é a raiz quadrada da estatística t da inclinação.', gab: 'E', x: ['a raiz quadrada', 'o quadrado'], com: '<b>O correto seria:</b> se t = 4, por exemplo, F = <b>16</b>.' },
    { id: 'wz-fgv08', b: 'FGV', tipo: 'ME', s: 'anv', d: 2, k: 'wz-c2', pg: '-iiii', q: 'Antes de usar a análise de variância para comparar três turmas, uma analista conferiu os pressupostos. Não é um deles:',
      alt: ['a igualdade das médias das populações;', 'a normalidade dos dados em cada grupo;', 'a igualdade das variâncias;', 'a independência das observações;', 'a normalidade dos erros.'], gab: 0, com: 'A igualdade das médias é a <b>hipótese testada</b>.', ex: ['', 'Ela é pressuposto.', 'Ela é pressuposto.', 'Ela é pressuposto.', 'Ela é pressuposto.'] },
    { id: 'wz-fgv09', b: 'FGV', tipo: 'ME', s: 'tab', d: 2, k: 'wz-c3', pg: 'c-cxx', q: 'Um órgão comparou 6 regionais, com 8 observações em cada uma, por análise de variância. Os graus de liberdade dos grupos e do erro são, nessa ordem:',
      alt: ['6 e 48;', '5 e 42;', '7 e 40;', '5 e 47;', '42 e 5.'], gab: 1, com: 'k − 1 = 5, e N − k = 48 − 6 = <b>42</b>.', ex: ['Falta subtrair.', '', 'Trocaram-se grupos e observações.', '47 é o total.', 'A ordem está trocada.'] },
    { id: 'wz-fgv10', b: 'FGV', tipo: 'ME', s: 'tab', d: 2, k: 'wz-c4', pg: '-ccxx', q: 'Uma tabela de análise de variância foi rasgada. Sabe-se que a soma dos quadrados dos grupos é 45 e a total é 180. A soma dos quadrados do erro é:',
      alt: ['135;', '4;', '225;', '90;', '45.'], gab: 0, com: '180 − 45 = <b>135</b>.', ex: ['', 'Não se divide.', 'Não se soma.', 'Isso é a metade do total.', 'Isso é a dos grupos.'] },
    { id: 'wz-fgv11', b: 'FGV', tipo: 'ME', s: 'ret', d: 1, k: 'wz-c7', pg: 'ccx-x', q: 'O custo mensal de uma frota, em milhares de reais, é previsto por custo = 12 + 0,5 × viagens. Para 60 viagens, o custo previsto é de:',
      alt: ['30 mil reais;', '72,5 mil reais;', '750 mil reais;', '42 mil reais;', '12,5 mil reais.'], gab: 3, com: '12 + 0,5 × 60 = 12 + 30 = <b>42</b>.', ex: ['Falta o valor fixo.', 'Isso soma tudo.', 'A multiplicação vem antes da soma.', '', 'Isso vale para uma viagem.'] },
    { id: 'wz-fgv12', b: 'FGV', tipo: 'ME', s: 'mmq', d: 2, k: 'wz-c9', pg: 'ccxx-', q: 'Três retas foram propostas para os mesmos dados. Os resíduos foram: reta 1: 3, −3 e 0; reta 2: 2, −1 e −1; reta 3: 4, −2 e −2. Pelos mínimos quadrados, a melhor das três é:',
      alt: ['a reta 1, com soma 18;', 'a reta 3, com soma 24;', 'nenhuma, pois há resíduos negativos;', 'qualquer uma, pois os resíduos somam zero;', 'a reta 2, com soma 6.'], gab: 4, com: '4 + 1 + 1 = <b>6</b>, a menor soma de quadrados.', ex: ['A soma dela é maior.', 'A soma dela é maior.', 'Resíduo pode ser negativo.', 'Contam-se os quadrados.', ''] },
    { id: 'wz-fgv13', b: 'FGV', tipo: 'ME', s: 'mmq', d: 2, k: 'wz-c11', pg: 'cc-xx', q: 'Uma reta de mínimos quadrados tem inclinação 3. As médias são 4 para x e 17 para y. O intercepto da reta é:',
      alt: ['29;', '12;', '5;', '13;', '21.'], gab: 2, com: 'A reta passa pelas médias: 17 = a + 3 × 4, e a = <b>5</b>.', ex: ['O sinal está trocado.', 'Isso é só 3 × 4.', '', 'Isso é 17 − 4.', 'Isso é 17 + 4.'] },
    { id: 'wz-fgv14', b: 'FGV', tipo: 'ME', s: 'aju', d: 2, k: 'wz-c12', pg: 'xxx-x', q: 'Uma regressão entre anos de estudo (x) e salário (y) teve R² = 0,36. Isso significa que:',
      alt: ['a correlação é 0,36;', '36% das pessoas têm salário alto;', 'cada ano de estudo aumenta o salário em 36%;', 'a reta explica 36% da variação dos salários;', 'a reta explica 64% da variação dos salários.'], gab: 3, com: 'Os outros 64% <b>não são explicados</b> por ela.', ex: ['A correlação seria a raiz, em módulo: 0,6.', 'Ele não conta pessoas.', 'Isso seria sobre a inclinação.', '', 'Essa é a parte não explicada.'] },
    { id: 'wz-fgv15', b: 'FGV', tipo: 'ME', s: 'aju', d: 2, k: 'wz-c13', pg: '-ccxx', q: 'Em uma regressão linear simples, R² = 0,81, e a reta é decrescente. A correlação entre as variáveis é:',
      alt: ['−0,9;', '−0,81;', '0,9;', '0,66;', '−0,19.'], gab: 0, com: 'A raiz de 0,81 é 0,9; o sinal segue a <b>inclinação</b>.', ex: ['', 'Falta tirar a raiz.', 'A reta decresce.', 'Isso é 0,81 ao quadrado.', 'Isso é a parte não explicada.'] },
    { id: 'wz-fcc09', b: 'FCC', tipo: 'ME', s: 'anv', d: 1, k: 'wz-c1', pg: 'x-xxx', q: 'Na análise de variância com um fator, a hipótese alternativa afirma que',
      alt: ['todas as médias são iguais.', 'pelo menos uma das médias é diferente.', 'todas as médias são diferentes entre si.', 'todas as variâncias são diferentes.', 'a média geral é zero.'], gab: 1, com: 'O teste <b>não diz qual</b> delas difere.', ex: ['Isso é a hipótese nula.', '', 'Basta uma ser diferente.', 'Supõe-se que as variâncias sejam iguais.', 'Isso não é testado.'] },
    { id: 'wz-fcc10', b: 'FCC', tipo: 'ME', s: 'tab', d: 2, k: 'wz-c5', pg: 'cc-xx', q: 'Em uma análise de variância, o quadrado médio dos grupos é 36, e o do erro é 9. A estatística F é',
      alt: ['0,25.', '27.', '4.', '45.', '324.'], gab: 2, com: '36 ÷ 9 = <b>4</b>.', ex: ['A fração está invertida.', 'Não se subtrai.', '', 'Não se soma.', 'Não se multiplica.'] },
    { id: 'wz-fcc11', b: 'FCC', tipo: 'ME', s: 'ret', d: 1, k: 'wz-c7', pg: 'ccxx-', q: 'Pela reta de regressão y = 25 − 2x, o valor previsto de y para x = 7 é',
      alt: ['39.', '161.', '18.', '14.', '11.'], gab: 4, com: '25 − 14 = <b>11</b>.', ex: ['A inclinação é negativa.', 'A multiplicação vem antes.', 'Isso é 25 − 7.', 'Isso é só 2 × 7.', ''] },
    { id: 'wz-fcc12', b: 'FCC', tipo: 'ME', s: 'ret', d: 2, k: 'wz-c8', pg: 'ccxx-', q: 'Para certo x, a reta prevê y = 48, e o valor observado foi 45. O resíduo é',
      alt: ['3.', '93.', '9.', '0.', '−3.'], gab: 4, com: 'Observado − previsto = 45 − 48 = <b>−3</b>.', ex: ['A ordem está trocada.', 'Isso é a soma.', 'Isso é o quadrado do resíduo.', 'O ponto não está na reta.', ''] },
    { id: 'wz-fcc13', b: 'FCC', tipo: 'ME', s: 'mmq', d: 1, k: 'wz-c11', pg: 'xxx-x', q: 'A reta de mínimos quadrados com intercepto passa, necessariamente,',
      alt: ['pela origem.', 'por todos os pontos observados.', 'pelo maior valor de y.', 'pelo ponto das médias de x e de y.', 'pelo primeiro ponto observado.'], gab: 3, com: 'Por isso, a = média de y − b × <b>média de x</b>.', ex: ['Isso só ocorre se o intercepto for zero.', 'Isso só ocorre no ajuste perfeito.', 'Não há essa garantia.', '', 'Não há essa garantia.'] },
    { id: 'wz-fcc14', b: 'FCC', tipo: 'ME', s: 'aju', d: 1, k: 'wz-c13', pg: 'c-cxx', q: 'Em uma regressão linear simples, a correlação entre x e y é −0,7. O coeficiente de determinação é',
      alt: ['−0,49.', '0,49.', '0,70.', '0,30.', '0,51.'], gab: 1, com: '(−0,7)² = <b>0,49</b>.', ex: ['O quadrado não é negativo.', '', 'Falta elevar ao quadrado.', 'Isso é 1 − 0,7.', 'Isso é a parte não explicada.'] },
    { id: 'wz-fcc15', b: 'FCC', tipo: 'ME', s: 'aju', d: 2, k: 'wz-c14', pg: '-ccxx', q: 'Em uma regressão, a soma dos quadrados explicada pela reta é 63, e a do erro é 27. O coeficiente de determinação é',
      alt: ['0,70.', '0,43.', '0,30.', '2,33.', '0,36.'], gab: 0, com: 'Total 90: 1 − 27 ÷ 90 = <b>0,70</b>.', ex: ['', 'Isso divide 27 por 63.', 'Isso é a parte não explicada.', 'Isso divide 63 por 27.', 'Isso subtrai as duas somas.'] },
    { id: 'wz-fcc16', b: 'FCC', tipo: 'ME', s: 'aju', d: 2, k: 'wz-c15', pg: 'cc-xx', q: 'Em uma regressão linear simples, a estatística F é 25. O módulo da estatística t do teste da inclinação é',
      alt: ['25.', '625.', '5.', '12,5.', '2,5.'], gab: 2, com: 'F = t²; logo, |t| = <b>5</b>.', ex: ['Falta tirar a raiz.', 'Isso eleva em vez de tirar a raiz.', '', 'Isso é a metade.', 'Isso não vem da relação.'] }
  ]
});
