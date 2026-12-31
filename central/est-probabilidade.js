/* Central de Estudos — Estatística › Probabilidade. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'est-probabilidade', revisado: '2026-12-26',
  fontes: 'Definições e teoremas consagrados da probabilidade; situações e contas próprias, conferidas por cálculo',
  novo: 1,
  resumo: [
    { t: '🎲 Conceito e complementar', ini: 'é a parte que interessa dividida pelo total. Num dado, há 1 chance em 6 de sair o número 4.', h: `
      <div class="ce-cx ce-az"><b>P(A) = casos favoráveis ÷ casos possíveis</b>Vale se todos têm a <b>mesma chance</b>. O resultado fica entre <b>0</b> (impossível) e <b>1</b> (certo).</div>
      <div class="ce-cx ce-vd"><b>Complementar</b>P(não A) = <b>1 − P(A)</b></div>
      <div class="ce-cx ce-az"><b>🧮 Exemplo</b>5 bolas azuis e 15 verdes. P(azul) = 5 ÷ 20 = <b>25%</b>. P(não azul) = <b>75%</b>.</div>`,
      av: ['Divida pelo <b>total</b>, e não pelas outras: 5 ÷ 20, e não 5 ÷ 15.', 'Deu maior que <b>1</b>? A conta está errada.', 'Favoráveis ÷ possíveis exige <b>mesma chance</b> para todos.'] },
    { t: '➕ União: A ou B', ini: 'para contar quem faz inglês ou espanhol, você soma os dois grupos e tira quem foi contado duas vezes.', h: `
      <div class="ce-cx ce-az"><b>P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</b>Tira-se a parte comum porque ela foi contada <b>duas vezes</b>.</div>
      <div class="ce-cx ce-az"><b>🧮 Exemplo</b>P(A) = 0,5, P(B) = 0,4 e P(A ∩ B) = 0,2. União: 0,5 + 0,4 − 0,2 = <b>0,7</b>.</div>`,
      av: ['Só <b>soma direto</b> se forem mutuamente exclusivos.', '<b>Mutuamente exclusivos</b> não podem ocorrer juntos: P(A ∩ B) = 0.', 'O “ou” inclui o caso em que ocorrem os <b>dois</b>.'] },
    { t: '🔍 Condicional: A, sabendo que B', ini: 'quando você já sabe algo, o total diminui. Se a pessoa sorteada é mulher, você só olha para o grupo das mulheres.', h: `
      <div class="ce-cx ce-az"><b>P(A | B) = P(A ∩ B) ÷ P(B)</b>O que vem <b>depois da barra</b> já aconteceu e vira o <b>novo total</b>.</div>
      <div class="ce-cx ce-az"><b>🧮 Exemplo</b>Das 25 mulheres do setor, 10 são auditoras. P(auditora | mulher) = 10 ÷ 25 = <b>40%</b>.</div>
      <div class="ce-cx ce-am"><b>🧮 Sem reposição</b>O segundo sorteio tem um elemento a menos. Duas azuis em 5 azuis e 3 verdes: 5/8 × 4/7 = <b>5/14</b>.</div>`,
      av: ['O divisor é o que <b>já aconteceu</b>.', 'P(A | B) <b>não é</b> P(B | A).', 'Sem reposição, muda o <b>total</b> e pode mudar o favorável.'] },
    { t: '🤝 Independência', ini: 'dois eventos são independentes quando um não interfere no outro. A moeda não sabe o que saiu no dado.', h: `
      <div class="ce-cx ce-az"><b>Independentes: P(A ∩ B) = P(A) × P(B)</b>Saber de B não muda a chance de A.</div>
      <div class="ce-cx ce-vd"><b>🧮 Pelo menos um = 1 − nenhum</b>Dois fiscais, separados, acham um erro com 0,8 e 0,5 de chance. Nenhum acha: 0,2 × 0,5 = 0,1. Pelo menos um acha: <b>0,9</b>.</div>`,
      av: ['Exclusivos com probabilidade maior que zero <b>nunca</b> são independentes.', 'Não <b>some</b> 0,8 + 0,5: passaria de 1.', 'Só <b>multiplique direto</b> se houver independência.'] },
    { t: '🌳 Probabilidade total e Bayes', ini: 'primeiro você soma todos os caminhos que levam ao resultado. Depois, vê que parte dessa soma veio do caminho que interessa.', h: `
      <div class="ce-cx ce-az"><b>🧮 Exemplo</b>A máquina A faz 60% das peças, com 5% de defeito. A máquina B faz 40%, com 10%.</div>
      <div class="ce-cp"><div><b>Caminho A</b>0,6 × 0,05 = 0,03</div><div><b>Caminho B</b>0,4 × 0,10 = 0,04</div><div class="ce-am"><b>Total com defeito</b>0,03 + 0,04 = <b>7%</b></div></div>
      <div class="ce-cx ce-vd"><b>Bayes: a peça tem defeito; qual a chance de ser da B?</b><b>Caminho pedido ÷ total</b> = 0,04 ÷ 0,07 ≈ <b>57,1%</b>.</div>`,
      av: ['<b>Dentro</b> do caminho, multiplica. <b>Entre</b> caminhos, soma.', 'Bayes parte do que <b>já se viu</b> e volta para a causa.', 'A resposta não é 10%: essa é a chance de defeito <b>sabendo</b> que é da B.'] }
  ],
  bizus: ['O que falta para 1 é o “não”.', 'OU soma, mas desconta o repetido.', 'Depois da barra está o novo total.', '“Pelo menos um”? Calcule “nenhum” e tire de 1.', 'Bayes: um caminho sobre todos os caminhos.'],
  jogos: [
    { id: 'pb-j1', tipo: 'liga', t: '2 bolas azuis e 8 verdes. Qual a chance?', op: ['20%', '80%'], itens: [
      { q: 'Sair azul', r: 0, e: '2 ÷ 10.' }, { q: 'Não sair azul', r: 1, e: '100% − 20%.' }] },
    { id: 'pb-j2', tipo: 'liga', t: 'Quanto vale P(A ou B)?', op: ['0,7', '0,9'], itens: [
      { q: 'P(A) = 0,5; P(B) = 0,4; os dois = 0,2', r: 0, e: '0,5 + 0,4 − 0,2.' }, { q: 'P(A) = 0,5; P(B) = 0,4; exclusivos', r: 1, e: 'Sem repetição, só soma.' }] },
    { id: 'pb-j3', tipo: 'liga', t: '20 homens (5 altos) e 30 mulheres (9 altas). Qual a chance?', op: ['25%', '30%', '28%'], itens: [
      { q: 'Ser alto, sabendo que é homem', r: 0, e: '5 ÷ 20.' }, { q: 'Ser alta, sabendo que é mulher', r: 1, e: '9 ÷ 30.' }, { q: 'Ser alguém alto', r: 2, e: '14 ÷ 50.' }] },
    { id: 'pb-j4', tipo: 'separa', t: 'Independentes ou exclusivos?', op: ['Independentes', 'Exclusivos'], itens: [
      { q: 'Cara na moeda e 6 no dado', r: 0, e: 'Um não interfere no outro.' }, { q: 'Par e ímpar no mesmo dado', r: 1, e: 'Não ocorrem juntos.' }, { q: 'P(A e B) = P(A) × P(B)', r: 0, e: 'É a definição.' }] },
    { id: 'pb-j5', tipo: 'liga', t: 'Caminho A: 0,02. Caminho B: 0,08. Quanto é?', op: ['10%', '80%', '20%'], itens: [
      { q: 'Probabilidade total', r: 0, e: '0,02 + 0,08.' }, { q: 'Ser B, sabendo que ocorreu', r: 1, e: '0,08 ÷ 0,10.' }, { q: 'Ser A, sabendo que ocorreu', r: 2, e: '0,02 ÷ 0,10.' }] }
  ],
  lei: [],
  subs: [['base', 'Conceito e união'], ['cond', 'Condicional'], ['ind', 'Independência'], ['bayes', 'Probabilidade total e Bayes']],
  tec: [],
  cards: [
    { id: 'pb-c1', f: 'Fórmula básica da probabilidade?', v: '<b>Favoráveis ÷ possíveis</b>' },
    { id: 'pb-c2', f: 'P(não A)?', v: '<b>1 − P(A)</b>' },
    { id: 'pb-c3', f: 'P(A ∪ B)?', v: 'P(A) + P(B) <b>− P(A ∩ B)</b>' },
    { id: 'pb-c4', f: 'Mutuamente exclusivos: P(A ∩ B)?', v: '<b>Zero</b>' },
    { id: 'pb-c5', f: 'P(A | B)?', v: '<b>P(A ∩ B) ÷ P(B)</b>' },
    { id: 'pb-c6', f: 'Independentes: P(A ∩ B)?', v: '<b>P(A) × P(B)</b>' },
    { id: 'pb-c7', f: 'Como calcular “pelo menos um”?', v: '<b>1 − nenhum</b>' },
    { id: 'pb-c8', f: 'Probabilidade total?', v: '<b>Soma</b> de todos os caminhos.' },
    { id: 'pb-c9', f: 'Bayes em uma frase?', v: '<b>Caminho pedido ÷ total</b>' },
    { id: 'pb-c10', f: 'Exclusivos (P &gt; 0) podem ser independentes?', v: '<b>Não</b>.' }
  ],
  questoes: [
    { id: 'pb-ce01', b: 'Cebraspe', tipo: 'CE', s: 'base', d: 1, k: 'pb-c2', q: 'Se a probabilidade de um processo ser deferido é igual a 0,35, então a probabilidade de ele não ser deferido é igual a 0,65.', gab: 'C', com: 'São eventos complementares: 1 − 0,35 = <b>0,65</b>.' },
    { id: 'pb-ce02', b: 'Cebraspe', tipo: 'CE', s: 'base', d: 2, k: 'pb-c3', pg: 'k', q: 'Se P(A) = 0,5, P(B) = 0,4 e P(A ∩ B) = 0,2, então P(A ∪ B) é igual a 0,9.', gab: 'E', x: ['é igual a 0,9', 'é igual a 0,7'], com: '<b>O correto seria:</b> 0,5 + 0,4 − 0,2 = <b>0,7</b>. Faltou descontar a interseção, que foi contada duas vezes.' },
    { id: 'pb-ce03', b: 'Cebraspe', tipo: 'CE', s: 'ind', d: 2, k: 'pb-c6', q: 'Se P(A) = 0,5, P(B) = 0,4 e P(A ∩ B) = 0,2, então os eventos A e B são independentes.', gab: 'C', com: '0,5 × 0,4 = 0,2, que é igual a P(A ∩ B). É a <b>condição de independência</b>.' },
    { id: 'pb-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ind', d: 3, k: 'pb-c10', pg: 'c', q: 'Se dois eventos de probabilidades positivas são mutuamente exclusivos, então eles são independentes.', gab: 'E', x: ['são independentes', 'não são independentes'], com: '<b>O correto seria:</b> eles <b>não são independentes</b>. Se um ocorre, a probabilidade do outro cai para zero: um interfere no outro.' },
    { id: 'pb-ce05', b: 'Cebraspe', tipo: 'CE', s: 'cond', d: 2, k: 'pb-c5', q: 'Se P(A ∩ B) = 0,12 e P(B) = 0,3, então P(A | B) = 0,4.', gab: 'C', com: 'P(A | B) = P(A ∩ B) ÷ P(B) = 0,12 ÷ 0,3 = <b>0,4</b>.' },
    { id: 'pb-ce06', b: 'Cebraspe', tipo: 'CE', s: 'ind', d: 2, k: 'pb-c7', pg: 'k', q: 'Dois fiscais analisam, de forma independente, o mesmo processo. Um deles detecta certo erro com probabilidade 0,8, e o outro, com probabilidade 0,5. A probabilidade de pelo menos um deles detectar o erro é de 0,4.', gab: 'E', x: ['é de 0,4', 'é de 0,9'], com: '<b>O correto seria:</b> 1 − nenhum = 1 − 0,2 × 0,5 = <b>0,9</b>. O valor 0,4 é a probabilidade de os dois detectarem.' },
    { id: 'pb-ce07', b: 'Cebraspe', tipo: 'CE', s: 'cond', d: 3, k: 'pb-c5', pg: 'i', q: 'Se os eventos A e B têm probabilidades diferentes e P(A ∩ B) é positiva, então as probabilidades P(A | B) e P(B | A) são iguais.', gab: 'E', x: ['são iguais', 'são diferentes'], com: '<b>O correto seria:</b> são <b>diferentes</b>. O numerador é o mesmo, mas uma divide por P(B) e a outra, por P(A).' },
    { id: 'pb-ce08', b: 'Cebraspe', tipo: 'CE', s: 'bayes', d: 3, k: 'pb-c8', q: 'Das declarações recebidas por um órgão, 60% são de pessoas físicas, das quais 5% têm erro, e 40% são de pessoas jurídicas, das quais 10% têm erro. A probabilidade de uma declaração sorteada ao acaso ter erro é de 7%.', gab: 'C', com: 'Some os caminhos: 0,6 × 0,05 + 0,4 × 0,10 = 0,03 + 0,04 = <b>7%</b>.' },
    { id: 'pb-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cond', d: 2, k: 'pb-c5', q: 'De uma urna com 5 bolas azuis e 3 verdes, retiram-se duas bolas ao acaso, sem reposição. A probabilidade de ambas serem azuis é 5/14.', gab: 'C', com: 'Na segunda retirada, há uma bola azul a menos: 5/8 × 4/7 = 20/56 = <b>5/14</b>.' },
    { id: 'pb-fgv01', b: 'FGV', tipo: 'ME', s: 'base', d: 2, k: 'pb-c3', pg: 'kk-kk', q: 'Lança-se um dado honesto de seis faces. A probabilidade de sair um número par ou maior que 4 é:',
      alt: ['5/6;', '1/2;', '2/3;', '1/3;', '1/6.'], gab: 2, com: 'Servem 2, 4, 5 e 6. São 4 casos em 6: <b>2/3</b>. O 6 é par e maior que 4, mas conta uma vez só.', ex: ['Conta o 6 duas vezes: 3/6 + 2/6.', 'É só a probabilidade de sair par.', '', 'É só a probabilidade de sair maior que 4.', 'É a probabilidade de sair par e maior que 4.'] },
    { id: 'pb-fgv02', b: 'FGV', tipo: 'ME', s: 'cond', d: 2, k: 'pb-c5', pg: 'k-kkk', q: 'Um setor tem 40 servidores: 25 mulheres, das quais 10 são auditoras, e 15 homens, dos quais 8 são auditores. Sorteou-se uma pessoa, e ela é mulher. A probabilidade de ela ser auditora é:',
      alt: ['25,0%;', '40,0%;', '45,0%;', '55,6%;', '62,5%.'], gab: 1, com: 'O novo total é o das <b>mulheres</b>: 10 ÷ 25 = <b>40%</b>.', ex: ['Divide pelo total de servidores, e não pelas mulheres.', '', 'É a probabilidade de qualquer sorteado ser da auditoria.', 'Inverte a condição: é a chance de ser mulher, sabendo que é da auditoria.', 'É a probabilidade de sair uma mulher.'] },
    { id: 'pb-fgv03', b: 'FGV', tipo: 'ME', s: 'ind', d: 3, k: 'pb-c7', pg: 'kk-kk', q: 'Um candidato acerta cada questão com probabilidade 0,2, de forma independente. Em 3 questões, a probabilidade de ele acertar pelo menos uma é:',
      alt: ['0,8%;', '38,4%;', '48,8%;', '51,2%;', '60,0%.'], gab: 2, com: 'Nenhum acerto: 0,8³ = 0,512. Pelo menos um: 1 − 0,512 = <b>48,8%</b>.', ex: ['É a probabilidade de acertar as três.', 'É a probabilidade de acertar exatamente uma.', '', 'É a probabilidade de não acertar nenhuma.', 'Soma 0,2 três vezes.'] },
    { id: 'pb-fgv04', b: 'FGV', tipo: 'ME', s: 'bayes', d: 3, k: 'pb-c9', pg: 'kkk-k', q: 'A máquina A produz 70% das peças de uma fábrica, com 2% de defeituosas. A máquina B produz 30%, com 4% de defeituosas. Uma peça sorteada é defeituosa. A probabilidade de ela ter vindo da máquina B é de, aproximadamente:',
      alt: ['1,2%;', '4,0%;', '30,0%;', '46,2%;', '53,8%.'], gab: 3, com: 'Caminho A: 0,014. Caminho B: 0,012. Total: 0,026. Bayes: 0,012 ÷ 0,026 ≈ <b>46,2%</b>.', ex: ['É só o caminho B, sem dividir pelo total.', 'É a taxa de defeito da máquina B.', 'Ignora que a peça é defeituosa.', '', 'É a probabilidade de ter vindo da máquina A.'] },
    { id: 'pb-fgv05', b: 'FGV', tipo: 'ME', s: 'base', d: 2, k: 'pb-c3', pg: 'kk-kk', q: 'Em um grupo de 100 pessoas, 50 falam inglês, 30 falam espanhol e 15 falam as duas línguas. Sorteada uma pessoa, a probabilidade de ela não falar nenhuma das duas é:',
      alt: ['15%;', '20%;', '35%;', '65%;', '80%.'], gab: 2, com: 'Falam alguma: 50 + 30 − 15 = 65. Nenhuma: 100 − 65 = 35, ou seja, <b>35%</b>.', ex: ['É a probabilidade de falar as duas.', 'Esquece de descontar quem fala as duas.', '', 'É a probabilidade de falar pelo menos uma.', 'Soma os dois grupos e conta 15 pessoas duas vezes.'] },
    { id: 'pb-fgv06', b: 'FGV', tipo: 'ME', s: 'cond', d: 2, k: 'pb-c5', pg: '-kkkk', q: 'Em um grupo com 6 homens e 4 mulheres, duas pessoas serão sorteadas, sem reposição. A probabilidade de serem sorteadas duas mulheres é:',
      alt: ['2/15;', '2/5;', '1/3;', '4/25;', '3/25.'], gab: 0, com: 'Primeira: 4/10. Segunda, com uma mulher a menos: 3/9. Produto: 12/90 = <b>2/15</b>.', ex: ['', 'É a probabilidade só do primeiro sorteio.', 'É a probabilidade só do segundo sorteio.', 'Repete 4/10, como se houvesse reposição.', 'Tira uma mulher, mas esquece de reduzir o total.'] },
    { id: 'pb-fgv07', b: 'FGV', tipo: 'ME', s: 'ind', d: 2, k: 'pb-c6', pg: 'kkk-k', q: 'Os eventos A e B são independentes, com P(A) = 0,6 e P(B) = 0,5. O valor de P(A ∪ B) é:',
      alt: ['0,1;', '0,2;', '0,3;', '0,8;', '1,1.'], gab: 3, com: 'Interseção: 0,6 × 0,5 = 0,3. União: 0,6 + 0,5 − 0,3 = <b>0,8</b>.', ex: ['Subtrai uma probabilidade da outra.', 'É a probabilidade de não ocorrer nenhum dos dois.', 'É a probabilidade da interseção.', '', 'Só soma, e probabilidade nunca passa de 1.'] },
    { id: 'pb-fcc01', b: 'FCC', tipo: 'ME', s: 'base', d: 2, k: 'pb-c1', pg: 'kkkk-', q: 'Uma urna tem 5 bolas brancas, 7 pretas e 8 vermelhas. Retirada uma bola ao acaso, a probabilidade de ela não ser vermelha é',
      alt: ['12%.', '25%.', '35%.', '40%.', '60%.'], gab: 4, com: 'São 20 bolas, e 12 não são vermelhas: 12 ÷ 20 = <b>60%</b>.', ex: ['Lê o número de bolas como porcentagem.', 'É a probabilidade de sair branca.', 'É a probabilidade de sair preta.', 'É a probabilidade de sair vermelha.', ''] },
    { id: 'pb-fcc02', b: 'FCC', tipo: 'ME', s: 'ind', d: 2, k: 'pb-c6', pg: 'kkk-k', q: 'Lançam-se uma moeda e um dado, ambos honestos. A probabilidade de sair cara na moeda e 6 no dado é',
      alt: ['1/8.', '2/3.', '7/12.', '1/12.', '1/6.'], gab: 3, com: 'São independentes: 1/2 × 1/6 = <b>1/12</b>.', ex: ['Soma os denominadores, em vez de multiplicar.', 'Soma as probabilidades, em vez de multiplicar.', 'É a probabilidade de sair cara ou 6.', '', 'É a probabilidade só do dado.'] },
    { id: 'pb-fcc03', b: 'FCC', tipo: 'ME', s: 'bayes', d: 3, k: 'pb-c9', pg: 'kkkk-', q: 'Sabe-se que P(A) = 0,4, P(B) = 0,25 e P(B | A) = 0,5. O valor de P(A | B) é',
      alt: ['0,1.', '0,2.', '0,4.', '0,5.', '0,8.'], gab: 4, com: 'Interseção: 0,4 × 0,5 = 0,2. Depois: 0,2 ÷ 0,25 = <b>0,8</b>.', ex: ['Multiplica P(A) por P(B).', 'É a probabilidade da interseção.', 'É a própria P(A): só valeria se fossem independentes.', 'É P(B | A): a condição está invertida.', ''] },
    { id: 'pb-fcc04', b: 'FCC', tipo: 'ME', s: 'bayes', d: 2, k: 'pb-c8', pg: 'kk-kk', q: 'Um órgão recebe 80% das entregas do fornecedor X, com 10% de atrasos, e 20% do fornecedor Y, com 30% de atrasos. A probabilidade de uma entrega qualquer atrasar é',
      alt: ['6%.', '8%.', '14%.', '20%.', '40%.'], gab: 2, com: 'Some os caminhos: 0,8 × 0,10 + 0,2 × 0,30 = 0,08 + 0,06 = <b>14%</b>.', ex: ['É só o caminho do fornecedor Y.', 'É só o caminho do fornecedor X.', '', 'É a média simples das taxas, sem os pesos.', 'Soma as duas taxas de atraso.'] },
    { id: 'pb-fcc05', b: 'FCC', tipo: 'ME', s: 'ind', d: 3, k: 'pb-c7', pg: 'kkkk-', q: 'Três alarmes funcionam de forma independente e falham com probabilidades de 10%, 20% e 30%. A probabilidade de pelo menos um deles funcionar é',
      alt: ['0,6%.', '40,0%.', '50,4%.', '60,0%.', '99,4%.'], gab: 4, com: 'Todos falham: 0,1 × 0,2 × 0,3 = 0,006. Pelo menos um funciona: 1 − 0,006 = <b>99,4%</b>.', ex: ['É a probabilidade de todos falharem.', 'Tira de 100% a soma das falhas.', 'É a probabilidade de os três funcionarem.', 'É a soma das probabilidades de falha.', ''] },
    { id: 'pb-fcc06', b: 'FCC', tipo: 'ME', s: 'base', d: 3, k: 'pb-c3', pg: 'k-kkk', q: 'Sabe-se que P(A) = 0,7, P(B) = 0,5 e P(A ∪ B) = 0,9. O valor de P(A ∩ B) é',
      alt: ['0,20.', '0,30.', '0,35.', '0,40.', '1,20.'], gab: 1, com: '0,9 = 0,7 + 0,5 − P(A ∩ B). Logo, P(A ∩ B) = 1,2 − 0,9 = <b>0,3</b>.', ex: ['Subtrai só P(A) da união.', '', 'Multiplica como se fossem independentes.', 'Subtrai só P(B) da união.', 'Só soma, e probabilidade nunca passa de 1.'] },
    { id: 'pb-fcc07', b: 'FCC', tipo: 'ME', s: 'cond', d: 2, k: 'pb-c5', pg: 'kkk-k', q: 'Em uma cidade, 60% dos moradores leem o jornal A e 24% leem os jornais A e B. Entre os que leem o jornal A, a porcentagem dos que também leem o jornal B é',
      alt: ['14,4%.', '24,0%.', '36,0%.', '40,0%.', '84,0%.'], gab: 3, com: 'O novo total são os leitores de A: 0,24 ÷ 0,60 = <b>40%</b>.', ex: ['Multiplica 24% por 60%, em vez de dividir.', 'Usa o total de moradores, e não o de leitores de A.', 'É a parte que lê A e não lê B.', '', 'Soma as duas porcentagens.'] },
    { id: 'pb-fcc08', b: 'FCC', tipo: 'ME', s: 'base', d: 2, k: 'pb-c4', pg: 'c-cii', q: 'Os eventos A e B são mutuamente exclusivos, com P(A) = 0,3 e P(B) = 0,4. Então,',
      alt: ['P(A ∪ B) = 0,58 e P(A ∩ B) = 0,12.', 'P(A ∪ B) = 0,7 e P(A ∩ B) = 0.', 'P(A ∪ B) = 0,7 e P(A ∩ B) = 0,12.', 'P(A ∪ B) = 0 e P(A ∩ B) = 0,7.', 'P(A ∪ B) = 0,12 e P(A ∩ B) = 0,7.'], gab: 1, com: 'Exclusivos não ocorrem juntos: a interseção é <b>zero</b>, e a união é a soma.', ex: ['Seria assim se fossem independentes.', '', 'Nos exclusivos, a interseção é zero.', 'Trocou a união com a interseção.', 'A interseção nunca é maior que a união.'] },
    { id: 'pb-ce10', b: 'Cebraspe', tipo: 'CE', s: 'base', d: 1, k: 'pb-c1', q: 'No lançamento de um dado honesto, a probabilidade de sair um número menor que 3 é 1/3.', gab: 'C', com: 'São 2 casos em 6: <b>1 e 2</b>.' },
    { id: 'pb-ce11', b: 'Cebraspe', tipo: 'CE', s: 'base', d: 1, k: 'pb-c4', pg: 'c', q: 'Se dois eventos são mutuamente exclusivos, a probabilidade de os dois ocorrerem juntos é o produto das probabilidades.', gab: 'E', x: ['o produto das probabilidades', 'zero'], com: '<b>O correto seria:</b> o produto vale para eventos <b>independentes</b>.' },
    { id: 'pb-ce12', b: 'Cebraspe', tipo: 'CE', s: 'bayes', d: 3, k: 'pb-c9', q: 'O setor A faz 50% dos registros, com 2% de erro, e o setor B faz os outros 50%, com 6% de erro. Se um registro tem erro, a probabilidade de ser do setor B é 75%.', gab: 'C', com: '3% ÷ (1% + 3%) = <b>75%</b>.' },
    { id: 'pb-fgv08', b: 'FGV', tipo: 'ME', s: 'base', d: 1, k: 'pb-c1', pg: '-ccxx', q: 'Os números de 1 a 30 foram escritos em papéis iguais. Sorteia-se um deles. A probabilidade de sair um múltiplo de 7 é:',
      alt: ['2/15;', '7/30;', '1/7;', '1/6;', '1/10.'], gab: 0, com: 'São 7, 14, 21 e 28: 4/30 = <b>2/15</b>.', ex: ['', 'Isso usa o 7 como número de casos.', 'Conte os casos, e não o divisor.', 'Isso são 5 casos em 30.', 'Isso são 3 casos em 30.'] },
    { id: 'pb-fgv09', b: 'FGV', tipo: 'ME', s: 'base', d: 1, k: 'pb-c2', pg: 'ccxx-', q: 'A chance de um recurso ser aceito é 3/8. A chance de ele não ser aceito é:',
      alt: ['3/8;', '8/3;', '3/5;', '1/2;', '5/8.'], gab: 4, com: '1 − 3/8 = <b>5/8</b>.', ex: ['Isso é a chance de ser aceito.', 'Probabilidade não passa de 1.', 'Isso compara aceitos com não aceitos.', 'As chances não são iguais.', ''] },
    { id: 'pb-fgv10', b: 'FGV', tipo: 'ME', s: 'base', d: 2, k: 'pb-c4', pg: 'iii-i', q: 'Uma pessoa será sorteada em um grupo. São eventos mutuamente exclusivos:',
      alt: ['ser mulher e ser médica;', 'ter mais de 30 anos e ser casada;', 'ser auditor e falar inglês;', 'ter menos de 20 anos e ter mais de 50 anos;', 'morar na capital e ter carro.'], gab: 3, com: 'Eles <b>não podem ocorrer juntos</b>.', ex: ['Podem ocorrer juntos.', 'Podem ocorrer juntos.', 'Podem ocorrer juntos.', '', 'Podem ocorrer juntos.'] },
    { id: 'pb-fgv11', b: 'FGV', tipo: 'ME', s: 'bayes', d: 2, k: 'pb-c8', pg: 'ccx-x', q: 'Em um concurso, 30% dos inscritos fizeram curso, e 40% deles passaram. Entre os outros inscritos, 10% passaram. A porcentagem de aprovados entre todos os inscritos foi de:',
      alt: ['50%;', '25%;', '12%;', '19%;', '7%.'], gab: 3, com: '0,3 × 0,4 + 0,7 × 0,1 = 0,12 + 0,07 = <b>0,19</b>.', ex: ['Isso soma as duas taxas.', 'Isso é a média simples das taxas.', 'Isso é só quem fez curso.', '', 'Isso é só quem não fez curso.'] },
    { id: 'pb-fgv12', b: 'FGV', tipo: 'ME', s: 'ind', d: 2, k: 'pb-c10', pg: 'xx-xx', q: 'Os eventos A e B têm probabilidades 0,3 e 0,5 e nunca ocorrem juntos. Sobre eles, é correto afirmar que:',
      alt: ['são independentes, pois não se misturam;', 'são independentes, com P(A ∩ B) = 0,15;', 'não são independentes, pois, se um ocorre, o outro não ocorre;', 'têm P(A ∪ B) = 0,65;', 'têm P(A | B) = 0,3.'], gab: 2, com: 'A independência pediria P(A ∩ B) = <b>0,15</b>, e ela é zero.', ex: ['Um muda a chance do outro.', 'P(A ∩ B) é zero.', '', 'A união é 0,8.', 'Se B ocorre, A não ocorre: é zero.'] },
    { id: 'pb-fcc09', b: 'FCC', tipo: 'ME', s: 'base', d: 1, k: 'pb-c2', pg: 'ccxx-', q: 'A probabilidade de um equipamento falhar no mês é 0,08. A probabilidade de ele não falhar é',
      alt: ['0,08.', '0,2.', '1,08.', '0,98.', '0,92.'], gab: 4, com: '1 − 0,08 = <b>0,92</b>.', ex: ['Isso é a de falhar.', 'A soma das duas deve ser 1.', 'Probabilidade não passa de 1.', 'A soma das duas deve ser 1.', ''] },
    { id: 'pb-fcc10', b: 'FCC', tipo: 'ME', s: 'ind', d: 2, k: 'pb-c10', pg: 'x-xxx', q: 'Dois eventos de probabilidades positivas e mutuamente exclusivos',
      alt: ['são sempre independentes.', 'não podem ser independentes.', 'são independentes, se tiverem a mesma probabilidade.', 'ocorrem sempre juntos.', 'têm interseção igual a 1.'], gab: 1, com: 'Se um ocorre, a chance do outro cai para <b>zero</b>.', ex: ['Um afeta o outro.', '', 'A igualdade não resolve.', 'Eles nunca ocorrem juntos.', 'A interseção é zero.'] }
  ]
});
