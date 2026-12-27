/* Central de Estudos — Contabilidade Geral › Demonstração dos Fluxos de Caixa. Conteúdo autoral; ids FIXOS. */
(() => {
const S = 'https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm';
centralAdd({
  id: 'cg-dfc', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 6.404/1976, arts. 176 e 188, conferidos no Planalto; CPC 03 (R2), com as mudanças da Revisão 28/2025 do CPC para exercícios iniciados a partir de 1º de janeiro de 2027, em resumo nosso; exemplos e questões próprios',
  novo: 1,
  resumo: [
    { t: '💵 O que ela mostra', ini: 'a DFC explica por que o dinheiro aumentou ou diminuiu no ano.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Caixa</b>Dinheiro em mãos e no banco</div><div class="ce-az"><b>Equivalente de caixa</b><ul><li><b>Curto prazo</b>, em geral até <b>3 meses</b></li><li>Vira dinheiro <b>rápido</b></li><li>Risco <b>insignificante</b> de mudar de valor</li></ul></div></div>
      <div class="ce-cp"><div class="ce-vd"><b>Em geral, é equivalente</b>Título que vence em <b>60 dias</b> da compra</div><div class="ce-vm"><b>Em regra, não é</b><b>Ações</b> de outra empresa</div></div>
      <p><b>Quem fica dispensada:</b> pela Lei das S.A., a companhia <b>fechada</b> com patrimônio líquido menor que <b>R$ 2 milhões</b>.</p>`,
      av: ['Passar dinheiro do banco para um <b>equivalente</b> não aparece na DFC. Só mudou de lugar.', 'O prazo do título conta da <b>compra</b>.', 'A dispensa exige as duas coisas: ser <b>fechada</b> e ter PL menor que R$ 2 milhões.'] },
    { t: '🗂️ As três atividades', ini: 'cada entrada ou saída vai para um de três grupos.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Operacional</b><small>o dia a dia</small>Clientes, fornecedores, salários, impostos</div><div class="ce-am"><b>Investimento</b><small>bens de longo prazo</small>Máquina, imóvel, ações de outras empresas</div><div class="ce-vd"><b>Financiamento</b><small>sócios e bancos</small>Empréstimo, emissão de ações, dividendo pago</div></div>
      <p><b>Máquina comprada com financiamento direto</b> não passou pelo caixa: <b>não entra</b>. Vai para as <b>notas</b>.</p>`,
      av: ['<b>Emprestar</b> dinheiro a outra empresa é investimento. <b>Pegar</b> emprestado é financiamento.', 'Na venda de máquina, entra o valor <b>recebido</b>, e não o lucro.', 'Comprar máquina é <b>investimento</b>, e não operacional.'] },
    { t: '🔀 Juros e dividendos: o que muda', ini: 'a regra mudou para exercícios que começam a partir de 1º de janeiro de 2027.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Fluxo</th><th>Até 2026 (preferido)</th><th>A partir de 2027</th></tr></thead><tbody><tr><td>Juros <b>pagos</b></td><td>Opera&shy;cional</td><td><b>Financia&shy;mento</b></td></tr><tr><td>Juros <b>recebidos</b></td><td>Opera&shy;cional</td><td><b>Investi&shy;mento</b></td></tr><tr><td>Dividendos <b>recebidos</b></td><td>Opera&shy;cional</td><td><b>Investi&shy;mento</b></td></tr><tr><td>Dividendos <b>pagos</b></td><td>Financia&shy;mento</td><td>Financia&shy;mento</td></tr></tbody></table></div>
      <div class="ce-cp"><div><b>Até 2026</b>A norma só <b>encorajava</b>. Dava para escolher outra forma, com nota explicativa.</div><div class="ce-am"><b>A partir de 2027</b>A empresa comum <b>não escolhe</b> mais.</div></div>
      <p><b>Bancos</b> e empresas que vivem de investir ou financiar clientes seguem a classificação da <b>DRE</b>.</p>`,
      av: ['Veja a <b>data do edital</b> e a norma citada antes de responder.', 'Dividendo <b>pago</b> não mudou: continua no financiamento.', 'Até 2026, o operacional era o <b>preferido</b>, e não o obrigatório.'] },
    { t: '➡️ Método direto', ini: 'mostra as entradas e saídas uma a uma.', h: `
      <div class="ce-cx ce-am"><b>O que o método muda</b>Só o fluxo <b>operacional</b>. Os outros dois e o <b>total</b> ficam iguais.</div>
      <div class="ce-cp"><div class="ce-vd"><b>Recebido de clientes</b>vendas + saldo inicial − saldo final</div><div class="ce-vm"><b>Pago a fornecedores</b>compras + saldo inicial − saldo final</div></div>
      <h4>Exemplo</h4>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Dado</th><th>Valor</th></tr></thead><tbody><tr><td>Vendas do ano</td><td>60.000</td></tr><tr><td>Clientes no <b>início</b></td><td>+ 9.000</td></tr><tr><td>Clientes no <b>fim</b></td><td>− 14.000</td></tr><tr><td><b>Recebido</b></td><td><b>55.000</b></td></tr></tbody></table></div>
      <p><b>Faltou o valor das compras?</b> Compras = CMV + estoque final − estoque inicial.</p>`,
      av: ['Clientes: <b>soma</b> o saldo inicial e <b>tira</b> o final. A banca inverte.', 'Use as <b>compras</b>, e não o CMV, para achar o que foi pago a fornecedores.', 'Quem usa o direto também apresenta a <b>conciliação</b> com o lucro.'] },
    { t: '↩️ Método indireto', ini: 'começa pelo lucro e tira o que não foi dinheiro.', h: `
      <div class="ce-cp"><div><b>Até 2026</b>Parte do lucro <b>líquido</b></div><div class="ce-am"><b>A partir de 2027</b>Parte do lucro <b>operacional</b></div></div>
      <div class="ce-cp"><div class="ce-vd"><b>Soma (+)</b><ul><li><b>Depreciação</b></li><li>Fornecedores <b>subiram</b></li></ul></div><div class="ce-vm"><b>Diminui (−)</b><ul><li><b>Ganho</b> na venda de máquina</li><li>Clientes ou estoque <b>subiram</b></li></ul></div></div>
      <p><b>Por quê?</b> Se o ativo <b>subiu</b>, o dinheiro ficou <b>preso</b> ali. Se o passivo <b>subiu</b>, a empresa <b>adiou</b> o pagamento.</p>
      <div class="ce-cx ce-az"><b>🧮 Exemplo: lucro de 20.000, depreciação de 3.000 e clientes que subiram 5.000</b>20.000 + 3.000 − 5.000 = <b>18.000</b></div>`,
      av: ['A depreciação é somada porque reduziu o lucro <b>sem tirar dinheiro</b>. Ela não gera caixa.', '<b>Ganho</b> na venda de máquina é tirado: o valor recebido já está no investimento.', 'Ativo subiu, <b>diminui</b>; passivo subiu, <b>soma</b>.'] }
  ],
  bizus: ['Só mudou de bolso? Não entra na DFC.', 'Emprestei: investimento. Peguei emprestado: financiamento.', '2027: pagou, financia; recebeu, investe.', 'O método só muda o operacional.', 'Ativo subiu, caixa cai; passivo subiu, caixa sobe.'],
  jogos: [
    { id: 'jg-j1', tipo: 'liga', t: 'Entra na DFC?', op: ['Entra', 'Não entra'], itens: [
      { q: 'Dinheiro do caixa para um equivalente de caixa', r: 1, e: 'Só mudou de lugar.' }, { q: 'Pagamento de salário', r: 0, e: 'O dinheiro saiu.' }] },
    { id: 'jg-j2', tipo: 'liga', t: 'Qual atividade?', op: ['Operacional', 'Investimento', 'Financiamento'], itens: [
      { q: 'Comprar uma máquina à vista', r: 1, e: 'É bem de longo prazo.' }, { q: 'Receber de clientes', r: 0, e: 'É o dia a dia.' }, { q: 'Emitir ações', r: 2, e: 'O dinheiro vem dos sócios.' }] },
    { id: 'jg-j3', tipo: 'liga', t: 'Empresa comum, exercício de 2027', op: ['Investimento', 'Financiamento'], itens: [
      { q: 'Juros pagos', r: 1, e: 'É o custo do dinheiro dos outros.' }, { q: 'Dividendos recebidos', r: 0, e: 'É o retorno do que foi investido.' }] },
    { id: 'jg-j4', tipo: 'liga', t: 'Direto ou indireto?', op: ['Direto', 'Indireto'], itens: [
      { q: 'Começa pelo lucro', r: 1, e: 'Depois faz os ajustes.' }, { q: 'Mostra o recebido de clientes', r: 0, e: 'Lista cada entrada.' }] },
    { id: 'jg-j5', tipo: 'liga', t: 'No método indireto, soma ou subtrai?', op: ['Soma', 'Subtrai'], itens: [
      { q: 'Estoques aumentaram', r: 1, e: 'O dinheiro ficou preso.' }, { q: 'Depreciação', r: 0, e: 'Reduziu o lucro sem sair do caixa.' }] }
  ],
  fonte: {
    f176: { r: 'Lei 6.404/1976, art. 176, IV e § 6º', u: S, t: 'Ao fim de cada exercício social, a diretoria fará elaborar […]: IV – <b>demonstração dos fluxos de caixa</b>; […] § 6º A companhia <b>fechada</b> com patrimônio líquido, na data do balanço, <b>inferior a R$ 2.000.000,00</b> (dois milhões de reais) <b>não será obrigada</b> à elaboração e publicação da demonstração dos fluxos de caixa.' },
    f188: { r: 'Lei 6.404/1976, art. 188, I', u: S, t: 'I – demonstração dos fluxos de caixa – as alterações ocorridas, durante o exercício, no saldo de <b>caixa e equivalentes de caixa</b>, segregando-se essas alterações em, no mínimo, <b>3 (três) fluxos</b>: a) das <b>operações</b>; b) dos <b>financiamentos</b>; e c) dos <b>investimentos</b>;' }
  },
  lei: [['f176', 'f188'], ['f188'], [], [], []],
  subs: [['oqe', 'O que ela mostra'], ['ati', 'As três atividades'], ['jur', 'Juros e dividendos'], ['dir', 'Método direto'], ['ind', 'Método indireto']],
  tec: [],
  cards: [
    { id: 'jg-c1', f: 'O que é equivalente de caixa?', v: 'Aplicação <b>curta</b>, líquida e de risco <b>insignificante</b>' },
    { id: 'jg-c2', f: 'Três atividades da DFC?', v: 'Operacional, investimento e financiamento' },
    { id: 'jg-c3', f: 'Quem está dispensado da DFC na lei?', v: 'Companhia <b>fechada</b> com PL menor que <b>R$ 2 milhões</b>' },
    { id: 'jg-c4', f: 'Compra de máquina à vista?', v: '<b>Investimento</b>' },
    { id: 'jg-c5', f: 'Empréstimo obtido × concedido?', v: '• Obtido: <b>financiamento</b><br>• Concedido: <b>investimento</b>' },
    { id: 'jg-c6', f: 'Máquina financiada direto pelo banco?', v: '<b>Não entra</b> na DFC<br>Vai para as notas' },
    { id: 'jg-c7', f: 'Juros pagos: até 2026 × 2027?', v: '• Até 2026: <b>operacional</b>, preferido<br>• 2027: <b>financiamento</b>' },
    { id: 'jg-c8', f: 'Juros e dividendos recebidos em 2027?', v: '<b>Investimento</b>' },
    { id: 'jg-c9', f: 'Dividendos pagos?', v: '<b>Financiamento</b>' },
    { id: 'jg-c10', f: 'O que muda entre direto e indireto?', v: 'Só o fluxo <b>operacional</b>' },
    { id: 'jg-c11', f: 'Quanto foi recebido de clientes?', v: 'Vendas + saldo <b>inicial</b> − saldo <b>final</b>' },
    { id: 'jg-c12', f: 'Quanto foi pago a fornecedores?', v: 'Compras + saldo <b>inicial</b> − saldo <b>final</b>' },
    { id: 'jg-c13', f: 'Por onde começa o indireto?', v: '• Até 2026: lucro <b>líquido</b><br>• 2027: lucro <b>operacional</b>' },
    { id: 'jg-c14', f: 'Ativo operacional subiu: sinal?', v: '<b>Menos</b>' },
    { id: 'jg-c15', f: 'Fornecedores subiram: sinal?', v: '<b>Mais</b>' },
    { id: 'jg-c16', f: 'Depreciação no indireto: sinal?', v: '<b>Mais</b>' },
    { id: 'jg-c17', f: 'Ganho na venda de máquina no indireto?', v: '<b>Subtrai</b><br>O recebido vai para investimento' }
  ],
  questoes: [
    { id: 'jg-ce01', b: 'Cebraspe', tipo: 'CE', s: 'oqe', d: 3, k: 'jg-c1', q: 'Um título que vence 60 dias depois da compra, com alta liquidez e risco insignificante de mudar de valor, pode ser equivalente de caixa.', gab: 'C', com: 'A referência usual é de até <b>três meses</b>.' },
    { id: 'jg-ce02', b: 'Cebraspe', tipo: 'CE', s: 'oqe', d: 3, k: 'jg-c3', l: ['f176'], pg: 'x', q: 'A companhia fechada com patrimônio líquido de R$ 1,5 milhão na data do balanço é obrigada pela Lei 6.404 a elaborar a DFC.', gab: 'E', x: ['é obrigada', 'não é obrigada'], com: '<b>O correto seria:</b> a dispensa vale abaixo de <b>R$ 2 milhões</b>.' },
    { id: 'jg-ce03', b: 'Cebraspe', tipo: 'CE', s: 'ati', d: 3, k: 'jg-c5', pg: 'i', q: 'O dinheiro que uma indústria empresta a outra empresa é fluxo de financiamento.', gab: 'E', x: ['financiamento', 'investimento'], com: '<b>O correto seria:</b> financiamento é <b>pegar</b> dinheiro emprestado.' },
    { id: 'jg-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ati', d: 3, k: 'jg-c6', q: 'A compra de uma máquina paga diretamente pelo banco ao vendedor, sem passar pelo caixa da empresa, não aparece no corpo da DFC.', gab: 'C', com: 'A operação é informada nas <b>notas explicativas</b>.' },
    { id: 'jg-ce05', b: 'Cebraspe', tipo: 'CE', s: 'jur', d: 3, k: 'jg-c8', q: 'Nos exercícios iniciados a partir de 1º de janeiro de 2027, uma indústria comum classifica os dividendos recebidos como fluxo de investimento.', gab: 'C', com: 'É a mesma regra dos <b>juros recebidos</b>.' },
    { id: 'jg-ce06', b: 'Cebraspe', tipo: 'CE', s: 'jur', d: 3, k: 'jg-c7', pg: 't', q: 'No CPC 03 aplicado até 2026, a empresa comum era obrigada a classificar os juros pagos como fluxo operacional.', gab: 'E', x: ['era obrigada a classificar', 'era encorajada a classificar'], com: '<b>O correto seria:</b> a norma aceitava <b>outra opção</b>, com nota explicativa.' },
    { id: 'jg-ce07', b: 'Cebraspe', tipo: 'CE', s: 'dir', d: 3, k: 'jg-c10', pg: 'r', q: 'A troca do método direto pelo indireto altera o fluxo de caixa líquido das atividades operacionais.', gab: 'E', x: ['altera', 'não altera'], com: '<b>O correto seria:</b> muda só o <b>caminho</b> até o valor.' },
    { id: 'jg-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ind', d: 3, k: 'jg-c14', q: 'No método indireto, o aumento do saldo de clientes é subtraído do lucro.', gab: 'C', com: 'Parte das vendas <b>ainda não virou</b> dinheiro.' },
    { id: 'jg-ce09', b: 'Cebraspe', tipo: 'CE', s: 'ind', d: 3, k: 'jg-c17', pg: 'c', q: 'No método indireto, o ganho na venda de um terreno da empresa é somado ao lucro.', gab: 'E', x: ['somado ao', 'subtraído do'], com: '<b>O correto seria:</b> o dinheiro da venda aparece no fluxo de <b>investimento</b>.' },
    { id: 'jg-fgv01', b: 'FGV', tipo: 'ME', s: 'ati', d: 3, k: 'jg-c4', l: ['f188'], pg: 'cccc-', q: 'No ano, uma empresa pagou à vista R$ 70.000 por uma máquina, recebeu R$ 40.000 pela venda de um terreno que estava registrado por R$ 25.000 e tomou R$ 50.000 emprestados. O fluxo de investimento foi uma:',
      alt: ['saída de R$ 45.000;', 'entrada de R$ 20.000;', 'saída de R$ 55.000;', 'saída de R$ 70.000;', 'saída de R$ 30.000.'], gab: 4, com: '40.000 recebidos menos 70.000 pagos. O empréstimo é <b>financiamento</b>.', ex: ['Usa o valor registrado do terreno, e não o recebido.', 'Inclui o empréstimo, que é financiamento.', 'Usa só o ganho na venda do terreno.', 'Esquece a venda do terreno.', ''] },
    { id: 'jg-fgv02', b: 'FGV', tipo: 'ME', s: 'jur', d: 3, k: 'jg-c7', pg: 'ccc-c', q: 'No exercício de 2027, uma loja pagou R$ 8.000 de juros e R$ 12.000 de dividendos. Recebeu R$ 3.000 de juros e R$ 4.000 de dividendos. Considerando só esses dados e as regras em vigor para 2027, o fluxo de financiamento foi uma saída de:',
      alt: ['R$ 8.000;', 'R$ 12.000;', 'R$ 13.000;', 'R$ 20.000;', 'R$ 27.000.'], gab: 3, com: 'Os dois <b>pagos</b> são financiamento: 8.000 + 12.000.', ex: ['Esquece os dividendos pagos.', 'Esquece os juros pagos.', 'Desconta os recebidos, que são investimento.', '', 'Soma também os valores recebidos.'] },
    { id: 'jg-fgv03', b: 'FGV', tipo: 'ME', s: 'dir', d: 3, k: 'jg-c11', pg: 'ccc-c', q: 'Uma loja vendeu R$ 84.000 no ano. O saldo de clientes era de R$ 12.000 no início e de R$ 7.000 no fim. Não houve perdas. O valor recebido de clientes foi de:',
      alt: ['R$ 77.000;', 'R$ 79.000;', 'R$ 84.000;', 'R$ 89.000;', 'R$ 96.000.'], gab: 3, com: '84.000 + 12.000 − 7.000.', ex: ['Só tira o saldo final das vendas.', 'Troca os sinais dos saldos.', 'É o valor das vendas.', '', 'Esquece de tirar o saldo final.'] },
    { id: 'jg-fgv04', b: 'FGV', tipo: 'ME', s: 'ind', d: 3, k: 'jg-c15', pg: 'c-ccc', q: 'No exercício de 2026, o lucro líquido foi de R$ 32.000 e a depreciação, de R$ 6.000. Os estoques aumentaram R$ 4.000, e os fornecedores diminuíram R$ 3.000. Pelo método indireto, o caixa das operações foi de:',
      alt: ['R$ 19.000;', 'R$ 31.000;', 'R$ 37.000;', 'R$ 38.000;', 'R$ 39.000.'], gab: 1, com: '32.000 + 6.000 − 4.000 − 3.000.', ex: ['Subtrai a depreciação.', '', 'Soma a queda de fornecedores.', 'Ignora estoques e fornecedores.', 'Soma o aumento dos estoques.'] },
    { id: 'jg-fgv05', b: 'FGV', tipo: 'ME', s: 'ind', d: 3, k: 'jg-c13', pg: 'cc-cc', q: 'Uma indústria prepara a DFC pelo método indireto para o exercício de 2027. O ponto de partida mudou em relação a 2026 e passou a ser o:',
      alt: ['lucro bruto;', 'resultado abrangente total;', 'lucro ou prejuízo operacional;', 'lucro líquido do período;', 'total recebido de clientes.'], gab: 2, com: 'Antes, era o lucro <b>líquido</b>.', ex: ['Fica antes das despesas operacionais.', 'Inclui itens fora do lucro.', '', 'Era a regra até 2026.', 'É linha do método direto.'] },
    { id: 'jg-fgv06', b: 'FGV', tipo: 'ME', s: 'oqe', d: 3, k: 'jg-c1', pg: '-cccc', q: 'Uma empresa tirou R$ 30.000 da conta bancária e aplicou em um título classificado como equivalente de caixa. Na DFC, essa operação:',
      alt: ['não aparece, pois ocorreu dentro do próprio caixa e equivalentes;', 'é saída no fluxo de investimento;', 'é saída no fluxo operacional;', 'é entrada no fluxo de financiamento;', 'aparece em dois fluxos, com sinais opostos.'], gab: 0, com: 'O dinheiro só <b>mudou de lugar</b>.', ex: ['', 'Equivalentes de caixa ficam fora desse fluxo.', 'O total do caixa não mudou.', 'Nenhum recurso veio de sócios ou bancos.', 'Não há fluxo a mostrar.'] },
    { id: 'jg-fgv07', b: 'FGV', tipo: 'ME', s: 'jur', d: 3, k: 'jg-c9', pg: 'ccc-c', q: 'Um analista compara as regras de 2026 e de 2027 para uma empresa comum. Entre os fluxos abaixo, o que já era de financiamento na forma preferida até 2026 e continua assim em 2027 é o de:',
      alt: ['juros pagos;', 'juros recebidos;', 'dividendos recebidos;', 'dividendos pagos;', 'salários pagos.'], gab: 3, com: 'Foi o único dos quatro que <b>não mudou</b> de lugar.', ex: ['Eram operacionais na forma preferida.', 'Passaram de operacional para investimento.', 'Passaram de operacional para investimento.', '', 'São operacionais nas duas regras.'] },
    { id: 'jg-fcc01', b: 'FCC', tipo: 'ME', s: 'ati', d: 2, k: 'jg-c2', l: ['f188'], pg: 'c-ccc', q: 'A Lei 6.404 exige que a DFC separe as alterações do caixa em, no mínimo, três fluxos:',
      alt: ['receitas, custos e despesas.', 'operações, financiamentos e investimentos.', 'vendas, compras e impostos.', 'circulante, não circulante e patrimônio líquido.', 'empregados, governo e acionistas.'], gab: 1, com: 'São as <b>três</b> atividades.', ex: ['São partes da DRE.', '', 'Todos seriam das operações.', 'São grupos do balanço.', 'Lembram a distribuição da DVA.'] },
    { id: 'jg-fcc02', b: 'FCC', tipo: 'ME', s: 'oqe', d: 3, k: 'jg-c2', l: ['f188'], pg: 'ccc-c', q: 'No início do ano, o caixa era de R$ 18.000. As operações geraram R$ 25.000, os investimentos consumiram R$ 31.000 e os financiamentos geraram R$ 9.000. O caixa no fim do ano era de',
      alt: ['R$ 3.000.', 'R$ 12.000.', 'R$ 15.000.', 'R$ 21.000.', 'R$ 83.000.'], gab: 3, com: '18.000 + 25.000 − 31.000 + 9.000.', ex: ['É só a variação do ano.', 'Esquece os financiamentos.', 'Troca o sinal da variação.', '', 'Soma a saída como se fosse entrada.'] },
    { id: 'jg-fcc03', b: 'FCC', tipo: 'ME', s: 'ati', d: 2, k: 'jg-c5', pg: 'cccc-', q: 'É fluxo de caixa das atividades de financiamento',
      alt: ['o pagamento a fornecedores.', 'a compra de um veículo.', 'o recebimento de clientes.', 'a venda de um imóvel de uso.', 'a obtenção de um empréstimo bancário.'], gab: 4, com: 'O dinheiro vem de <b>bancos ou sócios</b>.', ex: ['É operacional.', 'É investimento.', 'É operacional.', 'É investimento.', ''] },
    { id: 'jg-fcc04', b: 'FCC', tipo: 'ME', s: 'dir', d: 3, k: 'jg-c12', pg: 'c-ccc', q: 'O custo das mercadorias vendidas foi de R$ 50.000. O estoque passou de R$ 8.000 para R$ 11.000, e os fornecedores, de R$ 6.000 para R$ 10.000. O valor pago a fornecedores foi de',
      alt: ['R$ 43.000.', 'R$ 49.000.', 'R$ 50.000.', 'R$ 53.000.', 'R$ 57.000.'], gab: 1, com: 'Compras de 53.000, mais 6.000, menos <b>10.000</b>.', ex: ['Troca os estoques no cálculo das compras.', '', 'É o custo das mercadorias.', 'É o valor das compras.', 'Troca os saldos de fornecedores.'] },
    { id: 'jg-fcc05', b: 'FCC', tipo: 'ME', s: 'ind', d: 2, k: 'jg-c16', pg: 'cc-cc', q: 'No método indireto, a depreciação é somada ao lucro porque',
      alt: ['é uma entrada de dinheiro na empresa.', 'representa a venda do imobilizado.', 'reduziu o lucro sem saída de caixa.', 'é paga no exercício seguinte.', 'aumenta o lucro do período.'], gab: 2, com: 'Ela é despesa <b>sem pagamento</b> no período.', ex: ['Nenhum dinheiro entra.', 'Representa o desgaste do bem.', '', 'A depreciação não é paga.', 'Ela reduz o lucro.'] },
    { id: 'jg-fcc06', b: 'FCC', tipo: 'ME', s: 'ind', d: 3, k: 'jg-c17', pg: 'cc-cc', q: 'No exercício de 2026, o lucro líquido foi de R$ 45.000, com ganho de R$ 5.000 na venda de um veículo e depreciação de R$ 8.000. O saldo de clientes caiu R$ 2.000. O caixa das operações, pelo método indireto, foi de',
      alt: ['R$ 34.000.', 'R$ 46.000.', 'R$ 50.000.', 'R$ 55.000.', 'R$ 60.000.'], gab: 2, com: '45.000 − 5.000 + 8.000 + 2.000.', ex: ['Subtrai a depreciação.', 'Subtrai a queda de clientes.', '', 'Esquece de tirar o ganho.', 'Soma o ganho.'] },
    { id: 'jg-fcc07', b: 'FCC', tipo: 'ME', s: 'dir', d: 2, k: 'jg-c10', pg: '-cccc', q: 'A diferença entre os métodos direto e indireto está na apresentação do fluxo',
      alt: ['das atividades operacionais.', 'das atividades de investimento.', 'das atividades de financiamento.', 'das três atividades.', 'dos equivalentes de caixa.'], gab: 0, com: 'Os outros dois são <b>iguais</b> nos dois métodos.', ex: ['', 'É igual nos dois métodos.', 'É igual nos dois métodos.', 'Só um dos fluxos muda.', 'Eles compõem o saldo, e não um fluxo.'] },
    { id: 'jg-fcc08', b: 'FCC', tipo: 'ME', s: 'ati', d: 1, k: 'jg-c4', pg: 'ccc-c', q: 'A compra à vista de um imóvel para uso da empresa é fluxo de caixa das atividades',
      alt: ['operacionais.', 'de financiamento.', 'de equivalentes de caixa.', 'de investimento.', 'de distribuição.'], gab: 3, com: 'É bem de <b>longo prazo</b>.', ex: ['São as do dia a dia.', 'Envolvem sócios e bancos.', 'Não é uma das três atividades.', '', 'Não é uma das três atividades.'] }
  ]
});
})();
