/* Central de Estudos — Estatística › Análise combinatória. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'est-combinatoria', revisado: '2026-12-27',
  fontes: 'Regras de contagem em resumo nosso, conferidas em material de estudo; situações e contas próprias',
  novo: 1,
  resumo: [
    { t: '🧮 Princípio da contagem', ini: 'análise combinatória é contar de quantas formas algo pode acontecer, sem escrever uma por uma.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Uma escolha <b>e</b> outra</b><small>2 sucos e 3 lanches: 2 × 3 = 6</small><b>Multiplica</b></div><div class="ce-am"><b>Uma escolha <b>ou</b> outra</b><small>2 sucos ou 3 chás: 2 + 3 = 5</small><b>Soma</b></div></div>
      <div class="ce-cx ce-az"><b>🧮 Pode repetir?</b>Dois algarismos, <b>com</b> repetição: 10 × 10 = <b>100</b>. Dois algarismos <b>diferentes</b>: 10 × 9 = <b>90</b>.</div>`,
      av: ['<b>E</b> multiplica. <b>OU</b> soma.', 'Veja sempre se pode <b>repetir</b>.', 'Comece pela posição que tem <b>restrição</b>.'] },
    { t: '🚶 Permutação', ini: 'permutar é trocar a ordem de todos os elementos, como em uma fila.', h: `
      <div class="ce-cx ce-az"><b>Permutação de n elementos: n!</b>O fatorial multiplica do número até o 1. Ex.: 3! = 3 × 2 × 1 = <b>6</b>.</div>
      <h4>Elementos que ficam juntos</h4>
      <div class="ce-pa"><div>Conte o grupo como <b>um só</b></div><div>Multiplique pelas trocas <b>dentro</b> do grupo</div></div>
      <div class="ce-cx ce-az"><b>🧮 4 pessoas na fila, com Ana e Bia juntas</b>São 3 blocos: 3! = 6. Dentro do par: 2! = 2. Total: 6 × 2 = <b>12</b>.</div>`,
      av: ['Por convenção, 0! = <b>1</b>.', 'Não esqueça as trocas <b>dentro</b> do grupo.', 'Permutação usa <b>todos</b> os elementos.'] },
    { t: '🥇 Arranjo: a ordem importa', ini: 'às vezes escolhemos só alguns elementos. Se trocar a ordem cria um resultado novo, é arranjo.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Trocar a ordem muda o resultado</b><b>Arranjo</b></div><div><b>Trocar a ordem não muda nada</b><b>Combinação</b></div></div>
      <div class="ce-cx ce-az"><b>🧮 Diretor e vice, entre 5 pessoas</b>Multiplique as opções, tirando uma a cada vez: 5 × 4 = <b>20</b>.</div>
      <p><b>Fórmula:</b> n! ÷ (n − p)!</p>`,
      av: ['Sinais de arranjo: <b>cargos diferentes</b>, <b>pódio</b> e <b>senha</b> sem repetir algarismo.', 'Dois cargos <b>iguais</b> não são arranjo.', 'Teste: <b>troque dois</b> de lugar. Mudou? É arranjo.'] },
    { t: '👥 Combinação: a ordem não importa', ini: 'em um grupo sem cargos, tanto faz quem foi chamado primeiro. O grupo é o mesmo.', h: `
      <div class="ce-cx ce-az"><b>🧮 3 pessoas entre 5</b>Faça o arranjo e <b>divida por p!</b>: (5 × 4 × 3) ÷ (3 × 2 × 1) = 60 ÷ 6 = <b>10</b>.</div>
      <p><b>Fórmula:</b> n! ÷ [p! × (n − p)!]</p>
      <div class="ce-cp"><div><b>Complementar</b>Escolher quem <b>entra</b> é escolher quem <b>sai</b>: C(5, 2) = C(5, 3)</div><div class="ce-am"><b>Pelo menos um</b>Total <b>menos</b> os grupos com nenhum</div><div><b>Dois grupos</b>Calcule cada combinação e <b>multiplique</b></div></div>`,
      av: ['<b>Comissão</b> sem cargos é combinação.', 'Esqueceu de dividir por <b>p!</b>? Você contou o mesmo grupo várias vezes.', '<b>Pelo menos um</b> sai mais fácil pelo total menos nenhum.'] },
    { t: '🔁 Casos especiais', ini: 'algumas situações têm conta própria: letras repetidas, mesa redonda e objetos iguais.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Caso</th><th>Conta</th></tr></thead><tbody><tr><td><b>Letras repetidas</b></td><td>n! ÷ fatorial de cada <b>repetição</b></td></tr><tr><td><b>Mesa redonda</b></td><td><b>(n − 1)!</b></td></tr><tr><td><b>Itens iguais</b> entre grupos</td><td>C(itens + grupos − 1, grupos − 1)</td></tr></tbody></table></div>
      <div class="ce-cp"><div class="ce-az"><b>Anagramas de OVO</b>3! ÷ 2! = <b>3</b>, pois o O aparece duas vezes</div><div class="ce-vd"><b>Mesa com 4 pessoas</b>3! = <b>6</b>. Girar a mesa não cria posição nova.</div><div class="ce-am"><b>4 canetas iguais para 2 pessoas</b>C(5, 1) = <b>5</b>. Alguém pode ficar sem nenhuma.</div></div>`,
      av: ['Mesa redonda é <b>(n − 1)!</b>, e não n!.', 'Letra repetida: <b>divida</b> pelo fatorial da repetição.', 'Nos itens iguais, a conta aceita que alguém fique com <b>zero</b>.'] }
  ],
  bizus: ['E multiplica; OU soma.', 'Todos em fila: fatorial.', 'Tem cargo? A ordem importa.', 'Comissão sem cargo: combinação.', 'Mesa redonda: tire um e faça o fatorial.'],
  jogos: [
    { id: 'wk-j1', tipo: 'liga', t: 'Multiplica ou soma?', op: ['Multiplica', 'Soma'], itens: [
      { q: 'Escolher uma blusa e uma saia', r: 0, e: 'Uma escolha e outra.' }, { q: 'Escolher um ônibus ou um trem', r: 1, e: 'Uma escolha ou outra.' }] },
    { id: 'wk-j2', tipo: 'liga', t: 'Quanto vale?', op: ['1', '6', '24'], itens: [
      { q: '3!', r: 1, e: '3 × 2 × 1.' }, { q: '4!', r: 2, e: '4 × 3 × 2 × 1.' }, { q: '0!', r: 0, e: 'É uma convenção.' }] },
    { id: 'wk-j3', tipo: 'liga', t: 'A ordem importa?', op: ['Importa', 'Não importa'], itens: [
      { q: 'Primeiro, segundo e terceiro lugar', r: 0, e: 'Trocar muda o pódio.' }, { q: 'Três frutas para uma salada', r: 1, e: 'A salada é a mesma.' }] },
    { id: 'wk-j4', tipo: 'liga', t: 'Como resolver?', op: ['Total menos nenhum', 'Combinação direta'], itens: [
      { q: 'Grupos com pelo menos uma mulher', r: 0, e: 'Tire os grupos só de homens.' }, { q: 'Grupos de 2 pessoas, sem condição', r: 1, e: 'Basta uma combinação.' }] },
    { id: 'wk-j5', tipo: 'liga', t: 'Qual é o caso?', op: ['Letras repetidas', 'Mesa redonda', 'Itens iguais'], itens: [
      { q: 'Anagramas de BANANA', r: 0, e: 'O A e o N se repetem.' }, { q: 'Dividir 5 balas iguais entre 2 crianças', r: 2, e: 'Só importa quantas cada uma recebe.' }, { q: 'Sentar 7 pessoas em círculo', r: 1, e: 'Girar não muda a posição.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['pfc', 'Princípio da contagem'], ['per', 'Permutação'], ['arr', 'Arranjo'], ['com', 'Combinação'], ['esp', 'Casos especiais']],
  tec: [],
  cards: [
    { id: 'wk-c1', f: 'Escolha com "e": qual é a conta?', v: '<b>Multiplicar</b>' },
    { id: 'wk-c2', f: 'Escolha com "ou": qual é a conta?', v: '<b>Somar</b>' },
    { id: 'wk-c3', f: 'Senha com e sem repetição?', v: '• Com: 10 × <b>10</b> × 10<br>• Sem: 10 × <b>9</b> × 8' },
    { id: 'wk-c4', f: 'Quantas filas com n pessoas?', v: '<b>n!</b>' },
    { id: 'wk-c5', f: 'E se dois ficam juntos na fila?', v: '• Conte o par como <b>um</b><br>• Multiplique por <b>2!</b>' },
    { id: 'wk-c6', f: 'Arranjo × combinação?', v: '• Arranjo: a ordem <b>importa</b><br>• Combinação: <b>não importa</b>' },
    { id: 'wk-c7', f: 'Como calcular o arranjo?', v: 'Multiplicar, tirando <b>uma opção</b> a cada vez' },
    { id: 'wk-c8', f: 'Como calcular a combinação?', v: 'Arranjo <b>÷ p!</b>' },
    { id: 'wk-c9', f: 'Por que C(5, 2) = C(5, 3)?', v: 'Escolher quem <b>entra</b> é escolher quem <b>sai</b>' },
    { id: 'wk-c10', f: 'Como contar "pelo menos um"?', v: 'Total <b>−</b> nenhum' },
    { id: 'wk-c11', f: 'Anagrama com letra repetida?', v: 'n! <b>÷</b> fatorial das repetições' },
    { id: 'wk-c12', f: 'Quantas formas em mesa redonda?', v: '<b>(n − 1)!</b>' },
    { id: 'wk-c13', f: 'Como dividir itens iguais entre grupos?', v: 'C(itens + grupos <b>− 1</b>, grupos <b>− 1</b>)' }
  ],
  questoes: [
    { id: 'wk-ce01', b: 'Cebraspe', tipo: 'CE', s: 'pfc', d: 2, k: 'wk-c1', q: 'Um restaurante oferece 3 pratos e 4 sobremesas. Há 12 formas de escolher um prato e uma sobremesa.', gab: 'C', com: 'Uma escolha <b>e</b> outra: 3 × 4 = 12.' },
    { id: 'wk-ce02', b: 'Cebraspe', tipo: 'CE', s: 'pfc', d: 3, k: 'wk-c3', pg: 'k', q: 'Com os algarismos de 0 a 9, podendo haver repetição e começar por zero, é possível formar 720 senhas de três algarismos.', gab: 'E', x: ['720', '1.000'], com: '<b>O correto seria:</b> são 10 × 10 × 10. O resultado 720 vale para algarismos <b>diferentes</b>.' },
    { id: 'wk-ce03', b: 'Cebraspe', tipo: 'CE', s: 'per', d: 2, k: 'wk-c4', q: 'Quatro livros diferentes podem ser postos lado a lado em uma prateleira de 24 maneiras.', gab: 'C', com: '4! = 4 × 3 × 2 × 1 = <b>24</b>.' },
    { id: 'wk-ce04', b: 'Cebraspe', tipo: 'CE', s: 'esp', d: 3, k: 'wk-c11', pg: 'k', q: 'A palavra CASA tem 24 anagramas.', gab: 'E', x: ['24', '12'], com: '<b>O correto seria:</b> a letra A aparece duas vezes: 4! ÷ 2! = <b>12</b>.' },
    { id: 'wk-ce05', b: 'Cebraspe', tipo: 'CE', s: 'arr', d: 2, k: 'wk-c6', q: 'A escolha de presidente e vice-presidente entre 10 pessoas é um arranjo, pois a ordem importa.', gab: 'C', com: 'Trocar as pessoas de cargo cria <b>outro</b> resultado.' },
    { id: 'wk-ce06', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 3, k: 'wk-c6', pg: 'c', q: 'A escolha de três pessoas para uma comissão, todas com a mesma função, é um caso de arranjo.', gab: 'E', x: ['arranjo', 'combinação'], com: '<b>O correto seria:</b> sem cargos diferentes, a ordem <b>não importa</b>.' },
    { id: 'wk-ce07', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 2, k: 'wk-c8', q: 'Com 6 fiscais, é possível formar 15 duplas diferentes.', gab: 'C', com: '(6 × 5) ÷ 2 = <b>15</b>.' },
    { id: 'wk-ce08', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 3, k: 'wk-c9', q: 'O número de grupos de 3 pessoas escolhidas entre 10 é igual ao número de grupos de 7 pessoas escolhidas entre as mesmas 10.', gab: 'C', com: 'Ao escolher 3 para entrar, escolhem-se <b>7 para sair</b>.' },
    { id: 'wk-ce09', b: 'Cebraspe', tipo: 'CE', s: 'esp', d: 3, k: 'wk-c12', pg: 'k', q: 'Cinco pessoas podem sentar-se ao redor de uma mesa redonda de 120 formas, se só importa a posição de cada uma em relação às outras.', gab: 'E', x: ['120', '24'], com: '<b>O correto seria:</b> a conta é (5 − 1)! = 4! = <b>24</b>. O resultado 120 vale para uma <b>fila</b>.' },
    { id: 'wk-fgv01', b: 'FGV', tipo: 'ME', s: 'pfc', d: 3, k: 'wk-c1', pg: 'kk-kk', q: 'Um código tem duas vogais diferentes, seguidas de dois algarismos quaisquer, que podem se repetir. A ordem importa, e há 5 vogais. O número de códigos possíveis é:',
      alt: ['1.000;', '1.800;', '2.000;', '2.250;', '2.500.'], gab: 2, com: '5 × 4 × 10 × 10 = <b>2.000</b>.', ex: ['Ignorou a ordem das vogais.', 'Proibiu repetir algarismos.', '', 'Repetiu vogais e proibiu repetir algarismos.', 'Permitiu repetir vogais.'] },
    { id: 'wk-fgv02', b: 'FGV', tipo: 'ME', s: 'per', d: 3, k: 'wk-c5', pg: 'k-kkk', q: 'Cinco processos diferentes serão postos em uma fila. Dois deles tratam do mesmo contribuinte e devem ficar juntos. O número de filas possíveis é:',
      alt: ['24;', '48;', '60;', '96;', '120.'], gab: 1, com: 'O par vira um bloco: 4! × 2! = 24 × 2 = <b>48</b>.', ex: ['Esqueceu a troca dentro do par.', '', 'Dividiu 5! por 2.', 'Multiplicou por 4, e não por 2.', 'Ignorou a condição.'] },
    { id: 'wk-fgv03', b: 'FGV', tipo: 'ME', s: 'arr', d: 3, k: 'wk-c7', pg: 'kkk-k', q: 'Entre 8 servidores, serão escolhidos um chefe, um substituto e um secretário, sem acúmulo de funções. O número de escolhas possíveis é:',
      alt: ['24;', '56;', '112;', '336;', '512.'], gab: 3, com: '8 × 7 × 6 = <b>336</b>.', ex: ['Multiplicou 8 por 3.', 'Usou combinação, mas as funções são diferentes.', 'Dividiu 336 por 3.', '', 'Permitiu acumular funções.'] },
    { id: 'wk-fgv04', b: 'FGV', tipo: 'ME', s: 'com', d: 3, k: 'wk-c8', pg: 'kk-kk', q: 'Uma equipe terá 2 auditores, escolhidos entre 5, e 1 analista, escolhido entre 4. O número de equipes possíveis é:',
      alt: ['14;', '20;', '40;', '80;', '84.'], gab: 2, com: 'C(5, 2) × 4 = 10 × 4 = <b>40</b>.', ex: ['Somou 10 e 4.', 'Contou só um auditor.', '', 'Contou a ordem dos auditores.', 'Escolheu 3 entre as 9 pessoas, sem separar.'] },
    { id: 'wk-fgv05', b: 'FGV', tipo: 'ME', s: 'com', d: 3, k: 'wk-c10', pg: 'kk-kk', q: 'De um setor com 4 homens e 3 mulheres, será formado um grupo de 3 pessoas com pelo menos uma mulher. O número de grupos possíveis é:',
      alt: ['4;', '18;', '31;', '34;', '35.'], gab: 2, com: 'Total C(7, 3) = 35, menos os grupos só de homens, C(4, 3) = 4. Restam <b>31</b>.', ex: ['São os grupos só de homens.', 'São os grupos com exatamente uma mulher.', '', 'Tirou os grupos só de mulheres.', 'É o total, sem a condição.'] },
    { id: 'wk-fgv06', b: 'FGV', tipo: 'ME', s: 'esp', d: 3, k: 'wk-c11', pg: '-kkkk', q: 'O número de anagramas da palavra ARARA é:',
      alt: ['10;', '20;', '30;', '60;', '120.'], gab: 0, com: 'O A aparece 3 vezes, e o R, 2: 5! ÷ (3! × 2!) = 120 ÷ 12 = <b>10</b>.', ex: ['', 'Dividiu só por 3!.', 'Dividiu por 2! duas vezes.', 'Dividiu só por 2!.', 'Ignorou as repetições.'] },
    { id: 'wk-fgv07', b: 'FGV', tipo: 'ME', s: 'esp', d: 3, k: 'wk-c13', pg: 'kkk-k', q: 'Seis cópias iguais de um manual serão divididas entre 3 setores. Um setor pode ficar sem nenhuma. O número de divisões possíveis é:',
      alt: ['10;', '18;', '20;', '28;', '729.'], gab: 3, com: 'C(6 + 3 − 1, 3 − 1) = C(8, 2) = <b>28</b>.', ex: ['Exigiu ao menos uma cópia por setor.', 'Multiplicou 6 por 3.', 'Calculou C(6, 3).', '', 'Tratou as cópias como diferentes.'] },
    { id: 'wk-fcc01', b: 'FCC', tipo: 'ME', s: 'pfc', d: 2, k: 'wk-c1', pg: 'kkk-k', q: 'Com 5 camisas, 4 calças e 2 pares de sapatos, o número de conjuntos com uma peça de cada tipo é',
      alt: ['11.', '20.', '22.', '40.', '80.'], gab: 3, com: '5 × 4 × 2 = <b>40</b>.', ex: ['Somou as opções.', 'Esqueceu os sapatos.', 'Somou 2, em vez de multiplicar.', '', 'Multiplicou por 2 mais uma vez.'] },
    { id: 'wk-fcc02', b: 'FCC', tipo: 'ME', s: 'per', d: 2, k: 'wk-c4', pg: 'kkk-k', q: 'O número de filas diferentes que 5 pessoas podem formar é',
      alt: ['5.', '15.', '25.', '120.', '3.125.'], gab: 3, com: '5! = 5 × 4 × 3 × 2 × 1 = <b>120</b>.', ex: ['É o número de pessoas.', 'Somou de 1 a 5.', 'Calculou 5 × 5.', '', 'Permitiu repetir pessoas.'] },
    { id: 'wk-fcc03', b: 'FCC', tipo: 'ME', s: 'arr', d: 3, k: 'wk-c7', pg: 'kk-kk', q: 'Seis atletas disputam uma prova, sem empate. O número de formas de distribuir ouro, prata e bronze é',
      alt: ['18.', '20.', '120.', '216.', '720.'], gab: 2, com: '6 × 5 × 4 = <b>120</b>.', ex: ['Multiplicou 6 por 3.', 'Usou combinação, mas as medalhas são diferentes.', '', 'Permitiu repetir o atleta.', 'Ordenou os seis atletas.'] },
    { id: 'wk-fcc04', b: 'FCC', tipo: 'ME', s: 'com', d: 2, k: 'wk-c8', pg: 'kk-kk', q: 'Em uma reunião com 7 pessoas, cada uma cumprimentou todas as outras uma única vez. O número de cumprimentos foi',
      alt: ['7.', '14.', '21.', '42.', '49.'], gab: 2, com: 'C(7, 2) = (7 × 6) ÷ 2 = <b>21</b>.', ex: ['É o número de pessoas.', 'Multiplicou 7 por 2.', '', 'Contou cada cumprimento duas vezes.', 'Calculou 7 × 7.'] },
    { id: 'wk-fcc05', b: 'FCC', tipo: 'ME', s: 'com', d: 3, k: 'wk-c8', pg: 'k-kkk', q: 'Há 6 pontos diferentes em uma circunferência. O número de triângulos com vértices em três desses pontos é',
      alt: ['18.', '20.', '60.', '120.', '216.'], gab: 1, com: 'C(6, 3) = (6 × 5 × 4) ÷ 6 = <b>20</b>.', ex: ['Multiplicou 6 por 3.', '', 'Dividiu por 2, e não por 6.', 'Contou a ordem dos vértices.', 'Permitiu repetir o ponto.'] },
    { id: 'wk-fcc06', b: 'FCC', tipo: 'ME', s: 'arr', d: 2, k: 'wk-c6', pg: 'c-ccc', q: 'O que distingue o arranjo simples da combinação simples é',
      alt: ['o número total de elementos.', 'a importância da ordem.', 'o uso de letras.', 'o tamanho do grupo escolhido.', 'a repetição dos elementos.'], gab: 1, com: 'No arranjo, trocar a <b>posição</b> gera um caso novo.', ex: ['Ele pode ser o mesmo nos dois.', '', 'Ambos servem para qualquer elemento.', 'Ele pode ser o mesmo nos dois.', 'Nenhum dos dois permite repetir.'] },
    { id: 'wk-fcc07', b: 'FCC', tipo: 'ME', s: 'esp', d: 3, k: 'wk-c12', pg: 'kk-kk', q: 'Seis pessoas vão sentar-se ao redor de uma mesa redonda. Se só importa a posição relativa, o número de formas é',
      alt: ['6.', '36.', '120.', '360.', '720.'], gab: 2, com: '(6 − 1)! = 5! = <b>120</b>.', ex: ['É o número de pessoas.', 'Calculou 6 × 6.', '', 'Dividiu 6! por 2.', 'Tratou a mesa como fila.'] },
    { id: 'wk-fcc08', b: 'FCC', tipo: 'ME', s: 'pfc', d: 1, k: 'wk-c2', pg: 'k-kkk', q: 'Para uma viagem, há 3 horários de ônibus e 2 de trem. A pessoa usará só um transporte. O número de escolhas é',
      alt: ['1.', '5.', '6.', '8.', '9.'], gab: 1, com: 'Ônibus <b>ou</b> trem: 3 + 2 = 5.', ex: ['Subtraiu as opções.', '', 'Multiplicou, mas ela usará só um.', 'Calculou 2 × 2 × 2.', 'Calculou 3 × 3.'] },
    { id: 'wk-ce10', b: 'Cebraspe', tipo: 'CE', s: 'pfc', d: 1, k: 'wk-c2', pg: 'c', q: 'Se uma pessoa pode pedir um entre 4 sucos ou um entre 5 lanches, mas só um item, há 20 escolhas possíveis.', gab: 'E', x: ['20', '9'], com: '<b>O correto seria:</b> com "ou", <b>soma-se</b>: 4 + 5.' },
    { id: 'wk-ce11', b: 'Cebraspe', tipo: 'CE', s: 'per', d: 2, k: 'wk-c5', q: 'Quatro pessoas podem formar 12 filas em que duas delas, já escolhidas, fiquem juntas.', gab: 'C', com: 'O par conta como um: 3! × 2! = <b>12</b>.' },
    { id: 'wk-ce12', b: 'Cebraspe', tipo: 'CE', s: 'arr', d: 1, k: 'wk-c7', pg: 'c', q: 'O número de formas de escolher um presidente e um secretário entre 9 pessoas é igual a 36.', gab: 'E', x: ['36', '72'], com: '<b>O correto seria:</b> 9 × 8, pois a <b>ordem importa</b>.' },
    { id: 'wk-ce13', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 2, k: 'wk-c10', q: 'De 5 homens e 2 mulheres, é possível formar 11 duplas com pelo menos uma mulher.', gab: 'C', com: 'Total 21, menos as 10 só de homens = <b>11</b>.' },
    { id: 'wk-ce14', b: 'Cebraspe', tipo: 'CE', s: 'esp', d: 3, k: 'wk-c13', pg: 'c', q: 'Há 16 formas de dividir 4 canetas iguais entre 2 pessoas, se uma delas pode ficar sem nenhuma.', gab: 'E', x: ['16', '5'], com: '<b>O correto seria:</b> a primeira pessoa recebe de <b>0 a 4</b> canetas.' },
    { id: 'wk-fgv08', b: 'FGV', tipo: 'ME', s: 'pfc', d: 1, k: 'wk-c2', pg: 'c-cxx', q: 'Um servidor fará um único curso no ano. Há 6 cursos a distância e 7 presenciais. O número de escolhas possíveis é:',
      alt: ['42;', '13;', '1;', '7;', '21.'], gab: 1, com: 'É um <b>ou</b> outro: 6 + 7.', ex: ['Isso é multiplicar, próprio do "e".', '', 'Isso é a diferença.', 'Isso é só o número de presenciais.', 'Isso não vem dos dados.'] },
    { id: 'wk-fgv09', b: 'FGV', tipo: 'ME', s: 'pfc', d: 2, k: 'wk-c3', pg: 'ccx-x', q: 'Uma senha tem 4 algarismos diferentes entre si, de 0 a 9, e pode começar por zero. O número de senhas possíveis é:',
      alt: ['10.000;', '6.561;', '210;', '5.040;', '4.536.'], gab: 3, com: '10 × 9 × 8 × 7 = <b>5.040</b>.', ex: ['Isso aceita repetição.', 'Isso é 9 elevado a 4.', 'Isso ignora a ordem.', '', 'Isso proíbe começar por zero.'] },
    { id: 'wk-fgv10', b: 'FGV', tipo: 'ME', s: 'per', d: 1, k: 'wk-c4', pg: 'ccxx-', q: 'Seis relatórios diferentes serão lidos por uma chefe, um depois do outro. O número de ordens de leitura possíveis é:',
      alt: ['36;', '120;', '360;', '21;', '720.'], gab: 4, com: '6! = <b>720</b>.', ex: ['Isso é 6 × 6.', 'Isso é 5!.', 'Isso é a metade.', 'Isso é a soma de 1 a 6.', ''] },
    { id: 'wk-fgv11', b: 'FGV', tipo: 'ME', s: 'com', d: 2, k: 'wk-c6', pg: 'i-iii', q: 'A contagem deve ser feita por combinação, pois a ordem não importa, no caso de:',
      alt: ['formar uma senha com 4 algarismos;', 'escolher 4 empresas para uma mesma fiscalização;', 'distribuir primeiro, segundo e terceiro lugares;', 'escolher um diretor e um vice;', 'ordenar pessoas em uma fila.'], gab: 1, com: 'Trocar a ordem das empresas <b>não muda</b> o grupo.', ex: ['A ordem muda a senha.', '', 'Os lugares são diferentes.', 'Os cargos são diferentes.', 'A ordem muda a fila.'] },
    { id: 'wk-fgv12', b: 'FGV', tipo: 'ME', s: 'com', d: 2, k: 'wk-c9', pg: '-ccxx', q: 'De 12 processos, 10 serão distribuídos hoje, e 2 ficarão para amanhã. O número de formas de escolher os 10 de hoje é:',
      alt: ['66;', '132;', '120;', '24;', '22.'], gab: 0, com: 'Basta escolher os 2 que <b>ficam</b>: 12 × 11 ÷ 2.', ex: ['', 'Falta dividir por 2.', 'Isso é 12 × 10.', 'Isso é 12 × 2.', 'Isso é uma soma.'] },
    { id: 'wk-fgv13', b: 'FGV', tipo: 'ME', s: 'esp', d: 2, k: 'wk-c12', pg: 'ccx-x', q: 'Quatro diretores vão sentar-se ao redor de uma mesa redonda, com quatro cadeiras iguais. Se só importa a posição de um em relação aos outros, o número de formas é:',
      alt: ['24;', '4;', '12;', '6;', '16.'], gab: 3, com: '(4 − 1)! = 3! = <b>6</b>.', ex: ['Isso é a fila, e não a mesa.', 'Isso é só o número de pessoas.', 'Isso é a metade da fila.', '', 'Isso é 4 × 4.'] },
    { id: 'wk-fcc09', b: 'FCC', tipo: 'ME', s: 'pfc', d: 1, k: 'wk-c3', pg: 'cc-xx', q: 'Com as letras A, B, C, D e E, podendo haver repetição, o número de códigos de 3 letras é',
      alt: ['60.', '15.', '125.', '10.', '243.'], gab: 2, com: '5 × 5 × 5 = <b>125</b>.', ex: ['Isso é sem repetição.', 'Isso é 5 × 3.', '', 'Isso ignora ordem e repetição.', 'Isso é 3 elevado a 5.'] },
    { id: 'wk-fcc10', b: 'FCC', tipo: 'ME', s: 'per', d: 2, k: 'wk-c5', pg: 'ccxx-', q: 'Seis pessoas formarão uma fila, e duas delas devem ficar juntas. O número de filas possíveis é',
      alt: ['120.', '720.', '48.', '480.', '240.'], gab: 4, com: '5! × 2! = <b>240</b>.', ex: ['Falta trocar a ordem do par.', 'Isso ignora a condição.', 'Isso é 4! × 2!.', 'Isso é o número em que ficam separadas.', ''] },
    { id: 'wk-fcc11', b: 'FCC', tipo: 'ME', s: 'com', d: 2, k: 'wk-c9', pg: 'ccx-x', q: 'A combinação de 9 elementos tomados 7 a 7 é igual à combinação de 9 elementos tomados',
      alt: ['3 a 3.', '7 a 9.', '1 a 1.', '2 a 2.', '6 a 6.'], gab: 3, com: 'Escolher 7 é deixar <b>2 de fora</b>.', ex: ['Ela é igual à de 6.', 'Não se escolhe assim.', 'Ela é igual à de 8.', '', 'Ela é igual à de 3.'] },
    { id: 'wk-fcc12', b: 'FCC', tipo: 'ME', s: 'com', d: 2, k: 'wk-c10', pg: 'c-cxx', q: 'De 6 técnicos e 2 analistas, será escolhido um grupo de 3 pessoas com pelo menos um analista. O número de grupos possíveis é',
      alt: ['56.', '36.', '20.', '30.', '6.'], gab: 1, com: 'Total 56, menos os 20 só de técnicos = <b>36</b>.', ex: ['Isso é o total.', '', 'Isso é o número sem analista.', 'Faltam os grupos com dois analistas.', 'Isso só conta os com dois analistas.'] },
    { id: 'wk-fcc13', b: 'FCC', tipo: 'ME', s: 'per', d: 2, k: 'wk-c11', pg: '-ccxx', q: 'O número de anagramas da palavra BANANA é',
      alt: ['60.', '120.', '720.', '360.', '30.'], gab: 0, com: '6! ÷ (3! × 2!) = 720 ÷ 12 = <b>60</b>.', ex: ['', 'Isso só desconta os três A.', 'Isso ignora as repetições.', 'Isso só desconta os dois N.', 'Isso desconta demais.'] },
    { id: 'wk-fcc14', b: 'FCC', tipo: 'ME', s: 'esp', d: 3, k: 'wk-c13', pg: 'cc-xx', q: 'O número de formas de dividir 5 folhas iguais entre 3 pastas diferentes, podendo haver pasta vazia, é',
      alt: ['15.', '10.', '21.', '243.', '35.'], gab: 2, com: 'C(5 + 3 − 1, 2) = C(7, 2) = <b>21</b>.', ex: ['Isso é 5 × 3.', 'Isso é C(5, 2).', '', 'Isso é para folhas diferentes.', 'Isso é C(7, 3).'] }
  ]
});
