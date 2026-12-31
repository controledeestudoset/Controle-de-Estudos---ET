/* Central de Estudos — Estatística › Testes de hipóteses. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'est-hipoteses', revisado: '2026-12-27',
  fontes: 'Regras e fórmulas dos testes de hipóteses em resumo nosso, conferidas em material de estudo; dados e contas próprios',
  novo: 1,
  resumo: [
    { t: '⚖️ As duas hipóteses', ini: 'o teste funciona como um julgamento. O réu é inocente até que haja prova forte contra ele.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Nula (H₀)</th><th>Alternativa (H₁)</th></tr></thead><tbody><tr><td><b>Papel</b></td><td>Presumida <b>verdadeira</b></td><td>O que se quer <b>provar</b></td></tr><tr><td><b>Sinal</b></td><td>Tem a <b>igualdade</b></td><td>≠, > ou &lt;</td></tr></tbody></table></div>
      <h4>O sinal de H₁ diz o lado do teste</h4>
      <div class="ce-cp"><div class="ce-az"><b>&gt;</b>Unilateral à <b>direita</b></div><div class="ce-az"><b>&lt;</b>Unilateral à <b>esquerda</b></div><div class="ce-am"><b>≠</b><b>Bilateral</b></div></div>`,
      av: ['A <b>igualdade</b> fica sempre em H₀.', 'As hipóteses falam da <b>população</b>, e não da amostra.', '<b>Não rejeitar</b> H₀ não prova que ela é verdadeira: só faltou evidência.'] },
    { t: '🚨 Erros e poder do teste', ini: 'todo teste pode errar de dois jeitos: condenar um inocente ou soltar um culpado.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Decisão</th><th>H₀ verdadeira</th><th>H₀ falsa</th></tr></thead><tbody><tr><td><b>Rejeitar</b></td><td>Erro tipo <b>I</b> (α)</td><td>Acerto: <b>poder</b></td></tr><tr><td><b>Não rejeitar</b></td><td>Acerto</td><td>Erro tipo <b>II</b> (β)</td></tr></tbody></table></div>
      <div class="ce-cp"><div class="ce-vm"><b>Nível de significância</b>É o <b>α</b></div><div class="ce-vd"><b>Poder do teste</b>1 − <b>β</b></div></div>`,
      av: ['α e β <b>não</b> somam 1.', 'Tipo I: rejeitar o que era <b>verdadeiro</b>. Tipo II: não rejeitar o que era <b>falso</b>.', 'O poder cresce com amostra maior, α maior ou diferença real maior.'] },
    { t: '📏 Teste da média', ini: 'a conta mostra a quantos erros padrão a média da amostra está do valor de H₀.', h: `
      <div class="ce-cx ce-az"><b>🧮 z = (média da amostra − valor de H₀) ÷ (σ ÷ raiz de n)</b>H₀ diz 70. A amostra de 16 deu 73, com σ = 8. Erro padrão: 8 ÷ 4 = 2. Então, z = 3 ÷ 2 = <b>1,5</b>.</div>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Teste a 5%</th><th>Rejeita H₀ se</th></tr></thead><tbody><tr><td><b>À direita</b></td><td>z maior que <b>1,64</b></td></tr><tr><td><b>À esquerda</b></td><td>z menor que <b>−1,64</b></td></tr><tr><td><b>Bilateral</b></td><td>z fora de <b>−1,96 a 1,96</b></td></tr></tbody></table></div>`,
      av: ['<b>1,64</b> é do unilateral. <b>1,96</b>, do bilateral.', 'Desvio da população <b>desconhecido</b>, com dados normais: <b>t de Student</b>, com <b>n − 1</b> graus.', 'Divida pelo <b>erro padrão</b>, e não pelo desvio.'] },
    { t: '🎯 Valor-p', ini: 'o valor-p mede o quanto o resultado seria raro se H₀ fosse verdadeira.', h: `
      <p>É a chance de obter um resultado <b>tão extremo quanto</b> o observado, ou mais, <b>supondo H₀ verdadeira</b>.</p>
      <div class="ce-cp"><div class="ce-vm"><b>Valor-p menor que α</b><b>Rejeita</b> H₀</div><div class="ce-vd"><b>Valor-p maior que α</b><b>Não rejeita</b> H₀</div></div>
      <div class="ce-cx ce-az"><b>🧮 Exemplo</b>Valor-p de 0,08. Rejeita a 10%, mas não rejeita a 5%.</div>`,
      av: ['O valor-p <b>não é</b> a chance de H₀ ser verdadeira.', 'Valor-p <b>pequeno</b> é evidência contra H₀.', 'A decisão depende do <b>α</b> escolhido.'] },
    { t: '🧮 Qui-quadrado', ini: 'este teste compara o que foi observado com o que seria esperado. Serve para contagens.', h: `
      <div class="ce-cx ce-az"><b>Conta</b>Para cada célula, (observado − esperado)² ÷ <b>esperado</b>. Depois, some tudo.</div>
      <h4>Teste de independência, em uma tabela</h4>
      <div class="ce-cp"><div class="ce-az"><b>Esperado</b>Total da linha × total da coluna ÷ total geral</div><div class="ce-az"><b>Graus de liberdade</b>(linhas − 1) × (colunas − 1)</div><div class="ce-vd"><b>H₀</b>As variáveis são <b>independentes</b></div></div>
      <div class="ce-cx ce-az"><b>🧮 Exemplo</b>Linha com 40, coluna com 30 e total 100. Esperado: 40 × 30 ÷ 100 = <b>12</b>.</div>`,
      av: ['Divide-se pelo <b>esperado</b>, e não pelo observado.', 'H₀ é que <b>são</b> independentes.', '<b>Valor alto</b>: o observado ficou longe do esperado. Isso leva a rejeitar H₀.'] }
  ],
  bizus: ['A igualdade fica na nula.', 'Tipo I: condena inocente. Tipo II: solta culpado.', 'Um lado: 1,64. Dois lados: 1,96.', 'Valor-p pequeno: rejeite a nula.', 'Qui-quadrado: observado contra esperado.'],
  jogos: [
    { id: 'wy-j1', tipo: 'liga', t: 'Qual é o lado do teste?', op: ['Direita', 'Esquerda', 'Bilateral'], itens: [
      { q: 'H₁: média maior que 8', r: 0, e: 'O sinal aponta para valores altos.' }, { q: 'H₁: média menor que 8', r: 1, e: 'O sinal aponta para valores baixos.' }, { q: 'H₁: média diferente de 8', r: 2, e: 'Vale para os dois lados.' }] },
    { id: 'wy-j2', tipo: 'liga', t: 'Qual é o erro?', op: ['Tipo I', 'Tipo II'], itens: [
      { q: 'Rejeitar H₀ verdadeira', r: 0, e: 'Condena um inocente.' }, { q: 'Não rejeitar H₀ falsa', r: 1, e: 'Solta um culpado.' }] },
    { id: 'wy-j3', tipo: 'liga', t: 'Teste bilateral a 5%. Rejeita H₀?', op: ['Rejeita', 'Não rejeita'], itens: [
      { q: 'z = 2,5', r: 0, e: 'Passou de 1,96.' }, { q: 'z = 1,2', r: 1, e: 'Ficou entre −1,96 e 1,96.' }] },
    { id: 'wy-j4', tipo: 'liga', t: 'O nível é de 5%. O que fazer com H₀?', op: ['Rejeitar', 'Não rejeitar'], itens: [
      { q: 'Valor-p de 0,01', r: 0, e: 'É menor que 0,05.' }, { q: 'Valor-p de 0,20', r: 1, e: 'É maior que 0,05.' }] },
    { id: 'wy-j5', tipo: 'liga', t: 'Quantos graus de liberdade tem a tabela?', op: ['1', '2', '4'], itens: [
      { q: '2 linhas e 2 colunas', r: 0, e: '1 × 1.' }, { q: '3 linhas e 3 colunas', r: 2, e: '2 × 2.' }, { q: '2 linhas e 3 colunas', r: 1, e: '1 × 2.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['hip', 'As duas hipóteses'], ['err', 'Erros e poder do teste'], ['med', 'Teste da média'], ['pv', 'Valor-p'], ['qui', 'Qui-quadrado']],
  tec: [],
  cards: [
    { id: 'wy-c1', f: 'Hipótese nula × alternativa?', v: '• Nula: <b>presumida</b> verdadeira, com igualdade<br>• Alternativa: o que se quer <b>provar</b>' },
    { id: 'wy-c2', f: 'O que define o lado do teste?', v: 'O sinal de <b>H₁</b><br>• >: direita<br>• &lt;: esquerda<br>• ≠: bilateral' },
    { id: 'wy-c3', f: 'O que é o erro tipo I?', v: '<b>Rejeitar</b> H₀ <b>verdadeira</b>' },
    { id: 'wy-c4', f: 'O que é o erro tipo II?', v: '<b>Não rejeitar</b> H₀ <b>falsa</b>' },
    { id: 'wy-c5', f: 'O que é nível de significância?', v: 'A chance do <b>erro tipo I</b> (α)' },
    { id: 'wy-c6', f: 'O que é o poder do teste?', v: 'Chance de rejeitar H₀ <b>falsa</b><br><b>1 − β</b>' },
    { id: 'wy-c7', f: 'O que aumenta o poder do teste?', v: 'Amostra maior, α maior ou diferença maior' },
    { id: 'wy-c8', f: 'Teste da média com σ conhecido?', v: '(média − valor de H₀) ÷ <b>erro padrão</b>' },
    { id: 'wy-c9', f: 'Teste da média com σ desconhecido?', v: 'Use a <b>t</b>, com <b>n − 1</b> graus' },
    { id: 'wy-c10', f: 'Limites do z a 5%?', v: '• Um lado: <b>1,64</b><br>• Dois lados: <b>1,96</b>' },
    { id: 'wy-c11', f: 'Valor-p: quando rejeitar H₀?', v: 'Valor-p <b>menor</b> que α' },
    { id: 'wy-c12', f: 'O que é o valor-p?', v: 'Chance de resultado <b>tão extremo ou mais</b>, se H₀ for verdadeira' },
    { id: 'wy-c13', f: 'Qui-quadrado: graus de liberdade?', v: '(linhas − 1) <b>×</b> (colunas − 1)' },
    { id: 'wy-c14', f: 'Qui-quadrado: valor esperado?', v: 'linha × coluna <b>÷</b> total' },
    { id: 'wy-c15', f: 'Qui-quadrado: qual é a conta?', v: 'Some (observado − esperado)² <b>÷ esperado</b>' }
  ],
  questoes: [
    { id: 'wy-ce01', b: 'Cebraspe', tipo: 'CE', s: 'hip', d: 2, k: 'wy-c1', q: 'Em um teste de hipóteses, a hipótese nula é presumida verdadeira até que a amostra traga evidência suficiente contra ela.', gab: 'C', com: 'É como a <b>presunção de inocência</b>.' },
    { id: 'wy-ce02', b: 'Cebraspe', tipo: 'CE', s: 'hip', d: 2, k: 'wy-c2', pg: 'i', q: 'Se a hipótese alternativa afirma que a média é maior que 50, o teste é unilateral à esquerda.', gab: 'E', x: ['esquerda', 'direita'], com: '<b>O correto seria:</b> a região de rejeição fica do lado dos valores <b>altos</b>.' },
    { id: 'wy-ce03', b: 'Cebraspe', tipo: 'CE', s: 'err', d: 2, k: 'wy-c3', q: 'Rejeitar a hipótese nula quando ela é verdadeira é cometer o erro tipo I.', gab: 'C', com: 'É <b>condenar</b> um inocente.' },
    { id: 'wy-ce04', b: 'Cebraspe', tipo: 'CE', s: 'err', d: 3, k: 'wy-c6', pg: 'k', q: 'Se a probabilidade do erro tipo II é 0,15, o poder do teste é igual a 0,15.', gab: 'E', x: ['igual a 0,15', 'igual a 0,85'], com: '<b>O correto seria:</b> o poder é 1 − β, ou seja, <b>1 − 0,15</b>.' },
    { id: 'wy-ce05', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 3, k: 'wy-c8', q: 'Uma amostra de 100 elementos tem média 52, e o desvio padrão da população é 10. Se a hipótese nula afirma que a média é 50, a estatística do teste é igual a 2.', gab: 'C', com: 'Erro padrão: 10 ÷ 10 = 1. Então, (52 − 50) ÷ 1 = <b>2</b>.' },
    { id: 'wy-ce06', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 3, k: 'wy-c9', pg: 'c', q: 'Para testar a média de uma população normal com variância desconhecida, a partir de amostra pequena, usa-se a distribuição normal padrão.', gab: 'E', x: ['normal padrão', 't de Student'], com: '<b>O correto seria:</b> a normal padrão exige o desvio da <b>população</b>.' },
    { id: 'wy-ce07', b: 'Cebraspe', tipo: 'CE', s: 'pv', d: 2, k: 'wy-c11', q: 'Se o valor-p é 0,03, a hipótese nula é rejeitada ao nível de significância de 5%.', gab: 'C', com: '0,03 é <b>menor</b> que 0,05.' },
    { id: 'wy-ce08', b: 'Cebraspe', tipo: 'CE', s: 'pv', d: 3, k: 'wy-c12', pg: 'c', q: 'O valor-p é a probabilidade de a hipótese nula ser verdadeira.', gab: 'E', x: ['a hipótese nula ser verdadeira', 'se obter um resultado tão extremo quanto o observado, ou mais, se a hipótese nula for verdadeira'], com: '<b>O correto seria:</b> ele parte da <b>suposição</b> de que a nula é verdadeira; não mede a chance disso.' },
    { id: 'wy-ce09', b: 'Cebraspe', tipo: 'CE', s: 'qui', d: 3, k: 'wy-c13', q: 'No teste qui-quadrado de independência, uma tabela com 3 linhas e 4 colunas tem 6 graus de liberdade.', gab: 'C', com: '(3 − 1) × (4 − 1) = <b>6</b>.' },
    { id: 'wy-fgv01', b: 'FGV', tipo: 'ME', s: 'err', d: 3, k: 'wy-c3', pg: 'c-ccc', q: 'Um teste tem como hipótese nula que uma empresa está regular. O fiscal rejeita essa hipótese, mas a empresa estava, de fato, regular. Ocorreu:',
      alt: ['um erro tipo II;', 'um erro tipo I;', 'uma decisão correta;', 'um aumento do poder do teste;', 'um erro não amostral.'], gab: 1, com: 'A nula era <b>verdadeira</b> e foi rejeitada.', ex: ['Nele, a nula é falsa e não é rejeitada.', '', 'A empresa estava regular.', 'O poder trata de rejeitar nula falsa.', 'Ele vem de falha na execução da pesquisa.'] },
    { id: 'wy-fgv02', b: 'FGV', tipo: 'ME', s: 'med', d: 3, k: 'wy-c8', pg: 'k-kkk', q: 'A hipótese nula afirma que a média é 100. Uma amostra de 25 elementos teve média 106, e o desvio padrão da população é 15. A estatística z do teste é:',
      alt: ['0,4;', '2;', '3;', '6;', '10.'], gab: 1, com: 'Erro padrão: 15 ÷ 5 = 3. Então, 6 ÷ 3 = <b>2</b>.', ex: ['Dividiu por 15, sem usar a raiz de n.', '', 'É o erro padrão.', 'É só a diferença das médias.', 'Dividiu 15 por 25, sem a raiz.'] },
    { id: 'wy-fgv03', b: 'FGV', tipo: 'ME', s: 'pv', d: 3, k: 'wy-c11', pg: 'cccc-', q: 'Um teste teve valor-p igual a 0,03. Sobre a hipótese nula, a decisão correta é:',
      alt: ['rejeitar a 1% e a 5%;', 'não rejeitar a 1% nem a 5%;', 'rejeitar a 1% e não rejeitar a 5%;', 'não rejeitar em nenhum nível;', 'rejeitar a 5% e não rejeitar a 1%.'], gab: 4, com: '0,03 é menor que 0,05, mas é maior que 0,01.', ex: ['A 1%, o valor-p é maior que o nível.', 'A 5%, o valor-p é menor que o nível.', 'Está invertido.', 'A 5%, ela é rejeitada.', ''] },
    { id: 'wy-fgv04', b: 'FGV', tipo: 'ME', s: 'hip', d: 3, k: 'wy-c1', pg: 'cc-cc', q: 'Uma associação suspeita que pacotes vendidos como de 500 gramas têm, em média, peso menor. No teste, a hipótese alternativa deve afirmar que:',
      alt: ['a média dos pacotes é igual a 500;', 'a média dos pacotes é maior que 500;', 'a média dos pacotes é menor que 500;', 'a média da amostra é menor que 500;', 'a média dos pacotes é diferente de 500.'], gab: 2, com: 'Ela traz a <b>suspeita</b> e fala da população.', ex: ['Essa é a hipótese nula.', 'A suspeita é de peso menor.', '', 'A hipótese trata da população.', 'A suspeita tem um lado definido.'] },
    { id: 'wy-fgv05', b: 'FGV', tipo: 'ME', s: 'qui', d: 3, k: 'wy-c14', pg: 'k-kkk', q: 'Em uma tabela com 200 pessoas, uma linha tem total 80, e uma coluna tem total 50. No teste qui-quadrado de independência, o valor esperado da célula em que elas se cruzam é:',
      alt: ['12,5;', '20;', '30;', '32;', '130.'], gab: 1, com: '80 × 50 ÷ 200 = 4.000 ÷ 200 = <b>20</b>.', ex: ['Usou 50 × 50.', '', 'Subtraiu 50 de 80.', 'Usou 80 × 80.', 'Somou 80 e 50.'] },
    { id: 'wy-fgv06', b: 'FGV', tipo: 'ME', s: 'err', d: 3, k: 'wy-c7', pg: '-cccc', q: 'Um pesquisador aumentou o tamanho da amostra e manteve o nível de significância. Com isso, é esperado que:',
      alt: ['a chance do erro tipo II diminua;', 'o poder do teste diminua;', 'a chance do erro tipo I aumente;', 'a chance do erro tipo II aumente;', 'o teste deixe de ter erro.'], gab: 0, com: 'Mais dados facilitam <b>perceber</b> que a nula é falsa.', ex: ['', 'Ele tende a crescer.', 'Ela é o nível de significância, que foi mantido.', 'Ela tende a cair.', 'O risco de erro continua.'] },
    { id: 'wy-fgv07', b: 'FGV', tipo: 'ME', s: 'med', d: 3, k: 'wy-c10', pg: 'ccc-c', q: 'Um teste para a média teve z calculado igual a 1,80. Use os limites de 1,64 para um lado e 1,96 para os dois lados, ambos a 5%. A hipótese nula:',
      alt: ['é rejeitada nos dois testes;', 'não é rejeitada em nenhum dos testes;', 'é rejeitada só no teste bilateral;', 'é rejeitada no teste à direita, mas não no bilateral;', 'é rejeitada só no teste à esquerda.'], gab: 3, com: '1,80 passa de 1,64, mas não passa de 1,96.', ex: ['No bilateral, 1,80 não passa de 1,96.', 'À direita, 1,80 passa de 1,64.', 'Está invertido.', '', 'Nele, o z teria de ser menor que −1,64.'] },
    { id: 'wy-fcc01', b: 'FCC', tipo: 'ME', s: 'err', d: 2, k: 'wy-c5', pg: 'c-ccc', q: 'O nível de significância de um teste é a probabilidade de',
      alt: ['não rejeitar a hipótese nula falsa.', 'rejeitar a hipótese nula verdadeira.', 'rejeitar a hipótese nula falsa.', 'não rejeitar a hipótese nula verdadeira.', 'a hipótese nula ser verdadeira.'], gab: 1, com: 'É o risco do <b>erro tipo I</b>.', ex: ['É a chance do erro tipo II.', '', 'É o poder do teste.', 'É o nível de confiança.', 'O teste não calcula essa chance.'] },
    { id: 'wy-fcc02', b: 'FCC', tipo: 'ME', s: 'err', d: 2, k: 'wy-c4', pg: 'cccc-', q: 'Não rejeitar uma hipótese nula falsa caracteriza',
      alt: ['o erro tipo I.', 'o nível de significância.', 'o poder do teste.', 'uma decisão correta.', 'o erro tipo II.'], gab: 4, com: 'É <b>soltar</b> um culpado.', ex: ['Ele rejeita uma nula verdadeira.', 'Ele é a chance do erro tipo I.', 'Ele é a chance de acertar nesse caso.', 'A nula era falsa.', ''] },
    { id: 'wy-fcc03', b: 'FCC', tipo: 'ME', s: 'med', d: 3, k: 'wy-c9', pg: 'k-kkk', q: 'Uma amostra de 9 elementos de uma população normal tem média 53 e desvio padrão amostral 6. Se a hipótese nula afirma média 50, a estatística t é',
      alt: ['0,5.', '1,5.', '2,0.', '3,0.', '4,5.'], gab: 1, com: 'Erro padrão: 6 ÷ 3 = 2. Então, 3 ÷ 2 = <b>1,5</b>.', ex: ['Dividiu por 6, sem a raiz de n.', '', 'É o erro padrão.', 'É só a diferença das médias.', 'Dividiu 6 por 9, sem a raiz.'] },
    { id: 'wy-fcc04', b: 'FCC', tipo: 'ME', s: 'qui', d: 3, k: 'wy-c15', pg: 'kk-kk', q: 'Em 50 lançamentos de uma moeda, saíram 30 caras e 20 coroas. Para testar se ela é honesta, o valor do qui-quadrado é',
      alt: ['0.', '1.', '2.', '10.', '50.'], gab: 2, com: 'Esperado: 25 e 25. Então, 25 ÷ 25 + 25 ÷ 25 = <b>2</b>.', ex: ['Somou as diferenças sem elevar ao quadrado.', 'Usou só um dos resultados.', '', 'Somou as diferenças sem o sinal e parou.', 'Esqueceu de dividir pelo esperado.'] },
    { id: 'wy-fcc05', b: 'FCC', tipo: 'ME', s: 'pv', d: 2, k: 'wy-c11', pg: 'cc-cc', q: 'Pelo critério do valor-p, rejeita-se a hipótese nula quando ele é',
      alt: ['maior que 1.', 'igual a 1.', 'menor que o nível de significância.', 'maior que o nível de significância.', 'igual ao tamanho da amostra.'], gab: 2, com: 'Resultado <b>raro</b> sob a nula é evidência contra ela.', ex: ['Uma probabilidade não passa de 1.', 'Seria o caso mais favorável à nula.', '', 'Nesse caso, ela não é rejeitada.', 'Um não depende do outro dessa forma.'] },
    { id: 'wy-fcc06', b: 'FCC', tipo: 'ME', s: 'hip', d: 2, k: 'wy-c2', pg: '-cccc', q: 'Se a hipótese alternativa afirma que a média é diferente de 30, o teste é',
      alt: ['bilateral.', 'unilateral à esquerda.', 'de independência.', 'sem região de rejeição.', 'unilateral à direita.'], gab: 0, com: 'Há região de rejeição <b>nos dois lados</b>.', ex: ['', 'A alternativa diria menor que 30.', 'Ele compara duas variáveis em uma tabela.', 'Todo teste tem essa região.', 'A alternativa diria maior que 30.'] },
    { id: 'wy-fcc07', b: 'FCC', tipo: 'ME', s: 'err', d: 3, k: 'wy-c6', pg: 'ccc-c', q: 'O poder de um teste é a probabilidade de',
      alt: ['não rejeitar a hipótese nula verdadeira.', 'rejeitar a hipótese nula verdadeira.', 'não rejeitar a hipótese nula falsa.', 'rejeitar a hipótese nula falsa.', 'a hipótese alternativa ser falsa.'], gab: 3, com: 'É <b>acertar</b> quando a nula é falsa.', ex: ['É o nível de confiança.', 'É o erro tipo I.', 'É o erro tipo II.', '', 'O teste não calcula essa chance.'] },
    { id: 'wy-fcc08', b: 'FCC', tipo: 'ME', s: 'hip', d: 1, k: 'wy-c1', pg: 'c-ccc', q: 'A hipótese que o teste presume verdadeira no início é a',
      alt: ['alternativa.', 'nula.', 'crítica.', 'amostral.', 'bilateral.'], gab: 1, com: 'Ela é indicada por <b>H₀</b>.', ex: ['Ela é o que se quer provar.', '', 'O termo se usa para a região de rejeição.', 'A hipótese trata da população.', 'O termo indica o lado do teste.'] },
    { id: 'wy-ce10', b: 'Cebraspe', tipo: 'CE', s: 'err', d: 1, k: 'wy-c4', pg: 'c', q: 'Cometer o erro tipo II é rejeitar a hipótese nula quando ela é verdadeira.', gab: 'E', x: ['rejeitar a hipótese nula quando ela é verdadeira', 'não rejeitar a hipótese nula quando ela é falsa'], com: '<b>O correto seria:</b> rejeitar a nula verdadeira é o erro <b>tipo I</b>.' },
    { id: 'wy-ce11', b: 'Cebraspe', tipo: 'CE', s: 'err', d: 1, k: 'wy-c5', q: 'Usar nível de significância de 1% é aceitar probabilidade de 1% de rejeitar uma hipótese nula verdadeira.', gab: 'C', com: 'É a chance do <b>erro tipo I</b>.' },
    { id: 'wy-ce12', b: 'Cebraspe', tipo: 'CE', s: 'err', d: 2, k: 'wy-c7', pg: 'c', q: 'Mantido o tamanho da amostra, diminuir o nível de significância aumenta o poder do teste.', gab: 'E', x: ['aumenta', 'diminui'], com: '<b>O correto seria:</b> fica mais difícil <b>rejeitar</b> a hipótese nula, até a falsa.' },
    { id: 'wy-ce13', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 2, k: 'wy-c10', q: 'Em um teste bilateral a 5%, com limite 1,96, uma estatística z igual a −2,3 leva à rejeição da hipótese nula.', gab: 'C', com: 'No bilateral, vale o <b>módulo</b>: 2,3 passa de 1,96.' },
    { id: 'wy-ce14', b: 'Cebraspe', tipo: 'CE', s: 'qui', d: 2, k: 'wy-c14', pg: 'c', q: 'No teste de independência, se a linha soma 40, a coluna soma 30 e o total é 120, o valor esperado da célula é 12.', gab: 'E', x: ['12', '10'], com: '<b>O correto seria:</b> 40 × 30 ÷ <b>120</b>.' },
    { id: 'wy-ce15', b: 'Cebraspe', tipo: 'CE', s: 'qui', d: 2, k: 'wy-c15', pg: 'c', q: 'Na estatística qui-quadrado, cada quadrado da diferença entre observado e esperado é dividido pelo valor observado.', gab: 'E', x: ['dividido pelo valor observado', 'dividido pelo valor esperado'], com: '<b>O correto seria:</b> depois, <b>somam-se</b> os resultados de todas as células.' },
    { id: 'wy-fgv08', b: 'FGV', tipo: 'ME', s: 'hip', d: 2, k: 'wy-c2', pg: '-xxxx', q: 'Um órgão quer provar que um novo sistema reduziu o tempo médio de atendimento, que era de 20 minutos. O teste deve ser:',
      alt: ['unilateral à esquerda, com H₁: média menor que 20;', 'unilateral à direita, com H₁: média maior que 20;', 'bilateral, com H₁: média diferente de 20;', 'unilateral à esquerda, com H₁: média igual a 20;', 'bilateral, com H₁: média igual a 20.'], gab: 0, com: 'O que se quer provar vai em <b>H₁</b>, e o sinal dá o lado.', ex: ['', 'Isso provaria aumento.', 'Só interessa a redução.', 'A igualdade fica em H₀.', 'A igualdade fica em H₀.'] },
    { id: 'wy-fgv09', b: 'FGV', tipo: 'ME', s: 'err', d: 2, k: 'wy-c4', pg: 'xxx-x', q: 'A hipótese nula diz que um lote de remédios está dentro do padrão. O lote estava fora do padrão, mas o teste não rejeitou a hipótese. Ocorreu:',
      alt: ['erro tipo I;', 'decisão correta;', 'erro amostral nulo;', 'erro tipo II;', 'aumento do poder.'], gab: 3, com: 'A nula era <b>falsa</b> e não foi rejeitada.', ex: ['Nele, rejeita-se a nula verdadeira.', 'O lote estava fora do padrão.', 'O texto trata de decisão do teste.', '', 'O teste falhou em detectar o problema.'] },
    { id: 'wy-fgv10', b: 'FGV', tipo: 'ME', s: 'err', d: 2, k: 'wy-c5', pg: '-ccxx', q: 'Um auditor aplica o mesmo teste, a 5% de significância, em 200 empresas que estão, todas, regulares. A hipótese nula é a regularidade. O número esperado de empresas acusadas por engano é:',
      alt: ['10;', '190;', '5;', '1;', 'zero.'], gab: 0, com: '5% de 200 = <b>10</b>.', ex: ['', 'Essas não são acusadas.', 'Isso é a porcentagem.', 'Isso seria 0,5%.', 'O nível admite esse erro.'] },
    { id: 'wy-fgv11', b: 'FGV', tipo: 'ME', s: 'err', d: 2, k: 'wy-c6', pg: 'ccxx-', q: 'Um teste tem nível de significância de 5% e probabilidade de 20% de não rejeitar uma hipótese nula que é falsa. O poder do teste é:',
      alt: ['95%;', '20%;', '5%;', '75%;', '80%.'], gab: 4, com: '1 − β = 1 − <b>0,20</b>.', ex: ['Isso é 1 menos o nível de significância.', 'Isso é a chance do erro tipo II.', 'Isso é a chance do erro tipo I.', 'Não se somam os dois erros.', ''] },
    { id: 'wy-fgv12', b: 'FGV', tipo: 'ME', s: 'med', d: 2, k: 'wy-c9', pg: 'c-cxx', q: 'Uma amostra de 16 elementos, de população normal, tem média 22 e desvio padrão amostral 8. A hipótese nula é média 18. A estatística e os graus de liberdade são:',
      alt: ['z = 2, sem graus de liberdade;', 't = 2, com 15 graus;', 't = 2, com 16 graus;', 't = 0,5, com 15 graus;', 't = 8, com 16 graus.'], gab: 1, com: '(22 − 18) ÷ (8 ÷ 4) = <b>2</b>, com 16 − 1 graus.', ex: ['O desvio da população é desconhecido.', '', 'Os graus são n − 1.', 'Falta dividir o desvio por 4.', 'A conta não segue a fórmula.'] },
    { id: 'wy-fgv13', b: 'FGV', tipo: 'ME', s: 'pv', d: 2, k: 'wy-c12', pg: 'xx-xx', q: 'Um relatório traz valor-p igual a 0,02. A leitura correta é:',
      alt: ['a hipótese nula tem 2% de chance de ser verdadeira;', 'a hipótese alternativa tem 98% de chance de ser verdadeira;', 'se a hipótese nula for verdadeira, a chance de um resultado tão extremo ou mais é de 2%;', 'o teste erra em 2% das vezes;', 'o poder do teste é de 98%.'], gab: 2, com: 'A conta <b>parte</b> da hipótese nula verdadeira.', ex: ['Ele não é a chance da hipótese.', 'Ele não é a chance da hipótese.', '', 'O erro tipo I é fixado pelo nível de significância.', 'O poder é outra medida.'] },
    { id: 'wy-fgv14', b: 'FGV', tipo: 'ME', s: 'qui', d: 2, k: 'wy-c13', pg: 'ccx-x', q: 'Para saber se o tipo de infração depende da região, montou-se uma tabela com 4 tipos e 5 regiões. O teste qui-quadrado tem, em graus de liberdade:',
      alt: ['20;', '19;', '9;', '12;', '7.'], gab: 3, com: '(4 − 1) × (5 − 1) = <b>12</b>.', ex: ['Isso é o número de células.', 'Isso é o número de células menos 1.', 'Isso é 4 + 5.', '', 'Isso é a soma, e não o produto.'] },
    { id: 'wy-fgv15', b: 'FGV', tipo: 'ME', s: 'qui', d: 2, k: 'wy-c15', pg: 'ccxx-', q: 'Um serviço espera o mesmo número de chamadas em 3 turnos. De 60 chamadas, 26 foram de manhã, 20 à tarde e 14 à noite. O valor do qui-quadrado é:',
      alt: ['72;', '0;', '12;', '1,8;', '3,6.'], gab: 4, com: 'Esperado 20: (36 + 0 + 36) ÷ 20 = <b>3,6</b>.', ex: ['Falta dividir pelo esperado.', 'As diferenças são elevadas ao quadrado.', 'Isso soma diferenças sem o quadrado.', 'Falta uma das parcelas.', ''] },
    { id: 'wy-fcc09', b: 'FCC', tipo: 'ME', s: 'err', d: 1, k: 'wy-c3', pg: 'x-xxx', q: 'O erro tipo I ocorre quando',
      alt: ['não se rejeita a hipótese nula falsa.', 'se rejeita a hipótese nula verdadeira.', 'se rejeita a hipótese nula falsa.', 'não se rejeita a hipótese nula verdadeira.', 'a amostra é pequena.'], gab: 1, com: 'É o <b>alarme falso</b>.', ex: ['Isso é o erro tipo II.', '', 'Isso é decisão correta.', 'Isso é decisão correta.', 'O tamanho não define o tipo de erro.'] },
    { id: 'wy-fcc10', b: 'FCC', tipo: 'ME', s: 'err', d: 2, k: 'wy-c7', pg: 'ii-ii', q: 'Mantidas as demais condições, aumenta o poder de um teste',
      alt: ['a redução da amostra.', 'a redução do nível de significância.', 'o aumento da amostra.', 'o aumento da variância da população.', 'a aproximação entre a média real e a de H₀.'], gab: 2, com: 'Com mais dados, fica mais fácil <b>ver a diferença</b>.', ex: ['Isso diminui o poder.', 'Isso diminui o poder.', '', 'Isso diminui o poder.', 'Isso diminui o poder.'] },
    { id: 'wy-fcc11', b: 'FCC', tipo: 'ME', s: 'med', d: 2, k: 'wy-c8', pg: '-ccxx', q: 'A hipótese nula afirma que a média é 70. Uma amostra de 64 elementos teve média 67, e o desvio padrão da população é 16. A estatística z é',
      alt: ['−1,5.', '−0,19.', '1,5.', '−12.', '−3.'], gab: 0, com: '(67 − 70) ÷ (16 ÷ 8) = <b>−1,5</b>.', ex: ['', 'Falta dividir o desvio por 8.', 'O sinal está trocado.', 'Isso divide a diferença por 0,25.', 'Isso é só a diferença.'] },
    { id: 'wy-fcc12', b: 'FCC', tipo: 'ME', s: 'med', d: 1, k: 'wy-c10', pg: 'c-cxx', q: 'Em um teste unilateral da média, com distribuição normal padrão e nível de 5%, o valor crítico de z é, aproximadamente,',
      alt: ['1,96.', '1,64.', '2,58.', '1,28.', '3,00.'], gab: 1, com: 'Os 5% ficam <b>todos de um lado</b>.', ex: ['Isso é o bilateral a 5%.', '', 'Isso é o bilateral a 1%.', 'Isso é o unilateral a 10%.', 'Isso não é o limite de 5%.'] },
    { id: 'wy-fcc13', b: 'FCC', tipo: 'ME', s: 'pv', d: 1, k: 'wy-c12', pg: 'xx-xx', q: 'O valor-p é a probabilidade de',
      alt: ['a hipótese nula ser verdadeira.', 'a hipótese alternativa ser falsa.', 'obter resultado tão extremo ou mais que o observado, se H₀ for verdadeira.', 'cometer o erro tipo II.', 'a amostra ser representativa.'], gab: 2, com: 'Quanto <b>menor</b>, mais forte a evidência contra H₀.', ex: ['Ele não mede isso.', 'Ele não mede isso.', '', 'Isso é o β.', 'Ele não mede isso.'] },
    { id: 'wy-fcc14', b: 'FCC', tipo: 'ME', s: 'qui', d: 1, k: 'wy-c13', pg: 'ccxx-', q: 'O teste qui-quadrado de independência em uma tabela com 2 linhas e 6 colunas tem, em graus de liberdade,',
      alt: ['12.', '11.', '6.', '8.', '5.'], gab: 4, com: '(2 − 1) × (6 − 1) = <b>5</b>.', ex: ['Isso é o número de células.', 'Isso é o número de células menos 1.', 'Falta tirar 1 das colunas.', 'Isso é a soma.', ''] },
    { id: 'wy-fcc15', b: 'FCC', tipo: 'ME', s: 'qui', d: 2, k: 'wy-c14', pg: 'ccx-x', q: 'Em uma tabela com 300 observações, uma linha soma 90 e uma coluna soma 60. Sob independência, o valor esperado da célula comum é',
      alt: ['5400.', '45.', '150.', '18.', '30.'], gab: 3, com: '90 × 60 ÷ 300 = <b>18</b>.', ex: ['Falta dividir pelo total.', 'Isso não segue a fórmula.', 'Isso é a soma.', '', 'Isso é a diferença.'] }
  ]
});
