/* Central de Estudos — Raciocínio Lógico › Associação lógica e verdades. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'rl-associacao', revisado: '2026-12-27',
  fontes: 'Técnicas consagradas de associação lógica, verdades e mentiras, ordenação, calendário e casa dos pombos; problemas próprios',
  novo: 1,
  resumo: [
    { t: '🗂️ Tabela de associação', ini: 'o problema dá pistas para ligar pessoas a coisas. Uma tabela evita que você se perca.', h: `
      <div class="ce-pa"><div>Monte uma tabela com as pessoas e as opções</div><div>Marque <b>sim</b> nas pistas certas</div><div>A cada “sim”, marque <b>não</b> no resto da linha e da coluna</div><div>Sobrou <b>uma casa vazia</b>? Ela é “sim”</div></div>
      <div class="ce-cx ce-az"><b>Exemplo</b>Ana, Bia e Caio são médico, juiz e auditor. Ana não é juíza nem auditora. Bia não é auditora.</div>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Médico</th><th>Juiz</th><th>Auditor</th></tr></thead><tbody><tr><td><b>Ana</b></td><td><b>Sim</b></td><td>não</td><td>não</td></tr><tr><td><b>Bia</b></td><td>não</td><td><b>Sim</b></td><td>não</td></tr><tr><td><b>Caio</b></td><td>não</td><td>não</td><td><b>Sim</b></td></tr></tbody></table></div>`,
      av: ['O “sim” elimina a <b>linha</b> e a <b>coluna</b>.', 'Pista <b>negativa</b> também resolve: marque o “não”.', 'O <b>gênero</b> da palavra pode ser pista ou engano: siga o enunciado.'] },
    { t: '🤥 Verdades e mentiras', ini: 'algumas pessoas mentem, e você precisa descobrir quem.', h: `
      <div class="ce-pa"><div>Procure duas falas que se <b>contradizem</b>: uma é verdadeira, e a outra é falsa</div><div>Use o número de <b>mentirosos</b> que o problema dá</div><div>Não achou contradição? <b>Suponha</b> um caso e teste. Deu absurdo? Passe ao próximo</div></div>
      <div class="ce-cx ce-az"><b>Só um mente. Lia diz “choveu”. Rui diz “não choveu”. Téo diz “fez frio”.</b><ul><li>Lia e Rui se contradizem: o mentiroso é <b>um deles</b></li><li>Logo, Téo <b>diz a verdade</b>: fez frio</li></ul></div>`,
      av: ['Na contradição, <b>exatamente uma</b> fala é verdadeira.', 'Às vezes não se descobre <b>quem</b> mentiu, mas se responde à pergunta.', 'Falas só <b>diferentes</b> não são contradição.'] },
    { t: '📏 Ordem e filas', ini: 'desenhe a fila ou uma linha. Coloque primeiro quem tem lugar certo.', h: `
      <div class="ce-pa"><div>Comece pelas posições <b>fixas</b>: primeiro, último, meio</div><div>Junte quem está <b>colado</b>: “logo depois de”</div><div>Só então use “antes” e “depois”</div></div>
      <div class="ce-cx ce-az"><b>🧮 Total da fila = frente + trás − 1</b>8º pela frente e 12º por trás: 8 + 12 − 1 = <b>19</b> pessoas.</div>`,
      av: ['<b>Tire 1</b>: a pessoa foi contada duas vezes.', '“Antes” <b>não quer dizer</b> “logo antes”.', 'Desenhe a fila e marque qual lado é a <b>frente</b>.'] },
    { t: '📅 Calendário', ini: 'os dias da semana se repetem de 7 em 7.', h: `
      <div class="ce-cx ce-az"><b>🧮 Divida os dias por 7 e ande só o resto</b>Hoje é quarta. Daqui a 100 dias? 100 ÷ 7 dá 14 e <b>resto 2</b>. Quarta + 2 = <b>sexta</b>.</div>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Passou</th><th>O dia da semana anda</th></tr></thead><tbody><tr><td>Mês de 28 dias</td><td>0</td></tr><tr><td>Mês de 30 dias</td><td>2</td></tr><tr><td>Mês de 31 dias</td><td>3</td></tr><tr><td>Ano comum, de 365 dias</td><td>1</td></tr></tbody></table></div>`,
      av: ['Conta-se o <b>resto</b>, e não o quociente.', '<b>Resto zero</b>: é o mesmo dia da semana.', 'Ano <b>comum</b> anda 1 dia. Com 29 de fevereiro no meio, anda 2.'] },
    { t: '🕊️ Casa dos pombos', ini: 'se há mais pombos do que casas, alguma casa terá pelo menos dois.', h: `
      <p><b>Palavra-chave:</b> “<b>garantir</b>” ou “<b>ter certeza</b>”.</p>
      <div class="ce-cx ce-vm"><b>Método</b>Imagine o <b>maior azar</b> possível e <b>some 1</b>.</div>
      <div class="ce-cp"><div class="ce-az"><b>🧮 Duas meias da mesma cor, entre 3 cores</b>Uma de cada: 3 + 1 = <b>4</b></div><div class="ce-vd"><b>🧮 Uma bola vermelha, com 5 azuis e 4 verdes na urna</b>Saem todas as outras: 9 + 1 = <b>10</b></div><div class="ce-am"><b>🧮 3 pessoas do mesmo mês</b>2 em cada mês: 24 + 1 = <b>25</b></div></div>`,
      av: ['Não é sorte: é o <b>pior caso</b>.', 'Par da mesma cor <b>qualquer</b>: conta o número de <b>cores</b>.', 'Cor <b>específica</b>: conta quantas são as <b>outras</b>.'] }
  ],
  bizus: ['Um sim traz vários nãos.', 'Falas contrárias: uma é mentira.', 'Frente mais trás, menos um.', 'Dividiu por 7, ande o resto.', 'Pense no azar e some 1.'],
  jogos: [
    { id: 'xc-j1', tipo: 'liga', t: 'Léo, Mia e Nil têm gato, cão e peixe', op: ['Gato', 'Cão', 'Peixe'], itens: [
      { q: 'Léo tem o cão. Qual é o dele?', r: 1, e: 'A pista já diz.' }, { q: 'Mia não tem gato. Qual é o dela?', r: 2, e: 'O cão é de Léo, e o gato foi excluído.' }, { q: 'Sobrou para Nil', r: 0, e: 'É a única opção que restou.' }] },
    { id: 'xc-j2', tipo: 'liga', t: 'Só um mente', op: ['Pode ser o mentiroso', 'Diz a verdade'], itens: [
      { q: 'Ana: “Foi hoje”. Bia: “Não foi hoje”. E Ana?', r: 0, e: 'Ela e Bia se contradizem.' }, { q: 'Caio, que falou de outro assunto', r: 1, e: 'O mentiroso está entre Ana e Bia.' }] },
    { id: 'xc-j3', tipo: 'liga', t: 'Quantos há na fila?', op: ['9', '10'], itens: [
      { q: '4º pela frente e 6º por trás', r: 0, e: '4 + 6 − 1 = 9.' }, { q: '7º pela frente e 4º por trás', r: 1, e: '7 + 4 − 1 = 10.' }] },
    { id: 'xc-j4', tipo: 'liga', t: 'Hoje é segunda. Que dia será?', op: ['Segunda', 'Terça', 'Quarta'], itens: [
      { q: 'Daqui a 14 dias', r: 0, e: 'O resto é 0.' }, { q: 'Daqui a 15 dias', r: 1, e: 'O resto é 1.' }, { q: 'Daqui a 30 dias', r: 2, e: 'O resto é 2.' }] },
    { id: 'xc-j5', tipo: 'liga', t: 'Quantas tirar para ter certeza?', op: ['3', '6'], itens: [
      { q: 'Duas meias iguais, entre 2 cores', r: 0, e: '2 + 1 = 3.' }, { q: 'Uma bola preta, com 5 brancas na urna', r: 1, e: '5 + 1 = 6.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['tab', 'Tabela de associação'], ['ver', 'Verdades e mentiras'], ['ord', 'Ordem e filas'], ['cal', 'Calendário'], ['pom', 'Casa dos pombos']],
  tec: [],
  cards: [
    { id: 'xc-c1', f: 'Marcou “sim” na tabela: e agora?', v: '“<b>Não</b>” no resto da linha e da coluna' },
    { id: 'xc-c2', f: 'Duas falas se contradizem?', v: '<b>Uma</b> é verdadeira, e a outra é falsa' },
    { id: 'xc-c3', f: 'Verdades e mentiras sem contradição?', v: '<b>Suponha</b> um caso e teste' },
    { id: 'xc-c4', f: 'Como achar o total da fila?', v: 'Frente + trás <b>− 1</b>' },
    { id: 'xc-c5', f: 'Por onde começar a montar a ordem?', v: 'Pelas posições <b>fixas</b>' },
    { id: 'xc-c6', f: 'Dia da semana daqui a muitos dias?', v: 'Divida por 7 e ande o <b>resto</b>' },
    { id: 'xc-c7', f: 'Mês de 31 dias: quanto anda a semana?', v: '<b>3</b> dias' },
    { id: 'xc-c8', f: 'Ano comum: quanto anda a semana?', v: '<b>1</b> dia' },
    { id: 'xc-c9', f: 'Garantir duas iguais, entre N cores?', v: '<b>N + 1</b>' },
    { id: 'xc-c10', f: 'Garantir uma bola de certa cor?', v: 'Todas as <b>outras + 1</b>' },
    { id: 'xc-c11', f: 'Garantir 3 pessoas do mesmo mês?', v: '2 × 12 + 1 = <b>25</b>' },
    { id: 'xc-c12', f: 'Duas pistas ligam a mesma coisa?', v: 'Junte-as na <b>mesma linha</b>' }
  ],
  questoes: [
    { id: 'xc-ce01', b: 'Cebraspe', tipo: 'CE', s: 'cal', d: 2, k: 'xc-c6', q: 'Se hoje é sexta-feira, daqui a 50 dias será sábado.', gab: 'C', com: '50 ÷ 7 dá 7 e <b>resto 1</b>. Sexta + 1 = sábado.' },
    { id: 'xc-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ver', d: 3, k: 'xc-c2', pg: 'x', q: 'Lia diz: “O cofre está vazio.” Rui diz: “O cofre não está vazio.” Nesse caso, é possível que os dois mintam.', gab: 'E', x: ['é possível que os dois mintam', 'exatamente um dos dois mente'], com: '<b>O correto seria:</b> uma fala é a <b>negação</b> da outra.' },
    { id: 'xc-ce03', b: 'Cebraspe', tipo: 'CE', s: 'pom', d: 3, k: 'xc-c9', pg: 'k', q: 'Uma gaveta tem meias soltas de 4 cores, várias de cada cor. Para garantir duas meias da mesma cor, é preciso retirar, no mínimo, 4 meias.', gab: 'E', x: ['4 meias', '5 meias'], com: '<b>O correto seria:</b> no maior azar, as 4 primeiras têm cores diferentes. A <b>quinta</b> repete uma delas.' },
    { id: 'xc-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ord', d: 3, k: 'xc-c5', q: 'Rui é mais alto que Léo, Léo é mais alto que Ivo, e Tom é mais baixo que Ivo. Então, Tom é o mais baixo dos quatro.', gab: 'C', com: 'A ordem é <b>Rui, Léo, Ivo e Tom</b>.' },
    { id: 'xc-ce05', b: 'Cebraspe', tipo: 'CE', s: 'tab', d: 2, k: 'xc-c1', q: 'Davi, Eva e Gil têm, cada um, um carro, uma moto ou uma bicicleta, sem repetir. Davi não tem moto nem bicicleta, e Eva não tem bicicleta. Logo, a bicicleta é de Gil.', gab: 'C', com: 'Davi tem o carro, Eva tem a moto, e <b>sobra</b> a bicicleta.' },
    { id: 'xc-ce06', b: 'Cebraspe', tipo: 'CE', s: 'cal', d: 3, k: 'xc-c8', pg: 'k', q: 'Se o dia 10 de maio de um ano caiu em uma segunda-feira, e os 365 dias seguintes já se passaram, o novo dia 10 de maio cai em uma segunda-feira.', gab: 'E', x: ['cai em uma segunda-feira', 'cai em uma terça-feira'], com: '<b>O correto seria:</b> 365 ÷ 7 dá 52 e <b>resto 1</b>.' },
    { id: 'xc-ce07', b: 'Cebraspe', tipo: 'CE', s: 'ord', d: 2, k: 'xc-c4', q: 'Em uma fila, Bia é a 6ª pessoa a partir da frente e a 10ª a partir de trás. A fila tem 15 pessoas.', gab: 'C', com: '6 + 10 − 1 = <b>15</b>.' },
    { id: 'xc-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ver', d: 3, k: 'xc-c3', q: 'Dos amigos Ana, Bia e Caio, só um mente. Ana diz: “Bia mente.” Bia diz: “Caio diz a verdade.” Logo, quem mente é Ana.', gab: 'C', com: 'Se Bia ou Caio mentisse, haveria <b>dois</b> mentirosos.' },
    { id: 'xc-ce09', b: 'Cebraspe', tipo: 'CE', s: 'pom', d: 3, k: 'xc-c11', pg: 'k', q: 'Para garantir que pelo menos 3 pessoas de um grupo façam aniversário no mesmo mês, o grupo deve ter, no mínimo, 36 pessoas.', gab: 'E', x: ['36', '25'], com: '<b>O correto seria:</b> no maior azar, há 2 em cada mês: 24. A <b>próxima</b> forma o trio.' },
    { id: 'xc-fgv01', b: 'FGV', tipo: 'ME', s: 'ver', d: 3, k: 'xc-c3', pg: 'xxxx-', q: 'Um dos três quebrou o vaso, e só um deles diz a verdade. Ana: “Foi Bia.” Bia: “Não fui eu.” Caio: “Não fui eu.” Quem quebrou o vaso foi:',
      alt: ['Ana;', 'Bia;', 'nenhum dos três;', 'Ana ou Bia, sem dar para saber;', 'Caio.'], gab: 4, com: 'Teste cada culpado e conte as falas <b>verdadeiras</b>.', ex: ['Bia e Caio diriam a verdade: seriam duas falas verdadeiras.', 'Ana e Caio diriam a verdade: seriam duas falas verdadeiras.', 'O enunciado diz que foi um deles.', 'Os dois casos têm duas falas verdadeiras.', ''] },
    { id: 'xc-fgv02', b: 'FGV', tipo: 'ME', s: 'tab', d: 3, k: 'xc-c12', pg: 'xx-xx', q: 'Ana, Bia e Carla têm um gato, um cão e um peixe, um para cada. Moram nas casas azul, verde e branca. Ana mora na azul. Quem tem o cão mora na verde. Bia tem o peixe. O gato é de:',
      alt: ['Bia;', 'Carla;', 'Ana;', 'quem mora na casa branca;', 'Ana ou Carla, sem dar para saber.'], gab: 2, com: 'Bia não está na verde nem na azul: está na <b>branca</b>. Carla fica com a verde e o cão.', ex: ['Bia tem o peixe.', 'Ela mora na casa verde e tem o cão.', '', 'Lá mora Bia, que tem o peixe.', 'As pistas resolvem.'] },
    { id: 'xc-fgv03', b: 'FGV', tipo: 'ME', s: 'cal', d: 3, k: 'xc-c6', pg: '-kkkk', q: 'Hoje é quinta-feira. Um prazo de 45 dias corridos começa amanhã, que já conta como primeiro dia. O último dia do prazo cai em:',
      alt: ['domingo;', 'sábado;', 'segunda-feira;', 'quinta-feira;', 'sexta-feira.'], gab: 0, com: 'O último dia é hoje + 45. 45 ÷ 7 dá 6 e <b>resto 3</b>.', ex: ['', 'Andou 2 dias.', 'Andou 4 dias.', 'Ignorou o resto da divisão.', 'Andou 1 dia.'] },
    { id: 'xc-fgv04', b: 'FGV', tipo: 'ME', s: 'pom', d: 3, k: 'xc-c10', pg: 'kkk-k', q: 'Uma urna tem 6 bolas vermelhas, 8 azuis e 4 verdes. Sem olhar, o menor número de bolas que se deve tirar para ter certeza de obter uma vermelha é:',
      alt: ['4;', '7;', '9;', '13;', '18.'], gab: 3, com: 'No maior azar, saem todas as azuis e as verdes: 8 + 4 = <b>12</b>.', ex: ['É a regra de duas bolas da mesma cor.', 'Somou 1 às vermelhas.', 'Considerou só as azuis.', '', 'É o total da urna.'] },
    { id: 'xc-fgv05', b: 'FGV', tipo: 'ME', s: 'ord', d: 3, k: 'xc-c5', pg: 'xxx-x', q: 'Cinco pessoas estão em fila. Davi é o primeiro, e Eva é a última. Caio está logo atrás de Bia. Ana está em uma das outras posições, à frente de Bia. A terceira pessoa da fila é:',
      alt: ['Davi;', 'Ana;', 'Caio;', 'Bia;', 'Eva.'], gab: 3, com: 'A ordem é <b>Davi, Ana, Bia, Caio e Eva</b>.', ex: ['Ele é o primeiro.', 'Ela é a segunda.', 'Ele é o quarto.', '', 'Ela é a quinta.'] },
    { id: 'xc-fgv06', b: 'FGV', tipo: 'ME', s: 'ver', d: 3, k: 'xc-c2', pg: 'x-xxx', q: 'Sobre o mesmo dia, três amigos disseram: Lia, “hoje é terça”; Rui, “ontem foi segunda”; Téo, “amanhã é quinta”. Só um deles mentiu. O mentiroso e o dia são:',
      alt: ['Lia, e hoje é quarta;', 'Téo, e hoje é terça;', 'Rui, e hoje é terça;', 'Téo, e hoje é quarta;', 'Lia, e hoje é segunda.'], gab: 1, com: 'Lia e Rui dizem <b>a mesma coisa</b>. Se um mentisse, o outro também mentiria.', ex: ['Rui também teria mentido.', '', 'Se hoje é terça, Rui disse a verdade.', 'Se fosse quarta, Téo teria dito a verdade.', 'Os três teriam mentido.'] },
    { id: 'xc-fgv07', b: 'FGV', tipo: 'ME', s: 'cal', d: 3, k: 'xc-c7', pg: 'xxxx-', q: 'O dia 1º de março de um ano caiu em um domingo. O dia 1º de abril do mesmo ano cairá em:',
      alt: ['segunda-feira;', 'terça-feira;', 'domingo;', 'quinta-feira;', 'quarta-feira.'], gab: 4, com: 'Março tem 31 dias, e 31 ÷ 7 dá <b>resto 3</b>.', ex: ['Andou só 1 dia.', 'Andou 2 dias, como em um mês de 30.', 'Considerou um mês de 28 dias.', 'Andou 4 dias.', ''] },
    { id: 'xc-fcc01', b: 'FCC', tipo: 'ME', s: 'tab', d: 3, k: 'xc-c12', pg: 'xx-xx', q: 'Lia, Rui e Téo foram a Recife, Natal e Belém, um a cada cidade. Um foi de ônibus, outro de carro e outro de avião. Rui foi de carro. Quem foi a Natal usou avião. Téo foi a Recife. Então, Lia foi a',
      alt: ['Belém, de ônibus.', 'Natal, de ônibus.', 'Natal, de avião.', 'Recife, de avião.', 'Belém, de avião.'], gab: 2, com: 'Rui não foi a Natal nem a Recife: foi a <b>Belém</b>.', ex: ['Quem foi a Belém foi Rui.', 'Quem foi a Natal usou avião.', '', 'Quem foi a Recife foi Téo.', 'Quem foi a Belém foi Rui, de carro.'] },
    { id: 'xc-fcc02', b: 'FCC', tipo: 'ME', s: 'ver', d: 3, k: 'xc-c3', pg: '-xxxx', q: 'Cada pessoa sempre diz a verdade ou sempre mente. Ana diz: “Bia mente.” Bia diz: “Caio mente.” Caio diz: “Ana e Bia mentem.” Quem diz a verdade é',
      alt: ['apenas Bia.', 'apenas Ana.', 'apenas Caio.', 'Ana e Caio.', 'ninguém.'], gab: 0, com: 'Suponha cada caso e veja qual <b>não dá absurdo</b>.', ex: ['', 'Bia mentiria, e Caio diria a verdade ao chamar Ana de mentirosa.', 'Ana mentiria, e então Bia diria a verdade.', 'Caio diz que Ana mente.', 'Se todos mentissem, a fala de Ana seria verdadeira.'] },
    { id: 'xc-fcc03', b: 'FCC', tipo: 'ME', s: 'ord', d: 2, k: 'xc-c4', pg: 'kk-kk', q: 'Em uma corrida, Leo chegou em 9º lugar e foi o 14º se contarmos do último para o primeiro. O número de corredores é',
      alt: ['20.', '21.', '22.', '23.', '24.'], gab: 2, com: '9 + 14 − 1 = <b>22</b>. Leo foi contado duas vezes.', ex: ['Tirou 3 da soma.', 'Tirou 2 da soma.', '', 'Esqueceu de tirar 1.', 'Somou 1, em vez de tirar.'] },
    { id: 'xc-fcc04', b: 'FCC', tipo: 'ME', s: 'cal', d: 2, k: 'xc-c6', pg: 'kkk-k', q: 'Se hoje é segunda-feira, daqui a 80 dias será',
      alt: ['segunda-feira.', 'terça-feira.', 'quarta-feira.', 'quinta-feira.', 'sexta-feira.'], gab: 3, com: '80 ÷ 7 dá 11 e <b>resto 3</b>.', ex: ['O resto não é zero.', 'Andou só 1 dia.', 'Andou 2 dias.', '', 'Andou 4 dias.'] },
    { id: 'xc-fcc05', b: 'FCC', tipo: 'ME', s: 'pom', d: 2, k: 'xc-c9', pg: 'kk-kk', q: 'Uma caixa tem luvas soltas, todas do mesmo modelo, em 6 cores, várias de cada cor. O menor número de luvas a retirar, sem olhar, para garantir duas da mesma cor é',
      alt: ['2.', '6.', '7.', '12.', '13.'], gab: 2, com: 'No maior azar, saem 6 cores diferentes. A <b>sétima</b> repete.', ex: ['Só com sorte.', 'Podem sair todas de cores diferentes.', '', 'Pegou duas de cada cor.', 'É a conta para garantir três da mesma cor.'] },
    { id: 'xc-fcc06', b: 'FCC', tipo: 'ME', s: 'tab', d: 1, k: 'xc-c1', pg: 'x-xxx', q: 'Ao marcar “sim” para uma pessoa e uma profissão, em um problema sem repetição, deve-se',
      alt: ['marcar “sim” no resto da linha.', 'marcar “não” no resto da linha e da coluna.', 'apagar a linha inteira.', 'marcar “não” só na linha.', 'recomeçar a tabela.'], gab: 1, com: 'Isso revela, aos poucos, as casas que <b>sobram</b>.', ex: ['Cada pessoa tem uma só profissão.', '', 'A linha guarda informação útil.', 'A coluna também se resolve, pois a profissão não se repete.', 'A tabela continua valendo.'] },
    { id: 'xc-fcc07', b: 'FCC', tipo: 'ME', s: 'pom', d: 3, k: 'xc-c11', pg: 'kkk-k', q: 'O menor número de pessoas para garantir que duas delas tenham nascido no mesmo dia da semana é',
      alt: ['2.', '6.', '7.', '8.', '14.'], gab: 3, com: 'No maior azar, há uma para cada um dos <b>7 dias</b>.', ex: ['Só com sorte.', 'Ainda sobram dias.', 'Cada uma pode ter nascido em um dia diferente.', '', 'Contou duas em cada dia.'] },
    { id: 'xc-fcc08', b: 'FCC', tipo: 'ME', s: 'ord', d: 3, k: 'xc-c5', pg: 'xxxx-', q: 'Quatro pastas estão empilhadas. A azul está acima da verde. A preta está no topo. A branca está logo abaixo da azul. De cima para baixo, a última é a',
      alt: ['preta.', 'azul.', 'branca.', 'azul ou a branca, sem dar para saber.', 'verde.'], gab: 4, com: 'A ordem é <b>preta, azul, branca e verde</b>.', ex: ['Ela está no topo.', 'Ela está acima da verde e da branca.', 'Ela está colada à azul, e a verde fica abaixo.', 'As pistas definem a ordem.', ''] },
    { id: 'xc-ce10', b: 'Cebraspe', tipo: 'CE', s: 'cal', d: 1, k: 'xc-c7', q: 'Se o dia 1º de outubro caiu em uma quarta-feira, o dia 1º de novembro do mesmo ano cai em um sábado.', gab: 'C', com: 'Outubro tem 31 dias: a semana anda <b>3</b>.' },
    { id: 'xc-ce11', b: 'Cebraspe', tipo: 'CE', s: 'pom', d: 2, k: 'xc-c10', pg: 'c', q: 'Uma urna tem 5 bolas pretas e 9 brancas. Para garantir uma bola preta, é preciso tirar, no mínimo, 6 bolas.', gab: 'E', x: ['6', '10'], com: '<b>O correto seria:</b> as 9 brancas podem sair <b>antes</b>.' },
    { id: 'xc-ce12', b: 'Cebraspe', tipo: 'CE', s: 'tab', d: 2, k: 'xc-c12', q: 'Se quem é médico mora em Natal, e Rui mora em Natal, em um problema com uma pessoa por cidade, então Rui é o médico.', gab: 'C', com: 'As duas pistas falam da <b>mesma pessoa</b>.' },
    { id: 'xc-fgv08', b: 'FGV', tipo: 'ME', s: 'tab', d: 2, k: 'xc-c1', pg: 'ccx-x', q: 'Ana, Bia e Caio são, sem repetição, juiz ou juíza, perito ou perita e fiscal. Ana não é perita nem fiscal. Bia não é fiscal. Logo, Caio é:',
      alt: ['juiz;', 'perito;', 'juiz ou perito;', 'fiscal;', 'não é possível saber.'], gab: 3, com: 'Ana é juíza, Bia é perita, e sobra <b>fiscal</b>.', ex: ['Essa função é de Ana.', 'Essa função é de Bia.', 'As duas já têm dona.', '', 'As pistas bastam.'] },
    { id: 'xc-fgv09', b: 'FGV', tipo: 'ME', s: 'ord', d: 1, k: 'xc-c4', pg: '-ccxx', q: 'Em uma fila de banco, há 7 pessoas à frente de Lia e 12 atrás dela. O número de pessoas na fila é:',
      alt: ['20;', '18;', '19;', '21;', '12.'], gab: 0, com: '7 + 12 <b>+ Lia</b> = 20.', ex: ['', 'Aqui não se tira 1.', 'Falta contar Lia.', 'Lia foi contada duas vezes.', 'Isso é só quem está atrás.'] },
    { id: 'xc-fgv10', b: 'FGV', tipo: 'ME', s: 'cal', d: 2, k: 'xc-c8', pg: 'ccxx-', q: 'O dia 7 de setembro de 2025 caiu em um domingo. Entre essa data e 7 de setembro de 2026, passaram-se 365 dias. Em 2026, o dia 7 de setembro caiu em:',
      alt: ['um domingo;', 'uma terça-feira;', 'uma quarta-feira;', 'um sábado;', 'uma segunda-feira.'], gab: 4, com: '365 = 52 semanas <b>+ 1 dia</b>.', ex: ['Sobra um dia.', 'Seriam 2 dias, com 366.', 'Anda só um dia.', 'A semana anda para a frente.', ''] },
    { id: 'xc-fgv11', b: 'FGV', tipo: 'ME', s: 'pom', d: 1, k: 'xc-c9', pg: 'cc-xx', q: 'Os candidatos de um concurso escolhem um entre 8 cargos. O menor número de candidatos que garante dois com o mesmo cargo é:',
      alt: ['8;', '16;', '9;', '10;', '2.'], gab: 2, com: 'Oito podem escolher cargos diferentes; o <b>nono repete</b>.', ex: ['Eles podem ser todos diferentes.', 'Basta menos.', '', 'Basta um a menos.', 'Dois podem escolher cargos diferentes.'] },
    { id: 'xc-fgv12', b: 'FGV', tipo: 'ME', s: 'pom', d: 2, k: 'xc-c11', pg: 'c-cxx', q: 'O menor número de pessoas que garante que ao menos 4 delas tenham nascido no mesmo mês é:',
      alt: ['48;', '37;', '36;', '49;', '13.'], gab: 1, com: '3 em cada mês são 36; <b>mais uma</b> dá 37.', ex: ['Basta menos.', '', 'Pode haver 3 em cada mês.', 'Isso garante 5.', 'Isso garante 2.'] },
    { id: 'xc-fcc09', b: 'FCC', tipo: 'ME', s: 'ver', d: 1, k: 'xc-c2', pg: 'xxx-x', q: 'Ana diz: “O portão está aberto.” Bia diz: “O portão não está aberto.” Sobre as falas, é correto afirmar que',
      alt: ['as duas são verdadeiras.', 'as duas são falsas.', 'a de Ana é verdadeira.', 'uma é verdadeira, e a outra é falsa.', 'a de Bia é verdadeira.'], gab: 3, com: 'Uma <b>nega</b> a outra.', ex: ['Elas se contradizem.', 'Uma delas tem de estar certa.', 'Não se sabe qual é.', '', 'Não se sabe qual é.'] },
    { id: 'xc-fcc10', b: 'FCC', tipo: 'ME', s: 'cal', d: 1, k: 'xc-c7', pg: 'ccxx-', q: 'Se 1º de julho é uma sexta-feira, 1º de agosto do mesmo ano é',
      alt: ['sexta-feira.', 'domingo.', 'terça-feira.', 'sábado.', 'segunda-feira.'], gab: 4, com: 'Julho tem 31 dias: sexta <b>+ 3</b>.', ex: ['Só 28 dias manteriam o dia.', 'Isso seria com 30 dias.', 'A semana anda só 3 dias.', 'Isso seria com 29 dias.', ''] },
    { id: 'xc-fcc11', b: 'FCC', tipo: 'ME', s: 'cal', d: 1, k: 'xc-c8', pg: '-ccxx', q: 'Uma data caiu em uma quinta-feira. Após 365 dias, ela cairá em',
      alt: ['sexta-feira.', 'quarta-feira.', 'quinta-feira.', 'sábado.', 'domingo.'], gab: 0, com: 'O ano comum anda <b>1</b> dia na semana.', ex: ['', 'A semana anda para a frente.', 'Sobra 1 dia nas 52 semanas.', 'Isso seria com 366 dias.', 'Anda só 1 dia.'] },
    { id: 'xc-fcc12', b: 'FCC', tipo: 'ME', s: 'pom', d: 2, k: 'xc-c10', pg: 'cc-xx', q: 'Uma gaveta tem 7 canetas azuis, 5 pretas e 3 verdes. O menor número de canetas a retirar, sem olhar, para garantir uma verde é',
      alt: ['4.', '12.', '13.', '15.', '3.'], gab: 2, com: 'As 12 que não são verdes podem sair <b>antes</b>.', ex: ['Isso garante duas de uma cor.', 'Podem ser todas azuis e pretas.', '', 'Basta menos.', 'Podem ser todas de outra cor.'] }
  ]
});
