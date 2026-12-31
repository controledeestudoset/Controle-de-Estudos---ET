/* Central de Estudos — Raciocínio Lógico › Equações e funções. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'rl-equacoes', revisado: '2026-12-27',
  fontes: 'Regras consagradas de equações, funções, exponencial e logaritmo; problemas próprios',
  novo: 1,
  resumo: [
    { t: '🟰 Primeiro grau e sistemas', ini: 'equação é uma balança com um número escondido. O que você faz de um lado, faz do outro.', h: `
      <div class="ce-pa"><div>Ponha os <b>x</b> de um lado e os números do outro</div><div>Quem muda de lado <b>troca de sinal</b></div><div>Divida pelo número que está com o x</div></div>
      <div class="ce-cx ce-az"><b>🧮 Primeiro grau</b>4x − 3 = x + 9 → 3x = 12 → <b>x = 4</b>.</div>
      <div class="ce-cx ce-vd"><b>🧮 Sistema: some ou subtraia para uma letra sumir</b>x + y = 10 e x − y = 4. Somando: 2x = 14, x = <b>7</b> e y = <b>3</b>.</div>`,
      av: ['Mudou de lado? <b>Troque o sinal</b>.', 'Confira o que a questão pede: <b>x, y</b> ou a soma.', 'Teste o resultado nas <b>duas</b> equações.'] },
    { t: '✖️ Segundo grau', ini: 'aparece um x ao quadrado. Por isso, pode haver duas respostas.', h: `
      <p><b>Forma:</b> ax² + bx + c = 0. <b>Δ = b² − 4ac</b>. <b>Raízes:</b> x = (−b ± √Δ) ÷ 2a.</p>
      <div class="ce-cp"><div class="ce-vd"><b>Δ positivo</b><b>Duas</b> raízes diferentes</div><div><b>Δ zero</b><b>Duas iguais</b></div><div class="ce-vm"><b>Δ negativo</b><b>Nenhuma</b> raiz real</div></div>
      <div class="ce-cx ce-az"><b>🧮 Atalho: soma = −b/a e produto = c/a</b>x² − 7x + 10 = 0. Soma 7 e produto 10: <b>2 e 5</b>.</div>`,
      av: ['A soma é <b>menos</b> b sobre a: atenção ao sinal.', 'Δ negativo: não há raiz <b>real</b>.', 'Antes de usar, deixe a equação <b>igual a zero</b>.'] },
    { t: '📈 Função do primeiro grau', ini: 'função é uma máquina: entra um número e sai outro. No primeiro grau, o desenho é uma reta.', h: `
      <p><b>f(x) = ax + b</b>: <b>a</b> é quanto muda a cada unidade, e <b>b</b> é o valor fixo.</p>
      <div class="ce-cp"><div class="ce-vd"><b>a positivo</b><b>Crescente</b></div><div class="ce-vm"><b>a negativo</b><b>Decrescente</b></div></div>
      <div class="ce-cx ce-az"><b>🧮 Encanador: R$ 50,00 de visita e R$ 30,00 por hora</b>f(x) = 30x + 50. Em 2 horas: <b>R$ 110,00</b>.</div>`,
      av: ['O valor <b>fixo</b> é o b. O que se <b>multiplica</b> é o a.', 'Com dois pontos: a = variação de <b>y</b> ÷ variação de <b>x</b>.', '<b>Raiz</b> é onde f(x) = 0, e não onde x = 0.'] },
    { t: '🎢 Função do segundo grau', ini: 'o desenho é uma curva em forma de U, que pode estar de cabeça para baixo.', h: `
      <div class="ce-cp"><div class="ce-vd"><b>a positivo</b>Abre para <b>cima</b> e tem ponto de <b>mínimo</b></div><div class="ce-vm"><b>a negativo</b>Abre para <b>baixo</b> e tem ponto de <b>máximo</b></div></div>
      <div class="ce-cx ce-az"><b>🧮 x = −b ÷ 2a. Depois, ponha esse x na função</b>f(x) = −x² + 6x. x = −6 ÷ −2 = 3. Máximo: −9 + 18 = <b>9</b>.</div>`,
      av: ['−b ÷ 2a dá <b>onde</b> está o máximo (3), e não o valor máximo (9).', 'Leia o que se pede: a <b>quantidade</b> ou o <b>lucro</b> máximo.', 'a <b>negativo</b> tem máximo.'] },
    { t: '🚀 Exponencial e logaritmo', ini: 'na exponencial, o número escondido está no expoente. O logaritmo é justamente esse expoente.', h: `
      <div class="ce-cx ce-az"><b>🧮 Exponencial: deixe as bases iguais</b>5ˣ = 125 = 5³ → <b>x = 3</b>.</div>
      <div class="ce-cx ce-vd"><b>🧮 Logaritmo</b>log₂ 8 = <b>3</b>, porque 2³ = 8.</div>
      <h4>Na mesma base</h4>
      <div class="ce-cp"><div><b>Produto</b><b>Soma</b> dos logs</div><div><b>Divisão</b><b>Diferença</b> dos logs</div><div><b>Potência</b>O expoente desce <b>multiplicando</b></div></div>`,
      av: ['O log é o <b>expoente</b>.', 'Log do produto é <b>soma</b>, e não produto dos logs.', 'Crescimento que dobra: valor inicial × 2 elevado ao <b>número de dobras</b>.'] }
  ],
  bizus: ['Mudou de lado, trocou de sinal.', 'Delta negativo, nenhuma raiz real.', 'O fixo é b; o que varia é a.', 'a negativo, curva triste, ponto máximo.', 'Logaritmo é expoente.'],
  jogos: [
    { id: 'xq-j1', tipo: 'liga', t: 'Quanto vale x?', op: ['3', '5'], itens: [
      { q: '2x + 1 = 11', r: 1, e: '2x = 10.' }, { q: '4x − 2 = 10', r: 0, e: '4x = 12.' }] },
    { id: 'xq-j2', tipo: 'liga', t: 'Quantas raízes reais?', op: ['Nenhuma', 'Duas diferentes'], itens: [
      { q: 'Δ = 16', r: 1, e: 'Delta positivo.' }, { q: 'Δ = −4', r: 0, e: 'Delta negativo.' }] },
    { id: 'xq-j3', tipo: 'liga', t: 'A reta sobe ou desce?', op: ['Sobe', 'Desce'], itens: [
      { q: 'f(x) = −3x + 20', r: 1, e: 'O número do x é negativo.' }, { q: 'f(x) = 2x − 50', r: 0, e: 'O número do x é positivo.' }] },
    { id: 'xq-j4', tipo: 'liga', t: 'Máximo ou mínimo?', op: ['Máximo', 'Mínimo'], itens: [
      { q: 'f(x) = −2x² + 8x', r: 0, e: 'a negativo: a curva abre para baixo.' }, { q: 'f(x) = x² − 9', r: 1, e: 'a positivo: a curva abre para cima.' }] },
    { id: 'xq-j5', tipo: 'liga', t: 'Quanto vale?', op: ['2', '4'], itens: [
      { q: 'log₃ 9', r: 0, e: '3² = 9.' }, { q: 'x, em 2ˣ = 16', r: 1, e: '16 = 2⁴.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['pri', 'Primeiro grau e sistemas'], ['seg', 'Segundo grau'], ['fun', 'Função do primeiro grau'], ['par', 'Função do segundo grau'], ['exp', 'Exponencial e logaritmo']],
  tec: [],
  cards: [
    { id: 'xq-c1', f: 'O que ocorre ao mudar de lado na equação?', v: 'Troca de <b>sinal</b>' },
    { id: 'xq-c2', f: 'Como resolver um sistema?', v: '<b>Some ou subtraia</b> as equações até uma letra sumir' },
    { id: 'xq-c3', f: 'O que o Δ diz sobre as raízes reais?', v: '• Positivo: <b>duas</b><br>• Zero: <b>iguais</b><br>• Negativo: <b>nenhuma</b>' },
    { id: 'xq-c4', f: 'Soma e produto das raízes?', v: '• Soma: <b>−b/a</b><br>• Produto: <b>c/a</b>' },
    { id: 'xq-c5', f: 'Quando f(x) = ax + b é decrescente?', v: 'Quando <b>a</b> é negativo' },
    { id: 'xq-c6', f: 'Preço fixo mais valor por unidade?', v: 'f(x) = <b>valor × x + fixo</b>' },
    { id: 'xq-c7', f: 'Parábola: quando há ponto máximo?', v: 'Quando <b>a</b> é negativo' },
    { id: 'xq-c8', f: 'Em que x está o máximo ou o mínimo?', v: '<b>−b ÷ 2a</b>' },
    { id: 'xq-c9', f: 'Como resolver 2ˣ = 32?', v: 'Iguale as <b>bases</b><br>32 = 2⁵, x = 5' },
    { id: 'xq-c10', f: 'O que é log₂ 8?', v: 'O <b>expoente</b>: 2³ = 8<br>Dá 3' },
    { id: 'xq-c11', f: 'Log de um produto?', v: '<b>Soma</b> dos logs' },
    { id: 'xq-c12', f: 'Algo que dobra a cada período?', v: 'Inicial × 2 elevado ao <b>número de dobras</b>' },
    { id: 'xq-c13', f: 'Como achar a de uma reta com dois pontos?', v: 'Variação de <b>y</b> ÷ variação de <b>x</b>' },
    { id: 'xq-c14', f: 'Retângulo de maior área, com perímetro fixo?', v: 'O <b>quadrado</b>' },
    { id: 'xq-c15', f: 'Problema de idades no futuro?', v: 'Some os <b>mesmos anos</b> a todos' }
  ],
  questoes: [
    { id: 'xq-ce01', b: 'Cebraspe', tipo: 'CE', s: 'pri', d: 2, k: 'xq-c1', q: 'Se o triplo de um número, menos 8, é igual a 19, então o número é 9.', gab: 'C', com: '3x = <b>27</b>, e x = 9.' },
    { id: 'xq-ce02', b: 'Cebraspe', tipo: 'CE', s: 'seg', d: 2, k: 'xq-c4', pg: 'i', q: 'As raízes da equação x² − 5x + 6 = 0 são −2 e −3.', gab: 'E', x: ['−2 e −3', '2 e 3'], com: '<b>O correto seria:</b> a soma é <b>5</b>, e o produto é <b>6</b>.' },
    { id: 'xq-ce03', b: 'Cebraspe', tipo: 'CE', s: 'seg', d: 2, k: 'xq-c3', pg: 't', q: 'Se o discriminante (Δ) de uma equação do segundo grau é negativo, a equação tem duas raízes reais iguais.', gab: 'E', x: ['tem duas raízes reais iguais', 'não tem raiz real'], com: '<b>O correto seria:</b> raízes reais iguais ocorrem com Δ igual a <b>zero</b>.' },
    { id: 'xq-ce04', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 2, k: 'xq-c5', q: 'A função f(x) = −2x + 10 é decrescente e se anula em x = 5.', gab: 'C', com: 'O número que multiplica o x é <b>negativo</b>, e −2 × 5 + 10 = 0.' },
    { id: 'xq-ce05', b: 'Cebraspe', tipo: 'CE', s: 'par', d: 3, k: 'xq-c7', pg: 'i', q: 'O gráfico da função f(x) = −x² + 4x tem ponto de mínimo.', gab: 'E', x: ['mínimo', 'máximo'], com: '<b>O correto seria:</b> com a negativo, a parábola abre para <b>baixo</b>.' },
    { id: 'xq-ce06', b: 'Cebraspe', tipo: 'CE', s: 'exp', d: 2, k: 'xq-c9', q: 'Se 2ˣ = 32, então x = 5.', gab: 'C', com: '32 = <b>2⁵</b>.' },
    { id: 'xq-ce07', b: 'Cebraspe', tipo: 'CE', s: 'exp', d: 2, k: 'xq-c11', pg: 't', q: 'Em uma mesma base, o logaritmo de um produto é igual ao produto dos logaritmos dos fatores.', gab: 'E', x: ['ao produto', 'à soma'], com: '<b>O correto seria:</b> ex.: log₂ (4 × 8) = 2 + 3 = <b>5</b>.' },
    { id: 'xq-ce08', b: 'Cebraspe', tipo: 'CE', s: 'par', d: 3, k: 'xq-c8', q: 'O lucro de uma loja, em reais, é L(x) = −x² + 20x − 50, em que x é a quantidade vendida. O lucro máximo ocorre com a venda de 10 unidades.', gab: 'C', com: 'x = −20 ÷ −2 = <b>10</b>.' },
    { id: 'xq-ce09', b: 'Cebraspe', tipo: 'CE', s: 'pri', d: 3, k: 'xq-c2', q: 'Em um pátio há 20 veículos, entre carros e motos, com 64 rodas no total. Então, há 12 carros.', gab: 'C', com: 'Se todos fossem motos, haveria 40 rodas. As 24 a mais vêm de <b>12 carros</b>, com 2 rodas extras cada um.' },
    { id: 'xq-fgv01', b: 'FGV', tipo: 'ME', s: 'pri', d: 3, k: 'xq-c15', pg: 'kk-kk', q: 'Um pai tem 40 anos, e a filha tem 10. A idade do pai será o dobro da idade da filha daqui a:',
      alt: ['10 anos;', '15 anos;', '20 anos;', '30 anos;', '40 anos.'], gab: 2, com: '40 + x = 2 × (10 + x), e x = <b>20</b>.', ex: ['Terão 50 e 20 anos.', 'Terão 55 e 25 anos.', '', 'Terão 70 e 40 anos.', 'Terão 80 e 50 anos.'] },
    { id: 'xq-fgv02', b: 'FGV', tipo: 'ME', s: 'fun', d: 3, k: 'xq-c6', pg: '-kkkk', q: 'Um táxi cobra R$ 6,00 fixos e mais R$ 2,50 por quilômetro. Uma corrida custou R$ 41,00. A distância foi de:',
      alt: ['14 km;', '16,4 km;', '18,8 km;', '35 km;', '41 km.'], gab: 0, com: '41 − 6 = 35, e 35 ÷ <b>2,50</b> = 14.', ex: ['', 'Esqueceu de tirar o valor fixo.', 'Somou o valor fixo, em vez de tirar.', 'É o valor pago pelos quilômetros, em reais.', 'É o preço total da corrida, em reais.'] },
    { id: 'xq-fgv03', b: 'FGV', tipo: 'ME', s: 'seg', d: 3, k: 'xq-c4', pg: 'kkk-k', q: 'Um lado de uma sala retangular tem 3 m a mais que o outro. A área é de 40 m². O perímetro da sala é de:',
      alt: ['13 m;', '16 m;', '20 m;', '26 m;', '32 m.'], gab: 3, com: 'x × (x + 3) = 40, e x = 5. Os lados são <b>5 m e 8 m</b>.', ex: ['Somou só dois lados.', 'Dobrou só o lado maior.', 'Considerou os quatro lados com 5 m.', '', 'Considerou os quatro lados com 8 m.'] },
    { id: 'xq-fgv04', b: 'FGV', tipo: 'ME', s: 'par', d: 3, k: 'xq-c8', pg: 'kkkk-', q: 'A altura de uma bola, em metros, é h(t) = −5t² + 20t, com t em segundos. A altura máxima que ela atinge é de:',
      alt: ['2 m;', '4 m;', '10 m;', '15 m;', '20 m.'], gab: 4, com: 'O máximo ocorre em t = 2, e −5 × 4 + 20 × 2 = <b>20</b>.', ex: ['É o instante do máximo, em segundos.', 'É o instante em que a bola volta ao chão, em segundos.', 'É só a metade da altura máxima.', 'É a altura em t = 1.', ''] },
    { id: 'xq-fgv05', b: 'FGV', tipo: 'ME', s: 'exp', d: 3, k: 'xq-c12', pg: 'k-kkk', q: 'Uma colônia tem 500 bactérias e dobra a cada 3 horas. Ela chegará a 16.000 bactérias em:',
      alt: ['5 horas;', '15 horas;', '18 horas;', '32 horas;', '96 horas.'], gab: 1, com: '16.000 ÷ 500 = 32 = 2⁵. São <b>5 dobras</b> de 3 horas.', ex: ['É o número de dobras.', '', 'Nesse tempo, já serão 32.000.', 'É quantas vezes a colônia cresceu.', 'Multiplicou 32 por 3.'] },
    { id: 'xq-fgv06', b: 'FGV', tipo: 'ME', s: 'exp', d: 3, k: 'xq-c11', pg: 'kkk-k', q: 'Considere log 2 = 0,30 e log 3 = 0,48, na base 10. O valor de log 72 é:',
      alt: ['1,08;', '1,38;', '1,56;', '1,86;', '2,16.'], gab: 3, com: '72 = 2³ × 3². Assim, 3 × 0,30 + 2 × 0,48 = <b>1,86</b>.', ex: ['É o log de 12.', 'É o log de 24.', 'É o log de 36.', '', 'É o log de 144.'] },
    { id: 'xq-fgv07', b: 'FGV', tipo: 'ME', s: 'pri', d: 3, k: 'xq-c2', pg: 'k-kkk', q: 'Três cafés e dois pães custam R$ 19,00. Um café e dois pães custam R$ 9,00. Um café e um pão custam:',
      alt: ['R$ 5,00;', 'R$ 7,00;', 'R$ 9,00;', 'R$ 12,00;', 'R$ 14,00.'], gab: 1, com: 'A diferença entre os pedidos é de dois cafés: 10 ÷ 2 = 5. O pão custa <b>2</b>.', ex: ['É o preço só do café.', '', 'É o preço de um café e dois pães.', 'É o preço de dois cafés e um pão.', 'É o preço de dois cafés e dois pães.'] },
    { id: 'xq-fcc01', b: 'FCC', tipo: 'ME', s: 'pri', d: 2, k: 'xq-c1', pg: 'kk-kk', q: 'A solução da equação 5x − 7 = 2x + 11 é',
      alt: ['1,33.', '2,57.', '6.', '9.', '18.'], gab: 2, com: '3x = <b>18</b>, e x = 6.', ex: ['Errou o sinal do 7.', 'Somou os termos com x, em vez de subtrair.', '', 'Dividiu 18 por 2.', 'Não dividiu por 3.'] },
    { id: 'xq-fcc02', b: 'FCC', tipo: 'ME', s: 'seg', d: 2, k: 'xq-c4', pg: 'kkk-k', q: 'A soma das raízes da equação 2x² − 10x + 8 = 0 é',
      alt: ['1.', '2.', '4.', '5.', '10.'], gab: 3, com: '−b/a = 10 ÷ 2 = <b>5</b>. As raízes são 1 e 4.', ex: ['É a menor raiz.', 'É o número que multiplica x².', 'É o produto das raízes.', '', 'Esqueceu de dividir por 2.'] },
    { id: 'xq-fcc03', b: 'FCC', tipo: 'ME', s: 'fun', d: 3, k: 'xq-c13', pg: 'k-kkk', q: 'Uma função do primeiro grau vale 3 quando x = 0 e vale 11 quando x = 2. Quando x = 5, ela vale',
      alt: ['20.', '23.', '27,5.', '43.', '55.'], gab: 1, com: 'a = 8 ÷ 2 = 4. Então f(5) = 4 × 5 + 3 = <b>23</b>.', ex: ['Esqueceu o valor fixo.', '', 'Fez regra de três com 11 e 2.', 'Usou 8 no lugar de 4.', 'Multiplicou 11 por 5.'] },
    { id: 'xq-fcc04', b: 'FCC', tipo: 'ME', s: 'par', d: 3, k: 'xq-c14', pg: 'kkkk-', q: 'Com 40 metros de cerca, a maior área retangular que se pode cercar é de',
      alt: ['75 m².', '84 m².', '96 m².', '99 m².', '100 m².'], gab: 4, com: 'A área é x × (20 − x), e o máximo ocorre em x = <b>10</b>.', ex: ['É a área de 15 m por 5 m.', 'É a área de 14 m por 6 m.', 'É a área de 12 m por 8 m.', 'É a área de 11 m por 9 m.', ''] },
    { id: 'xq-fcc05', b: 'FCC', tipo: 'ME', s: 'exp', d: 2, k: 'xq-c9', pg: '-kkkk', q: 'Se 3 elevado a (x + 1) é igual a 81, o valor de x é',
      alt: ['3.', '4.', '5.', '26.', '27.'], gab: 0, com: '81 = 3⁴, e x + 1 = <b>4</b>.', ex: ['', 'Esqueceu de tirar o 1.', 'Somou 1, em vez de tirar.', 'Dividiu 81 por 3 e tirou 1.', 'Dividiu 81 por 3.'] },
    { id: 'xq-fcc06', b: 'FCC', tipo: 'ME', s: 'exp', d: 2, k: 'xq-c10', pg: 'k-kkk', q: 'O valor de log₂ 64 é',
      alt: ['5.', '6.', '8.', '32.', '128.'], gab: 1, com: '2⁶ = <b>64</b>.', ex: ['2⁵ é 32.', '', '8² é 64, mas a base pedida é 2.', 'Dividiu 64 por 2.', 'Multiplicou 64 por 2.'] },
    { id: 'xq-fcc07', b: 'FCC', tipo: 'ME', s: 'par', d: 1, k: 'xq-c7', pg: 'i-iii', q: 'A parábola da função f(x) = ax² + bx + c tem ponto de mínimo quando',
      alt: ['a é negativo.', 'a é positivo.', 'b é negativo.', 'c é positivo.', 'c é igual a zero.'], gab: 1, com: 'Nesse caso, ela abre para <b>cima</b>.', ex: ['Nesse caso, há ponto de máximo.', '', 'O sinal de b não define a abertura.', 'O c mostra onde a curva corta o eixo vertical.', 'O c mostra onde a curva corta o eixo vertical.'] },
    { id: 'xq-fcc08', b: 'FCC', tipo: 'ME', s: 'seg', d: 3, k: 'xq-c3', pg: 'kkk-k', q: 'A equação x² − 6x + k = 0 tem duas raízes reais iguais quando k é igual a',
      alt: ['3.', '4.', '6.', '9.', '36.'], gab: 3, com: 'Δ = 36 − 4k = 0, e k = <b>9</b>.', ex: ['É o valor da raiz, e não de k.', 'Nesse caso, Δ = 20.', 'Nesse caso, Δ = 12.', '', 'Esqueceu de dividir por 4.'] },
    { id: 'xq-ce10', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 1, k: 'xq-c6', q: 'Se um encanador cobra R$ 40,00 de visita e R$ 30,00 por hora, o preço de um serviço de x horas é f(x) = 30x + 40.', gab: 'C', com: 'O valor por hora <b>multiplica</b> x; o fixo só soma.' },
    { id: 'xq-ce11', b: 'Cebraspe', tipo: 'CE', s: 'exp', d: 1, k: 'xq-c10', pg: 'c', q: 'O valor de log₃ 27 é 9.', gab: 'E', x: ['9', '3'], com: '<b>O correto seria:</b> 3 elevado a <b>3</b> dá 27.' },
    { id: 'xq-ce12', b: 'Cebraspe', tipo: 'CE', s: 'exp', d: 2, k: 'xq-c12', q: 'Um arquivo com 10 registros, que dobra a cada mês, terá 80 registros depois de 3 meses.', gab: 'C', com: '10 × 2³ = <b>80</b>.' },
    { id: 'xq-ce13', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 2, k: 'xq-c13', pg: 'c', q: 'A reta que passa pelos pontos (1, 5) e (3, 11) tem inclinação igual a 6.', gab: 'E', x: ['6', '3'], com: '<b>O correto seria:</b> (11 − 5) ÷ <b>(3 − 1)</b>.' },
    { id: 'xq-ce14', b: 'Cebraspe', tipo: 'CE', s: 'par', d: 2, k: 'xq-c14', q: 'Entre os retângulos com perímetro de 24 m, o de maior área é o quadrado, com 36 m².', gab: 'C', com: 'Lado 24 ÷ 4 = 6; área <b>36</b>.' },
    { id: 'xq-ce15', b: 'Cebraspe', tipo: 'CE', s: 'pri', d: 2, k: 'xq-c15', pg: 'c', q: 'Hoje, Lia tem 12 anos, e Rui tem 30. Daqui a 6 anos, a soma das idades dos dois será 48 anos.', gab: 'E', x: ['48', '54'], com: '<b>O correto seria:</b> os 6 anos passam para <b>os dois</b>: 42 + 12.' },
    { id: 'xq-fgv08', b: 'FGV', tipo: 'ME', s: 'pri', d: 1, k: 'xq-c1', pg: 'cc-xx', q: 'Ana pensou em um número, multiplicou-o por 4, tirou 9 e obteve o dobro do número mais 7. O número pensado foi:',
      alt: ['1;', '16;', '8;', '−1;', '6.'], gab: 2, com: '4x − 9 = 2x + 7; 2x = 16; x = <b>8</b>.', ex: ['O 9 não trocou de sinal.', 'Falta dividir por 2.', '', 'Os sinais foram trocados.', 'Isso não resolve a equação.'] },
    { id: 'xq-fgv09', b: 'FGV', tipo: 'ME', s: 'seg', d: 2, k: 'xq-c3', pg: 'ccxx-', q: 'Sobre as raízes reais da equação x² + 2x + 5 = 0, é correto afirmar que:',
      alt: ['são duas e diferentes;', 'são iguais;', 'são −1 e −5;', 'são 1 e 5;', 'não existem.'], gab: 4, com: 'Δ = 4 − 20 = <b>−16</b>.', ex: ['Isso pede Δ positivo.', 'Isso pede Δ igual a zero.', 'Elas não resolvem a equação.', 'Elas não resolvem a equação.', ''] },
    { id: 'xq-fgv10', b: 'FGV', tipo: 'ME', s: 'fun', d: 1, k: 'xq-c5', pg: '-iiii', q: 'O volume de água de um tanque, em litros, depende do tempo x, em minutos. O tanque está esvaziando se o volume é dado por:',
      alt: ['f(x) = 200 − 5x;', 'f(x) = 200 + x;', 'f(x) = 2x + 10;', 'f(x) = 5x + 200;', 'f(x) = 0,5x + 100.'], gab: 0, com: 'O número que multiplica x é <b>negativo</b>.', ex: ['', 'O volume aumenta.', 'O volume aumenta.', 'O volume aumenta.', 'O volume aumenta.'] },
    { id: 'xq-fgv11', b: 'FGV', tipo: 'ME', s: 'par', d: 1, k: 'xq-c7', pg: 'i-iii', q: 'Uma empresa quer um modelo de lucro que cresça até um ponto máximo e depois caia. O modelo adequado é:',
      alt: ['L(x) = x² + 6x;', 'L(x) = −x² + 12x;', 'L(x) = 2x² − 8x;', 'L(x) = 3x + 10;', 'L(x) = x² − 4.'], gab: 1, com: 'Com <b>a negativo</b>, a parábola é virada para baixo.', ex: ['Ela tem mínimo.', '', 'Ela tem mínimo.', 'Reta não tem máximo.', 'Ela tem mínimo.'] },
    { id: 'xq-fgv12', b: 'FGV', tipo: 'ME', s: 'exp', d: 2, k: 'xq-c9', pg: 'ccx-x', q: 'Se 4ˣ = 64 e 2ʸ = 16, o valor de x + y é:',
      alt: ['20;', '10;', '12;', '7;', '8.'], gab: 3, com: '4³ = 64 e 2⁴ = 16: 3 + 4 = <b>7</b>.', ex: ['Isso soma 16 e 4.', 'Isso usa x = 6.', 'Isso multiplica 3 e 4.', '', 'Isso usa x = 4.'] },
    { id: 'xq-fgv13', b: 'FGV', tipo: 'ME', s: 'exp', d: 2, k: 'xq-c10', pg: 'ccx-x', q: 'O valor de log₁₀ 1.000 + log₅ 25 é:',
      alt: ['1.025;', '6;', '105;', '5;', '8.'], gab: 3, com: '10³ = 1.000 e 5² = 25: 3 + 2 = <b>5</b>.', ex: ['Isso soma os números.', 'Isso multiplica 3 e 2.', 'Isso divide sem usar expoentes.', '', 'Isso usa 5 no lugar de 2.'] },
    { id: 'xq-fgv14', b: 'FGV', tipo: 'ME', s: 'fun', d: 2, k: 'xq-c13', pg: 'cc-xx', q: 'O custo de uma gráfica é uma função do primeiro grau. Com 100 cópias, é R$ 70,00; com 300, R$ 130,00. O custo de cada cópia a mais é de:',
      alt: ['R$ 0,70;', 'R$ 0,43;', 'R$ 0,30;', 'R$ 0,60;', 'R$ 3,33.'], gab: 2, com: '60 reais ÷ 200 cópias = <b>0,30</b>.', ex: ['Isso é 70 ÷ 100.', 'Isso é 130 ÷ 300.', '', 'Isso divide por 100.', 'A fração está invertida.'] },
    { id: 'xq-fgv15', b: 'FGV', tipo: 'ME', s: 'par', d: 2, k: 'xq-c14', pg: '-ccxx', q: 'Com 60 m de tela, será cercado um canteiro retangular, nos quatro lados, com a maior área possível. A área será de:',
      alt: ['225 m²;', '200 m²;', '900 m²;', '216 m²;', '3.600 m².'], gab: 0, com: 'Quadrado de lado 15: 15² = <b>225</b>.', ex: ['', 'Isso é o retângulo de 10 por 20.', 'Isso usa lado 30.', 'Isso é o retângulo de 12 por 18.', 'Isso usa lado 60.'] },
    { id: 'xq-fcc09', b: 'FCC', tipo: 'ME', s: 'pri', d: 1, k: 'xq-c2', pg: 'ccxx-', q: 'Se x + y = 17 e x − y = 5, o valor de x é',
      alt: ['6.', '12.', '10.', '22.', '11.'], gab: 4, com: 'Somando: 2x = 22 e x = <b>11</b>.', ex: ['Isso é o valor de y.', 'Isso é 17 − 5.', 'Isso não resolve o sistema.', 'Falta dividir por 2.', ''] },
    { id: 'xq-fcc10', b: 'FCC', tipo: 'ME', s: 'fun', d: 1, k: 'xq-c5', pg: 'x-xxx', q: 'A função f(x) = ax + b é decrescente quando',
      alt: ['b é negativo.', 'a é negativo.', 'a é positivo.', 'b é igual a zero.', 'a é maior que b.'], gab: 1, com: 'O <b>b</b> só diz onde a reta corta o eixo y.', ex: ['O b não define isso.', '', 'Aí ela cresce.', 'O b não define isso.', 'A comparação não importa.'] },
    { id: 'xq-fcc11', b: 'FCC', tipo: 'ME', s: 'fun', d: 1, k: 'xq-c6', pg: 'ccx-x', q: 'Um plano cobra R$ 35,00 por mês e R$ 0,20 por mensagem. Com 90 mensagens no mês, a conta é de',
      alt: ['R$ 18,00.', 'R$ 125,00.', 'R$ 35,20.', 'R$ 53,00.', 'R$ 31,50.'], gab: 3, com: '35 + 0,20 × 90 = 35 + 18 = <b>53</b>.', ex: ['Falta o valor fixo.', 'Isso soma 35 e 90.', 'Isso conta uma só mensagem.', '', 'O fixo não multiplica.'] },
    { id: 'xq-fcc12', b: 'FCC', tipo: 'ME', s: 'par', d: 2, k: 'xq-c8', pg: '-ccxx', q: 'A função f(x) = x² − 8x + 3 atinge o seu valor mínimo quando x é igual a',
      alt: ['4.', '8.', '−4.', '3.', '−13.'], gab: 0, com: '−b ÷ 2a = 8 ÷ 2 = <b>4</b>.', ex: ['', 'Falta dividir por 2.', 'O sinal está trocado.', 'Isso é o termo c.', 'Isso é o valor mínimo da função.'] },
    { id: 'xq-fcc13', b: 'FCC', tipo: 'ME', s: 'exp', d: 1, k: 'xq-c11', pg: 'xx-xx', q: 'Em uma mesma base, log (a × b) é igual a',
      alt: ['log a × log b.', 'log a − log b.', 'log a + log b.', 'log a ÷ log b.', 'log (a + b).'], gab: 2, com: 'Produto vira <b>soma</b>; divisão vira subtração.', ex: ['O produto vira soma.', 'Isso é o log da divisão.', '', 'Isso é mudança de base.', 'A soma fica fora do log.'] },
    { id: 'xq-fcc14', b: 'FCC', tipo: 'ME', s: 'exp', d: 2, k: 'xq-c12', pg: 'ccxx-', q: 'Uma população de 300 insetos dobra a cada 5 dias. Após 20 dias, ela será de',
      alt: ['1.200.', '2.400.', '9.600.', '6.000.', '4.800.'], gab: 4, com: 'São 4 dobras: 300 × 2⁴ = <b>4.800</b>.', ex: ['Isso é multiplicar por 4.', 'Isso são 3 dobras.', 'Isso são 5 dobras.', 'Isso é multiplicar por 20.', ''] },
    { id: 'xq-fcc15', b: 'FCC', tipo: 'ME', s: 'pri', d: 2, k: 'xq-c15', pg: 'c-cxx', q: 'Eva tem 8 anos, e sua tia tem 32. Daqui a x anos, a tia terá o triplo da idade de Eva. O valor de x é',
      alt: ['8.', '4.', '2.', '12.', '16.'], gab: 1, com: '32 + x = 3 × (8 + x); 8 = 2x; x = <b>4</b>.', ex: ['Falta dividir por 2.', '', 'Eva teria 10, e a tia, 34.', 'Essa é a idade de Eva na data.', 'Aí a tia teria o dobro.'] }
  ]
});
