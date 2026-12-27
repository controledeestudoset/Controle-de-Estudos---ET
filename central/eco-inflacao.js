/* Central de Estudos — Economia e Finanças Públicas › Inflação, câmbio e crescimento. Conteúdo autoral; ids FIXOS. */
(() => {
const D = 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/d12079.htm';
centralAdd({
  id: 'eco-inflacao', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Decreto 12.079/2024 (meta para a inflação), arts. 1º a 6º, conferido no Planalto; inflação, curva de Phillips, índices, câmbio e modelo de Solow em resumo nosso, conferidos em material de estudo; situações e contas próprias',
  novo: 1,
  resumo: [
    { t: '🎈 Tipos de inflação', ini: 'inflação é quando os preços sobem no geral, e não só o do tomate. O mesmo dinheiro passa a comprar menos.', h: `
      <p><b>Inflação:</b> alta <b>generalizada e contínua</b> dos preços.</p>
      <div class="ce-cp"><div class="ce-vm"><b>De demanda</b>Compra-se <b>mais</b> do que se produz</div><div class="ce-am"><b>De custos</b>Produzir fica <b>mais caro</b>, como na alta do petróleo</div><div><b>Inercial</b>A inflação <b>passada</b> é repassada, como nos contratos com reajuste automático</div></div>
      <h4>Não troque</h4>
      <div class="ce-cp"><div><b>Deflação</b>Os preços <b>caem</b></div><div><b>Desinflação</b>Ainda sobem, mas <b>mais devagar</b></div><div><b>Estagflação</b>Inflação com <b>economia parada</b></div></div>`,
      av: ['Alta de <b>um só</b> produto não é inflação.', 'Na <b>desinflação</b>, os preços continuam subindo.', 'Em geral, perde mais quem tem <b>renda fixa sem reajuste</b> e guarda dinheiro em espécie.'] },
    { t: '📉 Curva de Phillips', ini: 'com a economia aquecida, há emprego, mas os preços sobem. Com a economia fria, ocorre o contrário.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Curto prazo</b>A curva <b>desce</b>: menos desemprego, mais inflação</div><div><b>Longo prazo</b>A curva é <b>vertical</b>: o desemprego volta à taxa natural</div></div>
      <h4>Expectativas</h4>
      <div class="ce-cp"><div><b>Adaptativas</b>Olham para o <b>passado</b></div><div><b>Racionais</b>Usam <b>toda a informação</b> disponível</div></div>`,
      av: ['A troca entre inflação e desemprego só existe no <b>curto</b> prazo.', 'Se todos esperam mais inflação, a curva de curto prazo <b>sobe</b>.', '<b>Lei de Okun:</b> desemprego <b>acima</b> da taxa natural, produto <b>abaixo</b> do potencial.'] },
    { t: '🎯 Metas e índices de inflação', ini: 'o governo anuncia a inflação que quer. O Banco Central trabalha para chegar lá.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Conselho Monetário Nacional</b><b>Fixa</b> a meta e a tolerância, por proposta do Ministro da Fazenda</div><div class="ce-vd"><b>Banco Central</b><b>Executa</b> a política para cumprir a meta</div></div>
      <div class="ce-cx ce-am"><b>🆕 Meta contínua, desde 2025</b><ul><li>Olha os últimos <b>12 meses</b>, mês a mês</li><li>Descumprimento: <b>6 meses seguidos</b> fora da faixa</li><li>Consequência: nota no Relatório de Política Monetária e <b>carta aberta</b> ao Ministro da Fazenda</li><li>Mudar a meta: só com <b>36 meses</b> de antecedência</li></ul></div>
      <p><b>Valor atual:</b> 3%, com tolerância de 1,5 ponto. A faixa vai de <b>1,5% a 4,5%</b>.</p>`,
      av: ['Quem <b>fixa</b> é o CMN. Quem <b>executa</b> é o Banco Central.', 'O índice da meta é o <b>IPCA</b> (IBGE), para famílias de 1 a 40 salários mínimos.', 'O <b>INPC</b> (IBGE) vai de 1 a 5. O <b>IGP-M</b> é da FGV.'] },
    { t: '💱 Câmbio', ini: 'a taxa de câmbio diz quantos reais custa um dólar.', h: `
      <div class="ce-cp"><div class="ce-vd"><b>Dólar de 5 para 6</b><small>ajuda as exportações</small>O real <b>perde</b> valor</div><div class="ce-am"><b>Dólar de 5 para 4</b><small>ajuda as importações</small>O real <b>ganha</b> valor</div></div>
      <h4>Regimes</h4>
      <div class="ce-cp"><div><b>Fixo</b>O Banco Central compra e vende dólares para <b>manter</b> a taxa</div><div><b>Flutuante</b>O <b>mercado</b> define a taxa</div><div><b>Flutuação suja</b>O mercado define, mas o Banco Central <b>às vezes intervém</b></div></div>
      <div class="ce-cx ce-az"><b>🧮 Câmbio real = nominal × preço de fora ÷ preço daqui</b>Dólar a 5. Um bem custa 20 dólares lá e 80 reais aqui: 5 × 20 ÷ 80 = <b>1,25</b>. O de fora está mais caro.</div>`,
      av: ['Dólar <b>sobe</b>, real <b>perde</b> valor.', '<b>Entrada</b> de dólares faz o dólar <b>cair</b>.', 'Juros internos <b>altos</b> atraem dólares.'] },
    { t: '🌱 Crescimento: modelo de Solow', ini: 'por que alguns países enriquecem? Solow olha para máquinas, pessoas e tecnologia.', h: `
      <div class="ce-cp"><div class="ce-vd"><b>Aumenta o capital por trabalhador</b><b>Poupança</b>, que vira investimento</div><div class="ce-vm"><b>Reduz o capital por trabalhador</b><b>Desgaste</b> e mais população</div></div>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Se sobe</th><th>Efeito de longo prazo, por trabalhador</th></tr></thead><tbody><tr><td><b>Poupança</b></td><td>Produto <b>maior</b>, mas o ritmo de crescimento volta ao que era</td></tr><tr><td><b>População</b></td><td>Produto <b>menor</b></td></tr><tr><td><b>Tecnologia</b></td><td>Crescimento <b>contínuo</b></td></tr></tbody></table></div>
      <div class="ce-cx ce-az"><b>🧮 Estado estacionário: o que se investe só repõe o que se perde</b>Produto = raiz de k, poupança 20%, desgaste 10% e população fixa. 0,2 × raiz de k = 0,1 × k. Raiz de k = 2, e k = <b>4</b>.</div>`,
      av: ['Poupar mais eleva o <b>nível</b> do produto, e não o ritmo de crescimento no longo prazo.', 'Só a <b>tecnologia</b> traz crescimento contínuo por trabalhador.', '<b>Regra de ouro</b>: a poupança que leva ao maior <b>consumo</b>, e não ao maior produto.'] }
  ],
  bizus: ['Demanda puxa; custo empurra; inércia repete.', 'Phillips: troca só no curto prazo.', 'CMN fixa; Banco Central executa.', 'Dólar caro ajuda quem exporta.', 'Solow: só a tecnologia sustenta o crescimento.'],
  jogos: [
    { id: 'yh-j1', tipo: 'liga', t: 'Qual tipo de inflação?', op: ['De demanda', 'De custos', 'Inercial'], itens: [
      { q: 'A energia ficou mais cara para as fábricas', r: 1, e: 'Subiu o custo de produzir.' }, { q: 'O aluguel subiu pelo índice do ano passado', r: 2, e: 'A inflação passada se repete.' }, { q: 'O crédito farto encheu as lojas', r: 0, e: 'A procura passou da oferta.' }] },
    { id: 'yh-j2', tipo: 'liga', t: 'Curto ou longo prazo?', op: ['Curto', 'Longo'], itens: [
      { q: 'A curva de Phillips é vertical', r: 1, e: 'O desemprego volta à taxa natural.' }, { q: 'Mais inflação vem com menos desemprego', r: 0, e: 'É a troca de curto prazo.' }] },
    { id: 'yh-j3', tipo: 'liga', t: 'Quem faz?', op: ['Conselho Monetário Nacional', 'Banco Central'], itens: [
      { q: 'Fixa a meta de inflação', r: 0, e: 'Por proposta do Ministro da Fazenda.' }, { q: 'Age para cumprir a meta', r: 1, e: 'Ele executa a política.' }] },
    { id: 'yh-j4', tipo: 'liga', t: 'O dólar sobe ou cai?', op: ['Sobe', 'Cai'], itens: [
      { q: 'Entram muitos dólares no país', r: 1, e: 'A oferta de dólares aumenta.' }, { q: 'Investidores tiram dólares do país', r: 0, e: 'A oferta de dólares diminui.' }] },
    { id: 'yh-j5', tipo: 'liga', t: 'O capital por trabalhador sobe ou cai?', op: ['Sobe', 'Cai'], itens: [
      { q: 'A população cresce mais rápido', r: 1, e: 'O capital é dividido por mais gente.' }, { q: 'O país passa a poupar mais', r: 0, e: 'Há mais investimento.' }] }
  ],
  fonte: {
    d1: { r: 'Decreto 12.079/2024, art. 1º, parágrafo único', u: D, t: 'Parágrafo único. A meta será representada por variações acumuladas em <b>doze meses</b> de índice de preços de ampla divulgação, apuradas <b>mês a mês</b>.' },
    d2: { r: 'Decreto 12.079/2024, art. 2º', u: D, t: 'Artigo 2º A partir de 1º de janeiro de 2025, será considerado que a meta foi descumprida quando a inflação, medida pela variação acumulada em doze meses do índice de preços a que se refere o artigo 4º, desviar-se por <b>seis meses consecutivos</b> da faixa do respectivo intervalo de tolerância. § 1º A meta e o respectivo intervalo de tolerância serão fixados pelo <b>Conselho Monetário Nacional</b>, mediante proposta do Ministro de Estado da Fazenda, observada a nova sistemática de meta para a inflação estabelecida neste Decreto. § 2º A meta e o intervalo de tolerância poderão ser alterados pelo Conselho Monetário Nacional, mediante proposta do Ministro de Estado da Fazenda, observada a antecedência mínima de <b>trinta e seis meses</b> para o início de sua aplicação.' },
    d3: { r: 'Decreto 12.079/2024, art. 3º', u: D, t: 'Artigo 3º Ao <b>Banco Central do Brasil</b> compete executar as políticas necessárias ao cumprimento da meta fixada.' },
    d6: { r: 'Decreto 12.079/2024, art. 6º', u: D, t: 'Artigo 6º Sempre que ocorrer o descumprimento da meta, nos termos do disposto no artigo 2º, o Banco Central do Brasil divulgará publicamente as razões do descumprimento por meio de <b>nota no Relatório de Política Monetária e carta aberta ao Ministro de Estado da Fazenda</b>, os quais deverão conter: I - a descrição detalhada das causas do descumprimento; II - as medidas necessárias para assegurar o retorno da inflação aos limites estabelecidos; e III - o prazo esperado para que as medidas produzam efeito.' }
  },
  lei: [[], [], ['d1', 'd2', 'd3', 'd6'], [], []],
  subs: [['tip', 'Tipos de inflação'], ['phi', 'Curva de Phillips'], ['met', 'Metas e índices de inflação'], ['cam', 'Câmbio'], ['cre', 'Crescimento: modelo de Solow']],
  tec: [],
  cards: [
    { id: 'yh-c1', f: 'Inflação de demanda, de custos e inercial?', v: '• Demanda: compra <b>acima</b> da produção<br>• Custos: produzir <b>mais caro</b><br>• Inercial: repete a <b>passada</b>' },
    { id: 'yh-c2', f: 'Deflação × desinflação?', v: '• Deflação: preços <b>caem</b><br>• Desinflação: sobem <b>mais devagar</b>' },
    { id: 'yh-c3', f: 'O que é estagflação?', v: 'Inflação com <b>economia parada</b>' },
    { id: 'yh-c4', f: 'Curva de Phillips no curto prazo?', v: 'Menos desemprego, <b>mais</b> inflação' },
    { id: 'yh-c5', f: 'Curva de Phillips no longo prazo?', v: '<b>Vertical</b>, na taxa natural de desemprego' },
    { id: 'yh-c6', f: 'Expectativas adaptativas × racionais?', v: '• Adaptativas: o <b>passado</b><br>• Racionais: <b>toda</b> a informação' },
    { id: 'yh-c7', f: 'O que diz a lei de Okun?', v: 'Desemprego <b>acima</b> do natural, produto <b>abaixo</b> do potencial' },
    { id: 'yh-c8', f: 'Quem fixa e quem executa a meta?', v: '• Fixa: <b>CMN</b><br>• Executa: <b>Banco Central</b>' },
    { id: 'yh-c9', f: 'Quando a meta de inflação é descumprida?', v: '<b>6 meses seguidos</b> fora da faixa' },
    { id: 'yh-c10', f: 'IPCA, INPC e IGP-M?', v: '• IPCA: IBGE, índice da <b>meta</b><br>• INPC: IBGE, <b>1 a 5</b> salários<br>• IGP-M: <b>FGV</b>' },
    { id: 'yh-c11', f: 'Dólar mais caro ajuda quem?', v: 'Quem <b>exporta</b>' },
    { id: 'yh-c12', f: 'Câmbio fixo, flutuante e flutuação suja?', v: '• Fixo: taxa <b>mantida</b><br>• Flutuante: <b>mercado</b><br>• Suja: mercado, com <b>intervenção</b>' },
    { id: 'yh-c13', f: 'Como calcular o câmbio real?', v: 'nominal × preço de fora <b>÷</b> preço daqui' },
    { id: 'yh-c14', f: 'O que é o estado estacionário?', v: 'O investimento só <b>repõe</b> o capital perdido' },
    { id: 'yh-c15', f: 'Solow: efeito de poupar mais?', v: 'Produto <b>maior</b>, mas não crescimento contínuo' },
    { id: 'yh-c16', f: 'Solow: o que sustenta o crescimento?', v: 'A <b>tecnologia</b>' }
  ],
  questoes: [
    { id: 'yh-ce01', b: 'Cebraspe', tipo: 'CE', s: 'tip', d: 2, k: 'yh-c1', q: 'Uma alta forte do preço do petróleo, que encarece a produção, pode causar inflação de custos.', gab: 'C', com: 'O choque vem do lado da <b>oferta</b>.' },
    { id: 'yh-ce02', b: 'Cebraspe', tipo: 'CE', s: 'tip', d: 3, k: 'yh-c2', pg: 'c', q: 'Se a inflação anual caiu de 8% para 5%, houve deflação.', gab: 'E', x: ['deflação', 'desinflação'], com: '<b>O correto seria:</b> os preços ainda <b>sobem</b>, só que mais devagar.' },
    { id: 'yh-ce03', b: 'Cebraspe', tipo: 'CE', s: 'phi', d: 2, k: 'yh-c4', pg: 'i', q: 'No curto prazo, a curva de Phillips mostra uma relação direta entre inflação e desemprego.', gab: 'E', x: ['direta', 'inversa'], com: '<b>O correto seria:</b> quando o desemprego cai, a inflação tende a <b>subir</b>.' },
    { id: 'yh-ce04', b: 'Cebraspe', tipo: 'CE', s: 'phi', d: 3, k: 'yh-c5', q: 'No longo prazo, a curva de Phillips é vertical na taxa natural de desemprego.', gab: 'C', com: 'Mais inflação <b>não</b> reduz o desemprego de forma duradoura.' },
    { id: 'yh-ce05', b: 'Cebraspe', tipo: 'CE', s: 'met', d: 2, k: 'yh-c8', l: ['d2', 'd3'], q: 'A meta para a inflação é fixada pelo Conselho Monetário Nacional.', gab: 'C', com: 'A proposta é do <b>Ministro da Fazenda</b>.' },
    { id: 'yh-ce06', b: 'Cebraspe', tipo: 'CE', s: 'met', d: 3, k: 'yh-c9', l: ['d2'], pg: 'k', q: 'Pela regra em vigor desde 2025, a meta para a inflação é considerada descumprida quando a inflação em doze meses fica fora da faixa de tolerância por três meses consecutivos.', gab: 'E', x: ['três', 'seis'], com: '<b>O correto seria:</b> o prazo é o dobro do que diz o item, conforme o <b>Decreto 12.079/2024</b>.' },
    { id: 'yh-ce07', b: 'Cebraspe', tipo: 'CE', s: 'cam', d: 2, k: 'yh-c11', q: 'A alta do dólar em relação ao real tende a estimular as exportações brasileiras.', gab: 'C', com: 'Quem vende em dólar recebe <b>mais reais</b>.' },
    { id: 'yh-ce08', b: 'Cebraspe', tipo: 'CE', s: 'cam', d: 3, k: 'yh-c12', pg: 'c', q: 'O regime em que o mercado define a taxa de câmbio, mas o Banco Central faz intervenções ocasionais, é chamado de câmbio fixo.', gab: 'E', x: ['câmbio fixo', 'flutuação suja'], com: '<b>O correto seria:</b> no fixo, a taxa é <b>mantida</b> pelo Banco Central.' },
    { id: 'yh-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cre', d: 3, k: 'yh-c16', q: 'No modelo de Solow, o progresso tecnológico é a fonte do crescimento contínuo do produto por trabalhador no longo prazo.', gab: 'C', com: 'A poupança só muda o <b>nível</b> do produto no longo prazo.' },
    { id: 'yh-fgv01', b: 'FGV', tipo: 'ME', s: 'tip', d: 3, k: 'yh-c1', pg: 'cc-cc', q: 'Em uma economia, quase todos os contratos são reajustados pela inflação do ano anterior. Mesmo sem excesso de demanda ou alta de custos nova, os preços continuam a subir. Essa inflação é:',
      alt: ['de demanda;', 'de custos;', 'inercial;', 'um caso de deflação;', 'um caso de desinflação.'], gab: 2, com: 'A inflação <b>passada</b> alimenta a atual.', ex: ['O enunciado afasta o excesso de demanda.', 'O enunciado afasta um novo choque de custos.', '', 'Nela, os preços caem.', 'Nela, os preços sobem cada vez mais devagar.'] },
    { id: 'yh-fgv02', b: 'FGV', tipo: 'ME', s: 'met', d: 3, k: 'yh-c9', l: ['d2', 'd6'], pg: '-cccc', q: 'A meta é 3%, com tolerância de 1,5 ponto para cima ou para baixo. A inflação em doze meses ficou em 4,8% por seis meses seguidos. Nesse caso:',
      alt: ['a meta foi descumprida, e o Banco Central deve publicar as razões em nota e carta aberta;', 'a meta foi cumprida, pois só o ano civil conta;', 'a meta foi descumprida, mas nada precisa ser divulgado;', 'a meta foi cumprida, pois a inflação ficou abaixo de 5%;', 'a meta só seria descumprida após doze meses seguidos.'], gab: 0, com: 'O teto é 4,5%, e o prazo de <b>seis meses</b> se completou.', ex: ['', 'A apuração é mês a mês.', 'O Banco Central deve explicar as razões.', 'O teto é 4,5%.', 'O prazo é de seis meses.'] },
    { id: 'yh-fgv03', b: 'FGV', tipo: 'ME', s: 'cam', d: 3, k: 'yh-c13', pg: 'k-kkk', q: 'O dólar custa 5 reais. Um tênis custa 60 dólares nos Estados Unidos, e um igual custa 200 reais no Brasil. A taxa de câmbio real é:',
      alt: ['0,67;', '1,5;', '3,33;', '5;', '300.'], gab: 1, com: '5 × 60 ÷ 200 = 300 ÷ 200 = <b>1,5</b>.', ex: ['Inverteu a divisão.', '', 'Dividiu 200 por 60.', 'É a taxa nominal.', 'É o preço do tênis de fora, em reais.'] },
    { id: 'yh-fgv04', b: 'FGV', tipo: 'ME', s: 'cre', d: 3, k: 'yh-c14', pg: 'kkk-k', q: 'No modelo de Solow, o produto por trabalhador é a raiz quadrada do capital por trabalhador. A taxa de poupança é 30%, o desgaste é de 10%, e não há aumento da população nem da tecnologia. No estado estacionário, o capital por trabalhador é:',
      alt: ['0,33;', '1,7;', '3;', '9;', '27.'], gab: 3, com: '0,3 × raiz de k = 0,1 × k. Então, raiz de k = 3, e k = <b>9</b>.', ex: ['Inverteu a divisão das taxas.', 'Tirou a raiz de 3.', 'É o produto por trabalhador.', '', 'Elevou 3 ao cubo.'] },
    { id: 'yh-fgv05', b: 'FGV', tipo: 'ME', s: 'phi', d: 3, k: 'yh-c6', pg: 'ccc-c', q: 'Para prever a inflação do próximo ano, um grupo de empresas usa somente a inflação dos anos anteriores. Essas expectativas são chamadas de:',
      alt: ['estacionárias;', 'racionais;', 'naturais;', 'adaptativas;', 'inerciais.'], gab: 3, com: 'Elas se <b>ajustam</b> ao que já ocorreu.', ex: ['O termo se usa no modelo de Solow.', 'Elas usam toda a informação disponível.', 'O termo se usa para a taxa de desemprego.', '', 'O termo se usa para um tipo de inflação.'] },
    { id: 'yh-fgv06', b: 'FGV', tipo: 'ME', s: 'cam', d: 3, k: 'yh-c11', pg: 'c-ccc', q: 'O Banco Central elevou os juros, e muitos investidores estrangeiros trouxeram dólares para o Brasil. Em câmbio flutuante, com o resto constante, é esperado que:',
      alt: ['o real perca valor e as importações caiam;', 'o real ganhe valor e as importações fiquem mais baratas;', 'o câmbio não mude, pois é flutuante;', 'o real ganhe valor e as exportações fiquem mais baratas lá fora;', 'o real perca valor e as exportações subam.'], gab: 1, com: 'Com mais dólares à venda, o dólar <b>fica mais barato</b>.', ex: ['A entrada de dólares valoriza o real.', '', 'Nele, o mercado muda a taxa.', 'Elas ficam mais caras lá fora.', 'A entrada de dólares valoriza o real.'] },
    { id: 'yh-fgv07', b: 'FGV', tipo: 'ME', s: 'cre', d: 3, k: 'yh-c15', pg: 'cccc-', q: 'Dois países são iguais em tudo, menos na poupança, que é maior no país A. Pelo modelo de Solow, com poupanças abaixo do nível da regra de ouro, no estado estacionário, o país A terá, em relação ao B:',
      alt: ['o mesmo produto por trabalhador;', 'menor capital por trabalhador;', 'maior produto por trabalhador e taxa de crescimento sempre maior;', 'menor produto por trabalhador;', 'maior produto por trabalhador e a mesma taxa de crescimento.'], gab: 4, com: 'Mais poupança eleva o <b>nível</b> de capital e de produto.', ex: ['Mais capital gera mais produto.', 'Mais poupança eleva o capital.', 'No longo prazo, a taxa é igual.', 'Mais poupança eleva o capital.', ''] },
    { id: 'yh-fcc01', b: 'FCC', tipo: 'ME', s: 'tip', d: 2, k: 'yh-c3', pg: 'cc-cc', q: 'A combinação de inflação alta com economia estagnada é chamada de',
      alt: ['deflação.', 'desinflação.', 'estagflação.', 'hiperinflação.', 'inércia.'], gab: 2, com: 'O nome junta <b>estagnação</b> e <b>inflação</b>.', ex: ['Ela é a queda dos preços.', 'Ela é a redução do ritmo de alta.', '', 'Ela é a inflação fora de controle.', 'Ela é a repetição da inflação passada.'] },
    { id: 'yh-fcc02', b: 'FCC', tipo: 'ME', s: 'met', d: 2, k: 'yh-c10', pg: '-cccc', q: 'O índice de preços usado no Brasil para a meta de inflação é o',
      alt: ['IPCA.', 'INPC.', 'IPC, da Fundação Getulio Vargas.', 'IGP-M.', 'deflator do PIB.'], gab: 0, com: 'Ele é calculado pelo <b>IBGE</b>.', ex: ['', 'Ele cobre famílias de renda menor.', 'Ele não é o índice da meta.', 'Ele é da Fundação Getulio Vargas e muito usado em contratos.', 'Ele é calculado a partir das contas nacionais.'] },
    { id: 'yh-fcc03', b: 'FCC', tipo: 'ME', s: 'met', d: 3, k: 'yh-c8', l: ['d2', 'd3'], pg: 'ccc-c', q: 'No regime de metas, a competência para executar as políticas necessárias ao cumprimento da meta é do',
      alt: ['Conselho Monetário Nacional.', 'Senado Federal.', 'Ministro da Fazenda.', 'Banco Central do Brasil.', 'Tribunal de Contas da União.'], gab: 3, com: 'Quem <b>fixa</b> a meta é outro órgão.', ex: ['Ele fixa a meta.', 'O decreto não lhe dá essa função.', 'Ele propõe a meta.', '', 'O decreto não lhe dá essa função.'] },
    { id: 'yh-fcc04', b: 'FCC', tipo: 'ME', s: 'phi', d: 3, k: 'yh-c7', pg: 'c-ccc', q: 'Pela lei de Okun, quando o desemprego está acima da sua taxa natural, o produto está',
      alt: ['acima do potencial.', 'abaixo do potencial.', 'sem relação com o desemprego.', 'sempre em crescimento.', 'igual ao potencial.'], gab: 1, com: 'Há gente e máquina <b>paradas</b>.', ex: ['Isso ocorre com desemprego abaixo do natural.', '', 'A lei trata dessa relação.', 'A lei não diz isso.', 'Isso ocorre com desemprego igual ao natural.'] },
    { id: 'yh-fcc05', b: 'FCC', tipo: 'ME', s: 'cam', d: 2, k: 'yh-c12', pg: 'cccc-', q: 'O regime em que o Banco Central compra e vende moeda estrangeira para manter a taxa em um valor definido é o câmbio',
      alt: ['turismo.', 'flutuante.', 'real.', 'nominal.', 'fixo.'], gab: 4, com: 'Ele exige <b>reservas</b> em moeda estrangeira.', ex: ['Ele é a cotação para quem viaja.', 'Nele, o mercado define a taxa.', 'Ele é uma medida que compara preços.', 'Ele é o preço da moeda, em qualquer regime.', ''] },
    { id: 'yh-fcc06', b: 'FCC', tipo: 'ME', s: 'cre', d: 2, k: 'yh-c14', pg: 'cc-cc', q: 'No modelo de Solow, a situação em que o investimento apenas repõe o capital por trabalhador que se perde é o estado',
      alt: ['inflacionário.', 'natural.', 'estacionário.', 'inercial.', 'keynesiano.'], gab: 2, com: 'O capital por trabalhador fica <b>constante</b>.', ex: ['O modelo não trata de inflação.', 'O termo se usa para a taxa de desemprego.', '', 'O termo se usa para um tipo de inflação.', 'O modelo keynesiano é outro.'] },
    { id: 'yh-fcc07', b: 'FCC', tipo: 'ME', s: 'phi', d: 2, k: 'yh-c4', pg: '-kkkk', q: 'Pela curva de Phillips de curto prazo, uma política que reduz a inflação por meio da queda da demanda tende a',
      alt: ['aumentar o desemprego.', 'reduzir o desemprego.', 'não alterar o desemprego.', 'zerar o desemprego.', 'elevar os salários reais de todos.'], gab: 0, com: 'É o <b>custo</b> de combater a inflação.', ex: ['', 'A demanda menor corta vagas.', 'Isso vale no longo prazo.', 'A demanda menor corta vagas.', 'A curva não diz isso.'] },
    { id: 'yh-fcc08', b: 'FCC', tipo: 'ME', s: 'tip', d: 1, k: 'yh-c2', pg: 'ccc-c', q: 'A queda generalizada do nível de preços é chamada de',
      alt: ['inflação inercial.', 'desinflação.', 'estagflação.', 'deflação.', 'inflação de custos.'], gab: 3, com: 'É o <b>contrário</b> da inflação.', ex: ['Nela, os preços sobem.', 'Nela, os preços ainda sobem, mais devagar.', 'Nela, os preços sobem com a economia parada.', '', 'Nela, os preços sobem.'] }
  ]
});
})();
