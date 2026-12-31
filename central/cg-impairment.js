/* Central de Estudos — Contabilidade Geral › Redução ao valor recuperável. Conteúdo autoral; ids FIXOS. */
(() => {
const S = 'https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm';
centralAdd({
  id: 'cg-impairment', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 6.404/1976, art. 183, § 3º, conferido no Planalto; CPC 01, em resumo nosso, conferido em material de estudo; exemplos e questões próprios',
  novo: 1,
  resumo: [
    { t: '🩺 Para que serve o teste', ini: 'um bem não pode ficar no balanço por mais do que ele consegue render.', h: `
      <p>O teste compara dois valores:</p>
      <div class="ce-cp"><div><b>Contábil</b>Quanto o bem vale no <b>balanço</b></div><div class="ce-az"><b>Recuperável</b>Quanto ele ainda <b>pode render</b></div></div>
      <div class="ce-fx"><div class="ce-vm"><b>Contábil maior</b><span>Registrar a <b>perda</b></span></div></div>
      <div class="ce-fx"><div class="ce-vd"><b>Contábil menor ou igual</b><span><b>Nada</b> a fazer</span></div></div>
      <p>O nome em inglês é <i>impairment</i>.</p>`,
      av: ['Se o recuperável for <b>maior</b>, não se registra ganho. Não se faz nada.', '<b>Estoques</b> e tributos diferidos têm regra própria.', 'Não é depreciação: ela é o desgaste <b>esperado</b>. O teste pega a perda <b>além</b> dele.'] },
    { t: '🔍 Como achar o valor recuperável', ini: 'a empresa tem dois jeitos de recuperar o dinheiro: vender ou usar.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Vender</b>Valor justo <b>menos</b> despesas de venda</div><div class="ce-az"><b>Usar</b><small>valor em uso</small>Caixa futuro, trazido a <b>valor presente</b></div></div>
      <div class="ce-cx ce-am"><b>🏆 Fica o maior dos dois</b>A empresa escolheria o melhor caminho.</div>
      <p><b>Atalho:</b> se um deles já passa do valor contábil, <b>não há perda</b>. Nem precisa calcular o outro.</p>
      <h4>No valor em uso</h4>
      <div class="ce-cp"><div class="ce-vd"><b>Entra</b>O dinheiro da venda do bem no <b>fim</b> da vida útil</div><div class="ce-vm"><b>Fica de fora</b><ul><li><b>Empréstimos</b> e seus juros</li><li>Tributos sobre o <b>lucro</b></li><li>Melhorias que <b>ainda não</b> foram feitas</li></ul></div></div>`,
      av: ['Entre vender e usar, vale o <b>maior</b>. A banca troca por menor.', 'O valor em uso <b>não</b> considera tributos sobre o lucro nem empréstimos.', 'O valor justo entra já <b>sem</b> as despesas de venda.'] },
    { t: '✍️ Registrar a perda', ini: 'a perda vai direto para o resultado do período.', h: `
      <h4>Exemplo: uma máquina</h4>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Dado</th><th>Valor</th></tr></thead><tbody><tr><td>Valor <b>contábil</b></td><td>50.000</td></tr><tr><td>Venda, já sem as despesas</td><td>38.000</td></tr><tr><td>Valor em uso</td><td>43.000</td></tr><tr><td><b>Recuperável</b>: o maior</td><td>43.000</td></tr><tr><td><b>Perda</b></td><td><b>7.000</b></td></tr></tbody></table></div>
      <div class="ce-cx ce-az"><b>Lançamento</b>Débito em <b>despesa</b> com a perda; crédito em perda <b>acumulada</b>, que reduz o ativo</div>
      <p><b>Depois da perda,</b> a depreciação é <b>refeita</b>. Se faltam 5 anos e não há residual: 43.000 ÷ 5 = <b>8.600</b> por ano.</p>`,
      av: ['Primeiro ache o recuperável (o <b>maior</b>) e só depois subtraia do contábil.', 'Depois da perda, use o <b>novo</b> valor e o tempo que <b>resta</b>.', 'A perda vai para o <b>resultado</b>, e não direto para uma reserva.'] },
    { t: '⏰ Quando testar', ini: 'todo ano a empresa procura sinais. Se achar algum, faz o teste.', h: `
      <div class="ce-cp"><div><b>Sinais de fora</b><ul><li>O preço do bem <b>despencou</b></li><li>Surgiu <b>tecnologia</b> melhor</li><li>Os <b>juros</b> do mercado subiram</li></ul></div><div><b>Sinais de dentro</b><ul><li>O bem foi <b>danificado</b></li><li>Ficou <b>parado</b></li><li>Rende <b>menos</b> que o previsto</li></ul></div></div>
      <div class="ce-cx ce-vm"><b>📆 Teste todo ano, mesmo sem sinal</b><ul><li>Intangível com vida útil <b>indefinida</b></li><li>Intangível que <b>ainda não</b> está pronto para uso</li><li><b>Ágio</b> por rentabilidade futura (<i>goodwill</i>)</li></ul></div>`,
      av: ['Para a maioria dos bens, o cálculo só é feito <b>se houver sinal</b>.', 'Juro <b>maior</b> reduz o valor presente do caixa futuro. Por isso é sinal de perda.', 'Vida útil <b>indefinida</b> pede teste anual. Vida útil definida, só com sinal.'] },
    { t: '↩️ Voltar atrás e testar em grupo', ini: 'a perda pode ser revertida, mas com um limite.', h: `
      <div class="ce-cp"><div class="ce-vd"><b>Pode reverter</b>Máquina, prédio, marca</div><div class="ce-vm"><b>Nunca reverte</b><b>Ágio</b> (<i>goodwill</i>)</div></div>
      <div class="ce-cx ce-am"><b>Limite da reversão</b>O valor que o bem teria <b>se nunca tivesse havido perda</b>, já com a depreciação normal.</div>
      <p><b>Unidade geradora de caixa</b> é o <b>menor</b> grupo de ativos que gera entradas de caixa <b>sozinho</b>. Usa-se quando não dá para testar o bem isolado.</p>
      <h4>Como dividir a perda do grupo</h4>
      <div class="ce-pa"><div>Primeiro, zera o <b>ágio</b></div><div>Depois, divide o resto pelos outros ativos, <b>em proporção</b> ao valor contábil</div></div>`,
      av: ['A perda do <b>ágio</b> nunca volta.', 'Na unidade geradora, é o <b>menor</b> grupo, e não o maior.', 'A reversão não leva o bem <b>acima</b> do que ele valeria sem a perda.'] }
  ],
  bizus: ['Contábil maior que recuperável: perda.', 'Vender ou usar: fica o maior.', 'Depois da perda, refaça a depreciação.', 'Ágio e vida indefinida: teste todo ano.', 'Ágio cai primeiro e nunca volta.'],
  jogos: [
    { id: 'jk-j1', tipo: 'liga', t: 'Há perda?', op: ['Há', 'Não há'], itens: [
      { q: 'Contábil de 20 e recuperável de 25', r: 1, e: 'O bem rende mais do que vale no balanço.' }, { q: 'Contábil de 20 e recuperável de 15', r: 0, e: 'A perda é de 5.' }] },
    { id: 'jk-j2', tipo: 'liga', t: 'Entra no valor em uso?', op: ['Entra', 'Não entra'], itens: [
      { q: 'Juros do empréstimo', r: 1, e: 'O financiamento fica de fora.' }, { q: 'Venda do bem no fim da vida útil', r: 0, e: 'É caixa que o bem vai gerar.' }] },
    { id: 'jk-j3', tipo: 'liga', t: 'O que acontece depois da perda?', op: ['Verdade', 'Mentira'], itens: [
      { q: 'A perda vai para reserva de capital', r: 1, e: 'Vai para o resultado.' }, { q: 'A depreciação é refeita', r: 0, e: 'Usa o novo valor e o tempo que resta.' }] },
    { id: 'jk-j4', tipo: 'liga', t: 'Quando testar?', op: ['Todo ano', 'Só com sinal'], itens: [
      { q: 'Caminhão de entrega', r: 1, e: 'Tem vida útil definida.' }, { q: 'Marca com vida útil indefinida', r: 0, e: 'Dispensa sinal.' }] },
    { id: 'jk-j5', tipo: 'liga', t: 'A perda pode ser revertida?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Ágio', r: 1, e: 'É a exceção.' }, { q: 'Máquina', r: 0, e: 'Dentro do limite.' }] }
  ],
  fonte: {
    k183: { r: 'Lei 6.404/1976, art. 183, § 3º', u: S, t: '§ 3º A companhia <b>deverá</b> efetuar, <b>periodicamente</b>, análise sobre a <b>recuperação dos valores</b> registrados no <b>imobilizado</b> e no <b>intangível</b>, a fim de que sejam: I – registradas as <b>perdas de valor</b> do capital aplicado quando houver decisão de <b>interromper</b> os empreendimentos ou atividades a que se destinavam ou quando comprovado que <b>não poderão produzir resultados suficientes</b> para recuperação desse valor; ou II – revisados e ajustados os critérios utilizados para determinação da <b>vida útil</b> econômica estimada e para cálculo da depreciação, exaustão e amortização.' }
  },
  lei: [['k183'], [], [], ['k183'], []],
  subs: [['ide', 'Para que serve'], ['val', 'Valor recuperável'], ['per', 'Registrar a perda'], ['qua', 'Quando testar'], ['rev', 'Reversão e grupo']],
  tec: [],
  cards: [
    { id: 'jk-c1', f: 'Quando há perda por desvalorização?', v: 'Contábil <b>maior</b> que o recuperável' },
    { id: 'jk-c2', f: 'O que é valor recuperável?', v: 'O <b>maior</b> entre vender e usar' },
    { id: 'jk-c3', f: 'O teste do CPC 01 vale para estoques?', v: '<b>Não</b><br>Têm regra própria' },
    { id: 'jk-c4', f: 'O que é valor em uso?', v: 'Caixa futuro a <b>valor presente</b>' },
    { id: 'jk-c5', f: 'O que fica fora do valor em uso?', v: 'Empréstimos, tributos sobre o <b>lucro</b> e melhorias futuras' },
    { id: 'jk-c6', f: 'Um dos valores já passa do contábil?', v: '<b>Não</b> há perda<br>Dispensa o outro cálculo' },
    { id: 'jk-c7', f: 'Para onde vai a perda?', v: 'Para o <b>resultado</b>' },
    { id: 'jk-c8', f: 'E a depreciação depois da perda?', v: 'É <b>refeita</b> com o novo valor e o tempo restante' },
    { id: 'jk-c9', f: 'O que exige teste todo ano?', v: 'Vida útil <b>indefinida</b>, intangível não pronto e <b>ágio</b>' },
    { id: 'jk-c10', f: 'Sinais de fora?', v: 'Preço caiu, tecnologia nova, <b>juros</b> subiram' },
    { id: 'jk-c11', f: 'Sinais de dentro?', v: '<b>Dano</b>, bem parado, rende menos' },
    { id: 'jk-c12', f: 'Limite da reversão?', v: 'O valor contábil <b>como se não houvesse perda</b>' },
    { id: 'jk-c13', f: 'A perda do ágio volta?', v: '<b>Nunca</b>' },
    { id: 'jk-c14', f: 'O que é unidade geradora de caixa?', v: 'O <b>menor</b> grupo que gera caixa sozinho' },
    { id: 'jk-c15', f: 'Como dividir a perda do grupo?', v: '1º o <b>ágio</b><br>2º o resto, em <b>proporção</b>' }
  ],
  questoes: [
    { id: 'jk-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ide', d: 2, k: 'jk-c1', q: 'Se o valor contábil de um prédio é menor que o valor recuperável, não há perda a registrar.', gab: 'C', com: 'A perda só existe quando o contábil é <b>maior</b>.' },
    { id: 'jk-ce02', b: 'Cebraspe', tipo: 'CE', s: 'val', d: 3, k: 'jk-c2', pg: 'i', q: 'O valor recuperável é o menor entre o valor justo líquido de despesas de venda e o valor em uso.', gab: 'E', x: ['menor', 'maior'], com: '<b>O correto seria:</b> a empresa escolheria o <b>melhor</b> caminho.' },
    { id: 'jk-ce03', b: 'Cebraspe', tipo: 'CE', s: 'val', d: 3, k: 'jk-c5', pg: 'x', q: 'No cálculo do valor em uso, os juros do empréstimo tomado para comprar o ativo entram como saída de caixa.', gab: 'E', x: ['entram como saída de caixa', 'ficam de fora'], com: '<b>O correto seria:</b> o modo de financiar <b>não</b> muda o que o bem rende.' },
    { id: 'jk-ce04', b: 'Cebraspe', tipo: 'CE', s: 'val', d: 3, k: 'jk-c6', q: 'Se o valor em uso já supera o valor contábil, a empresa não precisa calcular o valor justo líquido de despesas de venda.', gab: 'C', com: 'Basta <b>um</b> deles para afastar a perda.' },
    { id: 'jk-ce05', b: 'Cebraspe', tipo: 'CE', s: 'per', d: 3, k: 'jk-c8', q: 'Depois de registrada a perda, a depreciação dos períodos seguintes é calculada com base no novo valor contábil.', gab: 'C', com: 'Usa-se também o tempo que <b>resta</b>.' },
    { id: 'jk-ce06', b: 'Cebraspe', tipo: 'CE', s: 'qua', d: 3, k: 'jk-c9', pg: 't', q: 'O ágio por rentabilidade futura precisa ser testado somente se houver sinal de perda.', gab: 'E', x: ['somente se houver sinal de perda', 'todos os anos, mesmo sem sinal de perda'], com: '<b>O correto seria:</b> ele está entre os três casos de teste <b>anual</b>.' },
    { id: 'jk-ce07', b: 'Cebraspe', tipo: 'CE', s: 'qua', d: 3, k: 'jk-c10', q: 'O aumento dos juros de mercado pode ser um sinal de que um ativo perdeu valor.', gab: 'C', com: 'Juro maior reduz o <b>valor presente</b> do caixa futuro.' },
    { id: 'jk-ce08', b: 'Cebraspe', tipo: 'CE', s: 'rev', d: 3, k: 'jk-c13', pg: 'r', q: 'A perda registrada no ágio por rentabilidade futura pode ser revertida se o negócio melhorar.', gab: 'E', x: ['pode ser revertida', 'não pode ser revertida'], com: '<b>O correto seria:</b> é a <b>exceção</b> à regra da reversão.' },
    { id: 'jk-ce09', b: 'Cebraspe', tipo: 'CE', s: 'qua', d: 2, k: 'jk-c11', l: ['k183'], q: 'A Lei 6.404 obriga a companhia a analisar, periodicamente, a recuperação dos valores do imobilizado e do intangível.', gab: 'C', com: 'Está no § 3º do artigo <b>183</b>.' },
    { id: 'jk-fgv01', b: 'FGV', tipo: 'ME', s: 'per', d: 3, k: 'jk-c2', pg: 'c-ccc', q: 'Uma máquina custou R$ 120.000 e tem depreciação acumulada de R$ 48.000. Pode ser vendida por R$ 61.000, com despesas de venda de R$ 3.000. O valor em uso é de R$ 64.000. A perda a registrar é de:',
      alt: ['R$ 6.000;', 'R$ 8.000;', 'R$ 11.000;', 'R$ 14.000;', 'R$ 56.000.'], gab: 1, com: '72.000 de valor contábil menos <b>64.000</b>.', ex: ['É a diferença entre usar e vender.', '', 'Compara com o preço de venda.', 'Compara com a venda líquida, que é o menor valor.', 'Esquece a depreciação acumulada.'] },
    { id: 'jk-fgv02', b: 'FGV', tipo: 'ME', s: 'rev', d: 3, k: 'jk-c12', pg: 'c-ccc', q: 'Uma máquina tem hoje valor contábil de R$ 48.000, já com uma perda antiga de R$ 16.000. Sem essa perda, o valor contábil seria hoje de R$ 60.000. O valor recuperável atual é de R$ 66.000. A reversão da perda é de:',
      alt: ['R$ 6.000;', 'R$ 12.000;', 'R$ 16.000;', 'R$ 18.000;', 'R$ 50.000.'], gab: 1, com: 'O teto é <b>60.000</b>: 60.000 − 48.000.', ex: ['Compara o recuperável com o teto.', '', 'Devolve a perda inteira.', 'Passa do teto.', 'Mistura o recuperável com a perda antiga.'] },
    { id: 'jk-fgv03', b: 'FGV', tipo: 'ME', s: 'rev', d: 3, k: 'jk-c15', pg: 'c-ccc', q: 'Um grupo de ativos tem ágio de R$ 15.000, máquinas de R$ 60.000 e prédio de R$ 40.000. O valor recuperável do grupo é de R$ 90.000. Os bens não têm valor de venda ou de uso conhecido isoladamente. A perda atribuída às máquinas é de:',
      alt: ['R$ 4.000;', 'R$ 6.000;', 'R$ 10.000;', 'R$ 15.000;', 'R$ 25.000.'], gab: 1, com: 'Sobram 10.000 depois do ágio, e <b>60%</b> são das máquinas.', ex: ['É a parte do prédio.', '', 'É a perda das máquinas e do prédio juntos.', 'É a parte do ágio.', 'É a perda do grupo todo.'] },
    { id: 'jk-fgv04', b: 'FGV', tipo: 'ME', s: 'qua', d: 3, k: 'jk-c11', pg: 'c-ccc', q: 'Ao procurar sinais de perda, uma empresa separou os que vêm de dentro dela dos que vêm do mercado. É sinal de dentro da empresa:',
      alt: ['a queda forte do preço do bem no mercado;', 'o dano causado por um incêndio no galpão;', 'o lançamento de tecnologia mais moderna por concorrentes;', 'uma nova lei que limita a venda do produto;', 'o aumento dos juros de mercado.'], gab: 1, com: 'O fato ocorreu com o <b>próprio bem</b>.', ex: ['Vem de fora.', '', 'Vem de fora.', 'Vem de fora.', 'Vem de fora.'] },
    { id: 'jk-fgv05', b: 'FGV', tipo: 'ME', s: 'val', d: 3, k: 'jk-c4', pg: 'cccc-', q: 'Um contador estima o valor em uso de um forno. Ele deve incluir no cálculo:',
      alt: ['os juros do financiamento do forno;', 'o preço pago pelo forno na compra;', 'o imposto de renda sobre o lucro;', 'o ganho com uma ampliação ainda não feita;', 'o valor esperado na venda do forno ao fim da vida útil.'], gab: 4, com: 'É caixa que o <b>bem</b> vai gerar.', ex: ['O financiamento fica de fora.', 'O passado não é caixa futuro.', 'Tributos sobre o lucro ficam de fora.', 'Melhorias futuras ficam de fora.', ''] },
    { id: 'jk-fgv06', b: 'FGV', tipo: 'ME', s: 'per', d: 3, k: 'jk-c7', pg: 'cc-cc', q: 'Uma empresa concluiu que uma de suas máquinas perdeu R$ 9.000 de valor recuperável. Não havia reavaliação anterior. O lançamento correto tem:',
      alt: ['débito em reserva de capital e crédito em caixa;', 'débito em perda acumulada e crédito em receita;', 'débito em despesa e crédito em perda acumulada;', 'débito em máquinas e crédito em despesa;', 'débito em lucros acumulados e crédito em fornecedores.'], gab: 2, com: 'A perda passa pelo <b>resultado</b>.', ex: ['Não houve saída de dinheiro nem uso de reserva.', 'Seria uma reversão.', '', 'O ativo aumentaria.', 'Não nasceu dívida.'] },
    { id: 'jk-fgv07', b: 'FGV', tipo: 'ME', s: 'rev', d: 3, k: 'jk-c14', pg: '-cccc', q: 'Uma linha de ônibus tem veículos, garagem e bilheteria. Nenhum deles gera caixa sozinho, mas a linha gera. Para o teste, a empresa deve usar:',
      alt: ['a linha, como unidade geradora de caixa;', 'cada parafuso dos veículos, em separado;', 'só a garagem, por ser o bem mais caro;', 'a empresa inteira, em qualquer caso;', 'os veículos, sem a garagem nem a bilheteria.'], gab: 0, com: 'É o <b>menor</b> grupo que gera caixa por conta própria.', ex: ['', 'Nenhum gera caixa sozinho.', 'O valor não define a unidade.', 'Deve ser o menor grupo possível.', 'Eles não geram caixa isolados.'] },
    { id: 'jk-fcc01', b: 'FCC', tipo: 'ME', s: 'val', d: 2, k: 'jk-c4', pg: 'ccc-c', q: 'O valor em uso de um ativo corresponde',
      alt: ['ao preço pago na compra.', 'ao custo menos a depreciação.', 'ao preço de venda no mercado.', 'ao valor presente dos fluxos de caixa futuros esperados.', 'ao gasto para repor o bem.'], gab: 3, com: 'É o caixa <b>futuro</b>, visto hoje.', ex: ['É o custo.', 'É o valor contábil.', 'É o valor justo.', '', 'É custo de reposição.'] },
    { id: 'jk-fcc02', b: 'FCC', tipo: 'ME', s: 'per', d: 3, k: 'jk-c8', pg: 'c-ccc', q: 'Um bem com valor contábil de R$ 60.000 tem valor recuperável de R$ 48.000. Restam 6 anos de vida útil, sem valor residual. Pelo método linear, a depreciação anual, depois de registrada a perda, será de',
      alt: ['R$ 2.000.', 'R$ 8.000.', 'R$ 10.000.', 'R$ 12.000.', 'R$ 18.000.'], gab: 1, com: '48.000 ÷ <b>6</b>.', ex: ['É a redução em relação à depreciação antiga.', '', 'Usa o valor antes da perda.', 'É o valor da perda.', 'Soma a depreciação antiga e a nova.'] },
    { id: 'jk-fcc03', b: 'FCC', tipo: 'ME', s: 'qua', d: 2, k: 'jk-c9', pg: 'c-ccc', q: 'Deve ser testado todos os anos, ainda que não haja sinal de perda,',
      alt: ['o caminhão usado nas entregas.', 'o intangível com vida útil indefinida.', 'o software com vida útil de cinco anos, já em uso.', 'o prédio da sede.', 'o estoque de mercadorias.'], gab: 1, com: 'Falta prazo para <b>amortizar</b>, e o teste compensa isso.', ex: ['Só se houver sinal.', '', 'Só se houver sinal.', 'Só se houver sinal.', 'Tem regra própria.'] },
    { id: 'jk-fcc04', b: 'FCC', tipo: 'ME', s: 'rev', d: 3, k: 'jk-c12', pg: 'cccc-', q: 'A reversão de uma perda por desvalorização de uma máquina',
      alt: ['é proibida em qualquer caso.', 'depende de autorização da assembleia.', 'pode elevar o bem até o valor de mercado, sem limite.', 'é registrada em reserva de capital.', 'é limitada ao valor contábil que existiria se a perda não tivesse ocorrido.'], gab: 4, com: 'O teto é o valor <b>sem a perda</b>, já depreciado.', ex: ['A proibição é para o ágio.', 'A norma não exige isso.', 'Há um teto.', 'Vai para o resultado.', ''] },
    { id: 'jk-fcc05', b: 'FCC', tipo: 'ME', s: 'ide', d: 2, k: 'jk-c3', pg: 'cc-cc', q: 'Tem regra própria e não segue o teste do CPC 01',
      alt: ['o prédio de uso.', 'a máquina industrial.', 'o estoque de mercadorias.', 'a marca adquirida.', 'o veículo de entrega.'], gab: 2, com: 'Para ele, vale custo ou valor <b>realizável líquido</b>, o menor.', ex: ['Segue o teste.', 'Segue o teste.', '', 'Segue o teste.', 'Segue o teste.'] },
    { id: 'jk-fcc06', b: 'FCC', tipo: 'ME', s: 'rev', d: 3, k: 'jk-c15', pg: '-cccc', q: 'Na unidade geradora de caixa que inclui ágio por rentabilidade futura, a perda reduz primeiro',
      alt: ['o valor do ágio.', 'o caixa da unidade.', 'os ativos mais antigos.', 'todos os ativos em partes iguais.', 'o maior ativo da unidade.'], gab: 0, com: 'Só o que <b>sobrar</b> vai para os outros ativos.', ex: ['', 'O teste não reduz o caixa.', 'A idade não define a ordem.', 'A divisão vem depois e é proporcional.', 'O tamanho não define a ordem.'] },
    { id: 'jk-fcc07', b: 'FCC', tipo: 'ME', s: 'per', d: 2, k: 'jk-c7', pg: 'ccc-c', q: 'A perda por desvalorização de um ativo registrado pelo custo é reconhecida',
      alt: ['no capital social.', 'só quando o bem for vendido.', 'como passivo circulante.', 'no resultado do período.', 'como receita antecipada.'], gab: 3, com: 'Ela <b>reduz</b> o lucro do período.', ex: ['Ele não é usado para isso.', 'A perda é reconhecida logo.', 'Não há obrigação com terceiros.', '', 'É perda, e não receita.'] },
    { id: 'jk-fcc08', b: 'FCC', tipo: 'ME', s: 'ide', d: 1, k: 'jk-c1', pg: 'c-ccc', q: 'Há perda por desvalorização quando o valor contábil do ativo é',
      alt: ['igual ao recuperável.', 'maior que o recuperável.', 'menor que o recuperável.', 'igual ao custo de compra.', 'menor que o custo de compra.'], gab: 1, com: 'O balanço está mostrando <b>mais</b> do que o bem rende.', ex: ['Não há perda.', '', 'Não há perda.', 'Isso não indica perda.', 'Pode ser só depreciação.'] },
    { id: 'jk-ce10', b: 'Cebraspe', tipo: 'CE', s: 'ide', d: 2, k: 'jk-c3', pg: 'c', q: 'O teste de recuperação do CPC 01 é aplicado também aos estoques.', gab: 'E', x: ['é aplicado também aos', 'não é aplicado aos'], com: '<b>O correto seria:</b> o estoque usa o <b>valor realizável líquido</b>.' },
    { id: 'jk-ce11', b: 'Cebraspe', tipo: 'CE', s: 'val', d: 2, k: 'jk-c4', q: 'O valor em uso é o valor presente dos fluxos de caixa futuros esperados do ativo.', gab: 'C', com: 'Contam o <b>uso</b> e a venda no fim da vida útil.' },
    { id: 'jk-ce12', b: 'Cebraspe', tipo: 'CE', s: 'per', d: 2, k: 'jk-c7', pg: 'c', q: 'A perda por desvalorização de máquina registrada pelo custo é lançada direto no patrimônio líquido, sem passar pelo resultado.', gab: 'E', x: ['lançada direto no patrimônio líquido, sem passar pelo resultado', 'reconhecida no resultado do período'], com: '<b>O correto seria:</b> ela é <b>despesa</b> do período.' },
    { id: 'jk-ce13', b: 'Cebraspe', tipo: 'CE', s: 'rev', d: 3, k: 'jk-c12', q: 'Na reversão, o valor contábil da máquina não pode passar do que ela teria se a perda nunca tivesse sido registrada.', gab: 'C', com: 'Esse limite já desconta a <b>depreciação</b> do tempo passado.' },
    { id: 'jk-ce14', b: 'Cebraspe', tipo: 'CE', s: 'rev', d: 2, k: 'jk-c14', pg: 'i', q: 'A unidade geradora de caixa é o maior grupo de ativos que gera caixa de forma independente.', gab: 'E', x: ['maior', 'menor'], com: '<b>O correto seria:</b> usa-se o <b>menor</b> grupo possível.' },
    { id: 'jk-ce15', b: 'Cebraspe', tipo: 'CE', s: 'rev', d: 2, k: 'jk-c15', q: 'Na unidade geradora de caixa, a perda reduz primeiro o ágio e, depois, os outros ativos, em proporção ao valor contábil.', gab: 'C', com: 'Nenhum ativo pode ficar abaixo do seu próprio valor recuperável <b>conhecido</b>, nem de zero.' },
    { id: 'jk-fgv08', b: 'FGV', tipo: 'ME', s: 'ide', d: 2, k: 'jk-c1', pg: 'c-cxx', q: 'Em R$ mil, uma empresa tem quatro bens, com valor contábil e valor recuperável de: A, 50 e 60; B, 30 e 30; C, 80 e 70; D, 20 e 25. Há perda a registrar em:',
      alt: ['A e D;', 'C, só;', 'B;', 'B e C;', 'todos.'], gab: 1, com: 'A perda de C é de <b>R$ 10 mil</b>.', ex: ['Neles, o recuperável é maior.', '', 'Nele, os valores são iguais.', 'Em B, os valores são iguais.', 'Só um tem contábil maior que o recuperável.'] },
    { id: 'jk-fgv09', b: 'FGV', tipo: 'ME', s: 'ide', d: 2, k: 'jk-c3', pg: 'iiii-', q: 'Uma empresa vai aplicar o teste do CPC 01 aos seus bens. Deve deixar de fora, por haver norma própria:',
      alt: ['o prédio da fábrica;', 'a patente comprada;', 'as máquinas;', 'os veículos de entrega;', 'as mercadorias para revenda.'], gab: 4, com: 'Elas seguem a norma de <b>estoques</b>.', ex: ['Ele passa pelo teste.', 'Ela passa pelo teste.', 'Elas passam pelo teste.', 'Eles passam pelo teste.', ''] },
    { id: 'jk-fgv10', b: 'FGV', tipo: 'ME', s: 'val', d: 3, k: 'jk-c5', pg: 'xx-xx', q: 'No cálculo do valor em uso de uma máquina, um analista listou cinco fluxos. Deve ficar na conta:',
      alt: ['o pagamento do empréstimo usado na compra;', 'o imposto sobre o lucro;', 'a manutenção necessária para ela funcionar;', 'o ganho com uma ampliação futura ainda não iniciada;', 'o dinheiro novo dos sócios.'], gab: 2, com: 'Conta-se o bem no <b>estado atual</b>.', ex: ['Fluxo de financiamento fica fora.', 'Tributo sobre o lucro fica fora.', '', 'Melhoria futura fica fora.', 'Fluxo de financiamento fica fora.'] },
    { id: 'jk-fgv11', b: 'FGV', tipo: 'ME', s: 'val', d: 2, k: 'jk-c6', pg: '-xxxx', q: 'Um barco tem valor contábil de R$ 200 mil. O valor justo, já sem as despesas de venda, é de R$ 230 mil. O valor em uso é difícil de calcular. A empresa:',
      alt: ['pode parar aí, pois não há perda;', 'deve registrar perda de R$ 30 mil;', 'deve calcular o valor em uso de qualquer jeito;', 'deve registrar ganho de R$ 30 mil;', 'deve baixar o barco.'], gab: 0, com: 'O valor recuperável será <b>pelo menos</b> R$ 230 mil.', ex: ['', 'O recuperável é maior que o contábil.', 'O outro cálculo é dispensado.', 'O teste não gera ganho.', 'O barco segue em uso.'] },
    { id: 'jk-fgv12', b: 'FGV', tipo: 'ME', s: 'per', d: 2, k: 'jk-c8', pg: 'ccx-x', q: 'Uma máquina com valor contábil de R$ 45 mil sofreu perda de R$ 9 mil. Restam 4 anos de uso, sem valor residual. A nova depreciação linear anual é de:',
      alt: ['R$ 11.250;', 'R$ 2.250;', 'R$ 13.500;', 'R$ 9.000;', 'R$ 36.000.'], gab: 3, com: 'A conta é <b>36.000 ÷ 4</b>.', ex: ['Faltou tirar a perda.', 'Essa é só a perda dividida por quatro.', 'A perda foi somada.', '', 'Esse é o novo valor contábil.'] },
    { id: 'jk-fgv13', b: 'FGV', tipo: 'ME', s: 'qua', d: 2, k: 'jk-c9', pg: 'i-iii', q: 'Neste ano, uma empresa não viu nenhum sinal de perda. Mesmo assim, deve testar:',
      alt: ['o prédio da sede;', 'a marca comprada, de vida útil indefinida;', 'a licença de cinco anos já em uso;', 'os computadores;', 'os veículos.'], gab: 1, com: 'O <b>ágio</b> e o intangível ainda não pronto também exigem teste anual.', ex: ['Ele só é testado se houver sinal.', '', 'Ela só é testada se houver sinal.', 'Eles só são testados se houver sinal.', 'Eles só são testados se houver sinal.'] },
    { id: 'jk-fgv14', b: 'FGV', tipo: 'ME', s: 'qua', d: 2, k: 'jk-c10', pg: 'iii-i', q: 'Uma gravadora procura sinais de perda que venham de fora da empresa. É um deles:',
      alt: ['o estúdio danificado pela chuva;', 'uma máquina parada no depósito;', 'um relatório interno de baixo rendimento;', 'uma tecnologia nova que tornou o disco ultrapassado;', 'o plano de fechar um setor.'], gab: 3, com: 'Outro sinal de fora é a alta dos <b>juros</b>.', ex: ['Ele é sinal de dentro.', 'Ela é sinal de dentro.', 'Ele é sinal de dentro.', '', 'Ele é sinal de dentro.'] },
    { id: 'jk-fgv15', b: 'FGV', tipo: 'ME', s: 'rev', d: 2, k: 'jk-c13', pg: 'cc-xx', q: 'Há dois anos, um grupo teve perda de R$ 12 mil no ágio e de R$ 8 mil em uma máquina. O negócio melhorou muito. Sem contar o limite pela depreciação, pode ser revertida perda de até:',
      alt: ['R$ 20 mil;', 'R$ 12 mil;', 'R$ 8 mil;', 'R$ 4 mil;', 'zero.'], gab: 2, com: 'Só a da <b>máquina</b> pode voltar.', ex: ['A perda do ágio não volta.', 'Essa é a do ágio, que não volta.', '', 'Essa é só a diferença.', 'A da máquina pode voltar.'] },
    { id: 'jk-fcc09', b: 'FCC', tipo: 'ME', s: 'val', d: 1, k: 'jk-c2', pg: '-cccc', q: 'O valor recuperável de um ativo é',
      alt: ['o maior entre o valor justo líquido de despesas de venda e o valor em uso.', 'a média entre o valor justo e o valor em uso.', 'o menor entre o valor justo líquido de despesas de venda e o valor em uso.', 'o custo menos a depreciação.', 'o preço de um bem novo.'], gab: 0, com: 'A empresa escolheria o caminho <b>mais vantajoso</b>.', ex: ['', 'Não se usa a média.', 'Usa-se o maior.', 'Esse é o valor contábil.', 'Esse é o valor de reposição.'] },
    { id: 'jk-fcc10', b: 'FCC', tipo: 'ME', s: 'val', d: 3, k: 'jk-c5', pg: 'xxxx-', q: 'As estimativas de fluxos de caixa futuros para o valor em uso não devem incluir',
      alt: ['as entradas pelo uso contínuo do ativo.', 'a manutenção necessária ao uso.', 'os gastos para operar o ativo.', 'o valor da venda no fim da vida útil.', 'as entradas ou saídas de atividades de financiamento.'], gab: 4, com: 'Também ficam fora os tributos sobre o <b>lucro</b>.', ex: ['Elas são incluídas.', 'Ela é incluída.', 'Eles são incluídos.', 'Ele é incluído.', ''] },
    { id: 'jk-fcc11', b: 'FCC', tipo: 'ME', s: 'val', d: 2, k: 'jk-c6', pg: 'x-xxx', q: 'Se o valor em uso do ativo exceder o valor contábil,',
      alt: ['há perda a reconhecer.', 'não há desvalorização, e o outro valor não precisa ser estimado.', 'é obrigatório estimar também o valor justo líquido.', 'o ativo deve ser aumentado.', 'o ativo deve ser vendido.'], gab: 1, com: 'Basta que <b>um</b> dos dois passe do contábil.', ex: ['O recuperável é maior que o contábil.', '', 'O outro cálculo é dispensado.', 'O teste não aumenta o ativo.', 'A norma não manda vender.'] },
    { id: 'jk-fcc12', b: 'FCC', tipo: 'ME', s: 'qua', d: 2, k: 'jk-c10', pg: 'cc-cc', q: 'É fonte externa de indicação de desvalorização',
      alt: ['o dano físico do ativo.', 'a ociosidade do ativo.', 'o aumento das taxas de juros de mercado.', 'o desempenho pior mostrado em relatório interno.', 'o plano de descontinuar a operação.'], gab: 2, com: 'Juro maior <b>reduz</b> o valor presente do caixa futuro.', ex: ['Ele é fonte interna.', 'Ela é fonte interna.', '', 'Ele é fonte interna.', 'Ele é fonte interna.'] },
    { id: 'jk-fcc13', b: 'FCC', tipo: 'ME', s: 'qua', d: 2, k: 'jk-c11', pg: '-cccc', q: 'É fonte interna de indicação de desvalorização',
      alt: ['a evidência de dano físico do ativo.', 'a mudança na lei do setor.', 'a queda do preço de mercado do ativo.', 'o aumento dos juros de mercado.', 'a chegada de tecnologia concorrente.'], gab: 0, com: 'A empresa percebe esse sinal <b>dentro de casa</b>.', ex: ['', 'Ela é fonte externa.', 'Ela é fonte externa.', 'Ele é fonte externa.', 'Ela é fonte externa.'] },
    { id: 'jk-fcc14', b: 'FCC', tipo: 'ME', s: 'rev', d: 1, k: 'jk-c13', pg: 'xxxx-', q: 'A perda por desvalorização reconhecida para o ágio por expectativa de rentabilidade futura',
      alt: ['é revertida após um ano.', 'é revertida se houver lucro.', 'é revertida no patrimônio líquido.', 'é revertida pela metade.', 'não deve ser revertida em período posterior.'], gab: 4, com: 'O aumento seria ágio <b>gerado internamente</b>.', ex: ['Ela não volta.', 'O lucro não muda a regra.', 'Ela não volta.', 'Ela não volta.', ''] },
    { id: 'jk-fcc15', b: 'FCC', tipo: 'ME', s: 'rev', d: 2, k: 'jk-c14', pg: 'xxx-x', q: 'Unidade geradora de caixa é',
      alt: ['cada ativo da empresa, em separado.', 'a empresa inteira, em qualquer caso.', 'o setor financeiro.', 'o menor grupo de ativos que gera entradas de caixa em grande parte independentes.', 'a conta bancária da empresa.'], gab: 3, com: 'Ela é usada quando não dá para testar o ativo <b>sozinho</b>.', ex: ['O ativo sozinho pode não gerar caixa.', 'Usa-se o menor grupo.', 'O nome não trata de setor.', '', 'O nome não trata de banco.'] }
  ]
});
})();
