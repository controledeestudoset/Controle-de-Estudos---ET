/* Central de Estudos — Estatística › Medidas de posição. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'est-posicao', revisado: '2026-12-26',
  fontes: 'Definições e fórmulas consagradas da estatística descritiva; exemplos e contas próprios, conferidos por cálculo',
  novo: 1,
  resumo: [
    { t: '➗ Médias', ini: 'média é repartir tudo por igual. Se três amigos têm 2, 4 e 9 reais, juntam 15 e cada um fica com 5. As outras médias servem para casos especiais, como velocidades.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Média</th><th>Como calcular</th><th>Exemplo com 4 e 16</th></tr></thead><tbody><tr><td><b>Aritmética</b></td><td>Soma ÷ quantidade</td><td>20 ÷ 2 = <b>10</b></td></tr><tr><td><b>Geométrica</b></td><td>Raiz n-ésima do produto</td><td>√64 = <b>8</b></td></tr><tr><td><b>Harmônica</b></td><td>Quantidade ÷ soma dos inversos</td><td>2 ÷ (1/4 + 1/16) = <b>6,4</b></td></tr></tbody></table></div>
      <div class="ce-cx ce-az"><b>Ponderada</b>Soma de (valor × peso) ÷ <b>soma dos pesos</b>. É a que se usa com frequências e para juntar grupos de tamanhos diferentes.</div>`,
      av: ['<b>Ordem</b>, com valores positivos: aritmética ≥ geométrica ≥ harmônica.', 'São iguais só se <b>todos os valores forem iguais</b>.', 'Juntou grupos de tamanhos diferentes? Use a <b>ponderada</b>, e não a média das médias.'] },
    { t: '🔧 Propriedades da média', ini: 'se todos ganham 5 pontos a mais, a média também sobe 5. Se todas as notas dobram, a média dobra. A média acompanha o que você faz com todos os dados.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Somar k a todos</b>A média aumenta <b>k</b></div><div class="ce-az"><b>Multiplicar todos por k</b>A média fica multiplicada por <b>k</b></div></div>
      <div class="ce-cx ce-vd"><b>🧮 Truque que resolve muita questão</b>Total = <b>média × quantidade</b>.</div>`,
      av: ['A <b>soma dos desvios</b> em relação à média é <b>zero</b>.', 'A <b>soma dos quadrados</b> dos desvios é <b>mínima</b> em relação à média.', 'A média é <b>sensível a valores extremos</b>.'] },
    { t: '🎯 Mediana', ini: 'é o valor que fica no meio da fila, com os dados em ordem. Metade está antes e metade depois. Por isso um valor absurdo na ponta quase não a afeta.', h: `
      <p><b>Primeiro ordene os dados.</b></p>
      <div class="ce-cp"><div class="ce-az"><b>n ímpar</b>Valor da posição <b>(n + 1) ÷ 2</b></div><div class="ce-am"><b>n par</b>Média dos <b>dois centrais</b></div></div>
      <div class="ce-cx"><b>Dados em classes (interpolação linear)</b>Md = limite inferior + [(n/2 − acumulada anterior) ÷ frequência da classe] × amplitude</div>`,
      av: ['Não ordenou? O resultado sai <b>errado</b>.', '(n + 1) ÷ 2 dá a <b>posição</b>, e não o valor.', 'A mediana <b>resiste a valores extremos</b>. A média, não.'] },
    { t: '📈 Moda e forma da distribuição', ini: 'moda é o valor que mais aparece. Comparando moda, mediana e média, dá para saber para que lado a distribuição se estica.', h: `
      <p><b>Moda</b> é o valor que mais aparece. Pode haver <b>nenhuma, uma ou várias</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Distribuição unimodal</th><th>Ordem típica</th></tr></thead><tbody><tr><td><b>Simétrica</b></td><td>média = mediana = moda</td></tr><tr><td><b>Assimétrica à direita</b> (positiva)</td><td>moda &lt; mediana &lt; <b>média</b></td></tr><tr><td><b>Assimétrica à esquerda</b> (negativa)</td><td><b>média</b> &lt; mediana &lt; moda</td></tr></tbody></table></div>
      <div class="ce-cx ce-az"><b>Relação empírica de Pearson</b>moda ≈ 3 × mediana − 2 × média</div>`,
      av: ['A moda é a única que serve para dados <b>qualitativos nominais</b>, como cor ou marca.', 'Assimétrica à <b>direita</b>: a <b>média</b> é a maior.', 'A mediana fica no <b>meio</b> das três, nas duas assimetrias.'] },
    { t: '📏 Quartis, decis e percentis', ini: 'são cortes na fila ordenada. A mediana corta ao meio; os quartis cortam em quatro partes; os percentis, em cem.', h: `
      <div class="ce-fx"><div class="ce-az"><b>Q1 = P25</b><span>25% dos dados até ele</span></div><div class="ce-vd"><b>Q2 = mediana = D5 = P50</b><span>50%</span></div><div class="ce-am"><b>Q3 = P75</b><span>75%</span></div></div>
      <p><b>Intervalo interquartílico:</b> Q3 − Q1.</p>`,
      av: ['São <b>3 quartis</b>, <b>9 decis</b> e <b>99 percentis</b>: um corte a menos que o número de partes.', 'Q3 − Q1 contém cerca de <b>50%</b> centrais dos dados.', '<b>Mediana, Q2, D5 e P50</b> são a mesma medida.'] }
  ],
  bizus: ['A ≥ G ≥ H: a ordem das médias é a do alfabeto, da maior para a menor.', 'Mexeu em todos, a média mexe igual.', 'Mediana sem ordenar é erro na certa.', 'A média corre atrás da cauda.', 'Q2, D5 e P50 são a mesma coisa: a mediana.'],
  jogos: [
    { id: 'ep-j1' },
    { id: 'ep-j2', itens: [
      { q: 'A média dos salários de um grupo é R$ 2.000. Se todos receberem reajuste de 10% e, depois, um acréscimo de R$ 100, a nova média será de R$ 2.100.', gab: 'E', x: ['R$ 2.100', 'R$ 2.300'], com: '2.000 × 1,10 = 2.200. Mais 100, <b>2.300</b>.' },
      { q: 'A média de 20 notas é 7. Retirada uma nota igual a 10,8, a média das 19 restantes é 6,8.', gab: 'C', com: 'Total: 140. Sem a nota: 129,2. Dividido por 19: <b>6,8</b>.' }] },
    { id: 'ep-j3' },
    { id: 'ep-j4', itens: [
      { q: 'Em uma distribuição unimodal moderadamente assimétrica, com mediana 20 e média 22, a relação empírica de Pearson indica moda próxima de 18.', gab: 'E', x: ['18', '16'], com: '3 × 20 − 2 × 22 = <b>16</b>.' },
      { q: 'A igualdade entre a média e a mediana garante que a distribuição seja simétrica.', gab: 'E', x: ['garante', 'não garante'], com: 'Toda distribuição simétrica tem essa igualdade, mas a <b>recíproca</b> nem sempre vale.' },
      { q: 'Em um conjunto de 15 valores distintos, se o maior deles for trocado por outro ainda maior, a média e a mediana aumentam.', gab: 'E', x: ['e a mediana aumentam', 'aumenta, mas a mediana não muda'], com: 'A mediana depende da <b>posição</b>, e não do tamanho do valor extremo.' }] },
    { id: 'ep-j5', itens: [
      { q: 'Em dados ordenados, a mediana corresponde ao quinto decil e ao terceiro quartil.', gab: 'E', x: ['terceiro', 'segundo'], com: 'O segundo quartil deixa <b>50%</b> dos dados de cada lado.' },
      { q: 'O terceiro quartil é o valor abaixo do qual ficam cerca de 25% dos dados ordenados.', gab: 'E', x: ['25%', '75%'], com: 'Abaixo de <b>Q1</b> é que ficam 25%.' },
      { q: 'O primeiro quartil e o percentil 25 indicam a mesma posição em um conjunto de dados ordenados.', gab: 'C', com: 'Os dois deixam <b>25%</b> dos dados abaixo.' },
      { q: 'Entre o primeiro e o terceiro quartis está cerca de um quarto dos dados ordenados.', gab: 'E', x: ['um quarto', 'metade'], com: 'De 25% até 75% são <b>50%</b>.' }] }],
  lei: [],
  blk: [['ep-c1', 'ep-c7', 'ep-c8', 'ep-c9'], ['ep-c2', 'ep-c3'], ['ep-c4', 'ep-c5', 'ep-c10'], ['ep-c6'], []],
  subs: [['media', 'Médias'], ['prop', 'Propriedades'], ['med', 'Mediana e quartis'], ['moda', 'Moda e forma']],
  tec: [],
  cards: [
    { id: 'ep-c1', f: 'Ordem entre as médias aritmética, geométrica e harmônica?', v: '<b>A ≥ G ≥ H</b> (valores positivos)' },
    { id: 'ep-c2', f: 'Somar k ou multiplicar por k: o que ocorre com a média?', v: '• Soma <b>k</b><br>• Multiplica por <b>k</b>' },
    { id: 'ep-c3', f: 'Quanto vale a soma dos desvios em relação à média?', v: '<b>Zero</b>' },
    { id: 'ep-c4', f: 'Primeiro passo para achar a mediana?', v: '<b>Ordenar</b> os dados.' },
    { id: 'ep-c5', f: 'Qual resiste a valores extremos: média ou mediana?', v: '<b>Mediana</b>' },
    { id: 'ep-c6', f: 'Assimetria positiva: ordem típica?', v: 'moda &lt; mediana &lt; <b>média</b>' },
    { id: 'ep-c7', f: 'Como juntar a média de grupos de tamanhos diferentes?', v: '<b>Média ponderada</b> pelo tamanho de cada grupo.' },
    { id: 'ep-c8', f: 'Ida e volta pela mesma distância: que média de velocidades?', v: '<b>Harmônica</b>' },
    { id: 'ep-c9', f: 'Atalho: total de um grupo a partir da média?', v: 'total = <b>média × quantidade</b>' },
    { id: 'ep-c10', f: 'Fórmula da mediana em classes?', v: 'Li + [(n/2 − Fac anterior) ÷ f] × h' }
  ],
  questoes: [
    { id: 'ep-ce01', b: 'Cebraspe', tipo: 'CE', s: 'media', d: 1, k: 'ep-c9', q: 'A média aritmética dos valores 4, 6, 8 e 10 é igual a 7.', gab: 'C', com: 'Soma: 4 + 6 + 8 + 10 = 28. Média: 28 ÷ 4 = <b>7</b>.' },
    { id: 'ep-ce02', b: 'Cebraspe', tipo: 'CE', s: 'prop', d: 1, k: 'ep-c2', q: 'Se a cada valor de um conjunto de dados for somada a constante 5, a média aritmética do conjunto aumentará 5 unidades.', gab: 'C', com: 'A média acompanha a soma de uma constante a todos os valores.' },
    { id: 'ep-ce03', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 2, k: 'ep-c2', pg: 'x', q: 'Se todos os valores de um conjunto forem multiplicados por 3, a média será multiplicada por 3, mas a mediana permanecerá inalterada.', gab: 'E', x: ['mas a mediana permanecerá inalterada', 'e a mediana também será multiplicada por 3'], com: '<b>O correto seria:</b> a mediana <b>também é multiplicada por 3</b>, porque o valor central muda junto com os demais.' },
    { id: 'ep-ce04', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 1, k: 'ep-c5', pg: 'i', q: 'A mediana é mais sensível a valores extremos do que a média aritmética.', gab: 'E', x: ['mais sensível', 'menos sensível'], com: '<b>O correto seria:</b> a mediana é <b>menos</b> sensível, pois depende da posição, e não do tamanho dos valores das pontas.' },
    { id: 'ep-ce05', b: 'Cebraspe', tipo: 'CE', s: 'prop', d: 2, k: 'ep-c3', q: 'A soma dos desvios dos valores de um conjunto em relação à sua média aritmética é sempre igual a zero.', gab: 'C', com: 'Os desvios positivos e negativos se anulam. Exemplo com 2, 4 e 9 (média 5): −3 − 1 + 4 = 0.' },
    { id: 'ep-ce06', b: 'Cebraspe', tipo: 'CE', s: 'moda', d: 3, k: 'ep-c6', pg: 'i', q: 'Em uma distribuição unimodal com média 12, mediana 10 e moda 7, a assimetria é negativa, com cauda mais longa à esquerda.', gab: 'E', x: ['negativa, com cauda mais longa à esquerda', 'positiva, com cauda mais longa à direita'], com: '<b>O correto seria:</b> moda &lt; mediana &lt; média indica assimetria <b>positiva</b>, com cauda à <b>direita</b>.' },
    { id: 'ep-fgv01', b: 'FGV', tipo: 'ME', s: 'media', d: 2, k: 'ep-c7', pg: 'k-kkk', q: 'Em uma prova, os 20 candidatos da sala A tiveram média 6,0, e os 30 da sala B tiveram média 8,0. A média geral dos 50 candidatos é:',
      alt: ['7,0;', '7,2;', '7,4;', '6,8;', '7,5.'], gab: 1, com: 'Total de pontos: 20 × 6 + 30 × 8 = 120 + 240 = 360. Média: 360 ÷ 50 = <b>7,2</b>.', ex: ['Ignora que as salas têm tamanhos diferentes.', '', 'Não corresponde aos pesos 20 e 30.', 'Resulta de trocar os pesos das salas.', 'Não corresponde aos pesos 20 e 30.'] },
    { id: 'ep-fgv02', b: 'FGV', tipo: 'ME', s: 'moda', d: 2, k: 'ep-c4', pg: 'kkk-k', q: 'Considere os dados: 9, 3, 11, 2, 7, 3, 8, 5. A média, a mediana e a moda são, respectivamente:',
      alt: ['6, 5 e 3;', '6, 4,5 e 3;', '5, 6 e 3;', '6, 6 e 3;', '6, 7 e 3.'], gab: 3, com: 'Em ordem: 2, 3, 3, 5, 7, 8, 9, 11. Média: 48 ÷ 8 = <b>6</b>. Mediana: (5 + 7) ÷ 2 = <b>6</b>. Moda: <b>3</b>.', ex: ['Usa só o quarto valor, mas n é par.', 'Calcula a mediana sem ordenar: (2 + 7) ÷ 2.', 'A soma dos dados é 48, e não 40.', '', 'Usa só o quinto valor, mas n é par.'] },
    { id: 'ep-fgv03', b: 'FGV', tipo: 'ME', s: 'prop', d: 3, k: 'ep-c9', pg: 'kkkk-', q: 'A média de dez números é 12. Retirado um deles, a média dos nove restantes passa a ser 11. O número retirado é:',
      alt: ['1;', '11;', '12;', '20;', '21.'], gab: 4, com: 'Total inicial: 10 × 12 = 120. Total final: 9 × 11 = 99. Número retirado: 120 − 99 = <b>21</b>.', ex: ['É a diferença entre as médias, e não entre os totais.', 'É a nova média.', 'Retirar 12 manteria a média em 12.', 'Deixaria total 100, e não 99.', ''] },
    { id: 'ep-fcc01', b: 'FCC', tipo: 'ME', s: 'media', d: 1, k: 'ep-c7', pg: 'k-kkk', q: 'Em uma pesquisa, 2 famílias têm 1 filho, 3 famílias têm 2 filhos e 5 famílias têm 3 filhos. O número médio de filhos por família é',
      alt: ['2,0.', '2,3.', '2,5.', '3,0.', '3,3.'], gab: 1, com: '(2 × 1 + 3 × 2 + 5 × 3) ÷ 10 = 23 ÷ 10 = <b>2,3</b>.', ex: ['Faz a média de 1, 2 e 3 sem usar as frequências.', '', 'É a mediana, e não a média.', 'É a moda.', 'O total é 23, e não 33.'] },
    { id: 'ep-fcc02', b: 'FCC', tipo: 'ME', s: 'media', d: 2, k: 'ep-c8', pg: 'kk-kk', q: 'Um veículo faz um trajeto a 40 km/h e volta pelo mesmo caminho a 60 km/h. A velocidade média em todo o percurso, em km/h, é',
      alt: ['50.', '52.', '48.', '45.', '49.'], gab: 2, com: 'Distâncias iguais pedem a média <b>harmônica</b>: 2 ÷ (1/40 + 1/60) = 2 ÷ (5/120) = <b>48</b>.', ex: ['É a média aritmética, que valeria para tempos iguais.', 'Dá mais peso à velocidade maior; o tempo a 40 km/h é que é maior.', '', 'Não corresponde aos tempos do percurso.', 'É a média geométrica aproximada.'] },
    { id: 'ep-fcc03', b: 'FCC', tipo: 'ME', s: 'med', d: 3, k: 'ep-c10', pg: 'kkk-k', q: 'Uma distribuição tem as classes 0 a 10, 10 a 20 e 20 a 30, com frequências 4, 8 e 8, respectivamente. Por interpolação linear, a mediana é',
      alt: ['15,0.', '16,0.', '17,0.', '17,5.', '20,0.'], gab: 3, com: 'n/2 = 10, que cai na classe 10 a 20. Md = 10 + [(10 − 4) ÷ 8] × 10 = <b>17,5</b>.', ex: ['É só o ponto médio da classe.', 'Divide por 10, e não pela frequência 8.', 'É a média da distribuição.', '', 'É o limite superior da classe.'] },
    { id: 'ep-ce07', b: 'Cebraspe', tipo: 'CE', s: 'media', d: 2, k: 'ep-c1', q: 'A média geométrica dos valores 4 e 9 é igual a 6 e é menor que a média aritmética desses valores.', gab: 'C', com: 'Geométrica: √(4 × 9) = √36 = <b>6</b>. Aritmética: (4 + 9) ÷ 2 = <b>6,5</b>.' },
    { id: 'ep-ce08', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 3, k: 'ep-c4', pg: 'k', q: 'A mediana do conjunto de valores 8, 3, 10, 5, 4 e 12 é igual a 7,5.', gab: 'E', x: ['é igual a 7,5', 'é igual a 6,5'], com: '<b>O correto seria:</b> primeiro, ordene: 3, 4, 5, 8, 10, 12. A mediana é a média dos dois do meio: (5 + 8) ÷ 2 = <b>6,5</b>. O valor 7,5 vem dos dados fora de ordem.' },
    { id: 'ep-fgv04', b: 'FGV', tipo: 'ME', s: 'prop', d: 2, k: 'ep-c2', pg: 'kkk-k', q: 'A média de um conjunto de valores é 20. Cada valor foi multiplicado por 3 e, em seguida, somado a 4. A nova média é:',
      alt: ['24;', '27;', '60;', '64;', '72.'], gab: 3, com: 'A média acompanha as duas operações, na mesma ordem: 20 × 3 + 4 = <b>64</b>.', ex: ['Só soma 4.', 'Soma 3 e 4 à média.', 'Só multiplica por 3.', '', 'Soma antes de multiplicar: (20 + 4) × 3.'] },
    { id: 'ep-fgv05', b: 'FGV', tipo: 'ME', s: 'media', d: 3, k: 'ep-c7', pg: 'k-kkk', q: 'Em um concurso, a média geral das notas foi 7,2. As mulheres, 60% dos candidatos, tiveram média 7,6. A média dos homens foi:',
      alt: ['6,4;', '6,6;', '6,8;', '7,0;', '7,2.'], gab: 1, com: '7,2 = 0,6 × 7,6 + 0,4 × H. Então 0,4 × H = 7,2 − 4,56 = 2,64, e H = <b>6,6</b>.', ex: ['Com esse valor, a média geral seria 7,12.', '', 'Trata os dois grupos como se tivessem o mesmo tamanho.', 'Com esse valor, a média geral seria 7,36.', 'É a média geral.'] },
    { id: 'ep-fgv06', b: 'FGV', tipo: 'ME', s: 'med', d: 2, k: 'ep-c5', pg: 'ixrr-', q: 'Considere os valores 2, 3, 3, 4 e 40. Se o valor 40 for trocado por 100:',
      alt: ['a mediana aumenta e a média não se altera;', 'a média e a mediana aumentam;', 'a média e a mediana não se alteram;', 'a média e a moda aumentam;', 'a média aumenta e a mediana não se altera.'], gab: 4, com: 'A mediana olha só a posição central, que continua sendo <b>3</b>. A média usa todos os valores e aumenta.', ex: ['Está invertido.', 'O valor central continua sendo 3.', 'A soma cresce, e a média também.', 'A moda continua sendo 3.', ''] },
    { id: 'ep-fcc04', b: 'FCC', tipo: 'ME', s: 'med', d: 2, k: 'ep-c4', pg: 'k-kkk', q: 'A mediana do conjunto de valores 12, 9, 15, 7, 7 é',
      alt: ['7.', '9.', '10.', '12.', '15.'], gab: 1, com: 'Em ordem: 7, 7, 9, 12, 15. O valor central é <b>9</b>.', ex: ['É a moda.', '', 'É a média.', 'É o quarto valor depois de ordenar.', 'É o valor do meio com os dados fora de ordem.'] },
    { id: 'ep-fcc05', b: 'FCC', tipo: 'ME', s: 'prop', d: 2, k: 'ep-c3', pg: 'kk-kk', q: 'Um conjunto tem cinco valores. Os desvios de quatro deles em relação à média são −3, −1, 2 e 5. O desvio do quinto valor é',
      alt: ['zero.', 'três.', 'menos três.', 'onze.', 'menos onze.'], gab: 2, com: 'A soma dos desvios é sempre <b>zero</b>. Os quatro somam 3; logo, o quinto é <b>−3</b>.', ex: ['Zero é a soma dos cinco desvios.', 'É a soma dos quatro desvios, com o sinal trocado.', '', 'Soma os valores sem os sinais.', 'Soma os valores sem os sinais e inverte o resultado.'] },
    { id: 'ep-fcc06', b: 'FCC', tipo: 'ME', s: 'moda', d: 3, k: 'ep-c6', pg: '-iiii', q: 'Em uma distribuição unimodal com assimetria negativa, a ordem típica das medidas, da menor para a maior, é',
      alt: ['média, mediana e moda.', 'mediana, média e moda.', 'moda, mediana e média.', 'moda, média e mediana.', 'média, moda e mediana.'], gab: 0, com: 'A cauda longa fica à esquerda e puxa a <b>média</b> para baixo; a moda fica no pico, à direita.', ex: ['', 'A mediana fica entre as outras duas.', 'É a ordem da assimetria positiva.', 'A mediana fica entre as outras duas.', 'A mediana fica entre as outras duas.'] },
    { id: 'ep-fcc07', b: 'FCC', tipo: 'ME', s: 'media', d: 2, k: 'ep-c9', pg: 'kk-kk', q: 'A média de 8 valores é 15. Acrescentando-se ao conjunto o valor 24, a nova média será',
      alt: ['13,3.', '15,0.', '16,0.', '18,0.', '19,5.'], gab: 2, com: 'Soma dos 8 valores: 8 × 15 = 120. Com o novo: 144. Nova média: 144 ÷ 9 = <b>16</b>.', ex: ['Divide a soma antiga por 9 e esquece o novo valor.', 'É a média antiga.', '', 'Divide a nova soma por 8, em vez de 9.', 'Tira a média simples entre 15 e 24.'] },
    { id: 'ep-ce09', b: 'Cebraspe', tipo: 'CE', s: 'media', d: 2, k: 'ep-c7', pg: 'c', q: 'Se um grupo de 10 pessoas tem idade média 30 e outro, de 40 pessoas, tem idade média 40, a média de todos é 35.', gab: 'E', x: ['35', '38'], com: '<b>O correto seria:</b> (300 + 1.600) ÷ <b>50</b> = 38.' },
    { id: 'ep-ce10', b: 'Cebraspe', tipo: 'CE', s: 'media', d: 2, k: 'ep-c8', q: 'Quem vai a 30 km/h e volta, pelo mesmo caminho, a 60 km/h tem velocidade média de 40 km/h.', gab: 'C', com: '2 × 30 × 60 ÷ 90 = <b>40</b>, a média harmônica.' },
    { id: 'ep-ce11', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 3, k: 'ep-c10', pg: 'c', q: 'Nas classes 0 a 10, 10 a 20 e 20 a 30, com frequências 10, 20 e 10, a mediana, por interpolação linear, é 20.', gab: 'E', x: ['20', '15'], com: '<b>O correto seria:</b> 10 + (20 − 10) ÷ 20 × 10 = <b>15</b>.' },
    { id: 'ep-fgv07', b: 'FGV', tipo: 'ME', s: 'media', d: 2, k: 'ep-c1', pg: 'x-xxx', q: 'Para dois valores positivos e diferentes, uma analista calculou as médias aritmética, geométrica e harmônica. Da maior para a menor, a ordem é:',
      alt: ['harmônica, geométrica e aritmética;', 'aritmética, geométrica e harmônica;', 'geométrica, aritmética e harmônica;', 'aritmética, harmônica e geométrica;', 'as três são iguais.'], gab: 1, com: 'Elas só são iguais se os <b>valores forem iguais</b>.', ex: ['A ordem está invertida.', '', 'A aritmética é a maior.', 'A harmônica é a menor.', 'Os valores são diferentes.'] },
    { id: 'ep-fgv08', b: 'FGV', tipo: 'ME', s: 'prop', d: 2, k: 'ep-c3', pg: '-ccxx', q: 'Seis pessoas foram pesadas. As diferenças entre cinco pesos e a média do grupo são −6, −2, 1, 3 e 0 kg. A sexta pessoa pesa:',
      alt: ['4 kg a mais que a média;', 'o mesmo que a média;', '4 kg a menos que a média;', '12 kg a mais que a média;', '1 kg a mais que a média.'], gab: 0, com: 'Os desvios somam zero: −4 pede <b>+4</b>.', ex: ['', 'A soma ficaria em −4.', 'O sinal está trocado.', 'Isso soma sem os sinais.', 'A soma não daria zero.'] },
    { id: 'ep-fgv09', b: 'FGV', tipo: 'ME', s: 'moda', d: 2, k: 'ep-c6', pg: 'ccx-x', q: 'Os salários de uma empresa têm moda de R$ 2.500,00, mediana de R$ 3.100,00 e média de R$ 4.200,00. Em uma curva de uma só moda, a assimetria é:',
      alt: ['negativa, com cauda à esquerda;', 'nula;', 'negativa, com cauda à direita;', 'positiva, com cauda à direita;', 'positiva, com cauda à esquerda.'], gab: 3, com: 'Poucos salários <b>altos</b> puxam a média para cima.', ex: ['A média é a maior das três.', 'As três seriam iguais.', 'Cauda à direita é positiva.', '', 'Cauda à esquerda é negativa.'] },
    { id: 'ep-fgv10', b: 'FGV', tipo: 'ME', s: 'media', d: 2, k: 'ep-c8', pg: 'ccxx-', q: 'Um técnico foi à fiscalização a 80 km/h e voltou, pela mesma estrada, a 120 km/h. A velocidade média, em km/h, foi de:',
      alt: ['100;', '98;', '200;', '90;', '96.'], gab: 4, com: '2 × 80 × 120 ÷ 200 = <b>96</b>.', ex: ['Isso é a média aritmética.', 'Isso é próximo da média geométrica.', 'Isso é a soma.', 'Isso não vem da fórmula.', ''] },
    { id: 'ep-fgv11', b: 'FGV', tipo: 'ME', s: 'med', d: 3, k: 'ep-c10', pg: 'cc-xx', q: 'Os valores de 20 multas foram agrupados: de 100 a 200 reais, 6 multas; de 200 a 300, 10; e de 300 a 400, 4. Por interpolação linear, a mediana, em reais, é:',
      alt: ['250;', '300;', '240;', '260;', '200.'], gab: 2, com: '200 + (10 − 6) ÷ 10 × 100 = <b>240</b>.', ex: ['Isso é o meio da classe.', 'Isso é o fim da classe.', '', 'Isso usa 6, e não 4, na conta.', 'Isso é o início da classe.'] },
    { id: 'ep-fcc08', b: 'FCC', tipo: 'ME', s: 'media', d: 2, k: 'ep-c1', pg: 'c-cxx', q: 'A média geométrica dos números 2 e 18 é',
      alt: ['10.', '6.', '3,6.', '36.', '9.'], gab: 1, com: 'Raiz de 2 × 18 = raiz de 36 = <b>6</b>.', ex: ['Isso é a aritmética.', '', 'Isso é a harmônica.', 'Falta tirar a raiz.', 'Isso é 18 ÷ 2.'] },
    { id: 'ep-fcc09', b: 'FCC', tipo: 'ME', s: 'prop', d: 1, k: 'ep-c2', pg: 'cc-xx', q: 'A média de cinco números é 14. Se cada um deles for diminuído de 6, a nova média será',
      alt: ['14.', '−16.', '8.', '12,8.', '20.'], gab: 2, com: 'A média acompanha: 14 − 6 = <b>8</b>.', ex: ['A média também muda.', 'Isso tira 6 cinco vezes.', '', 'Isso tira 6 uma só vez do total.', 'Isso soma em vez de subtrair.'] },
    { id: 'ep-fcc10', b: 'FCC', tipo: 'ME', s: 'med', d: 1, k: 'ep-c5', pg: 'c-cxx', q: 'A medida de posição que quase não muda quando há um valor muito extremo é',
      alt: ['a média aritmética.', 'a mediana.', 'a média ponderada.', 'a soma dos valores.', 'a amplitude total.'], gab: 1, com: 'Ela depende da <b>posição</b>, e não do tamanho dos valores.', ex: ['Ela é puxada pelo extremo.', '', 'Ela é puxada pelo extremo.', 'Ela muda, e não é medida de posição.', 'Ela é de dispersão.'] }
  ]
});
