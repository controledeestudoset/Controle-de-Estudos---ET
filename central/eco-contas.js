/* Central de Estudos — Economia e Finanças Públicas › Contas nacionais e balanço de pagamentos. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'eco-contas', revisado: '2026-12-27',
  fontes: 'Contas nacionais e balanço de pagamentos (padrão BPM6, do FMI) em resumo nosso, conferidos em material de estudo; dados e contas próprios',
  novo: 1,
  resumo: [
    { t: '🏭 O que é o PIB', ini: 'o PIB soma tudo o que foi produzido dentro do país em um período, como um ano.', h: `
      <div class="ce-cx ce-az"><b>PIB</b>Valor dos bens e serviços <b>finais</b>, produzidos <b>dentro</b> do país. Não importa se a empresa é estrangeira.</div>
      <div class="ce-cx ce-az"><b>🧮 Exemplo</b>Trigo vendido por 20, farinha por 50 e pão por 90. O PIB é <b>90</b>. Pelo valor adicionado: 20 + 30 + 40 = <b>90</b>.</div>
      <h4>Três formas de medir, com o mesmo resultado</h4>
      <div class="ce-cp"><div><b>Produto</b>Soma dos <b>valores adicionados</b></div><div><b>Renda</b>Salários, juros, aluguéis e lucros</div><div><b>Despesa</b>Gastos com bens <b>finais</b></div></div>`,
      av: ['Só os <b>finais</b>, para não contar duas vezes.', '<b>Nominal</b> usa preços do ano. <b>Real</b> usa preços de um ano-base e mostra se a produção cresceu.', 'Deflator: PIB <b>nominal ÷ real</b> × 100.'] },
    { t: '🛍️ Despesa, poupança e investimento', ini: 'tudo o que se produz é comprado por alguém: famílias, empresas, governo ou outros países.', h: `
      <p><b>PIB = C + I + G + X − M</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Letra</th><th>O que é</th></tr></thead><tbody><tr><td><b>C</b></td><td>Consumo das famílias</td></tr><tr><td><b>I</b></td><td>Investimento, com a variação de <b>estoques</b></td></tr><tr><td><b>G</b></td><td>Gastos do governo com bens e serviços</td></tr><tr><td><b>X − M</b></td><td>Exportações <b>menos</b> importações</td></tr></tbody></table></div>
      <div class="ce-cx ce-az"><b>🧮 Investimento = poupança privada + do governo + externa</b>Investimento 100, privada 60 e do governo 10. A externa é 100 − 70 = <b>30</b>.</div>`,
      av: ['<b>Estoques</b> entram no investimento.', '<b>Absorção interna</b> é C + I + G, sem o setor externo.', 'As importações entram <b>com sinal de menos</b>.'] },
    { t: '🔁 Do PIB aos outros agregados', ini: 'o PIB tem parentes próximos. Cada nome diz o que foi tirado ou somado.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>De</th><th>Para</th><th>Conta</th></tr></thead><tbody><tr><td><b>Bruto</b></td><td><b>Líquido</b></td><td>− depreciação</td></tr><tr><td><b>Interno</b></td><td><b>Nacional</b></td><td>− renda líquida enviada ao exterior</td></tr><tr><td><b>Preço de mercado</b></td><td><b>Custo de fatores</b></td><td>− impostos indiretos + subsídios</td></tr></tbody></table></div>
      <div class="ce-cx ce-az"><b>🧮 Exemplo</b>PIB de 300. O país enviou 25 de renda e recebeu 10. Líquida enviada: 15. PNB: 300 − 15 = <b>285</b>.</div>`,
      av: ['<b>Interno</b> para <b>nacional</b>: tira a renda <b>líquida</b> enviada, e não a bruta.', 'Enviou mais do que recebeu? O PNB fica <b>menor</b> que o PIB. É o caso típico do Brasil.', 'De mercado para custo de fatores: <b>tira</b> impostos indiretos e <b>soma</b> subsídios.'] },
    { t: '🌎 Transações correntes', ini: 'o balanço de pagamentos registra as transações entre quem mora no país e quem mora fora.', h: `
      <p><b>Residente:</b> quem tem no país o seu <b>centro de interesse econômico</b>.</p>
      <div class="ce-cp"><div class="ce-az"><b>Bens</b>Exportação e importação de mercadorias</div><div class="ce-az"><b>Serviços</b>Frete, viagem, seguro, <b>uso</b> de marca</div><div class="ce-am"><b>Renda primária</b>Salários, <b>juros e lucros</b></div><div><b>Renda secundária</b><b>Transferências</b>, como ajuda à família</div></div>`,
      av: ['A <b>nacionalidade</b> não decide quem é residente.', 'A primária paga um <b>fator</b> de produção. A secundária não tem <b>nada em troca</b>.', '<b>Juros e lucros</b> são renda primária, e não serviço.'] },
    { t: '🏦 Conta capital e conta financeira', ini: 'além de comprar e vender bens, os países também trocam empresas, ações e empréstimos.', h: `
      <div class="ce-cp"><div><b>Conta capital</b>Compra e venda de <b>marcas e patentes</b>; transferências de capital</div><div class="ce-az"><b>Conta financeira</b>Investimento <b>direto</b>, em <b>carteira</b>, derivativos, empréstimos e <b>reservas</b></div></div>
      <h4>Investimento</h4>
      <div class="ce-cp"><div><b>Direto</b>Busca <b>influência</b> na gestão da empresa</div><div><b>Em carteira</b>Ações e títulos, <b>sem</b> essa influência</div></div>`,
      av: ['Pagar pelo <b>uso</b> da marca é serviço. <b>Comprar</b> a marca é conta capital.', 'Deficit em transações correntes: o país usa <b>poupança externa</b>.', '<b>Erros e omissões</b> é o valor que faz as contas <b>fecharem</b>.'] }
  ],
  bizus: ['PIB: final e dentro do país.', 'C mais I mais G, mais o que sai, menos o que entra.', 'Líquido tira depreciação; nacional tira renda enviada.', 'Primária paga fator; secundária é transferência.', 'Usar marca é serviço; comprar marca é capital.'],
  jogos: [
    { id: 'yd-j1', tipo: 'liga', t: 'Entra no PIB do Brasil?', op: ['Entra', 'Não entra'], itens: [
      { q: 'Carro feito no Brasil por empresa japonesa', r: 0, e: 'Foi produzido aqui.' }, { q: 'Obra feita por empresa brasileira na África', r: 1, e: 'Foi produzida fora.' }] },
    { id: 'yd-j2', tipo: 'liga', t: 'Qual letra da despesa?', op: ['C', 'I', 'G'], itens: [
      { q: 'Família compra comida', r: 0, e: 'É consumo.' }, { q: 'Empresa compra máquina', r: 1, e: 'É investimento.' }, { q: 'Prefeitura compra material escolar', r: 2, e: 'É gasto do governo.' }] },
    { id: 'yd-j3', tipo: 'liga', t: 'O que se tira?', op: ['Depreciação', 'Renda líquida enviada'], itens: [
      { q: 'Do bruto para o líquido', r: 0, e: 'Desconta o desgaste.' }, { q: 'Do interno para o nacional', r: 1, e: 'Desconta o que foi para fora.' }] },
    { id: 'yd-j4', tipo: 'liga', t: 'Qual conta?', op: ['Serviços', 'Renda primária', 'Renda secundária'], itens: [
      { q: 'Lucro enviado à matriz', r: 1, e: 'Remunera o capital.' }, { q: 'Hospedagem de turista', r: 0, e: 'Faz parte de viagens.' }, { q: 'Dinheiro enviado de presente à família', r: 2, e: 'Não há nada em troca.' }] },
    { id: 'yd-j5', tipo: 'liga', t: 'Investimento direto ou em carteira?', op: ['Direto', 'Em carteira'], itens: [
      { q: 'Compra do controle de uma fábrica', r: 0, e: 'Há influência na gestão.' }, { q: 'Compra de títulos do governo', r: 1, e: 'Não há influência na gestão.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['pib', 'O que é o PIB'], ['des', 'Despesa, poupança e investimento'], ['agr', 'Do PIB aos outros agregados'], ['cor', 'Transações correntes'], ['fin', 'Conta capital e financeira']],
  tec: [],
  cards: [
    { id: 'yd-c1', f: 'O que é o PIB?', v: 'Bens e serviços <b>finais</b>, produzidos <b>dentro</b> do país' },
    { id: 'yd-c2', f: 'Por que só bens finais?', v: 'Para não <b>contar duas vezes</b>' },
    { id: 'yd-c3', f: 'PIB pela ótica da renda?', v: 'Salários, juros, aluguéis e lucros' },
    { id: 'yd-c4', f: 'Como calcular o deflator do PIB?', v: 'Nominal <b>÷</b> real × 100' },
    { id: 'yd-c5', f: 'PIB nominal × real?', v: '• Nominal: preços <b>do ano</b><br>• Real: preços do <b>ano-base</b>' },
    { id: 'yd-c6', f: 'PIB pela ótica da despesa?', v: 'C + I + G <b>+ X − M</b>' },
    { id: 'yd-c7', f: 'O que é absorção interna?', v: '<b>C + I + G</b>' },
    { id: 'yd-c8', f: 'Investimento é igual a quê?', v: 'Poupança <b>privada + do governo + externa</b>' },
    { id: 'yd-c9', f: 'Do bruto ao líquido?', v: '<b>− depreciação</b>' },
    { id: 'yd-c10', f: 'Do interno ao nacional?', v: '− renda líquida <b>enviada</b> ao exterior' },
    { id: 'yd-c11', f: 'Do preço de mercado ao custo de fatores?', v: '− impostos indiretos<br><b>+ subsídios</b>' },
    { id: 'yd-c12', f: 'Quem é residente?', v: 'Quem tem no país o <b>centro de interesse econômico</b>' },
    { id: 'yd-c13', f: 'O que há em transações correntes?', v: '• Bens<br>• Serviços<br>• Renda primária<br>• Renda secundária' },
    { id: 'yd-c14', f: 'Renda primária × secundária?', v: '• Primária: <b>juros, lucros</b>, salários<br>• Secundária: <b>transferências</b>' },
    { id: 'yd-c15', f: 'O que vai na conta capital?', v: '<b>Compra</b> de marcas e patentes<br>Transferências de capital' },
    { id: 'yd-c16', f: 'O que vai na conta financeira?', v: 'Investimentos, empréstimos e <b>reservas</b>' },
    { id: 'yd-c17', f: 'Deficit em transações correntes?', v: 'O país usa <b>poupança externa</b>' }
  ],
  questoes: [
    { id: 'yd-ce01', b: 'Cebraspe', tipo: 'CE', s: 'pib', d: 2, k: 'yd-c2', q: 'O cálculo do PIB considera o valor dos bens finais para evitar que os bens intermediários sejam contados duas vezes.', gab: 'C', com: 'O valor da <b>farinha</b> já está no preço do pão.' },
    { id: 'yd-ce02', b: 'Cebraspe', tipo: 'CE', s: 'pib', d: 3, k: 'yd-c1', pg: 'x', q: 'A produção de uma fábrica estrangeira instalada no Brasil não entra no PIB brasileiro.', gab: 'E', x: ['não entra', 'entra'], com: '<b>O correto seria:</b> o que importa é o <b>local</b> da produção, e não a origem do dono.' },
    { id: 'yd-ce03', b: 'Cebraspe', tipo: 'CE', s: 'pib', d: 3, k: 'yd-c4', q: 'Se o PIB nominal é 550 e o PIB real é 500, o deflator do PIB é 110.', gab: 'C', com: '550 ÷ 500 × 100 = <b>110</b>.' },
    { id: 'yd-ce04', b: 'Cebraspe', tipo: 'CE', s: 'des', d: 2, k: 'yd-c8', q: 'Nas contas nacionais, o investimento é igual à soma das poupanças privada, do governo e externa.', gab: 'C', com: 'É uma <b>identidade</b>: vale sempre, por construção.' },
    { id: 'yd-ce05', b: 'Cebraspe', tipo: 'CE', s: 'agr', d: 2, k: 'yd-c9', pg: 'i', q: 'O produto interno líquido é igual ao produto interno bruto mais a depreciação.', gab: 'E', x: ['mais', 'menos'], com: '<b>O correto seria:</b> o líquido desconta o <b>desgaste</b> do capital.' },
    { id: 'yd-ce06', b: 'Cebraspe', tipo: 'CE', s: 'agr', d: 3, k: 'yd-c10', pg: 'i', q: 'Se um país envia ao exterior mais renda do que recebe, o seu PNB é maior que o seu PIB.', gab: 'E', x: ['maior', 'menor'], com: '<b>O correto seria:</b> parte da renda gerada no país pertence a <b>não residentes</b>.' },
    { id: 'yd-ce07', b: 'Cebraspe', tipo: 'CE', s: 'cor', d: 2, k: 'yd-c14', q: 'Os juros e os lucros enviados ao exterior são registrados na renda primária do balanço de pagamentos.', gab: 'C', com: 'Eles <b>remuneram</b> o capital.' },
    { id: 'yd-ce08', b: 'Cebraspe', tipo: 'CE', s: 'cor', d: 3, k: 'yd-c14', pg: 'c', q: 'O dinheiro que um trabalhador residente no exterior manda como ajuda à família no Brasil é registrado na renda primária.', gab: 'E', x: ['primária', 'secundária'], com: '<b>O correto seria:</b> é uma <b>transferência</b>, sem nada em troca.' },
    { id: 'yd-ce09', b: 'Cebraspe', tipo: 'CE', s: 'fin', d: 3, k: 'yd-c17', q: 'Um deficit em transações correntes indica que o país usou poupança externa naquele período.', gab: 'C', com: 'Ele <b>gastou mais</b> do que a sua renda.' },
    { id: 'yd-fgv01', b: 'FGV', tipo: 'ME', s: 'des', d: 3, k: 'yd-c6', pg: 'kk-kk', q: 'Em um país, o consumo das famílias é 600, o investimento é 150, os gastos do governo são 200, as exportações são 120 e as importações são 90. O PIB é:',
      alt: ['920;', '950;', '980;', '1.070;', '1.160.'], gab: 2, com: '600 + 150 + 200 + 120 − 90 = <b>980</b>.', ex: ['Trocou o sinal das exportações e das importações.', 'Esqueceu o setor externo.', '', 'Esqueceu de subtrair as importações.', 'Somou as importações.'] },
    { id: 'yd-fgv02', b: 'FGV', tipo: 'ME', s: 'pib', d: 3, k: 'yd-c2', pg: 'kk-kk', q: 'Um produtor vende algodão por 100 a uma tecelagem. Ela vende o tecido por 250 a uma confecção, que vende as camisas por 400 aos consumidores. A contribuição dessa cadeia para o PIB é:',
      alt: ['150;', '300;', '400;', '650;', '750.'], gab: 2, com: 'Só conta o bem <b>final</b>: 400. Pelo valor adicionado, 100 + 150 + 150 = 400.', ex: ['É só o valor adicionado pela confecção.', 'Subtraiu o algodão do valor final.', '', 'Somou o tecido e as camisas.', 'Somou todas as vendas.'] },
    { id: 'yd-fgv03', b: 'FGV', tipo: 'ME', s: 'agr', d: 3, k: 'yd-c10', pg: '-kkkk', q: 'O PIB de um país é 1.000. A depreciação é 80, e a renda líquida enviada ao exterior é 50. O produto nacional líquido, também a preços de mercado, é:',
      alt: ['870;', '920;', '950;', '970;', '1.030.'], gab: 0, com: '1.000 − 80 − 50 = <b>870</b>.', ex: ['', 'Descontou só a depreciação.', 'Descontou só a renda enviada.', 'Somou a renda enviada.', 'Somou a depreciação.'] },
    { id: 'yd-fgv04', b: 'FGV', tipo: 'ME', s: 'agr', d: 3, k: 'yd-c11', pg: 'kk-kk', q: 'O PIB a preços de mercado é 500. Os impostos indiretos somam 90, e os subsídios, 30. O PIB a custo de fatores é:',
      alt: ['380;', '410;', '440;', '560;', '620.'], gab: 2, com: '500 − 90 + 30 = <b>440</b>.', ex: ['Subtraiu também os subsídios.', 'Esqueceu os subsídios.', '', 'Trocou os sinais.', 'Somou os dois valores.'] },
    { id: 'yd-fgv05', b: 'FGV', tipo: 'ME', s: 'cor', d: 3, k: 'yd-c13', pg: 'kkk-k', q: 'Em um ano, um país teve saldo de 50 em bens, −30 em serviços, −40 em renda primária e 5 em renda secundária. O saldo em transações correntes foi:',
      alt: ['−20;', '20;', '−25;', '−15;', '125.'], gab: 3, com: '50 − 30 − 40 + 5 = <b>−15</b>.', ex: ['Esqueceu a renda secundária.', 'Somou só bens e serviços.', 'Trocou o sinal da renda secundária.', '', 'Ignorou os sinais.'] },
    { id: 'yd-fgv06', b: 'FGV', tipo: 'ME', s: 'des', d: 3, k: 'yd-c8', pg: '-kkkk', q: 'Em uma economia aberta, o investimento é 300, a poupança privada é 180, e a do governo é 50. A poupança externa é:',
      alt: ['70;', '120;', '130;', '230;', '530.'], gab: 0, com: '300 − 180 − 50 = <b>70</b>.', ex: ['', 'Descontou só a poupança privada.', 'Subtraiu 50 de 180.', 'Somou as duas poupanças internas.', 'Somou tudo.'] },
    { id: 'yd-fgv07', b: 'FGV', tipo: 'ME', s: 'fin', d: 3, k: 'yd-c16', pg: 'c-ccc', q: 'Uma empresa estrangeira comprou o controle de uma fábrica no Brasil, para administrá-la. No balanço de pagamentos brasileiro, essa entrada de capital é registrada:',
      alt: ['na balança de bens;', 'na conta financeira, como investimento direto;', 'na conta capital;', 'na conta financeira, como investimento em carteira;', 'na renda primária.'], gab: 1, com: 'Há <b>influência na gestão</b>: é investimento direto.', ex: ['Não houve venda de mercadoria.', '', 'Ela registra, por exemplo, a compra de marcas.', 'Nele, não se busca influência na gestão.', 'Ela receberia os lucros enviados depois.'] },
    { id: 'yd-fcc01', b: 'FCC', tipo: 'ME', s: 'pib', d: 2, k: 'yd-c3', pg: 'cccc-', q: 'Pela ótica da renda, o produto é a soma de',
      alt: ['consumo, investimento e gastos do governo.', 'exportações e importações.', 'valores adicionados.', 'impostos e subsídios.', 'salários, juros, aluguéis e lucros.'], gab: 4, com: 'São os pagamentos aos <b>fatores de produção</b>.', ex: ['Essa soma é a absorção interna.', 'Elas entram na ótica da despesa.', 'Essa é a ótica do produto.', 'Eles ajustam o preço de mercado.', ''] },
    { id: 'yd-fcc02', b: 'FCC', tipo: 'ME', s: 'des', d: 2, k: 'yd-c7', pg: 'cc-cc', q: 'A absorção interna é a soma de',
      alt: ['exportações e importações.', 'consumo e exportações.', 'consumo, investimento e gastos do governo.', 'salários e lucros.', 'poupança privada e poupança externa.'], gab: 2, com: 'Ela mostra o que os <b>residentes</b> gastam, sem olhar o setor externo.', ex: ['Elas são o setor externo.', 'Faltam investimento e governo.', '', 'Eles são da ótica da renda.', 'Elas financiam o investimento.'] },
    { id: 'yd-fcc03', b: 'FCC', tipo: 'ME', s: 'cor', d: 2, k: 'yd-c13', pg: '-cccc', q: 'Os gastos com frete e com viagens internacionais são registrados, no balanço de pagamentos, na conta de',
      alt: ['serviços.', 'bens.', 'renda primária.', 'renda secundária.', 'capital.'], gab: 0, com: 'O <b>uso</b> de marcas também fica nela.', ex: ['', 'Ela registra mercadorias.', 'Ela registra salários, juros e lucros.', 'Ela registra transferências.', 'Ela registra a compra de marcas e patentes.'] },
    { id: 'yd-fcc04', b: 'FCC', tipo: 'ME', s: 'agr', d: 2, k: 'yd-c10', pg: 'ccc-c', q: 'A diferença entre o produto interno bruto e o produto nacional bruto é a renda líquida',
      alt: ['de depreciação.', 'do governo.', 'de impostos indiretos.', 'enviada ao exterior.', 'de subsídios.'], gab: 3, com: 'O <b>interno</b> olha o território; o <b>nacional</b>, os residentes.', ex: ['Ela separa bruto de líquido.', 'Ela não separa interno de nacional.', 'Eles separam preço de mercado e custo de fatores.', '', 'Eles separam preço de mercado e custo de fatores.'] },
    { id: 'yd-fcc05', b: 'FCC', tipo: 'ME', s: 'fin', d: 3, k: 'yd-c15', pg: 'c-ccc', q: 'Pelo padrão atual do balanço de pagamentos, a compra definitiva de uma marca de um não residente é registrada na conta',
      alt: ['de serviços.', 'capital.', 'financeira.', 'de renda primária.', 'de renda secundária.'], gab: 1, com: 'O <b>uso</b> da marca ficaria em serviços.', ex: ['Ela registra o pagamento pelo uso.', '', 'Ela registra investimentos e empréstimos.', 'Ela registra juros e lucros.', 'Ela registra transferências correntes.'] },
    { id: 'yd-fcc06', b: 'FCC', tipo: 'ME', s: 'pib', d: 3, k: 'yd-c5', pg: 'k-kkk', q: 'Um país só produz um bem. No ano 1, fez 100 unidades a 5 cada uma. No ano 2, fez 110 unidades a 6. Com preços do ano 1, o PIB real do ano 2 é',
      alt: ['500.', '550.', '600.', '660.', '1.160.'], gab: 1, com: '110 × 5 = <b>550</b>.', ex: ['É o PIB do ano 1.', '', 'Usou a quantidade do ano 1 e o preço do ano 2.', 'É o PIB nominal do ano 2.', 'Somou os PIBs nominais.'] },
    { id: 'yd-fcc07', b: 'FCC', tipo: 'ME', s: 'cor', d: 2, k: 'yd-c12', pg: 'cccc-', q: 'Para o balanço de pagamentos, é residente em um país quem tem nele',
      alt: ['o local de nascimento.', 'uma conta bancária.', 'parentes próximos.', 'um visto de turista.', 'o seu centro de interesse econômico.'], gab: 4, com: 'Um estrangeiro que vive e trabalha no país <b>pode ser</b> residente.', ex: ['A nacionalidade não decide.', 'Só isso não basta.', 'Isso não define a residência.', 'O turista continua residente em outro país.', ''] },
    { id: 'yd-fcc08', b: 'FCC', tipo: 'ME', s: 'pib', d: 1, k: 'yd-c1', pg: 'cc-cc', q: 'O produto interno bruto mede o valor',
      alt: ['da produção de empresas nacionais no exterior.', 'de toda a riqueza acumulada no país.', 'dos bens e serviços finais produzidos no país em um período.', 'da dívida do governo.', 'das reservas em moeda estrangeira.'], gab: 2, com: 'O período costuma ser de um <b>ano</b> ou de um trimestre.', ex: ['Ela ocorre fora do país.', 'Ele mede produção, e não patrimônio.', '', 'Ela é outro indicador.', 'Elas são outro indicador.'] },
    { id: 'yd-ce10', b: 'Cebraspe', tipo: 'CE', s: 'pib', d: 1, k: 'yd-c3', pg: 'c', q: 'Pela ótica da renda, o produto é a soma do consumo, do investimento, dos gastos do governo e das exportações líquidas.', gab: 'E', x: ['do consumo, do investimento, dos gastos do governo e das exportações líquidas', 'dos salários, dos juros, dos aluguéis e dos lucros'], com: '<b>O correto seria:</b> a soma citada é a da ótica da <b>despesa</b>.' },
    { id: 'yd-ce11', b: 'Cebraspe', tipo: 'CE', s: 'pib', d: 1, k: 'yd-c5', q: 'O PIB real é medido com os preços de um ano-base.', gab: 'C', com: 'Assim, ele mostra só a mudança das <b>quantidades</b>.' },
    { id: 'yd-ce12', b: 'Cebraspe', tipo: 'CE', s: 'des', d: 1, k: 'yd-c6', pg: 'i', q: 'No cálculo do PIB pela ótica da despesa, as importações são somadas.', gab: 'E', x: ['somadas', 'subtraídas'], com: '<b>O correto seria:</b> elas foram produzidas <b>em outro país</b>.' },
    { id: 'yd-ce13', b: 'Cebraspe', tipo: 'CE', s: 'des', d: 2, k: 'yd-c7', q: 'Se o PIB é maior que a absorção interna, as exportações superam as importações.', gab: 'C', com: 'PIB − absorção = <b>X − M</b>.' },
    { id: 'yd-ce14', b: 'Cebraspe', tipo: 'CE', s: 'agr', d: 2, k: 'yd-c11', pg: 'i', q: 'Para passar do preço de mercado ao custo de fatores, somam-se os impostos indiretos e subtraem-se os subsídios.', gab: 'E', x: ['somam-se os impostos indiretos e subtraem-se os subsídios', 'subtraem-se os impostos indiretos e somam-se os subsídios'], com: '<b>O correto seria:</b> o imposto <b>encarece</b> o preço de mercado, e o subsídio o barateia.' },
    { id: 'yd-ce15', b: 'Cebraspe', tipo: 'CE', s: 'cor', d: 2, k: 'yd-c12', q: 'O estrangeiro que mora e trabalha há anos no Brasil é residente para fins do balanço de pagamentos.', gab: 'C', com: 'O que conta é o <b>centro de interesse econômico</b>, e não a nacionalidade.' },
    { id: 'yd-ce16', b: 'Cebraspe', tipo: 'CE', s: 'cor', d: 2, k: 'yd-c13', pg: 'c', q: 'As transações correntes são formadas por bens, serviços e investimento direto.', gab: 'E', x: ['e investimento direto', ', renda primária e renda secundária'], com: '<b>O correto seria:</b> o investimento direto fica na conta <b>financeira</b>.' },
    { id: 'yd-ce17', b: 'Cebraspe', tipo: 'CE', s: 'fin', d: 2, k: 'yd-c15', q: 'A compra definitiva de uma patente de empresa estrangeira é registrada na conta capital.', gab: 'C', com: 'Já pagar só pelo <b>uso</b> da patente é serviço.' },
    { id: 'yd-ce18', b: 'Cebraspe', tipo: 'CE', s: 'fin', d: 1, k: 'yd-c16', pg: 'c', q: 'Os empréstimos tomados no exterior são registrados em transações correntes.', gab: 'E', x: ['em transações correntes', 'na conta financeira'], com: '<b>O correto seria:</b> os <b>juros</b> desses empréstimos é que vão para transações correntes.' },
    { id: 'yd-fgv08', b: 'FGV', tipo: 'ME', s: 'pib', d: 2, k: 'yd-c1', pg: 'iiii-', q: 'Entra no PIB do Brasil deste ano o valor:',
      alt: ['da venda de um carro usado de 2010;', 'das peças compradas por uma montadora para usar nos carros;', 'do lucro de uma fábrica brasileira instalada no Chile;', 'da venda de ações entre pessoas;', 'da diária paga em hotel de grupo estrangeiro no Recife.'], gab: 4, com: 'O serviço é final e foi feito <b>dentro do país</b>.', ex: ['Ele foi produzido em outro ano.', 'Elas são bem intermediário.', 'A produção ocorreu fora do país.', 'Isso é troca de propriedade.', ''] },
    { id: 'yd-fgv09', b: 'FGV', tipo: 'ME', s: 'pib', d: 2, k: 'yd-c3', pg: 'cc-xx', q: 'Em um ano, uma economia sem governo e sem depreciação pagou 60 de salários, 10 de juros e 15 de aluguéis, e gerou lucros de 25. Pela ótica da renda, o produto é:',
      alt: ['60;', '85;', '110;', '25;', '50.'], gab: 2, com: '60 + 10 + 15 + 25 = <b>110</b>.', ex: ['Isso é só salário.', 'Falta somar os lucros.', '', 'Isso é só lucro.', 'Falta somar os salários.'] },
    { id: 'yd-fgv10', b: 'FGV', tipo: 'ME', s: 'pib', d: 2, k: 'yd-c4', pg: '-ccxx', q: 'O PIB nominal é 1.000, e o PIB real é 800. O deflator do PIB é:',
      alt: ['125;', '200;', '80;', '20;', '120.'], gab: 0, com: '1.000 ÷ 800 × 100 = <b>125</b>.', ex: ['', 'Isso é a diferença.', 'Isso é real ÷ nominal.', 'Isso é a diferença em % do nominal.', 'Isso não vem da fórmula.'] },
    { id: 'yd-fgv11', b: 'FGV', tipo: 'ME', s: 'pib', d: 2, k: 'yd-c5', pg: 'x-xxx', q: 'Um país só faz sapatos. No ano 1, fez 100 pares a 10. No ano 2, fez 90 pares a 12. Com base nos preços do ano 1, do ano 1 para o ano 2:',
      alt: ['o PIB nominal e o real subiram;', 'o PIB nominal subiu, e o real caiu;', 'o PIB nominal e o real caíram;', 'o PIB nominal caiu, e o real subiu;', 'nada mudou.'], gab: 1, com: 'Nominal: 1.000 para <b>1.080</b>. Real: 1.000 para <b>900</b>.', ex: ['A quantidade caiu.', '', 'O valor em preços do ano subiu.', 'É o contrário.', 'Os dois mudaram.'] },
    { id: 'yd-fgv12', b: 'FGV', tipo: 'ME', s: 'des', d: 2, k: 'yd-c7', pg: 'ccxx-', q: 'Consumo: 500. Investimento: 120. Gastos do governo: 180. Exportações: 90. Importações: 70. A absorção interna é:',
      alt: ['820;', '890;', '730;', '620;', '800.'], gab: 4, com: 'C + I + G = 500 + 120 + 180 = <b>800</b>.', ex: ['Isso é o PIB.', 'Isso soma as exportações.', 'Isso subtrai as importações.', 'Falta somar o governo.', ''] },
    { id: 'yd-fgv13', b: 'FGV', tipo: 'ME', s: 'agr', d: 1, k: 'yd-c9', pg: 'cc-xx', q: 'O PIB de um país é 900. Durante o ano, máquinas e prédios se desgastaram no valor de 70. O produto interno líquido é:',
      alt: ['970;', '900;', '830;', '70;', '865.'], gab: 2, com: '900 − 70 = <b>830</b>.', ex: ['Isso soma o desgaste.', 'Isso é o bruto.', '', 'Isso é só a depreciação.', 'Isso tira só metade.'] },
    { id: 'yd-fgv14', b: 'FGV', tipo: 'ME', s: 'cor', d: 2, k: 'yd-c12', pg: 'i-iii', q: 'Para o balanço de pagamentos brasileiro, é residente no Brasil:',
      alt: ['o turista argentino em férias em Natal;', 'a empresa de capital japonês com fábrica em Manaus há anos;', 'o brasileiro que vive e trabalha há dez anos em Lisboa;', 'a cantora inglesa que veio fazer um show;', 'o navio estrangeiro de passagem.'], gab: 1, com: 'Ela tem aqui o <b>centro de interesse econômico</b>.', ex: ['Ele está de passagem.', '', 'O centro de interesse dele é lá.', 'Ela está de passagem.', 'Ele está de passagem.'] },
    { id: 'yd-fgv15', b: 'FGV', tipo: 'ME', s: 'cor', d: 2, k: 'yd-c14', pg: '-iiii', q: 'No balanço de pagamentos, é registrada na renda secundária:',
      alt: ['a doação de alimentos a outro país após um terremoto;', 'o pagamento de juros da dívida externa;', 'a exportação de soja;', 'a remessa de lucros à matriz no exterior;', 'a compra de uma fábrica no exterior.'], gab: 0, com: 'É <b>transferência</b>, sem nada em troca.', ex: ['', 'Ele é renda primária.', 'Ela vai em bens.', 'Ela é renda primária.', 'Ela vai na conta financeira.'] },
    { id: 'yd-fgv16', b: 'FGV', tipo: 'ME', s: 'fin', d: 2, k: 'yd-c15', pg: 'xxx-x', q: 'Uma empresa brasileira fez duas operações com uma alemã: pagou pelo uso de uma marca por um ano e comprou outra marca em definitivo. Os registros são, nessa ordem:',
      alt: ['conta capital e serviços;', 'renda primária e conta financeira;', 'conta financeira e renda secundária;', 'serviços e conta capital;', 'bens e bens.'], gab: 3, com: 'Uso é <b>serviço</b>; compra definitiva é <b>conta capital</b>.', ex: ['A ordem está trocada.', 'Marca não é juro nem investimento.', 'Não há empréstimo nem doação.', '', 'Marca não é mercadoria.'] },
    { id: 'yd-fgv17', b: 'FGV', tipo: 'ME', s: 'cor', d: 2, k: 'yd-c17', pg: '-xxxx', q: 'Em um ano, um país investiu 200, mas só poupou 160 internamente, somando famílias, empresas e governo. O saldo em transações correntes foi:',
      alt: ['deficit de 40;', 'equilíbrio;', 'superavit de 40;', 'deficit de 360;', 'superavit de 160.'], gab: 0, com: 'Os 40 que faltaram vieram da <b>poupança externa</b>.', ex: ['', 'Investimento e poupança interna são diferentes.', 'Faltou poupança, e não sobrou.', 'Isso soma os valores.', 'Isso é a poupança interna.'] },
    { id: 'yd-fcc09', b: 'FCC', tipo: 'ME', s: 'pib', d: 1, k: 'yd-c2', pg: 'xxxx-', q: 'O PIB considera só os bens finais para evitar',
      alt: ['a inflação.', 'o deficit externo.', 'o imposto indireto.', 'a depreciação.', 'a dupla contagem.'], gab: 4, com: 'O valor do intermediário <b>já está</b> no bem final.', ex: ['Isso é tarefa do deflator.', 'Isso não tem relação.', 'Ele separa mercado e fatores.', 'Ela separa bruto e líquido.', ''] },
    { id: 'yd-fcc10', b: 'FCC', tipo: 'ME', s: 'pib', d: 1, k: 'yd-c4', pg: 'x-xxx', q: 'O deflator do PIB é obtido por',
      alt: ['PIB real ÷ PIB nominal × 100.', 'PIB nominal ÷ PIB real × 100.', 'PIB nominal − PIB real.', 'PIB nominal + PIB real.', 'PIB real × 100.'], gab: 1, com: 'Ele mede a variação dos <b>preços</b>.', ex: ['A ordem está trocada.', '', 'Ele é razão, e não diferença.', 'Ele é razão, e não soma.', 'Falta o nominal.'] },
    { id: 'yd-fcc11', b: 'FCC', tipo: 'ME', s: 'des', d: 1, k: 'yd-c6', pg: 'xxx-x', q: 'Com C de consumo, I de investimento, G de gastos do governo, X de exportações e M de importações, o PIB pela ótica da despesa é',
      alt: ['C + I + G.', 'C + I + G + M − X.', 'C + G + X.', 'C + I + G + X − M.', 'C + I − G + X − M.'], gab: 3, com: 'X − M são as <b>exportações líquidas</b>.', ex: ['Isso é a absorção interna.', 'Os sinais externos estão trocados.', 'Faltam I e M.', '', 'O governo entra somando.'] },
    { id: 'yd-fcc12', b: 'FCC', tipo: 'ME', s: 'des', d: 2, k: 'yd-c8', pg: 'cc-xx', q: 'A poupança privada é 220, a do governo é −30, e a externa é 50. O investimento é',
      alt: ['300.', '220.', '240.', '190.', '270.'], gab: 2, com: '220 − 30 + 50 = <b>240</b>.', ex: ['O governo tem poupança negativa.', 'Isso é só a privada.', '', 'Falta a externa.', 'Falta a do governo.'] },
    { id: 'yd-fcc13', b: 'FCC', tipo: 'ME', s: 'agr', d: 1, k: 'yd-c9', pg: 'cc-xx', q: 'A diferença entre o produto bruto e o produto líquido é',
      alt: ['o imposto indireto.', 'a renda enviada ao exterior.', 'a depreciação.', 'o subsídio.', 'a importação.'], gab: 2, com: 'É o <b>desgaste</b> do capital no período.', ex: ['Ele separa mercado e fatores.', 'Ela separa interno e nacional.', '', 'Ele separa mercado e fatores.', 'Ela entra na ótica da despesa.'] },
    { id: 'yd-fcc14', b: 'FCC', tipo: 'ME', s: 'agr', d: 2, k: 'yd-c11', pg: 'ccx-x', q: 'O PIB a custo de fatores é 700. Os impostos indiretos somam 120, e os subsídios, 20. O PIB a preços de mercado é',
      alt: ['600.', '840.', '820.', '800.', '680.'], gab: 3, com: 'No caminho de volta: 700 + 120 − 20 = <b>800</b>.', ex: ['Isso usa os sinais trocados.', 'O subsídio deve ser subtraído.', 'Falta subtrair o subsídio.', '', 'Falta somar o imposto.'] },
    { id: 'yd-fcc15', b: 'FCC', tipo: 'ME', s: 'cor', d: 1, k: 'yd-c14', pg: 'x-xxx', q: 'No balanço de pagamentos, a renda primária registra',
      alt: ['doações e ajudas.', 'juros, lucros e salários.', 'fretes e viagens.', 'exportação de bens.', 'empréstimos.'], gab: 1, com: 'É a remuneração de <b>capital e trabalho</b>.', ex: ['Elas são renda secundária.', '', 'Eles são serviços.', 'Ela vai em bens.', 'Eles vão na conta financeira.'] },
    { id: 'yd-fcc16', b: 'FCC', tipo: 'ME', s: 'fin', d: 1, k: 'yd-c16', pg: 'iiii-', q: 'É registrada na conta financeira do balanço de pagamentos',
      alt: ['a exportação de minério.', 'a viagem internacional.', 'a remessa de lucros.', 'a doação recebida para consumo.', 'a variação das reservas internacionais.'], gab: 4, com: 'Também entram investimentos e <b>empréstimos</b>.', ex: ['Ela vai em bens.', 'Ela vai em serviços.', 'Ela vai em renda primária.', 'Ela vai em renda secundária.', ''] },
    { id: 'yd-fcc17', b: 'FCC', tipo: 'ME', s: 'cor', d: 1, k: 'yd-c17', pg: '-xxxx', q: 'O deficit em transações correntes significa que o país',
      alt: ['usou poupança externa.', 'exportou capital.', 'tem deficit público.', 'não importou.', 'teve inflação.'], gab: 0, com: 'Ele gastou <b>mais do que a sua renda</b>.', ex: ['', 'Isso ocorre no superavit.', 'Um não implica o outro.', 'Ele pode importar.', 'Isso não tem relação direta.'] }
  ]
});
