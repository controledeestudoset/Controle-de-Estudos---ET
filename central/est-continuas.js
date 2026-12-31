/* Central de Estudos — Estatística › Distribuições contínuas. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'est-continuas', revisado: '2026-12-27',
  fontes: 'Fórmulas das distribuições contínuas em resumo nosso, conferidas em material de estudo; dados e contas próprios',
  novo: 1,
  resumo: [
    { t: '🌊 Densidade: probabilidade é área', ini: 'variável contínua é uma medida, como tempo ou peso. Entre dois valores sempre cabe outro.', h: `
      <div class="ce-cx ce-az"><b>A probabilidade é a área</b>Fica embaixo da curva de densidade. A área <b>total</b> vale <b>1</b>.</div>
      <p><b>Função acumulada, F(x):</b> é a chance de a variável ser <b>até x</b>. <b>Entre a e b:</b> F(b) <b>−</b> F(a).</p>
      <div class="ce-cx ce-az"><b>🧮 Densidade kx, de 0 a 2</b>A figura é um triângulo de base 2 e altura 2k. Área: 2 × 2k ÷ 2 = 2k. Como a área é 1, k = <b>1/2</b>.</div>`,
      av: ['A chance de um valor <b>exato</b> é <b>zero</b>.', 'Por isso, incluir ou não a <b>ponta</b> do intervalo não muda a conta.', 'A <b>altura</b> da curva não é a probabilidade: a área é.'] },
    { t: '▭ Uniforme', ini: 'na uniforme, trechos do mesmo tamanho têm a mesma chance. O gráfico é um retângulo.', h: `
      <p>Vai de <b>a</b> até <b>b</b>, com a mesma altura.</p>
      <div class="ce-cp"><div class="ce-az"><b>Média</b>(a + b) ÷ 2</div><div class="ce-az"><b>Variância</b>(b − a)² ÷ <b>12</b></div><div class="ce-vd"><b>Probabilidade</b>Trecho pedido ÷ tamanho <b>total</b></div></div>
      <div class="ce-cx ce-az"><b>🧮 Espera de 0 a 20 minutos</b>Média: 20 ÷ 2 = <b>10</b>. Chance de esperar mais de 15: 5 ÷ 20 = <b>25%</b>.</div>`,
      av: ['Na variância, divide-se por <b>12</b>.', 'Use o <b>tamanho</b> do trecho: de 15 a 20 são 5.', 'Na média, <b>some</b> as pontas; na variância, <b>subtraia</b>.'] },
    { t: '⏳ Exponencial', ini: 'a exponencial mede o tempo até algo acontecer, como a próxima chamada.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Poisson</th><th>Exponencial</th></tr></thead><tbody><tr><td>Conta <b>quantas</b> vezes</td><td>Mede o <b>tempo</b> entre elas</td></tr><tr><td>Discreta</td><td>Contínua</td></tr></tbody></table></div>
      <p><b>λ</b> é a taxa, ou seja, quantas vezes por período.</p>
      <div class="ce-cp"><div class="ce-az"><b>Média</b>1 ÷ λ</div><div class="ce-az"><b>Desvio padrão</b>Também <b>1 ÷ λ</b></div><div class="ce-vd"><b>Chance de passar de t</b>e<sup>−λt</sup></div></div>
      <div class="ce-cx ce-az"><b>🧮 Exemplo</b>4 chamadas por hora. O tempo médio entre elas é 1/4 de hora, ou <b>15 minutos</b>.</div>`,
      av: ['<b>Sem memória</b>: já ter esperado não muda a chance de esperar mais.', 'Média e <b>desvio padrão</b> são iguais. Na Poisson, são iguais média e <b>variância</b>.', 'e<sup>−λt</sup> é a chance de <b>passar</b> de t, e não de ficar abaixo.'] },
    { t: '🔔 Normal', ini: 'a normal é a curva em forma de sino. A maioria dos valores fica perto da média.', h: `
      <p><b>É simétrica:</b> média = mediana = moda. Cada lado tem <b>50%</b>.</p>
      <div class="ce-fx"><div class="ce-vd"><b>Até 1 desvio</b><span>cerca de <b>68%</b></span></div><div class="ce-am"><b>Até 2 desvios</b><span>cerca de <b>95%</b></span></div><div><b>Até 3 desvios</b><span>cerca de <b>99,7%</b></span></div></div>
      <div class="ce-cx ce-az"><b>🧮 Z = (valor − média) ÷ desvio padrão</b>Média 170 e desvio 10. Para 185, Z = 15 ÷ 10 = <b>1,5</b>.</div>`,
      av: ['Divide-se pelo <b>desvio padrão</b>, e não pela variância.', 'A normal <b>padrão</b> tem média 0 e desvio 1.', 'Além de 2 desvios, sobram cerca de 5% nos <b>dois</b> lados.'] },
    { t: '➕ Somas e outras distribuições', ini: 'quando somamos muitas variáveis, o resultado costuma ficar parecido com a normal.', h: `
      <div class="ce-cx ce-az"><b>Normais independentes</b>A soma e a diferença também são <b>normais</b>. As médias <b>somam</b> ou <b>subtraem</b>, conforme a conta.</div>
      <div class="ce-cx ce-vd"><b>Teorema Central do Limite</b>Com amostra <b>grande</b>, a <b>média da amostra</b> fica perto da normal, mesmo que os dados não sejam normais. A variância precisa ser finita.</div>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Distribuição</th><th>Marca</th></tr></thead><tbody><tr><td><b>Qui-quadrado</b></td><td>Soma de <b>quadrados</b> de normais padrão independentes</td></tr><tr><td><b>t de Student</b></td><td>Simétrica, com caudas <b>mais pesadas</b> que as da normal</td></tr><tr><td><b>F</b></td><td><b>Razão</b> entre duas qui-quadrado, cada uma dividida por seus graus de liberdade</td></tr></tbody></table></div>`,
      av: ['As <b>variâncias sempre somam</b>, até na diferença.', 'O teorema fala da <b>média da amostra</b>, e não dos dados.', '<b>t de Student</b> tem caudas <b>mais pesadas</b> que as da normal.'] }
  ],
  bizus: ['Contínua: probabilidade é área.', 'Uniforme: trecho dividido pelo total.', 'Poisson conta; exponencial cronometra.', '68, 95 e 99,7: um, dois e três desvios.', 'Na diferença, as variâncias também somam.'],
  jogos: [
    { id: 'wq-j1', tipo: 'liga', t: 'Quanto vale, na variável contínua?', op: ['0', '1'], itens: [
      { q: 'A área total da densidade', r: 1, e: 'Reúne todas as chances.' }, { q: 'A chance de um valor exato', r: 0, e: 'Uma linha não tem área.' }] },
    { id: 'wq-j2', tipo: 'liga', t: 'Uniforme de 0 a 10. Qual é a chance?', op: ['20%', '50%', '70%'], itens: [
      { q: 'Menor que 2', r: 0, e: '2 ÷ 10.' }, { q: 'Maior que 5', r: 1, e: '5 ÷ 10.' }, { q: 'Maior que 3', r: 2, e: '7 ÷ 10.' }] },
    { id: 'wq-j3', tipo: 'liga', t: 'Poisson ou exponencial?', op: ['Poisson', 'Exponencial'], itens: [
      { q: 'Quantos clientes chegam em uma hora', r: 0, e: 'É contagem.' }, { q: 'Quanto tempo até o próximo cliente', r: 1, e: 'É tempo.' }] },
    { id: 'wq-j4', tipo: 'liga', t: 'Média 20 e desvio 5. Qual é o Z?', op: ['−1', '0', '2'], itens: [
      { q: 'Valor 30', r: 2, e: '10 ÷ 5.' }, { q: 'Valor 20', r: 1, e: 'É a própria média.' }, { q: 'Valor 15', r: 0, e: '−5 ÷ 5.' }] },
    { id: 'wq-j5', tipo: 'liga', t: 'Qual é a distribuição?', op: ['Qui-quadrado', 't de Student'], itens: [
      { q: 'Soma de quadrados de normais padrão', r: 0, e: 'O nome lembra o quadrado.' }, { q: 'Simétrica, com caudas mais pesadas', r: 1, e: 'Lembra a normal, com mais valores extremos.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['den', 'Densidade e acumulada'], ['uni', 'Uniforme'], ['exp', 'Exponencial'], ['nor', 'Normal'], ['som', 'Somas e outras distribuições']],
  tec: [],
  cards: [
    { id: 'wq-c1', f: 'O que é variável contínua?', v: 'Uma <b>medida</b>, como tempo ou peso' },
    { id: 'wq-c2', f: 'Contínua: chance de um valor exato?', v: '<b>Zero</b>' },
    { id: 'wq-c3', f: 'Quanto vale a área da densidade?', v: '<b>1</b>' },
    { id: 'wq-c4', f: 'Acumulada: chance entre a e b?', v: 'F(b) <b>−</b> F(a)' },
    { id: 'wq-c5', f: 'Uniforme: qual é a média?', v: '(a + b) ÷ <b>2</b>' },
    { id: 'wq-c6', f: 'Uniforme: qual é a variância?', v: '(b − a)² ÷ <b>12</b>' },
    { id: 'wq-c7', f: 'Uniforme: qual é a probabilidade?', v: 'Trecho pedido ÷ trecho <b>total</b>' },
    { id: 'wq-c8', f: 'O que a exponencial mede?', v: 'O <b>tempo</b> até a próxima ocorrência' },
    { id: 'wq-c9', f: 'Exponencial: qual é a média?', v: '<b>1 ÷ λ</b>' },
    { id: 'wq-c10', f: 'O que é "sem memória"?', v: 'O tempo já esperado <b>não muda</b> a chance' },
    { id: 'wq-c11', f: 'Exponencial: chance de passar de t?', v: 'e<sup>−λt</sup>' },
    { id: 'wq-c12', f: 'Como é a curva normal?', v: 'Simétrica<br>média = mediana = moda' },
    { id: 'wq-c13', f: 'Como calcular o Z?', v: '(valor − média) ÷ <b>desvio</b>' },
    { id: 'wq-c14', f: 'Normal: 1, 2 e 3 desvios?', v: '<b>68%</b>, <b>95%</b> e <b>99,7%</b>' },
    { id: 'wq-c15', f: 'Soma ou diferença de normais independentes?', v: 'É normal<br>As <b>variâncias somam</b>' },
    { id: 'wq-c16', f: 'O que diz o Teorema Central do Limite?', v: 'Amostra <b>grande</b>: a média dela fica perto da <b>normal</b>' },
    { id: 'wq-c17', f: 'O que é a qui-quadrado?', v: 'Soma de <b>quadrados</b> de normais padrão' }
  ],
  questoes: [
    { id: 'wq-ce01', b: 'Cebraspe', tipo: 'CE', s: 'den', d: 2, k: 'wq-c2', q: 'Em uma variável aleatória contínua, a probabilidade de ocorrer um valor exato é igual a zero.', gab: 'C', com: 'A probabilidade é uma <b>área</b>, e um ponto não tem área.' },
    { id: 'wq-ce02', b: 'Cebraspe', tipo: 'CE', s: 'den', d: 2, k: 'wq-c3', pg: 'k', q: 'A área total sob a curva de uma função densidade de probabilidade é igual a 0,5.', gab: 'E', x: ['0,5', '1'], com: '<b>O correto seria:</b> ela reúne <b>todas</b> as probabilidades.' },
    { id: 'wq-ce03', b: 'Cebraspe', tipo: 'CE', s: 'uni', d: 2, k: 'wq-c5', q: 'Uma variável com distribuição uniforme de 10 a 30 tem média igual a 20.', gab: 'C', com: '(10 + 30) ÷ 2 = <b>20</b>.' },
    { id: 'wq-ce04', b: 'Cebraspe', tipo: 'CE', s: 'uni', d: 3, k: 'wq-c6', pg: 'k', q: 'Uma variável com distribuição uniforme de 0 a 12 tem variância igual a 6.', gab: 'E', x: ['6', '12'], com: '<b>O correto seria:</b> a conta é 12² ÷ 12. O valor 6 é a <b>média</b>.' },
    { id: 'wq-ce05', b: 'Cebraspe', tipo: 'CE', s: 'exp', d: 3, k: 'wq-c10', pg: 'x', q: 'Na distribuição exponencial, o tempo já esperado altera a probabilidade de esperar mais um certo período.', gab: 'E', x: ['altera', 'não altera'], com: '<b>O correto seria:</b> essa propriedade se chama <b>falta de memória</b>.' },
    { id: 'wq-ce06', b: 'Cebraspe', tipo: 'CE', s: 'nor', d: 2, k: 'wq-c12', q: 'Na distribuição normal, a média, a mediana e a moda são iguais.', gab: 'C', com: 'A curva é <b>simétrica</b> e tem um só pico, no centro.' },
    { id: 'wq-ce07', b: 'Cebraspe', tipo: 'CE', s: 'exp', d: 3, k: 'wq-c9', q: 'Se o tempo entre ocorrências segue a distribuição exponencial com taxa de 0,5 por hora, o tempo médio é de 2 horas.', gab: 'C', com: '1 ÷ 0,5 = <b>2</b>.' },
    { id: 'wq-ce08', b: 'Cebraspe', tipo: 'CE', s: 'nor', d: 3, k: 'wq-c13', pg: 'k', q: 'Em uma distribuição normal com média 50 e desvio padrão 10, o valor padronizado de 70 é 1,4.', gab: 'E', x: ['1,4', '2'], com: '<b>O correto seria:</b> a conta é (70 − 50) ÷ 10. O resultado 1,4 vem de dividir 70 <b>pela média</b>.' },
    { id: 'wq-ce09', b: 'Cebraspe', tipo: 'CE', s: 'som', d: 3, k: 'wq-c15', q: 'A soma de duas variáveis normais independentes também é normal, e sua média é a soma das médias.', gab: 'C', com: 'As <b>variâncias</b> também se somam.' },
    { id: 'wq-fgv01', b: 'FGV', tipo: 'ME', s: 'nor', d: 3, k: 'wq-c13', pg: '-kkkk', q: 'O valor das notas de uma empresa segue a distribuição normal, com média 100 e desvio padrão 20. Na normal padrão, a probabilidade entre 0 e 2 é 0,477. A probabilidade de uma nota ter valor maior que 140 é:',
      alt: ['0,023;', '0,046;', '0,477;', '0,500;', '0,977.'], gab: 0, com: 'Z = (140 − 100) ÷ 20 = 2. A cauda é 0,5 − 0,477 = <b>0,023</b>.', ex: ['', 'Somou as duas caudas.', 'É a chance entre 100 e 140.', 'É a chance acima da média.', 'É a chance abaixo de 140.'] },
    { id: 'wq-fgv02', b: 'FGV', tipo: 'ME', s: 'uni', d: 3, k: 'wq-c7', pg: 'k-kkk', q: 'O tempo de um atendimento segue a distribuição uniforme, de 10 a 30 minutos. A probabilidade de ele durar menos de 15 minutos é:',
      alt: ['0,15;', '0,25;', '0,50;', '0,67;', '0,75.'], gab: 1, com: '(15 − 10) ÷ (30 − 10) = 5 ÷ 20 = <b>0,25</b>.', ex: ['Confundiu 15 minutos com 15%.', '', 'Dividiu 15 por 30.', 'Dividiu 10 por 15.', 'É a chance de durar mais de 15.'] },
    { id: 'wq-fgv03', b: 'FGV', tipo: 'ME', s: 'exp', d: 3, k: 'wq-c11', pg: 'k-kkk', q: 'A duração de um equipamento segue a distribuição exponencial, com média de 4 anos. Use 0,37 para o valor de e elevado a −1. A probabilidade de ele durar mais de 4 anos é, aproximadamente:',
      alt: ['0,25;', '0,37;', '0,50;', '0,63;', '0,75.'], gab: 1, com: 'λ = 1/4 e t = 4. Então, λt = 1, e a chance é e<sup>−1</sup> = <b>0,37</b>.', ex: ['É a taxa por ano.', '', 'A média não divide a exponencial ao meio.', 'É a chance de durar menos de 4 anos.', 'Calculou 1 − 0,25.'] },
    { id: 'wq-fgv04', b: 'FGV', tipo: 'ME', s: 'den', d: 3, k: 'wq-c3', pg: 'kkk-k', q: 'Uma variável contínua tem densidade f(x) = kx, para x de 0 a 4, e zero fora desse intervalo. O valor de k é:',
      alt: ['1/16;', '1/2;', '1/4;', '1/8;', '1.'], gab: 3, com: 'Triângulo de base 4 e altura 4k: a área é 8k. Como a área é 1, k = <b>1/8</b>.', ex: ['Esqueceu de dividir a área por 2.', 'Usou só a divisão do triângulo por 2.', 'Usou só a base.', '', 'A área seria 8, e não 1.'] },
    { id: 'wq-fgv05', b: 'FGV', tipo: 'ME', s: 'nor', d: 3, k: 'wq-c14', pg: 'kkk-k', q: 'Os salários de um órgão seguem, aproximadamente, a distribuição normal, com média de 100 e desvio padrão de 10, em unidades monetárias. A parcela dos salários entre 80 e 120 é de cerca de:',
      alt: ['47,5%;', '50%;', '68%;', '95%;', '99,7%.'], gab: 3, com: 'Os limites estão a <b>2 desvios</b> da média.', ex: ['É só um dos lados.', 'É a metade da curva.', 'Vale para um desvio: de 90 a 110.', '', 'Vale para três desvios: de 70 a 130.'] },
    { id: 'wq-fgv06', b: 'FGV', tipo: 'ME', s: 'som', d: 3, k: 'wq-c15', pg: 'kk-kk', q: 'X e Y são variáveis normais independentes, com variâncias 9 e 16. O desvio padrão de X − Y é:',
      alt: ['1;', '2,6;', '5;', '7;', '25.'], gab: 2, com: 'As variâncias somam: 9 + 16 = 25. A raiz é <b>5</b>.', ex: ['Subtraiu os desvios padrão.', 'Subtraiu as variâncias antes da raiz.', '', 'Somou os desvios padrão.', 'É a variância.'] },
    { id: 'wq-fgv07', b: 'FGV', tipo: 'ME', s: 'den', d: 3, k: 'wq-c4', pg: 'k-kkk', q: 'Uma variável contínua, de 0 a 3, tem função de distribuição acumulada F(x) = x²/9. A probabilidade de ela estar entre 1 e 2 é:',
      alt: ['1/9;', '1/3;', '2/9;', '4/9;', '5/9.'], gab: 1, com: 'F(2) − F(1) = 4/9 − 1/9 = 3/9 = <b>1/3</b>.', ex: ['É F(1).', '', 'Usou x, e não x², em F(2).', 'É F(2).', 'Somou F(1) e F(2).'] },
    { id: 'wq-fcc01', b: 'FCC', tipo: 'ME', s: 'uni', d: 3, k: 'wq-c6', pg: '-kkkk', q: 'A variância de uma variável com distribuição uniforme de 2 a 8 é',
      alt: ['3.', '5.', '6.', '12.', '36.'], gab: 0, com: '(8 − 2)² ÷ 12 = 36 ÷ 12 = <b>3</b>.', ex: ['', 'É a média.', 'É o tamanho do intervalo.', 'É o divisor da fórmula.', 'Esqueceu de dividir por 12.'] },
    { id: 'wq-fcc02', b: 'FCC', tipo: 'ME', s: 'exp', d: 2, k: 'wq-c8', pg: 'cccc-', q: 'As chegadas a um posto seguem a distribuição de Poisson. O tempo entre duas chegadas seguidas tem distribuição',
      alt: ['binomial.', 'normal.', 'hipergeométrica.', 'de Bernoulli.', 'exponencial.'], gab: 4, com: 'Poisson <b>conta</b>; a exponencial mede o <b>tempo</b>.', ex: ['Ela conta sucessos em n tentativas.', 'Ela aceita valores negativos, e o tempo não.', 'Ela trata de sorteio sem reposição.', 'Ela tem uma só tentativa.', ''] },
    { id: 'wq-fcc03', b: 'FCC', tipo: 'ME', s: 'nor', d: 2, k: 'wq-c14', pg: 'kk-kk', q: 'Em uma distribuição normal, a parcela dos valores que fica a até um desvio padrão da média, para os dois lados, é de cerca de',
      alt: ['34%.', '50%.', '68%.', '95%.', '99,7%.'], gab: 2, com: 'São cerca de <b>34%</b> de cada lado.', ex: ['É só um dos lados.', 'É a metade da curva.', '', 'Vale para dois desvios.', 'Vale para três desvios.'] },
    { id: 'wq-fcc04', b: 'FCC', tipo: 'ME', s: 'nor', d: 3, k: 'wq-c13', pg: 'kkk-k', q: 'Em uma distribuição normal com média 60 e desvio padrão 8, o valor que corresponde a Z = 1,5 é',
      alt: ['48.', '61,5.', '68.', '72.', '90.'], gab: 3, com: '60 + 1,5 × 8 = 60 + 12 = <b>72</b>.', ex: ['Subtraiu 12, o que vale para Z = −1,5.', 'Somou Z direto à média.', 'Somou um só desvio.', '', 'Multiplicou a média por 1,5.'] },
    { id: 'wq-fcc05', b: 'FCC', tipo: 'ME', s: 'som', d: 2, k: 'wq-c16', pg: 'rr-rr', q: 'Pelo Teorema Central do Limite, com amostra grande e variância finita, a distribuição da média da amostra aproxima-se da',
      alt: ['uniforme.', 'exponencial.', 'normal.', 'de Bernoulli.', 'de Poisson.'], gab: 2, com: 'Isso vale mesmo que os dados <b>não</b> sejam normais.', ex: ['O teorema não leva a ela.', 'O teorema não leva a ela.', '', 'O teorema não leva a ela.', 'O teorema não leva a ela.'] },
    { id: 'wq-fcc06', b: 'FCC', tipo: 'ME', s: 'som', d: 3, k: 'wq-c17', pg: '-cccc', q: 'A soma dos quadrados de variáveis normais padrão independentes tem distribuição',
      alt: ['qui-quadrado.', 'normal.', 't de Student.', 'uniforme.', 'binomial.'], gab: 0, com: 'O número de parcelas dá os <b>graus de liberdade</b>.', ex: ['', 'A soma de quadrados nunca é negativa.', 'Ela é simétrica em torno de zero.', 'Nela, trechos iguais têm a mesma chance.', 'Ela é discreta.'] },
    { id: 'wq-fcc07', b: 'FCC', tipo: 'ME', s: 'exp', d: 3, k: 'wq-c9', pg: 'kk-kk', q: 'Uma central recebe, em média, 5 chamadas por hora, segundo a distribuição de Poisson. O tempo médio entre duas chamadas, em minutos, é',
      alt: ['5.', '10.', '12.', '20.', '60.'], gab: 2, com: '60 ÷ 5 = <b>12</b>.', ex: ['É a taxa por hora.', 'Dividiu 60 por 6.', '', 'Dividiu 60 por 3.', 'É uma hora inteira.'] },
    { id: 'wq-fcc08', b: 'FCC', tipo: 'ME', s: 'den', d: 1, k: 'wq-c1', pg: 'ccc-c', q: 'É exemplo de variável aleatória contínua',
      alt: ['o número de processos em uma pilha.', 'a quantidade de erros em um texto.', 'o número de carros em um pátio.', 'o tempo de espera em uma fila.', 'o número de alunos em uma sala.'], gab: 3, com: 'O tempo é uma <b>medida</b>, e não uma contagem.', ex: ['É contagem.', 'É contagem.', 'É contagem.', '', 'É contagem.'] },
    { id: 'wq-ce10', b: 'Cebraspe', tipo: 'CE', s: 'den', d: 1, k: 'wq-c1', pg: 'c', q: 'O número de filhos de um servidor é exemplo de variável aleatória contínua.', gab: 'E', x: ['contínua', 'discreta'], com: '<b>O correto seria:</b> filhos são <b>contados</b>, e não medidos.' },
    { id: 'wq-ce11', b: 'Cebraspe', tipo: 'CE', s: 'den', d: 2, k: 'wq-c4', q: 'Se F(3) = 0,40 e F(7) = 0,85, em uma variável contínua, a probabilidade de ela estar entre 3 e 7 é 0,45.', gab: 'C', com: '0,85 − 0,40 = <b>0,45</b>.' },
    { id: 'wq-ce12', b: 'Cebraspe', tipo: 'CE', s: 'uni', d: 1, k: 'wq-c7', pg: 'c', q: 'Em uma distribuição uniforme de 0 a 50, a probabilidade de um valor entre 20 e 30 é igual a 0,4.', gab: 'E', x: ['0,4', '0,2'], com: '<b>O correto seria:</b> trecho pedido 10 ÷ trecho total <b>50</b>.' },
    { id: 'wq-ce13', b: 'Cebraspe', tipo: 'CE', s: 'exp', d: 1, k: 'wq-c8', q: 'A distribuição exponencial pode ser usada para o tempo entre duas falhas seguidas de um sistema.', gab: 'C', com: 'Ela mede o <b>tempo</b> até a próxima ocorrência.' },
    { id: 'wq-ce14', b: 'Cebraspe', tipo: 'CE', s: 'exp', d: 2, k: 'wq-c11', pg: 'c', q: 'Na distribuição exponencial com taxa λ, a probabilidade de o tempo passar de t é 1 menos e elevado a −λt.', gab: 'E', x: ['1 menos e elevado a −λt', 'e elevado a −λt'], com: '<b>O correto seria:</b> o "1 menos" dá a chance de <b>não passar</b> de t.' },
    { id: 'wq-ce15', b: 'Cebraspe', tipo: 'CE', s: 'nor', d: 1, k: 'wq-c14', q: 'Em uma distribuição normal, cerca de 99,7% dos valores ficam a até três desvios padrão da média.', gab: 'C', com: 'Com um desvio, são cerca de 68%; com dois, <b>95%</b>.' },
    { id: 'wq-ce16', b: 'Cebraspe', tipo: 'CE', s: 'som', d: 2, k: 'wq-c16', pg: 'c', q: 'O Teorema Central do Limite só vale se a população tiver distribuição normal.', gab: 'E', x: ['só vale se a população tiver distribuição normal', 'vale mesmo se a população não for normal, com amostra grande e variância finita'], com: '<b>O correto seria:</b> quem se aproxima da normal é a <b>média da amostra</b>.' },
    { id: 'wq-ce17', b: 'Cebraspe', tipo: 'CE', s: 'som', d: 1, k: 'wq-c17', q: 'Uma variável com distribuição qui-quadrado nunca assume valor negativo.', gab: 'C', com: 'Ela é soma de <b>quadrados</b>.' },
    { id: 'wq-fgv08', b: 'FGV', tipo: 'ME', s: 'den', d: 1, k: 'wq-c1', pg: '-iiii', q: 'Em um posto fiscal, é variável aleatória contínua:',
      alt: ['o peso da carga de um caminhão;', 'a quantidade de autos lavrados;', 'o número de servidores de plantão;', 'o número de caminhões por dia;', 'a quantidade de notas conferidas.'], gab: 0, com: 'O peso é <b>medido</b> e pode ter casas decimais.', ex: ['', 'Ela é contada.', 'Ele é contado.', 'Ele é contado.', 'Ela é contada.'] },
    { id: 'wq-fgv09', b: 'FGV', tipo: 'ME', s: 'den', d: 2, k: 'wq-c2', pg: 'c-cxx', q: 'O tempo de um atendimento segue distribuição contínua, com P(X ≤ 12) = 0,70. O valor de P(X < 12) é:',
      alt: ['0,30;', '0,70;', '0,69;', 'zero;', '0,35.'], gab: 1, com: 'A chance de <b>exatamente 12</b> é zero; tirá-la não muda nada.', ex: ['Isso é a chance de passar de 12.', '', 'O ponto 12 não tem probabilidade.', 'Zero é só a chance do ponto 12.', 'Não se divide por 2.'] },
    { id: 'wq-fgv10', b: 'FGV', tipo: 'ME', s: 'uni', d: 2, k: 'wq-c5', pg: 'cc-xx', q: 'O horário de chegada de um malote segue a distribuição uniforme, entre 8h e 11h. O horário médio de chegada é:',
      alt: ['9h;', '10h;', '9h30;', '8h30;', '11h.'], gab: 2, com: '(8 + 11) ÷ 2 = 9,5, ou seja, <b>9h30</b>.', ex: ['Ele fica antes do meio.', 'Ele fica depois do meio.', '', 'Ele fica antes do meio.', 'Ele é o fim do intervalo.'] },
    { id: 'wq-fgv11', b: 'FGV', tipo: 'ME', s: 'uni', d: 2, k: 'wq-c6', pg: 'ccxx-', q: 'Uma variável tem distribuição uniforme de 5 a 17. Sua variância é:',
      alt: ['1;', '11;', '6;', '144;', '12.'], gab: 4, com: '(17 − 5)² ÷ 12 = 144 ÷ 12 = <b>12</b>.', ex: ['Falta elevar ao quadrado.', 'Isso é a média.', 'Isso é metade do intervalo.', 'Falta dividir por 12.', ''] },
    { id: 'wq-fgv12', b: 'FGV', tipo: 'ME', s: 'exp', d: 1, k: 'wq-c8', pg: 'ccx-x', q: 'As ligações chegam a uma ouvidoria segundo a distribuição de Poisson. Para estudar o tempo até a próxima ligação, usa-se a distribuição:',
      alt: ['binomial;', 'uniforme;', 'hipergeométrica;', 'exponencial;', 'de Bernoulli.'], gab: 3, com: 'Poisson <b>conta</b>; a exponencial mede o <b>tempo</b>.', ex: ['Ela conta sucessos em n tentativas.', 'Ela dá chance igual a trechos iguais.', 'Ela conta sucessos sem reposição.', '', 'Ela é uma única tentativa.'] },
    { id: 'wq-fgv13', b: 'FGV', tipo: 'ME', s: 'exp', d: 2, k: 'wq-c9', pg: '-ccxx', q: 'O tempo entre dois acidentes em uma rodovia é exponencial, com média de 8 dias. A taxa λ, em acidentes por dia, é:',
      alt: ['0,125;', '0,8;', '8;', '0,25;', '64.'], gab: 0, com: 'λ = 1 ÷ 8 = <b>0,125</b>.', ex: ['', 'Isso não é o inverso de 8.', 'Isso é a média.', 'Isso é o inverso de 4.', 'Isso é a variância.'] },
    { id: 'wq-fgv14', b: 'FGV', tipo: 'ME', s: 'exp', d: 2, k: 'wq-c10', pg: 'cc-xx', q: 'A vida de uma peça é exponencial, e a chance de ela durar mais de 1 ano é 0,6. Uma peça já funcionou por 3 anos. A chance de ela durar mais 1 ano é:',
      alt: ['0,2;', '0,4;', '0,6;', '0,216;', '0,1296.'], gab: 2, com: 'A exponencial é <b>sem memória</b>.', ex: ['O tempo passado não reduz a chance.', 'Isso é a chance de não durar.', '', 'Isso é a chance de uma nova durar 3 anos.', 'Isso é a chance de uma nova durar 4 anos.'] },
    { id: 'wq-fgv15', b: 'FGV', tipo: 'ME', s: 'nor', d: 2, k: 'wq-c12', pg: 'c-cxx', q: 'As notas de uma prova seguem a distribuição normal, com média 6. A probabilidade de uma nota ser menor que 6 é:',
      alt: ['0,06;', '0,50;', '0,60;', '0,68;', '0,40.'], gab: 1, com: 'A curva é <b>simétrica</b> em torno da média.', ex: ['A média não é a probabilidade.', '', 'A média não é a probabilidade.', 'Isso é a parcela a até um desvio.', 'A curva se divide ao meio.'] },
    { id: 'wq-fgv16', b: 'FGV', tipo: 'ME', s: 'som', d: 2, k: 'wq-c16', pg: 'xxxx-', q: 'O valor das compras de uma loja tem distribuição assimétrica, com variância finita. Para amostras de 400 compras, a média da amostra terá distribuição:',
      alt: ['igual à das compras;', 'uniforme;', 'exponencial;', 'de Poisson;', 'aproximadamente normal.'], gab: 4, com: 'É o <b>Teorema Central do Limite</b>.', ex: ['A média fica mais simétrica.', 'O teorema não leva a ela.', 'O teorema não leva a ela.', 'O teorema não leva a ela.', ''] },
    { id: 'wq-fgv17', b: 'FGV', tipo: 'ME', s: 'som', d: 2, k: 'wq-c17', pg: 'ccx-x', q: 'Z1, Z2 e Z3 são normais padrão e independentes. A variável Z1² + Z2² + Z3² tem distribuição:',
      alt: ['normal, com média 3;', 'normal padrão;', 'exponencial, com média 3;', 'qui-quadrado, com 3 graus de liberdade;', 'qui-quadrado, com 2 graus de liberdade.'], gab: 3, com: 'Os graus de liberdade são o número de <b>parcelas</b>.', ex: ['Quadrados não dão a normal.', 'Quadrados não dão a normal.', 'A soma tem outra distribuição.', '', 'São três parcelas.'] },
    { id: 'wq-fcc09', b: 'FCC', tipo: 'ME', s: 'den', d: 1, k: 'wq-c2', pg: 'ccx-x', q: 'Se X é variável aleatória contínua, P(X = 5) é igual a',
      alt: ['5.', '0,5.', '1.', '0.', '0,05.'], gab: 3, com: 'Só <b>intervalos</b> têm probabilidade maior que zero.', ex: ['Probabilidade não passa de 1.', 'O ponto não tem área.', 'O ponto não tem área.', '', 'O ponto não tem área.'] },
    { id: 'wq-fcc10', b: 'FCC', tipo: 'ME', s: 'den', d: 2, k: 'wq-c3', pg: 'ccxx-', q: 'A função f(x) = c, para x de 2 a 10, e zero fora desse intervalo, é uma densidade de probabilidade. O valor de c é',
      alt: ['8.', '1.', '0,5.', '0,1.', '0,125.'], gab: 4, com: 'A área vale 1: c × 8 = 1, e c = <b>0,125</b>.', ex: ['Isso é a base.', 'A área daria 8.', 'A área daria 4.', 'A base não é 10.', ''] },
    { id: 'wq-fcc11', b: 'FCC', tipo: 'ME', s: 'den', d: 1, k: 'wq-c4', pg: 'x-xxx', q: 'Sendo F a função de distribuição acumulada de uma variável contínua, a probabilidade de ela estar entre a e b, com a menor que b, é',
      alt: ['F(a) + F(b).', 'F(b) − F(a).', 'F(a) × F(b).', '1 − F(b).', 'F(a) − F(b).'], gab: 1, com: 'Tira-se do acumulado até b o que vem <b>antes de a</b>.', ex: ['A soma conta demais.', '', 'Não se multiplicam.', 'Isso é a chance de passar de b.', 'O resultado seria negativo.'] },
    { id: 'wq-fcc12', b: 'FCC', tipo: 'ME', s: 'uni', d: 1, k: 'wq-c5', pg: '-ccxx', q: 'A média de uma variável com distribuição uniforme de 4 a 20 é',
      alt: ['12.', '16.', '8.', '10.', '24.'], gab: 0, com: '(4 + 20) ÷ 2 = <b>12</b>.', ex: ['', 'Isso é a largura.', 'Isso é metade da largura.', 'Isso é metade de 20.', 'Falta dividir por 2.'] },
    { id: 'wq-fcc13', b: 'FCC', tipo: 'ME', s: 'uni', d: 1, k: 'wq-c7', pg: 'cc-xx', q: 'Uma variável tem distribuição uniforme de 0 a 40. A probabilidade de ela ser maior que 28 é',
      alt: ['0,70.', '0,28.', '0,30.', '0,12.', '0,40.'], gab: 2, com: '(40 − 28) ÷ 40 = <b>0,30</b>.', ex: ['Isso é a chance de ser menor.', 'O valor não é a probabilidade.', '', 'Falta dividir pelo total certo.', 'Isso não vem dos dados.'] },
    { id: 'wq-fcc14', b: 'FCC', tipo: 'ME', s: 'exp', d: 1, k: 'wq-c10', pg: '-ccxx', q: 'Entre as distribuições contínuas, tem a propriedade de falta de memória a',
      alt: ['exponencial.', 'uniforme.', 'normal.', 'qui-quadrado.', 't de Student.'], gab: 0, com: 'Entre as discretas, é a <b>geométrica</b>.', ex: ['', 'Ela não tem essa propriedade.', 'Ela não tem essa propriedade.', 'Em geral, ela não tem essa propriedade.', 'Ela não tem essa propriedade.'] },
    { id: 'wq-fcc15', b: 'FCC', tipo: 'ME', s: 'exp', d: 2, k: 'wq-c11', pg: 'ccxx-', q: 'O tempo de espera, em horas, é exponencial com taxa λ = 0,5. Use 0,37 para o valor de e elevado a −1. A probabilidade de a espera passar de 2 horas é, aproximadamente,',
      alt: ['0,63.', '0,50.', '0,74.', '0,14.', '0,37.'], gab: 4, com: 'λt = 0,5 × 2 = 1; logo, e<sup>−1</sup> = <b>0,37</b>.', ex: ['Isso é a chance de não passar.', 'Isso é a taxa.', 'Isso é o dobro.', 'Isso é e elevado a −2.', ''] },
    { id: 'wq-fcc16', b: 'FCC', tipo: 'ME', s: 'nor', d: 1, k: 'wq-c12', pg: 'xxx-x', q: 'Na distribuição normal,',
      alt: ['a média é maior que a mediana.', 'a moda é maior que a média.', 'a curva é assimétrica.', 'média, mediana e moda são iguais.', 'a mediana é zero, sempre.'], gab: 3, com: 'A curva é <b>simétrica</b>, em forma de sino.', ex: ['Elas são iguais.', 'Elas são iguais.', 'Ela é simétrica.', '', 'Isso só ocorre se a média for zero.'] },
    { id: 'wq-fcc17', b: 'FCC', tipo: 'ME', s: 'som', d: 2, k: 'wq-c15', pg: 'cc-xx', q: 'X e Y são normais independentes, com médias 20 e 12 e variâncias 30 e 6. A variável X − Y é normal, com média e variância, respectivamente,',
      alt: ['8 e 24.', '32 e 36.', '8 e 36.', '32 e 24.', '8 e 6.'], gab: 2, com: 'As médias se subtraem; as <b>variâncias somam</b>.', ex: ['As variâncias não se subtraem.', 'As médias se subtraem.', '', 'As duas contas estão trocadas.', 'Isso é o desvio padrão.'] }
  ]
});
