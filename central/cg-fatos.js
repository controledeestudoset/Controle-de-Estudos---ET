/* Central de Estudos — Contabilidade Geral › Atos e fatos contábeis. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'cg-fatos', revisado: '2026-12-27',
  fontes: 'Classificação consagrada da contabilidade, em resumo nosso, conferida em material de estudo; exemplos e questões próprios',
  novo: 1,
  resumo: [
    { t: '🚦 Ato ou fato?', ini: 'nem tudo o que a empresa faz vai para o balanço.', h: `
      <div class="ce-cp"><div><b>Ato</b><ul><li><b>Não</b> muda o patrimônio</li><li>Não é lançado nas contas patrimoniais</li><li>Exemplo: <b>assinar</b> contrato, contratar empregado</li></ul></div><div class="ce-az"><b>Fato</b><ul><li><b>Muda</b> o patrimônio</li><li>É lançado</li><li>Exemplo: <b>comprar</b>, pagar, vender</li></ul></div></div>
      <div class="ce-cx ce-am"><b>🔑 A pergunta-chave</b>Mudou algum <b>bem</b>, <b>direito</b>, <b>obrigação</b> ou o patrimônio líquido? Então é <b>fato</b>.</div>
      <p><b>Ato relevante:</b> pode afetar o patrimônio <b>no futuro</b>, como dar um <b>aval</b>. Pode ser controlado em <b>contas de compensação</b>.</p>`,
      av: ['<b>Incêndio</b> também é fato contábil, mesmo sem a vontade da empresa.', 'Assinar o contrato é <b>ato</b>. O fato vem quando o patrimônio muda.', 'O aval pode ser controlado, mas em contas de <b>compensação</b>.'] },
    { t: '🔄 Fato permutativo', ini: 'é uma troca. O patrimônio líquido continua com o mesmo valor.', h: `
      <div class="ce-cx ce-az"><b>A ideia</b>É só troca: o <b>patrimônio líquido não muda</b>. Também se chama qualitativo ou compensativo.</div>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Troca</th><th>Exemplo</th></tr></thead><tbody><tr><td><b>Ativo</b> por ativo</td><td>Comprar estoque <b>à vista</b></td></tr><tr><td><b>Sobem</b> ativo e passivo</td><td>Comprar estoque <b>a prazo</b></td></tr><tr><td><b>Caem</b> ativo e passivo</td><td><b>Pagar</b> fornecedor</td></tr><tr><td><b>Passivo</b> por passivo</td><td>Descontar o <b>INSS</b> do empregado no salário a pagar</td></tr><tr><td><b>PL</b> por PL</td><td>Aumentar o capital com <b>reservas</b></td></tr></tbody></table></div>`,
      av: ['O <b>total do ativo</b> pode mudar. O que não muda é o <b>PL</b>.', 'Comprar a prazo é permutativo: sobem o <b>ativo</b> e o <b>passivo</b>.', 'Aumentar o capital com <b>reservas</b> é troca dentro do PL.'] },
    { t: '📈 Fato modificativo', ini: 'muda o valor do patrimônio líquido, sem troca.', h: `
      <div class="ce-cx ce-az"><b>A ideia</b>O <b>patrimônio líquido muda</b>. Também se chama quantitativo. Em geral, há uma <b>receita</b> ou uma <b>despesa</b>.</div>
      <div class="ce-cp"><div class="ce-vd"><b>Aumentativo</b><small>o PL sobe</small>Receber um <b>aluguel</b> do mês</div><div class="ce-vm"><b>Diminutivo</b><small>o PL cai</small>Registrar o <b>salário</b> do mês</div></div>
      <h4>Os sócios também mudam o PL</h4>
      <div class="ce-cp"><div class="ce-vd"><b>Integralizar capital em dinheiro</b><b>Aumentativo</b>, sem receita.</div><div class="ce-vm"><b>Declarar dividendo</b><b>Diminutivo</b>, sem despesa.</div></div>
      <p><b>Perdão de dívida</b> a favor da empresa é aumentativo: o passivo cai, e nada sai do ativo.</p>`,
      av: ['O PL pode mudar <b>sem</b> receita nem despesa: capital e dividendo.', 'O dividendo reduz o PL na <b>declaração</b>, e não no pagamento.', 'Dívida perdoada <b>aumenta</b> o PL da empresa que devia.'] },
    { t: '🧩 Fato misto', ini: 'é a troca e a mudança juntas, no mesmo fato.', h: `
      <div class="ce-cx ce-az"><b>A ideia</b>Há <b>duas</b> partes: uma troca e uma receita ou despesa. Também se chama composto.</div>
      <div class="ce-cp"><div class="ce-vd"><b>Aumentativo</b><small>o PL sobe</small><ul><li><b>Receber</b> com juros</li><li><b>Pagar</b> com desconto</li><li>Venda com lucro</li></ul></div><div class="ce-vm"><b>Diminutivo</b><small>o PL cai</small><ul><li><b>Pagar</b> com juros</li><li><b>Receber</b> dando desconto</li><li>Venda com prejuízo</li></ul></div></div>
      <h4>Exemplo: dívida de R$ 1.000 paga com R$ 950</h4>
      <div class="ce-cp"><div><b>Passivo</b>menos 1.000</div><div><b>Caixa</b>menos 950</div><div class="ce-vd"><b>PL</b><b>mais 50</b></div></div>`,
      av: ['<b>Pagar com desconto</b> aumenta o PL. Quem lê “pagar” pensa em diminuição.', 'Juros têm dois lados: <b>receber</b> aumenta o PL; <b>pagar</b> diminui.', 'Venda com lucro é <b>mista</b>, pois também troca o estoque por dinheiro ou direito.'] },
    { t: '🧮 Como classificar sem errar', ini: 'três perguntas resolvem qualquer questão.', h: `
      <div class="ce-pa"><div><b>Mudou o patrimônio?</b> Se não, é <b>ato</b>.</div><div><b>O PL mudou de valor?</b> Se não, é <b>permutativo</b>.</div><div><b>Houve troca junto?</b> Se não, é <b>modificativo</b>. Se sim, é <b>misto</b>.</div></div>
      <h4>Três casos que confundem</h4>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Caso</th><th>É</th><th>Por quê</th></tr></thead><tbody><tr><td><b>Pagar</b> o salário do mês passado</td><td>Permu&shy;tativo</td><td>A despesa já foi lançada</td></tr><tr><td><b>Pagar</b> dividendo já declarado</td><td>Permu&shy;tativo</td><td>O PL caiu na declaração</td></tr><tr><td>Receber <b>adian&shy;tamento</b> de cliente</td><td>Permu&shy;tativo</td><td>Surge uma obrigação</td></tr></tbody></table></div>
      <div class="ce-cx ce-am"><b>💡 Dica</b>Escreva <b>A = P + PL</b> e anote o que sobe e o que cai.</div>`,
      av: ['Pagar salário do mês passado é <b>permutativo</b>: a despesa já foi lançada.', 'Pagar dividendo já declarado <b>não</b> reduz o PL de novo.', 'Adiantamento de cliente não é receita: surge uma <b>obrigação</b>.'] }
  ],
  bizus: ['Mudou o patrimônio? É fato.', 'Permutativo: o PL fica parado.', 'Só receita ou só despesa: modificativo.', 'Juro ou desconto no pagamento: misto.', 'Pagar o que já foi lançado é permuta.'],
  jogos: [
    { id: 'jb-j1', tipo: 'liga', t: 'Ato ou fato?', op: ['Ato', 'Fato'], itens: [
      { q: 'Incêndio no estoque', r: 1, e: 'O patrimônio diminuiu.' }, { q: 'Assinar a contratação de um vendedor', r: 0, e: 'Ainda não há salário a pagar.' }] },
    { id: 'jb-j2', tipo: 'liga', t: 'O PL muda?', op: ['Muda', 'Não muda'], itens: [
      { q: 'Comprar mercadoria a prazo', r: 1, e: 'Sobem ativo e passivo.' }, { q: 'Registrar a conta de luz do mês', r: 0, e: 'É despesa.' }] },
    { id: 'jb-j3', tipo: 'liga', t: 'Aumentativo ou diminutivo?', op: ['Aumentativo', 'Diminutivo'], itens: [
      { q: 'Declarar dividendo', r: 1, e: 'O PL cai.' }, { q: 'Sócio integraliza capital', r: 0, e: 'O PL sobe.' }] },
    { id: 'jb-j4', tipo: 'liga', t: 'Qual misto?', op: ['Aumentativo', 'Diminutivo'], itens: [
      { q: 'Pagar conta com juros', r: 1, e: 'Os juros são despesa.' }, { q: 'Pagar conta com desconto', r: 0, e: 'O desconto obtido é receita.' }] },
    { id: 'jb-j5', tipo: 'liga', t: 'Classifique', op: ['Permutativo', 'Modificativo', 'Misto'], itens: [
      { q: 'Pagar salário do mês passado', r: 0, e: 'A despesa já estava lançada.' }, { q: 'Vender carro com lucro', r: 2, e: 'Há troca e ganho.' }, { q: 'Lançar o salário do mês', r: 1, e: 'Só despesa e obrigação.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['ato', 'Ato ou fato'], ['per', 'Fato permutativo'], ['mod', 'Fato modificativo'], ['mis', 'Fato misto'], ['cla', 'Como classificar']],
  tec: [],
  cards: [
    { id: 'jb-c1', f: 'Ato × fato contábil?', v: '• Ato: <b>não</b> muda o patrimônio<br>• Fato: <b>muda</b>' },
    { id: 'jb-c2', f: 'Onde controlar um ato relevante?', v: 'Em <b>contas de compensação</b>' },
    { id: 'jb-c3', f: 'Incêndio é fato contábil?', v: '<b>Sim</b>, muda o patrimônio' },
    { id: 'jb-c4', f: 'O que é fato permutativo?', v: 'Uma <b>troca</b><br>O PL não muda' },
    { id: 'jb-c5', f: 'No permutativo, o total do ativo pode mudar?', v: '<b>Pode</b><br>Só o PL fica igual' },
    { id: 'jb-c6', f: 'Aumento de capital com reservas?', v: '<b>Permutativo</b>' },
    { id: 'jb-c7', f: 'O que é fato modificativo?', v: 'Muda o <b>PL</b>, sem troca' },
    { id: 'jb-c8', f: 'Integralização de capital em dinheiro?', v: 'Modificativo <b>aumentativo</b>' },
    { id: 'jb-c9', f: 'Declarar × pagar dividendo?', v: '• Declarar: <b>diminutivo</b><br>• Pagar: <b>permutativo</b>' },
    { id: 'jb-c10', f: 'O que é fato misto?', v: '<b>Troca</b> e mudança do PL juntas' },
    { id: 'jb-c11', f: 'Pagar com desconto?', v: 'Misto <b>aumentativo</b>' },
    { id: 'jb-c12', f: 'Pagar com juros?', v: 'Misto <b>diminutivo</b>' },
    { id: 'jb-c13', f: 'Venda com lucro?', v: 'Misto <b>aumentativo</b>' },
    { id: 'jb-c14', f: 'Pagar salário já lançado?', v: '<b>Permutativo</b>' },
    { id: 'jb-c15', f: 'Receber adiantamento de cliente?', v: '<b>Permutativo</b><br>Surge uma obrigação' }
  ],
  questoes: [
    { id: 'jb-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ato', d: 2, k: 'jb-c1', pg: 'x', q: 'A assinatura do contrato de trabalho de um novo empregado é um fato contábil.', gab: 'E', x: ['fato contábil', 'ato que não altera o patrimônio'], com: '<b>O correto seria:</b> a despesa só surge quando ele <b>trabalha</b>.' },
    { id: 'jb-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ato', d: 3, k: 'jb-c3', q: 'A perda de mercadorias em uma enchente é fato contábil, mesmo sem depender da vontade da empresa.', gab: 'C', com: 'O que importa é a <b>mudança</b> no patrimônio.' },
    { id: 'jb-ce03', b: 'Cebraspe', tipo: 'CE', s: 'per', d: 3, k: 'jb-c5', q: 'Um fato permutativo pode aumentar o total do ativo.', gab: 'C', com: 'É o caso da compra <b>a prazo</b>: sobem ativo e passivo.' },
    { id: 'jb-ce04', b: 'Cebraspe', tipo: 'CE', s: 'per', d: 3, k: 'jb-c6', pg: 'c', q: 'O aumento de capital com reservas de lucros aumenta o valor do patrimônio líquido.', gab: 'E', x: ['aumenta', 'não altera'], com: '<b>O correto seria:</b> é uma troca <b>dentro</b> do patrimônio líquido.' },
    { id: 'jb-ce05', b: 'Cebraspe', tipo: 'CE', s: 'mod', d: 3, k: 'jb-c8', q: 'A integralização de capital em dinheiro aumenta o patrimônio líquido sem gerar receita.', gab: 'C', com: 'O recurso vem dos <b>sócios</b>.' },
    { id: 'jb-ce06', b: 'Cebraspe', tipo: 'CE', s: 'mod', d: 3, k: 'jb-c9', pg: 't', q: 'A declaração de dividendos é fato permutativo.', gab: 'E', x: ['permutativo', 'modificativo diminutivo'], com: '<b>O correto seria:</b> permutativo é o <b>pagamento</b> do dividendo já declarado.' },
    { id: 'jb-ce07', b: 'Cebraspe', tipo: 'CE', s: 'mis', d: 3, k: 'jb-c12', pg: 'r', q: 'O pagamento de uma dívida com juros é fato modificativo diminutivo.', gab: 'E', x: ['modificativo', 'misto'], com: '<b>O correto seria:</b> há também a <b>troca</b>: a saída do dinheiro baixa a dívida.' },
    { id: 'jb-ce08', b: 'Cebraspe', tipo: 'CE', s: 'mis', d: 3, k: 'jb-c13', q: 'A venda de um terreno por valor acima do contábil é fato misto aumentativo.', gab: 'C', com: 'Há a <b>troca</b> do terreno por dinheiro e um ganho.' },
    { id: 'jb-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cla', d: 3, k: 'jb-c15', pg: 'x', q: 'O recebimento de adiantamento de cliente aumenta o patrimônio líquido da empresa.', gab: 'E', x: ['aumenta', 'não altera'], com: '<b>O correto seria:</b> surge a <b>obrigação</b> de entregar o produto.' },
    { id: 'jb-fgv01', b: 'FGV', tipo: 'ME', s: 'mis', d: 3, k: 'jb-c11', pg: 'cccc-', q: 'Uma loja devia R$ 5.000 a um fornecedor. Pagou antes do prazo e teve desconto de R$ 200. O fato é:',
      alt: ['permutativo;', 'modificativo aumentativo;', 'misto diminutivo;', 'modificativo diminutivo;', 'misto aumentativo.'], gab: 4, com: 'O passivo cai 5.000, e o caixa cai <b>4.800</b>.', ex: ['O patrimônio líquido subiu 200.', 'Houve também a baixa da dívida com dinheiro.', 'O desconto obtido é ganho.', 'O patrimônio líquido subiu.', ''] },
    { id: 'jb-fgv02', b: 'FGV', tipo: 'ME', s: 'cla', d: 3, k: 'jb-c14', pg: 'cc-cc', q: 'Em 5 de julho, a empresa pagou os salários de junho, que já estavam registrados como despesa e como obrigação. O pagamento é um fato:',
      alt: ['misto diminutivo;', 'modificativo diminutivo;', 'permutativo;', 'modificativo aumentativo;', 'misto aumentativo.'], gab: 2, com: 'A despesa ficou em <b>junho</b>.', ex: ['Não há despesa em julho.', 'A despesa não é lançada de novo.', '', 'O patrimônio líquido não muda.', 'O patrimônio líquido não muda.'] },
    { id: 'jb-fgv03', b: 'FGV', tipo: 'ME', s: 'mis', d: 3, k: 'jb-c10', pg: '-cccc', q: 'Uma empresa recebeu R$ 3.150 por uma duplicata de R$ 3.000, pois o cliente pagou com atraso. O efeito no patrimônio líquido é:',
      alt: ['aumento de 150;', 'nenhum;', 'aumento de 3.000;', 'aumento de 3.150;', 'redução de 150.'], gab: 0, com: 'Os <b>juros</b> são receita.', ex: ['', 'Há a receita de juros.', 'A duplicata só virou dinheiro.', 'Só os juros são ganho.', 'Quem recebe juros ganha.'] },
    { id: 'jb-fgv04', b: 'FGV', tipo: 'ME', s: 'per', d: 3, k: 'jb-c4', pg: 'ccc-c', q: 'Entre os fatos abaixo, o que não altera o patrimônio líquido é:',
      alt: ['a despesa de energia do mês;', 'a venda de mercadoria com lucro;', 'o perdão de uma dívida da empresa;', 'a compra de um computador à vista;', 'a perda de estoque em um roubo.'], gab: 3, com: 'É uma <b>troca</b> de ativo por ativo.', ex: ['Reduz o patrimônio líquido.', 'Aumenta o patrimônio líquido.', 'Aumenta o patrimônio líquido.', '', 'Reduz o patrimônio líquido.'] },
    { id: 'jb-fgv05', b: 'FGV', tipo: 'ME', s: 'mod', d: 3, k: 'jb-c7', pg: 'c-ccc', q: 'Um banco perdoou uma dívida de R$ 8.000 de uma empresa, sem pedir nada em troca. Para a empresa, o fato é:',
      alt: ['um ato, sem registro;', 'modificativo aumentativo;', 'misto aumentativo;', 'modificativo diminutivo;', 'permutativo.'], gab: 1, com: 'O passivo cai, e <b>nada</b> sai do ativo.', ex: ['O passivo mudou.', '', 'Não houve troca.', 'O patrimônio líquido subiu.', 'O patrimônio líquido subiu.'] },
    { id: 'jb-fgv06', b: 'FGV', tipo: 'ME', s: 'ato', d: 3, k: 'jb-c2', pg: 'cccc-', q: 'Uma empresa deu aval em um empréstimo de outra companhia. Ainda não há perda provável. Para controlar esse ato relevante, ela pode usar:',
      alt: ['a conta de despesas financeiras;', 'a conta Fornecedores;', 'a conta Capital social;', 'a conta Caixa;', 'as contas de compensação.'], gab: 4, com: 'O aval pode afetar o patrimônio <b>no futuro</b>.', ex: ['Ainda não há despesa.', 'Não houve compra.', 'Os sócios não investiram.', 'Não houve saída de dinheiro.', ''] },
    { id: 'jb-fgv07', b: 'FGV', tipo: 'ME', s: 'cla', d: 3, k: 'jb-c9', pg: 'cc-cc', q: 'Uma companhia declarou dividendos em abril e pagou em maio. Quanto ao patrimônio líquido, ele:',
      alt: ['cai em abril e cai de novo em maio;', 'não muda em abril e cai em maio;', 'cai em abril e não muda em maio;', 'não muda em nenhum dos meses;', 'sobe em abril e cai em maio.'], gab: 2, com: 'O <b>pagamento</b> só baixa a obrigação.', ex: ['A queda ocorre uma vez.', 'A queda ocorre na declaração.', '', 'A declaração cria uma obrigação.', 'Não há aumento.'] },
    { id: 'jb-fcc01', b: 'FCC', tipo: 'ME', s: 'per', d: 2, k: 'jb-c4', pg: '-cccc', q: 'A compra de mercadorias a prazo é fato',
      alt: ['permutativo.', 'modificativo diminutivo.', 'modificativo aumentativo.', 'misto aumentativo.', 'misto diminutivo.'], gab: 0, com: 'Sobem o <b>ativo</b> e o <b>passivo</b>.', ex: ['', 'O patrimônio líquido não muda.', 'O patrimônio líquido não muda.', 'O patrimônio líquido não muda.', 'O patrimônio líquido não muda.'] },
    { id: 'jb-fcc02', b: 'FCC', tipo: 'ME', s: 'mod', d: 2, k: 'jb-c7', pg: 'ccc-c', q: 'O registro da despesa de salários do mês, para pagamento no mês seguinte, é fato',
      alt: ['permutativo.', 'misto diminutivo.', 'modificativo aumentativo.', 'modificativo diminutivo.', 'misto aumentativo.'], gab: 3, com: 'Sobe o passivo, e <b>cai</b> o patrimônio líquido.', ex: ['Há despesa.', 'Não há troca.', 'O patrimônio líquido cai.', '', 'O patrimônio líquido cai.'] },
    { id: 'jb-fcc03', b: 'FCC', tipo: 'ME', s: 'mis', d: 3, k: 'jb-c12', pg: 'c-ccc', q: 'O pagamento de uma duplicata de R$ 700 com juros de R$ 30 provoca',
      alt: ['aumento do patrimônio líquido de 30.', 'redução do patrimônio líquido de 30.', 'aumento do passivo de 700.', 'redução do ativo de 700.', 'redução do patrimônio líquido de 730.'], gab: 1, com: 'O caixa cai <b>730</b>.', ex: ['Os juros pagos são despesa.', '', 'O passivo cai.', 'Os juros também saem do caixa.', 'A dívida de 700 já existia.'] },
    { id: 'jb-fcc04', b: 'FCC', tipo: 'ME', s: 'per', d: 3, k: 'jb-c6', pg: 'cccc-', q: 'É exemplo de troca dentro do patrimônio líquido',
      alt: ['o aumento de capital em dinheiro.', 'o pagamento de um empréstimo.', 'a declaração de dividendos.', 'a compra de um veículo.', 'o aumento de capital com reservas.'], gab: 4, com: 'O valor <b>total</b> dele não muda.', ex: ['O ativo também sobe.', 'Caem ativo e passivo.', 'O passivo sobe.', 'A troca é no ativo.', ''] },
    { id: 'jb-fcc05', b: 'FCC', tipo: 'ME', s: 'mod', d: 3, k: 'jb-c8', pg: 'cc-cc', q: 'É fato modificativo aumentativo',
      alt: ['a compra de um imóvel à vista.', 'a obtenção de um empréstimo.', 'a integralização de capital em dinheiro.', 'o recebimento de uma duplicata sem juros.', 'o pagamento de impostos já registrados.'], gab: 2, com: 'O ativo sobe, e a origem é dos <b>sócios</b>.', ex: ['É troca no ativo.', 'O passivo também sobe.', '', 'É troca no ativo.', 'Caem ativo e passivo.'] },
    { id: 'jb-fcc06', b: 'FCC', tipo: 'ME', s: 'mis', d: 3, k: 'jb-c10', pg: '-cccc', q: 'O fato que combina uma troca com a mudança do valor do patrimônio líquido chama-se',
      alt: ['misto.', 'modificativo aumentativo.', 'qualitativo.', 'permutativo.', 'modificativo diminutivo.'], gab: 0, com: 'Também é chamado de <b>composto</b>.', ex: ['', 'Nele, não há troca.', 'É outro nome do permutativo.', 'Nele, o patrimônio líquido não muda.', 'Nele, não há troca.'] },
    { id: 'jb-fcc07', b: 'FCC', tipo: 'ME', s: 'cla', d: 3, k: 'jb-c13', pg: 'ccc-c', q: 'Um carro registrado por R$ 20.000 foi vendido à vista por R$ 17.000. O fato é',
      alt: ['permutativo.', 'misto aumentativo.', 'modificativo aumentativo.', 'misto diminutivo.', 'modificativo diminutivo.'], gab: 3, com: 'O patrimônio líquido cai <b>3.000</b>.', ex: ['Houve perda.', 'Houve perda.', 'Houve troca e perda.', '', 'Houve também a troca.'] },
    { id: 'jb-fcc08', b: 'FCC', tipo: 'ME', s: 'ato', d: 1, k: 'jb-c1', pg: 'c-ccc', q: 'É exemplo de ato que não altera o patrimônio',
      alt: ['a compra de mercadoria a prazo.', 'a assinatura de um contrato de prestação de serviços futuros.', 'o pagamento de um fornecedor.', 'o recebimento de um aluguel do mês.', 'o saque de dinheiro no banco.'], gab: 1, com: 'O fato só surge na <b>execução</b>.', ex: ['Sobem ativo e passivo.', '', 'Caem ativo e passivo.', 'Sobem ativo e patrimônio líquido.', 'É troca no ativo.'] },
    { id: 'jb-ce10', b: 'Cebraspe', tipo: 'CE', s: 'ato', d: 2, k: 'jb-c2', q: 'Os atos administrativos relevantes podem ser controlados em contas de compensação.', gab: 'C', com: 'Exemplos: <b>avais</b> e contratos de valor alto.' },
    { id: 'jb-ce11', b: 'Cebraspe', tipo: 'CE', s: 'per', d: 1, k: 'jb-c4', pg: 'c', q: 'O fato permutativo altera o valor do patrimônio líquido.', gab: 'E', x: ['altera', 'não altera'], com: '<b>O correto seria:</b> ele só <b>troca</b> um elemento por outro.' },
    { id: 'jb-ce12', b: 'Cebraspe', tipo: 'CE', s: 'mod', d: 1, k: 'jb-c7', q: 'O fato modificativo altera o patrimônio líquido, para mais ou para menos.', gab: 'C', com: 'Ele pode ser <b>aumentativo</b> ou <b>diminutivo</b>.' },
    { id: 'jb-ce13', b: 'Cebraspe', tipo: 'CE', s: 'mis', d: 1, k: 'jb-c10', q: 'O fato misto reúne, ao mesmo tempo, uma permuta e uma alteração do patrimônio líquido.', gab: 'C', com: 'Também se chama fato <b>composto</b>.' },
    { id: 'jb-ce14', b: 'Cebraspe', tipo: 'CE', s: 'mis', d: 2, k: 'jb-c11', pg: 'i', q: 'O pagamento de duplicata com desconto obtido é fato misto diminutivo.', gab: 'E', x: ['diminutivo', 'aumentativo'], com: '<b>O correto seria:</b> o desconto é <b>ganho</b> para quem paga.' },
    { id: 'jb-ce15', b: 'Cebraspe', tipo: 'CE', s: 'cla', d: 2, k: 'jb-c14', pg: 'c', q: 'O pagamento de salários já registrados como obrigação é fato modificativo.', gab: 'E', x: ['modificativo', 'permutativo'], com: '<b>O correto seria:</b> o patrimônio líquido caiu antes, no registro da <b>despesa</b>.' },
    { id: 'jb-fgv08', b: 'FGV', tipo: 'ME', s: 'ato', d: 2, k: 'jb-c1', pg: '-iiii', q: 'Em uma semana, uma loja teve cinco acontecimentos. Só um deles é mero ato, sem efeito no patrimônio:',
      alt: ['a assinatura de contrato com um vendedor que começa no mês seguinte;', 'o pagamento da conta de luz;', 'o furto de mercadorias;', 'a venda à vista de um sofá;', 'a compra de móveis a prazo.'], gab: 0, com: 'Enquanto o vendedor não trabalha, <b>nada</b> muda no patrimônio.', ex: ['', 'Ele muda o patrimônio.', 'Ele muda o patrimônio.', 'Ela muda o patrimônio.', 'Ela muda o patrimônio.'] },
    { id: 'jb-fgv09', b: 'FGV', tipo: 'ME', s: 'ato', d: 2, k: 'jb-c3', pg: 'xxx-x', q: 'Um raio queimou um computador da empresa, sem seguro. O dono diz que nada há a registrar, pois não foi decisão dele. Ele está:',
      alt: ['certo, pois fato contábil depende de vontade;', 'certo, pois não houve pagamento;', 'errado, pois o raio aumentou o patrimônio;', 'errado, pois o patrimônio diminuiu;', 'certo, se o computador era velho, mas tinha valor contábil.'], gab: 3, com: 'É fato modificativo <b>diminutivo</b>.', ex: ['A vontade não é exigida.', 'O pagamento não é exigido.', 'Houve perda.', '', 'Havendo valor contábil, há perda a registrar.'] },
    { id: 'jb-fgv10', b: 'FGV', tipo: 'ME', s: 'per', d: 2, k: 'jb-c5', pg: 'xxxx-', q: 'Uma empresa comprou uma máquina a prazo por R$ 40 mil. O total do ativo aumentou, e o patrimônio líquido ficou igual. O fato é:',
      alt: ['modificativo aumentativo, pois o ativo cresceu;', 'misto aumentativo;', 'modificativo diminutivo, pois surgiu dívida;', 'mero ato administrativo;', 'permutativo, pois o patrimônio líquido não mudou.'], gab: 4, com: 'O que define o tipo é o <b>patrimônio líquido</b>.', ex: ['O ativo não é o critério.', 'Não houve ganho.', 'A dívida foi compensada pela máquina.', 'O patrimônio mudou de composição.', ''] },
    { id: 'jb-fgv11', b: 'FGV', tipo: 'ME', s: 'per', d: 3, k: 'jb-c6', pg: '-xxxx', q: 'Uma companhia usou R$ 100 mil de reservas de lucros para aumentar o capital. O efeito no patrimônio líquido é de:',
      alt: ['nenhuma mudança no total;', 'redução de R$ 100 mil;', 'aumento de R$ 100 mil;', 'aumento de R$ 200 mil;', 'aumento só se houver lucro no ano.'], gab: 0, com: 'A troca é <b>dentro</b> do patrimônio líquido.', ex: ['', 'O capital sobe no mesmo valor.', 'As reservas caem no mesmo valor.', 'As duas contas se compensam.', 'O lucro do ano não importa.'] },
    { id: 'jb-fgv12', b: 'FGV', tipo: 'ME', s: 'mod', d: 2, k: 'jb-c8', pg: 'x-xxx', q: 'Os sócios depositaram R$ 60 mil na conta da empresa, para cumprir o capital prometido. O fato é:',
      alt: ['permutativo;', 'modificativo aumentativo, sem ser receita;', 'misto aumentativo;', 'modificativo aumentativo, com receita de R$ 60 mil;', 'modificativo diminutivo.'], gab: 1, com: 'O patrimônio líquido sobe, mas o <b>lucro</b>, não.', ex: ['O patrimônio líquido aumenta.', '', 'Não houve troca.', 'Aporte de sócio não é receita.', 'O patrimônio líquido aumenta.'] },
    { id: 'jb-fgv13', b: 'FGV', tipo: 'ME', s: 'mis', d: 2, k: 'jb-c12', pg: 'cc-xx', q: 'Uma empresa pagou com atraso uma dívida de R$ 2.000, com R$ 80 de juros ainda não registrados. O ativo e o patrimônio líquido diminuem, respectivamente:',
      alt: ['R$ 2.000 e R$ 80;', 'R$ 2.080 e R$ 2.080;', 'R$ 2.080 e R$ 80;', 'R$ 2.000 e zero;', 'R$ 80 e R$ 2.000.'], gab: 2, com: 'O passivo cai <b>R$ 2.000</b>. Os R$ 80 são despesa.', ex: ['Saíram também os juros.', 'A dívida paga não reduz o patrimônio líquido.', '', 'Faltaram os juros.', 'Os valores não seguem o fato.'] },
    { id: 'jb-fgv14', b: 'FGV', tipo: 'ME', s: 'mis', d: 2, k: 'jb-c13', pg: 'c-cxx', q: 'Uma loja vendeu à vista, por R$ 900, mercadorias que custaram R$ 600. Sem contar tributos, o fato é:',
      alt: ['permutativo;', 'misto aumentativo de R$ 300;', 'misto diminutivo de R$ 300;', 'modificativo aumentativo de R$ 900;', 'misto aumentativo de R$ 900.'], gab: 1, com: 'Há troca de R$ 600 e <b>ganho</b> de R$ 300.', ex: ['Houve lucro.', '', 'Houve ganho, e não perda.', 'Houve também a saída do estoque.', 'O patrimônio líquido sobe só o lucro.'] },
    { id: 'jb-fgv15', b: 'FGV', tipo: 'ME', s: 'cla', d: 2, k: 'jb-c15', pg: 'xxxx-', q: 'Uma marcenaria recebeu R$ 3 mil para fazer um armário no mês seguinte. No recebimento, o fato é:',
      alt: ['modificativo aumentativo, pois entrou dinheiro;', 'misto aumentativo;', 'modificativo diminutivo;', 'mero ato;', 'permutativo, pois surge a obrigação de entregar o armário.'], gab: 4, com: 'A receita só vem com a <b>entrega</b>.', ex: ['Também surge uma dívida.', 'Ainda não houve ganho.', 'O patrimônio líquido não cai.', 'O dinheiro mudou o patrimônio.', ''] },
    { id: 'jb-fcc09', b: 'FCC', tipo: 'ME', s: 'ato', d: 2, k: 'jb-c2', pg: 'cc-cc', q: 'O aval concedido a terceiros, sem perda provável, pode ser controlado em contas',
      alt: ['de resultado.', 'do ativo circulante.', 'de compensação.', 'do patrimônio líquido.', 'do passivo circulante.'], gab: 2, com: 'Essas contas <b>não alteram</b> o patrimônio.', ex: ['Ainda não há despesa.', 'Ele não é um direito.', '', 'Ele não muda o patrimônio líquido.', 'Ainda não há dívida.'] },
    { id: 'jb-fcc10', b: 'FCC', tipo: 'ME', s: 'ato', d: 2, k: 'jb-c3', pg: 'xxx-x', q: 'A destruição de mercadorias por incêndio, sem seguro, é',
      alt: ['ato administrativo.', 'fato permutativo.', 'fato misto aumentativo.', 'fato modificativo diminutivo.', 'evento sem registro contábil.'], gab: 3, com: 'O ativo cai <b>sem nada</b> em troca.', ex: ['O patrimônio mudou.', 'O patrimônio líquido diminuiu.', 'Houve perda.', '', 'A perda deve ser registrada.'] },
    { id: 'jb-fcc11', b: 'FCC', tipo: 'ME', s: 'per', d: 2, k: 'jb-c5', pg: '-xxxx', q: 'No fato permutativo,',
      alt: ['o total do ativo pode mudar, mas o patrimônio líquido não.', 'o patrimônio líquido sempre aumenta.', 'o total do ativo nunca muda.', 'o passivo nunca muda.', 'há sempre receita.'], gab: 0, com: 'A compra <b>a prazo</b> é o melhor exemplo.', ex: ['', 'Ele não muda.', 'Na compra a prazo, ele aumenta.', 'Na compra a prazo, ele aumenta.', 'Não há receita nem despesa.'] },
    { id: 'jb-fcc12', b: 'FCC', tipo: 'ME', s: 'cla', d: 3, k: 'jb-c9', pg: 'ix-xx', q: 'A declaração e o pagamento de dividendos são, respectivamente, fatos',
      alt: ['permutativo e modificativo diminutivo.', 'modificativos diminutivos, os dois.', 'modificativo diminutivo e permutativo.', 'permutativos, os dois.', 'misto e modificativo aumentativo.'], gab: 2, com: 'Na declaração, surge a <b>dívida</b> com os sócios.', ex: ['A ordem está trocada.', 'No pagamento, o patrimônio líquido não muda.', '', 'Na declaração, o patrimônio líquido cai.', 'Não há aumento.'] },
    { id: 'jb-fcc13', b: 'FCC', tipo: 'ME', s: 'mis', d: 2, k: 'jb-c11', pg: 'xxxx-', q: 'O pagamento de uma duplicata de R$ 1.000, com desconto obtido de R$ 50, é fato',
      alt: ['permutativo.', 'misto diminutivo.', 'meramente administrativo.', 'modificativo diminutivo.', 'misto aumentativo.'], gab: 4, com: 'Sai R$ 950 do caixa e somem <b>R$ 1.000</b> de dívida.', ex: ['O patrimônio líquido aumenta.', 'O desconto é ganho.', 'O patrimônio mudou.', 'Há troca e ganho.', ''] },
    { id: 'jb-fcc14', b: 'FCC', tipo: 'ME', s: 'cla', d: 2, k: 'jb-c14', pg: '-xxxx', q: 'O pagamento, em julho, dos salários de junho, já registrados em junho, é fato',
      alt: ['permutativo.', 'misto diminutivo.', 'modificativo diminutivo.', 'modificativo aumentativo.', 'sem efeito no ativo.'], gab: 0, com: 'Em junho, o registro foi <b>modificativo diminutivo</b>.', ex: ['', 'Não há nova despesa.', 'Esse foi o efeito em junho.', 'Não há ganho.', 'O dinheiro sai do ativo.'] },
    { id: 'jb-fcc15', b: 'FCC', tipo: 'ME', s: 'cla', d: 2, k: 'jb-c15', pg: 'x-xxx', q: 'O recebimento de adiantamento de cliente provoca',
      alt: ['aumento do ativo e da receita.', 'aumento do ativo e do passivo.', 'aumento do patrimônio líquido.', 'diminuição do passivo.', 'diminuição do ativo.'], gab: 1, com: 'É fato <b>permutativo</b>.', ex: ['A receita vem na entrega.', '', 'Ele não muda.', 'A obrigação surge.', 'O caixa aumenta.'] }
  ]
});
