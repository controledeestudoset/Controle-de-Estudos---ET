/* Central de Estudos — Contabilidade Geral › Análise das demonstrações. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'cg-analise', revisado: '2026-12-27',
  fontes: 'Fórmulas usuais de análise das demonstrações contábeis, em resumo nosso; exemplos e questões próprios',
  novo: 1,
  resumo: [
    { t: '📏 Vertical e horizontal', ini: 'uma olha o peso de cada conta; a outra, a mudança no tempo.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Vertical</b><small>base: ativo total ou receita líquida</small>Quanto <b>pesa</b>?</div><div class="ce-vd"><b>Horizontal</b><small>base: um ano anterior</small>Quanto <b>mudou</b>?</div></div>
      <h4>Horizontal: vendas de 100, 150 e 180</h4>
      <div class="ce-cp"><div><b>Base fixa</b>Compara com o <b>primeiro</b> ano. Índice do terceiro ano: <b>180</b>.</div><div><b>Base móvel</b>Compara com o ano <b>logo antes</b>. Índice do terceiro ano: <b>120</b>.</div></div>`,
      av: ['<b>Índice não é crescimento.</b> Índice 120 é alta de <b>20%</b>. Índice 90 é queda de <b>10%</b>.', 'Veja se a base é <b>fixa</b> ou <b>móvel</b>: o índice muda.', 'Na vertical da DRE, a base é a receita <b>líquida</b>.'] },
    { t: '💧 Consegue pagar?', ini: 'os índices de liquidez comparam o que a empresa tem com o que deve.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Liquidez</th><th>Conta</th></tr></thead><tbody><tr><td><b>Imediata</b></td><td><b>Dispo&shy;nível</b> ÷ PC</td></tr><tr><td><b>Seca</b></td><td>(AC − <b>estoques</b>) ÷ PC</td></tr><tr><td><b>Corrente</b></td><td><b>AC</b> ÷ PC</td></tr><tr><td><b>Geral</b></td><td>(AC + <b>longo prazo</b>) ÷ (PC + PNC)</td></tr></tbody></table></div>
      <p><b>Siglas:</b> AC é ativo circulante; PC, passivo circulante; PNC, passivo não circulante.</p>
      <div class="ce-cx ce-az"><b>Corrente de 1,50</b>Há R$ 1,50 no curto prazo para cada R$ 1,00 de dívida de curto prazo.</div>`,
      av: ['A <b>seca</b> tira os <b>estoques</b>. A imediata usa só o disponível.', 'Pagou fornecedor com caixa? Se a corrente era <b>maior que 1</b>, ela <b>sobe</b>. Se era menor, <b>desce</b>.', 'Liquidez muito alta nem sempre é boa: pode haver dinheiro parado ou estoque demais.'] },
    { t: '⚖️ Quem financia a empresa', ini: 'aqui se compara o dinheiro dos outros com o dinheiro dos sócios.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Índice</th><th>Conta</th></tr></thead><tbody><tr><td>Endivida&shy;mento <b>geral</b></td><td>Dívidas ÷ <b>ativo</b></td></tr><tr><td><b>Grau</b> de endivida&shy;mento</td><td>Dívidas ÷ <b>PL</b></td></tr><tr><td><b>Compo&shy;sição</b></td><td><b>PC</b> ÷ dívidas</td></tr><tr><td><b>Imobili&shy;zação</b> do PL</td><td>Ativo fixo ÷ <b>PL</b></td></tr></tbody></table></div>
      <p><b>Dívidas</b> são PC + PNC. <b>Ativo fixo</b> costuma ser investimentos + imobilizado + intangível.</p>
      <div class="ce-cx ce-az"><b>🧮 Exemplo: PC 100, PNC 300 e PL 600</b><ul><li>Geral: 400 ÷ 1.000 = <b>40%</b></li><li>Grau: 400 ÷ 600 = <b>66,7%</b></li><li>Composição: 100 ÷ 400 = <b>25%</b></li></ul></div>`,
      av: ['O <b>geral</b> divide pelo ativo. O <b>grau</b> divide pelo PL.', '<b>Composição alta</b> é aperto: muita dívida vence <b>logo</b>.', 'Some o passivo circulante <b>e</b> o não circulante para achar as dívidas.'] },
    { t: '💰 Vale a pena?', ini: 'os índices de retorno comparam o lucro com o que foi usado para obtê-lo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Índice</th><th>Conta</th></tr></thead><tbody><tr><td><b>Margem</b></td><td>Lucro ÷ <b>vendas</b></td></tr><tr><td><b>Giro</b></td><td>Vendas ÷ <b>ativo</b></td></tr><tr><td><b>Retorno do ativo</b></td><td>Lucro ÷ <b>ativo</b></td></tr><tr><td><b>Retorno do PL</b></td><td>Lucro ÷ <b>PL</b></td></tr></tbody></table></div>
      <div class="ce-cx ce-az"><b>🧮 Atalho: margem × giro = retorno do ativo</b>Margem de 4% e giro de 2,5: retorno de <b>10%</b>.</div>
      <div class="ce-cp"><div class="ce-vd"><b>O ativo rende mais que a dívida custa</b>O retorno dos sócios <b>sobe</b>.</div><div class="ce-vm"><b>Rende menos</b>O retorno dos sócios <b>cai</b>.</div></div>`,
      av: ['<b>EBITDA</b> não é o caixa da empresa. É o lucro antes de <b>juros</b>, <b>impostos</b> sobre o lucro, <b>depreciação</b> e amortização.', 'Retorno do <b>ativo</b> e retorno do <b>PL</b> têm divisores diferentes.', 'Dívida nem sempre é ruim: depende do <b>custo</b> dela.'] },
    { t: '🔄 Quanto tempo o dinheiro fica fora', ini: 'conte os dias entre comprar, vender, receber e pagar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Prazo médio</th><th>Conta × 360</th></tr></thead><tbody><tr><td><b>Estoque</b></td><td>Estoque ÷ <b>custo das vendas</b></td></tr><tr><td><b>Recebi&shy;mento</b></td><td>Clientes ÷ <b>vendas</b></td></tr><tr><td><b>Paga&shy;mento</b></td><td>Fornece&shy;dores ÷ <b>compras</b></td></tr></tbody></table></div>
      <div class="ce-cx ce-am"><b>Ciclo operacional</b>estoque + recebimento</div>
      <div class="ce-cx ce-az"><b>Ciclo financeiro</b>ciclo operacional <b>−</b> pagamento. São os dias que a empresa precisa <b>financiar</b>.</div>
      <h4>Exemplo: estoque de 40 dias, recebimento de 30 e pagamento de 25</h4>
      <div class="ce-fx"><div class="ce-am"><b>Operacional</b><span>40 + 30 = <b>70</b></span></div><div class="ce-az"><b>Financeiro</b><span>70 − 25 = <b>45</b></span></div></div>`,
      av: ['Cada prazo tem seu divisor: <b>custo das vendas</b>, <b>vendas</b> e <b>compras</b>.', 'O pagamento é <b>subtraído</b>: prazo maior com fornecedor ajuda.', '<b>Giro</b> é o inverso do prazo: 360 ÷ 40 dias = <b>9</b> vezes. <b>Capital circulante líquido</b> é AC <b>−</b> PC.'] }
  ],
  bizus: ['Vertical pesa; horizontal compara anos.', 'Seca é sem estoque.', 'Composição: quanto da dívida vence logo.', 'Margem vezes giro dá o retorno do ativo.', 'Financeiro é o operacional menos o prazo do fornecedor.'],
  jogos: [
    { id: 'jx-j1', tipo: 'liga', t: 'Vertical ou horizontal?', op: ['Vertical', 'Horizontal'], itens: [
      { q: 'As vendas subiram 8% em um ano', r: 1, e: 'Compara dois períodos.' }, { q: 'O estoque é 30% do ativo', r: 0, e: 'Mostra o peso da conta.' }] },
    { id: 'jx-j2', tipo: 'liga', t: 'Qual liquidez?', op: ['Imediata', 'Seca', 'Geral'], itens: [
      { q: 'Tira os estoques', r: 1, e: 'Não depende de vender.' }, { q: 'Só usa o disponível', r: 0, e: 'É a mais exigente.' }, { q: 'Inclui o longo prazo', r: 2, e: 'Olha as dívidas todas.' }] },
    { id: 'jx-j3', tipo: 'liga', t: 'Divide por quê?', op: ['Ativo', 'Patrimônio líquido'], itens: [
      { q: 'Grau de endividamento', r: 1, e: 'Terceiros contra sócios.' }, { q: 'Endividamento geral', r: 0, e: 'Parte do ativo que é de terceiros.' }] },
    { id: 'jx-j4', tipo: 'liga', t: 'Margem ou giro?', op: ['Margem', 'Giro'], itens: [
      { q: 'Vende muito com poucos bens', r: 1, e: 'O ativo trabalha rápido.' }, { q: 'Ganha muito em cada venda', r: 0, e: 'Sobra mais lucro por real vendido.' }] },
    { id: 'jx-j5', tipo: 'liga', t: 'O ciclo financeiro sobe ou desce?', op: ['Sobe', 'Desce'], itens: [
      { q: 'O fornecedor deu mais prazo', r: 1, e: 'O dinheiro sai mais tarde.' }, { q: 'O cliente demora mais a pagar', r: 0, e: 'O dinheiro entra mais tarde.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['avh', 'Vertical e horizontal'], ['liq', 'Liquidez'], ['end', 'Endividamento'], ['ren', 'Rentabilidade'], ['pra', 'Prazos e ciclos']],
  tec: [],
  cards: [
    { id: 'jx-c1', f: 'Análise vertical × horizontal?', v: '• Vertical: <b>peso</b> da conta<br>• Horizontal: mudança no <b>tempo</b>' },
    { id: 'jx-c2', f: 'Base fixa × móvel?', v: '• Fixa: <b>primeiro</b> ano<br>• Móvel: ano <b>anterior</b>' },
    { id: 'jx-c3', f: 'Índice 115 quer dizer?', v: 'Alta de <b>15%</b>' },
    { id: 'jx-c4', f: 'Liquidez corrente?', v: 'AC <b>÷</b> PC' },
    { id: 'jx-c5', f: 'Liquidez seca?', v: '(AC <b>− estoques</b>) ÷ PC' },
    { id: 'jx-c6', f: 'Liquidez geral?', v: '(AC + realizável a <b>longo prazo</b>) ÷ (PC + PNC)' },
    { id: 'jx-c7', f: 'Pagar dívida de curto prazo com caixa: e a corrente?', v: '• Era maior que 1: <b>sobe</b><br>• Era menor: <b>desce</b>' },
    { id: 'jx-c8', f: 'Endividamento geral × grau?', v: '• Geral: dívidas ÷ <b>ativo</b><br>• Grau: dívidas ÷ <b>PL</b>' },
    { id: 'jx-c9', f: 'Composição do endividamento?', v: 'PC <b>÷</b> dívidas totais' },
    { id: 'jx-c10', f: 'Margem × giro?', v: '• Lucro ÷ <b>vendas</b><br>• Vendas ÷ <b>ativo</b>' },
    { id: 'jx-c11', f: 'Retorno do patrimônio líquido?', v: 'Lucro <b>÷</b> PL' },
    { id: 'jx-c12', f: 'Quando a dívida aumenta o retorno dos sócios?', v: 'Se o ativo rende <b>mais</b> do que ela custa' },
    { id: 'jx-c13', f: 'O que é EBITDA?', v: 'Lucro antes de juros, impostos, <b>depreciação</b> e amortização' },
    { id: 'jx-c14', f: 'Ciclo operacional × financeiro?', v: '• Operacional: estoque + recebimento<br>• Financeiro: <b>−</b> pagamento' },
    { id: 'jx-c15', f: 'Prazo médio do estoque?', v: 'Estoque ÷ <b>custo das vendas</b> × 360' },
    { id: 'jx-c16', f: 'Capital circulante líquido?', v: 'AC <b>−</b> PC' }
  ],
  questoes: [
    { id: 'jx-ce01', b: 'Cebraspe', tipo: 'CE', s: 'avh', d: 2, k: 'jx-c1', q: 'A análise vertical mostra quanto cada conta representa em relação a um total do mesmo período.', gab: 'C', com: 'A <b>horizontal</b> é que compara períodos.' },
    { id: 'jx-ce02', b: 'Cebraspe', tipo: 'CE', s: 'avh', d: 3, k: 'jx-c3', pg: 'i', q: 'Na análise horizontal, o índice 130 indica que a conta cresceu 130%.', gab: 'E', x: ['130%', '30%'], com: '<b>O correto seria:</b> é preciso <b>tirar 100</b> do índice.' },
    { id: 'jx-ce03', b: 'Cebraspe', tipo: 'CE', s: 'liq', d: 3, k: 'jx-c5', pg: 'x', q: 'A liquidez seca retira as contas a receber do ativo circulante.', gab: 'E', x: ['as contas a receber', 'os estoques'], com: '<b>O correto seria:</b> ela mostra se dá para pagar <b>sem vender</b> mercadoria.' },
    { id: 'jx-ce04', b: 'Cebraspe', tipo: 'CE', s: 'liq', d: 3, k: 'jx-c7', q: 'Se a liquidez corrente é maior que 1, pagar um fornecedor com dinheiro em caixa aumenta esse índice.', gab: 'C', com: 'Os dois lados caem pelo <b>mesmo valor</b>, e o menor sente mais.' },
    { id: 'jx-ce05', b: 'Cebraspe', tipo: 'CE', s: 'end', d: 3, k: 'jx-c9', q: 'A composição do endividamento mostra a parte das dívidas que vence no curto prazo.', gab: 'C', com: 'Quanto <b>maior</b>, mais apertado é o prazo.' },
    { id: 'jx-ce06', b: 'Cebraspe', tipo: 'CE', s: 'end', d: 3, k: 'jx-c8', pg: 't', q: 'O endividamento geral divide as dívidas totais pelo patrimônio líquido.', gab: 'E', x: ['patrimônio líquido', 'ativo total'], com: '<b>O correto seria:</b> dividir pelo patrimônio líquido dá o <b>grau</b> de endividamento.' },
    { id: 'jx-ce07', b: 'Cebraspe', tipo: 'CE', s: 'ren', d: 3, k: 'jx-c12', q: 'O endividamento pode aumentar o retorno dos sócios quando o ativo rende mais do que o custo da dívida.', gab: 'C', com: 'A <b>sobra</b> fica com eles.' },
    { id: 'jx-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ren', d: 3, k: 'jx-c13', pg: 'c', q: 'O EBITDA é calculado depois de descontar a depreciação e a amortização.', gab: 'E', x: ['depois de descontar a depreciação', 'antes de descontar a depreciação'], com: '<b>O correto seria:</b> o nome já diz: lucro <b>antes</b> de juros, impostos, depreciação e amortização.' },
    { id: 'jx-ce09', b: 'Cebraspe', tipo: 'CE', s: 'pra', d: 3, k: 'jx-c14', q: 'Se o prazo dado pelos fornecedores aumenta e o resto não muda, o ciclo financeiro diminui.', gab: 'C', com: 'O fornecedor passa a <b>financiar</b> mais dias.' },
    { id: 'jx-fgv01', b: 'FGV', tipo: 'ME', s: 'liq', d: 3, k: 'jx-c5', pg: 'cc-cc', q: 'Uma empresa tem ativo circulante de R$ 300.000, dos quais R$ 120.000 são estoques, e passivo circulante de R$ 150.000. A liquidez seca é de:',
      alt: ['0,50;', '0,80;', '1,20;', '2,00;', '2,80.'], gab: 2, com: '180.000 ÷ <b>150.000</b>.', ex: ['Inverte a liquidez corrente.', 'Divide só os estoques.', '', 'É a liquidez corrente.', 'Soma os estoques em vez de tirar.'] },
    { id: 'jx-fgv02', b: 'FGV', tipo: 'ME', s: 'liq', d: 3, k: 'jx-c7', pg: 'c-ccc', q: 'Uma empresa tem ativo circulante de R$ 200.000 e passivo circulante de R$ 100.000. Ela paga R$ 50.000 a fornecedores com dinheiro do caixa. A liquidez corrente:',
      alt: ['não muda, pois os dois lados caem igual;', 'sobe de 2,00 para 3,00;', 'sobe de 2,00 para 4,00;', 'cai de 2,00 para 1,50;', 'cai de 2,00 para 1,00.'], gab: 1, com: 'De 200 ÷ 100 para <b>150 ÷ 50</b>.', ex: ['A queda igual muda a divisão.', '', 'Esquece a queda do ativo.', 'Esquece a queda do passivo.', 'Os novos valores são 150 e 50.'] },
    { id: 'jx-fgv03', b: 'FGV', tipo: 'ME', s: 'end', d: 3, k: 'jx-c8', pg: 'c-ccc', q: 'Uma empresa tem passivo circulante de R$ 200.000, passivo não circulante de R$ 100.000 e patrimônio líquido de R$ 500.000. O endividamento geral é de:',
      alt: ['25,0%;', '37,5%;', '60,0%;', '62,5%;', '66,7%.'], gab: 1, com: '300.000 ÷ <b>800.000</b>.', ex: ['Usa só o passivo circulante.', '', 'Divide pelo patrimônio líquido.', 'É a parte dos sócios.', 'É a composição do endividamento.'] },
    { id: 'jx-fgv04', b: 'FGV', tipo: 'ME', s: 'ren', d: 3, k: 'jx-c11', pg: 'ccc-c', q: 'Uma empresa lucrou R$ 60.000, com vendas de R$ 1.200.000, ativo médio de R$ 400.000 e patrimônio líquido médio de R$ 240.000. O retorno sobre o patrimônio líquido é de:',
      alt: ['5%;', '15%;', '20%;', '25%;', '60%.'], gab: 3, com: '60.000 ÷ <b>240.000</b>.', ex: ['É a margem líquida.', 'É o retorno sobre o ativo.', 'Divide o patrimônio pelas vendas.', '', 'Divide o patrimônio pelo ativo.'] },
    { id: 'jx-fgv05', b: 'FGV', tipo: 'ME', s: 'pra', d: 3, k: 'jx-c14', pg: 'cc-cc', q: 'Em uma empresa, o estoque fica 50 dias, os clientes pagam em 40 dias, e os fornecedores são pagos em 30 dias. O ciclo financeiro é de:',
      alt: ['10 dias;', '20 dias;', '60 dias;', '90 dias;', '120 dias.'], gab: 2, com: '50 + 40 − <b>30</b>.', ex: ['Esquece o estoque.', 'Esquece o prazo dos clientes.', '', 'É o ciclo operacional.', 'Soma o prazo dos fornecedores.'] },
    { id: 'jx-fgv06', b: 'FGV', tipo: 'ME', s: 'avh', d: 3, k: 'jx-c2', pg: '-cccc', q: 'As vendas de uma empresa foram de R$ 500.000, R$ 650.000 e R$ 780.000 em três anos seguidos. Na análise horizontal de base móvel, o crescimento no terceiro ano foi de:',
      alt: ['20%;', '30%;', '56%;', '120%;', '156%.'], gab: 0, com: '780.000 ÷ 650.000 = <b>1,20</b>.', ex: ['', 'É o crescimento do segundo ano.', 'Usa a base fixa.', 'É o índice, e não o crescimento.', 'É o índice de base fixa.'] },
    { id: 'jx-fgv07', b: 'FGV', tipo: 'ME', s: 'pra', d: 3, k: 'jx-c15', pg: 'cc-cc', q: 'Uma loja teve vendas de R$ 320.000, custo das vendas de R$ 240.000 e estoque médio de R$ 40.000. No ano de 360 dias, o prazo médio do estoque é de:',
      alt: ['6 dias;', '45 dias;', '60 dias;', '66 dias;', '180 dias.'], gab: 2, com: '40.000 ÷ <b>240.000</b> × 360.', ex: ['É o giro, que se mede em vezes.', 'Usa as vendas no lugar do custo.', '', 'Soma o giro ao prazo.', 'Usa o lucro bruto no lugar do custo.'] },
    { id: 'jx-fcc01', b: 'FCC', tipo: 'ME', s: 'liq', d: 2, k: 'jx-c4', pg: 'cccc-', q: 'O índice que compara o ativo circulante com o passivo circulante é a liquidez',
      alt: ['geral.', 'imediata.', 'seca.', 'real.', 'corrente.'], gab: 4, com: 'É o índice de curto prazo mais <b>usado</b>.', ex: ['Inclui o longo prazo.', 'Usa só o disponível.', 'Tira os estoques.', 'Não é um dos índices usuais.', ''] },
    { id: 'jx-fcc02', b: 'FCC', tipo: 'ME', s: 'liq', d: 3, k: 'jx-c6', pg: 'cc-cc', q: 'A liquidez geral difere da corrente porque inclui',
      alt: ['só os estoques.', 'o imobilizado e o intangível.', 'o realizável a longo prazo e o passivo não circulante.', 'o patrimônio líquido.', 'as vendas do período.'], gab: 2, com: 'Ela olha <b>todas</b> as dívidas.', ex: ['Eles já estão na corrente.', 'O ativo fixo fica de fora.', '', 'Ele não é dívida.', 'Ela usa só o balanço.'] },
    { id: 'jx-fcc03', b: 'FCC', tipo: 'ME', s: 'ren', d: 2, k: 'jx-c10', pg: '-cccc', q: 'O giro do ativo é obtido pela divisão',
      alt: ['das vendas pelo ativo.', 'do lucro pelo ativo.', 'do ativo pelo patrimônio líquido.', 'do passivo pelo ativo.', 'do lucro pelas vendas.'], gab: 0, com: 'Mostra quantas vezes o ativo <b>virou venda</b>.', ex: ['', 'É o retorno do ativo.', 'Mede o uso de dívida.', 'É o endividamento geral.', 'É a margem.'] },
    { id: 'jx-fcc04', b: 'FCC', tipo: 'ME', s: 'ren', d: 3, k: 'jx-c10', pg: 'ccc-c', q: 'Uma empresa com margem de 6% e giro do ativo de 2 vezes tem retorno sobre o ativo de',
      alt: ['3%.', '4%.', '8%.', '12%.', '36%.'], gab: 3, com: 'Margem <b>×</b> giro.', ex: ['Divide em vez de multiplicar.', 'Subtrai em vez de multiplicar.', 'Soma em vez de multiplicar.', '', 'Eleva a margem ao quadrado.'] },
    { id: 'jx-fcc05', b: 'FCC', tipo: 'ME', s: 'avh', d: 2, k: 'jx-c1', pg: 'ccc-c', q: 'Na análise vertical da demonstração do resultado, a base usual é',
      alt: ['o lucro líquido.', 'o ativo total.', 'o patrimônio líquido.', 'a receita líquida de vendas.', 'o custo das vendas.'], gab: 3, com: 'Ela vale <b>100%</b>.', ex: ['Ele é medido sobre a base.', 'É a base no balanço.', 'É conta do balanço.', '', 'Ele é medido sobre a base.'] },
    { id: 'jx-fcc06', b: 'FCC', tipo: 'ME', s: 'pra', d: 3, k: 'jx-c14', pg: 'c-ccc', q: 'O ciclo operacional é a soma dos prazos médios',
      alt: ['de recebimento e de pagamento.', 'do estoque e de recebimento.', 'do estoque e de pagamento.', 'do estoque, de recebimento e de pagamento.', 'de pagamento e de depreciação.'], gab: 1, com: 'Vai da <b>compra</b> até o dinheiro do cliente.', ex: ['O pagamento não entra na soma.', '', 'O pagamento não entra na soma.', 'O pagamento é tirado, no ciclo financeiro.', 'Nenhum dos dois entra.'] },
    { id: 'jx-fcc07', b: 'FCC', tipo: 'ME', s: 'end', d: 3, k: 'jx-c9', pg: 'c-ccc', q: 'Uma empresa deve R$ 90.000 no curto prazo e R$ 210.000 no longo prazo. A composição do endividamento é de',
      alt: ['21%.', '30%.', '43%.', '70%.', '90%.'], gab: 1, com: '90.000 ÷ <b>300.000</b>.', ex: ['Não resulta dos valores dados.', '', 'Divide o curto pelo longo prazo.', 'É a parte de longo prazo.', 'Não resulta dos valores dados.'] },
    { id: 'jx-fcc08', b: 'FCC', tipo: 'ME', s: 'pra', d: 1, k: 'jx-c16', pg: 'cccc-', q: 'O capital circulante líquido corresponde',
      alt: ['à soma do ativo e do passivo circulantes.', 'ao ativo total menos o passivo total.', 'ao capital social menos os prejuízos.', 'ao dinheiro em caixa.', 'ao ativo circulante menos o passivo circulante.'], gab: 4, com: 'É a <b>folga</b> de curto prazo.', ex: ['É uma diferença.', 'É o patrimônio líquido.', 'Trata do patrimônio líquido.', 'É só parte do ativo circulante.', ''] },
    { id: 'jx-ce10', b: 'Cebraspe', tipo: 'CE', s: 'avh', d: 2, k: 'jx-c2', pg: 'i', q: 'Na análise horizontal de base fixa, cada ano é comparado com o ano anterior.', gab: 'E', x: ['com o ano anterior', 'com o primeiro ano da série'], com: '<b>O correto seria:</b> comparar com o ano anterior é usar base <b>móvel</b>.' },
    { id: 'jx-ce11', b: 'Cebraspe', tipo: 'CE', s: 'liq', d: 1, k: 'jx-c4', q: 'Com ativo circulante de R$ 90 mil e passivo circulante de R$ 60 mil, a liquidez corrente é de 1,5.', gab: 'C', com: 'Há R$ 1,50 no circulante para cada <b>R$ 1,00</b> de dívida curta.' },
    { id: 'jx-ce12', b: 'Cebraspe', tipo: 'CE', s: 'liq', d: 2, k: 'jx-c6', pg: 'c', q: 'A liquidez geral divide o ativo total pelo passivo circulante.', gab: 'E', x: ['o ativo total pelo passivo circulante', 'a soma do ativo circulante e do realizável a longo prazo pela soma do passivo circulante e do não circulante'], com: '<b>O correto seria:</b> ficam fora os investimentos, o <b>imobilizado</b> e o intangível.' },
    { id: 'jx-ce13', b: 'Cebraspe', tipo: 'CE', s: 'ren', d: 2, k: 'jx-c10', q: 'A margem líquida compara o lucro com as vendas, e o giro do ativo compara as vendas com o ativo.', gab: 'C', com: 'Margem <b>×</b> giro dá o retorno sobre o ativo.' },
    { id: 'jx-ce14', b: 'Cebraspe', tipo: 'CE', s: 'ren', d: 1, k: 'jx-c11', pg: 'c', q: 'O retorno sobre o patrimônio líquido é a divisão do lucro líquido pelas vendas.', gab: 'E', x: ['pelas vendas', 'pelo patrimônio líquido'], com: '<b>O correto seria:</b> dividir pelas vendas dá a <b>margem</b>.' },
    { id: 'jx-ce15', b: 'Cebraspe', tipo: 'CE', s: 'pra', d: 2, k: 'jx-c15', q: 'O prazo médio de estocagem compara o estoque médio com o custo das vendas.', gab: 'C', com: 'Multiplica-se por <b>360</b> para ter o resultado em dias.' },
    { id: 'jx-ce16', b: 'Cebraspe', tipo: 'CE', s: 'liq', d: 2, k: 'jx-c16', pg: 'c', q: 'O capital circulante líquido é o ativo circulante dividido pelo passivo circulante.', gab: 'E', x: ['dividido pelo', 'menos o'], com: '<b>O correto seria:</b> ele é um <b>valor</b> em reais, e não um índice.' },
    { id: 'jx-fgv08', b: 'FGV', tipo: 'ME', s: 'avh', d: 2, k: 'jx-c1', pg: 'ixxx-', q: 'Uma analista escreveu: “os estoques são 25% do ativo” e “os estoques cresceram 10% em um ano”. As frases vêm, respectivamente, da análise:',
      alt: ['horizontal e vertical;', 'vertical, as duas;', 'de liquidez e de giro;', 'horizontal, as duas;', 'vertical e horizontal.'], gab: 4, com: 'Uma vê o <b>peso</b>, e a outra, o tempo.', ex: ['A ordem está trocada.', 'A segunda vê o tempo.', 'As frases não são índices desse tipo.', 'A primeira vê o peso.', ''] },
    { id: 'jx-fgv09', b: 'FGV', tipo: 'ME', s: 'avh', d: 2, k: 'jx-c3', pg: 'cc-xx', q: 'As vendas de uma loja foram de R$ 400 mil no ano-base e de R$ 340 mil neste ano. O índice da análise horizontal é:',
      alt: ['60, com queda de 40%;', '115, com alta de 15%;', '85, com queda de 15%;', '118, com alta de 18%;', '15, com queda de 85%.'], gab: 2, com: 'A conta é <b>340 ÷ 400 × 100</b>.', ex: ['A queda foi de R$ 60 mil, e não o índice.', 'As vendas caíram.', '', 'A divisão está invertida.', 'Esse é o tamanho da queda.'] },
    { id: 'jx-fgv10', b: 'FGV', tipo: 'ME', s: 'liq', d: 2, k: 'jx-c4', pg: 'c-cxx', q: 'Em R$ mil, uma empresa tem caixa de 40, clientes de 60, estoques de 100, imobilizado de 300 e passivo circulante de 160. A liquidez corrente é de:',
      alt: ['0,25;', '1,25;', '0,63;', '3,13;', '0,80.'], gab: 1, com: 'O ativo circulante é de <b>200</b>.', ex: ['Só o caixa foi usado.', '', 'Faltaram os estoques.', 'O imobilizado não entra.', 'A divisão está invertida.'] },
    { id: 'jx-fgv11', b: 'FGV', tipo: 'ME', s: 'liq', d: 2, k: 'jx-c6', pg: 'ccx-x', q: 'Em R$ mil, uma empresa tem ativo circulante de 150, realizável a longo prazo de 50, imobilizado de 400, passivo circulante de 100 e passivo não circulante de 150. A liquidez geral é de:',
      alt: ['1,50;', '0,60;', '2,40;', '0,80;', '2,00.'], gab: 3, com: 'A conta é <b>200 ÷ 250</b>.', ex: ['Essa é a corrente.', 'Faltou o realizável a longo prazo.', 'O imobilizado não entra.', '', 'Faltou o passivo não circulante.'] },
    { id: 'jx-fgv12', b: 'FGV', tipo: 'ME', s: 'end', d: 2, k: 'jx-c9', pg: 'x-xxx', q: 'Duas empresas devem R$ 500 mil cada. Na primeira, 80% vencem no curto prazo; na segunda, 20%. Só por esse dado, a primeira:',
      alt: ['deve mais no total;', 'tem composição do endividamento pior, com pressão maior no curto prazo;', 'tem mais lucro;', 'tem patrimônio líquido menor;', 'tem composição do endividamento melhor.'], gab: 1, com: 'Quanto maior esse índice, <b>menos tempo</b> para pagar.', ex: ['O total é igual.', '', 'O dado não fala de lucro.', 'O dado não fala do patrimônio líquido.', 'O prazo dela é mais curto.'] },
    { id: 'jx-fgv13', b: 'FGV', tipo: 'ME', s: 'ren', d: 2, k: 'jx-c10', pg: 'ccxx-', q: 'Uma loja vendeu R$ 600 mil, lucrou R$ 30 mil e tem ativo médio de R$ 200 mil. A margem líquida e o giro do ativo são de:',
      alt: ['15% e 3 vezes;', '5% e 0,33 vez;', '20% e 3 vezes;', '3% e 5 vezes;', '5% e 3 vezes.'], gab: 4, com: 'O retorno sobre o ativo é <b>5% × 3 = 15%</b>.', ex: ['Os 15% são o retorno sobre o ativo.', 'O giro está invertido.', 'A margem está invertida.', 'Os números estão trocados.', ''] },
    { id: 'jx-fgv14', b: 'FGV', tipo: 'ME', s: 'end', d: 3, k: 'jx-c12', pg: '-xxxx', q: 'O ativo de uma empresa rende 12% ao ano. Ela pode tomar dinheiro a 8% ou a 15% ao ano, para investir igual. Sem contar tributos, o retorno dos sócios:',
      alt: ['sobe com a dívida de 8% e cai com a de 15%;', 'cai nos dois casos;', 'sobe nos dois casos;', 'cai com a dívida de 8% e sobe com a de 15%;', 'não muda.'], gab: 0, com: 'É a <b>alavancagem financeira</b>.', ex: ['', 'A de 8% custa menos do que rende.', 'A de 15% custa mais do que rende.', 'A ordem está trocada.', 'O custo da dívida importa.'] },
    { id: 'jx-fgv15', b: 'FGV', tipo: 'ME', s: 'ren', d: 2, k: 'jx-c13', pg: 'cc-xx', q: 'Em R$ mil, uma empresa teve lucro líquido de 50, tributos sobre o lucro de 20, despesa financeira líquida de 15 e depreciação e amortização de 25. O EBITDA é de:',
      alt: ['60;', '85;', '110;', '95;', '−10.'], gab: 2, com: 'A conta é <b>50 + 20 + 15 + 25</b>.', ex: ['Há valores que deviam ser somados.', 'Faltou somar a depreciação.', '', 'Faltou somar os juros.', 'Os valores se somam ao lucro.'] },
    { id: 'jx-fgv16', b: 'FGV', tipo: 'ME', s: 'liq', d: 2, k: 'jx-c16', pg: 'ccx-x', q: 'O capital circulante líquido de uma empresa é de R$ 35 mil, e o passivo circulante, de R$ 90 mil. O ativo circulante é de:',
      alt: ['R$ 55 mil;', 'R$ 90 mil;', 'R$ 35 mil;', 'R$ 125 mil;', 'R$ 315 mil.'], gab: 3, com: 'A conta é <b>125 − 90 = 35</b>.', ex: ['O valor se soma ao passivo.', 'Esse é o passivo.', 'Esse é o capital circulante líquido.', '', 'A conta é de diferença, e não de produto.'] },
    { id: 'jx-fcc09', b: 'FCC', tipo: 'ME', s: 'avh', d: 2, k: 'jx-c2', pg: 'ccc-c', q: 'As vendas foram de R$ 100.000, R$ 120.000 e R$ 150.000 em três anos. Na base fixa, o índice do terceiro ano é',
      alt: ['120.', '125.', '130.', '150.', '50.'], gab: 3, com: 'Na base <b>móvel</b>, seria 125.', ex: ['Esse é o do segundo ano.', 'Esse é o de base móvel.', 'A conta não usa os dados.', '', 'Essa é a alta, e não o índice.'] },
    { id: 'jx-fcc10', b: 'FCC', tipo: 'ME', s: 'avh', d: 1, k: 'jx-c3', pg: 'x-xxx', q: 'Na análise horizontal, com base 100, o índice 92 indica',
      alt: ['alta de 92%.', 'queda de 8%.', 'alta de 8%.', 'queda de 92%.', 'peso de 92% no ativo.'], gab: 1, com: 'Compara-se sempre com <b>100</b>.', ex: ['O índice está abaixo de 100.', '', 'O índice está abaixo de 100.', 'A queda é o que falta para 100.', 'Isso é análise vertical.'] },
    { id: 'jx-fcc11', b: 'FCC', tipo: 'ME', s: 'liq', d: 1, k: 'jx-c5', pg: '-cccc', q: 'No cálculo da liquidez seca, retiram-se do ativo circulante',
      alt: ['os estoques.', 'os clientes.', 'as disponibilidades.', 'os imóveis.', 'as marcas.'], gab: 0, com: 'Eles ainda precisam ser <b>vendidos</b>.', ex: ['', 'Eles ficam.', 'Elas ficam.', 'Eles não estão no circulante.', 'Elas não estão no circulante.'] },
    { id: 'jx-fcc12', b: 'FCC', tipo: 'ME', s: 'liq', d: 3, k: 'jx-c7', pg: 'xxxx-', q: 'Uma empresa com liquidez corrente de 0,8 paga parte dos fornecedores com dinheiro em caixa. O índice',
      alt: ['aumenta.', 'não muda.', 'dobra.', 'passa a 1.', 'diminui.'], gab: 4, com: 'Exemplo: 80 ÷ 100 vira <b>60 ÷ 80</b>, que é 0,75.', ex: ['Isso ocorre se ele for maior que 1.', 'Isso ocorre se ele for igual a 1.', 'Ele cai.', 'Ele se afasta de 1.', ''] },
    { id: 'jx-fcc13', b: 'FCC', tipo: 'ME', s: 'end', d: 2, k: 'jx-c8', pg: 'cc-cc', q: 'Em R$ mil, uma empresa tem dívidas totais de 240 e patrimônio líquido de 160. O endividamento geral, sobre o ativo, é de',
      alt: ['40%.', '150%.', '60%.', '67%.', '24%.'], gab: 2, com: 'O ativo é de <b>400</b>.', ex: ['Esse é o peso do patrimônio líquido.', 'Esse é o grau de endividamento.', '', 'A divisão está invertida.', 'A conta não usa o ativo.'] },
    { id: 'jx-fcc14', b: 'FCC', tipo: 'ME', s: 'ren', d: 1, k: 'jx-c11', pg: '-cccc', q: 'O índice que mede o ganho dos sócios sobre o capital próprio é',
      alt: ['o retorno sobre o patrimônio líquido.', 'o giro do ativo.', 'a margem líquida.', 'a liquidez geral.', 'a composição do endividamento.'], gab: 0, com: 'Ele é conhecido pela sigla <b>ROE</b>.', ex: ['', 'Ele compara as vendas com o ativo.', 'Ela compara o lucro com as vendas.', 'Ela mede a capacidade de pagar.', 'Ela mede o prazo das dívidas.'] },
    { id: 'jx-fcc15', b: 'FCC', tipo: 'ME', s: 'end', d: 2, k: 'jx-c12', pg: 'xx-xx', q: 'O uso de capital de terceiros aumenta o retorno dos sócios quando',
      alt: ['o custo da dívida é maior que o retorno do ativo.', 'a empresa não tem lucro.', 'o retorno do ativo é maior que o custo da dívida.', 'a dívida é de curto prazo.', 'o giro do ativo é menor que 1.'], gab: 2, com: 'A diferença <b>fica</b> com os sócios.', ex: ['Nesse caso, o retorno cai.', 'Sem lucro, não há ganho a aumentar.', '', 'O prazo não decide.', 'O giro sozinho não decide.'] },
    { id: 'jx-fcc16', b: 'FCC', tipo: 'ME', s: 'ren', d: 2, k: 'jx-c13', pg: 'xxxx-', q: 'O EBITDA corresponde ao resultado antes',
      alt: ['só dos tributos sobre o lucro.', 'só da depreciação.', 'das despesas com vendas.', 'do custo das vendas.', 'dos juros, dos tributos sobre o lucro, da depreciação e da amortização.'], gab: 4, com: 'Em português, usa-se também a sigla <b>LAJIDA</b>.', ex: ['Faltam os outros itens.', 'Faltam os outros itens.', 'Elas já foram descontadas.', 'O custo já foi descontado.', ''] },
    { id: 'jx-fcc17', b: 'FCC', tipo: 'ME', s: 'pra', d: 2, k: 'jx-c15', pg: 'c-ccc', q: 'Com estoque médio de R$ 15.000 e custo das vendas de R$ 180.000, em ano de 360 dias, o prazo médio de estocagem é de',
      alt: ['12 dias.', '30 dias.', '15 dias.', '45 dias.', '90 dias.'], gab: 1, com: 'A conta é <b>15 ÷ 180 × 360</b>.', ex: ['Esse é o giro do estoque.', '', 'A conta não usa os dados.', 'A conta não usa os dados.', 'A conta não usa os dados.'] }
  ]
});
