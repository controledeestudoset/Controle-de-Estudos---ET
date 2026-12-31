/* Central de Estudos — Tecnologia da Informação › BI, DW e modelagem multidimensional. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'ti-bi', revisado: '2026-12-27',
  fontes: 'Conceitos de BI, Data Warehouse, ETL e OLAP em resumo nosso, conferidos em material de estudo; situações e contas próprias',
  novo: 1,
  resumo: [
    { t: '📊 BI e os dois tipos de sistema', ini: 'BI é usar os dados da organização para decidir melhor. Por exemplo, ver onde a arrecadação caiu.', h: `
      <p><b>BI (Business Intelligence):</b> métodos e ferramentas que transformam <b>dados</b> em informação para a <b>decisão</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>OLTP</th><th>OLAP</th></tr></thead><tbody><tr><td><b>Para quê</b></td><td>Operar o <b>dia a dia</b></td><td><b>Analisar</b></td></tr><tr><td><b>Dados</b></td><td>Atuais e detalhados</td><td>Históricos e resumidos</td></tr><tr><td><b>Uso típico</b></td><td>Muitas gravações curtas</td><td>Consultas grandes</td></tr><tr><td><b>Modelo</b></td><td>Normalizado</td><td>Multidimensional</td></tr></tbody></table></div>
      <div class="ce-cx ce-az"><b>Exemplo</b>Emitir a nota é <b>OLTP</b>. Comparar as vendas de cinco anos é <b>OLAP</b>.</div>`,
      av: ['<b>T</b> de transação: dia a dia. <b>A</b> de análise.', 'OLTP é <b>normalizado</b>. OLAP é <b>multidimensional</b>.', 'OLAP trabalha com dados <b>históricos</b>.'] },
    { t: '🏛️ Data Warehouse e Data Mart', ini: 'o Data Warehouse é um grande depósito de dados, feito só para análise.', h: `
      <h4>As quatro características do DW</h4>
      <div class="ce-cp"><div class="ce-az"><b>Orientado por assunto</b>Clientes, vendas, tributos</div><div class="ce-az"><b>Integrado</b>Fontes diferentes, em um <b>padrão único</b></div><div class="ce-az"><b>Variável no tempo</b>Guarda o <b>histórico</b></div><div class="ce-az"><b>Não volátil</b>Carregado, o dado em regra <b>não é alterado nem apagado</b></div></div>
      <p><b>Data Mart:</b> parte menor, voltada a <b>um setor ou assunto</b>.</p>
      <div class="ce-cp"><div class="ce-am"><b>Inmon</b><small>de cima para baixo (top-down)</small>Começa pelo <b>DW</b> da organização</div><div class="ce-vd"><b>Kimball</b><small>de baixo para cima (bottom-up)</small>Começa pelos <b>Data Marts</b></div></div>`,
      av: ['<b>Variável no tempo</b> não quer dizer que o dado muda: quer dizer que guarda histórico.', '<b>Inmon</b> é de cima para baixo. <b>Kimball</b>, de baixo para cima.', 'Data Mart é <b>menor</b> que o DW.'] },
    { t: '🚚 ETL, ELT e Data Lake', ini: 'os dados saem dos sistemas de origem, são arrumados e só então chegam ao depósito.', h: `
      <div class="ce-fx"><div class="ce-az"><b>Extrair</b><span>Buscar nas fontes</span></div><div class="ce-am"><b>Transformar</b><span>Limpar, padronizar e combinar</span></div><div class="ce-vd"><b>Carregar</b><span>Gravar no destino</span></div></div>
      <div class="ce-cp"><div><b>ELT</b>Carrega <b>antes</b> e transforma <b>depois</b>, já no destino</div><div><b>Staging area</b>Área <b>temporária</b>, entre as fontes e o DW</div></div>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>DW</th><th>Data Lake</th></tr></thead><tbody><tr><td><b>Dado</b></td><td>Já <b>tratado</b></td><td><b>Bruto</b>, de qualquer formato</td></tr><tr><td><b>Estrutura definida</b></td><td>Ao <b>gravar</b></td><td>Ao <b>ler</b></td></tr></tbody></table></div>`,
      av: ['<b>ETL</b> transforma antes. <b>ELT</b>, depois.', 'Data Lake guarda dado <b>bruto</b>, de qualquer formato.', 'No Data Lake, a estrutura se define ao <b>ler</b>.'] },
    { t: '⭐ Fatos, dimensões e esquemas', ini: 'o fato é o que se mede, como o valor da venda. A dimensão diz quando, onde e de quem foi.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Tabela fato</b><small>muitas linhas</small><b>Medidas</b> e as chaves das dimensões</div><div class="ce-vd"><b>Tabela dimensão</b><b>Descrições</b>, como produto, loja e data</div></div>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Esquema</th><th>Dimensões</th><th>Efeito</th></tr></thead><tbody><tr><td><b>Estrela</b></td><td><b>Não</b> normalizadas</td><td>Menos junções</td></tr><tr><td><b>Floco de neve</b></td><td><b>Normalizadas</b></td><td>Menos repetição, mais junções</td></tr></tbody></table></div>
      <h4>Medidas</h4>
      <div class="ce-cp"><div><b>Aditiva</b>Pode ser somada em <b>todas</b> as dimensões, como o valor vendido</div><div class="ce-am"><b>Semiaditiva</b>Só em <b>algumas</b>. Saldo de conta não se soma <b>no tempo</b>.</div></div>`,
      av: ['<b>Estrela</b> não normaliza as dimensões. <b>Floco de neve</b>, sim.', 'Estrela tem <b>menos junções</b>.', '<b>Granularidade</b>: venda por dia é mais detalhada do que por mês.'] },
    { t: '🎲 Operações OLAP', ini: 'imagine um cubo com produto, lugar e tempo. As operações são formas de girar, cortar e aproximar esse cubo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Operação</th><th>O que faz</th><th>Exemplo</th></tr></thead><tbody><tr><td><b>Drill down</b></td><td><b>Mais</b> detalhe</td><td>De ano para mês</td></tr><tr><td><b>Roll up</b> ou drill up</td><td><b>Menos</b> detalhe</td><td>De cidade para Estado</td></tr><tr><td><b>Slice</b></td><td>Fixa <b>um valor</b> de uma dimensão</td><td>Só 2026</td></tr><tr><td><b>Dice</b></td><td>Filtra <b>várias</b> dimensões</td><td>2025 e 2026, em duas lojas</td></tr><tr><td><b>Pivot</b></td><td><b>Gira</b> os eixos</td><td>Troca linha por coluna</td></tr></tbody></table></div>
      <h4>Onde ficam os dados?</h4>
      <div class="ce-cp"><div><b>ROLAP</b>Em banco <b>relacional</b></div><div><b>MOLAP</b>Em <b>cubos</b> multidimensionais, com resumos prontos</div><div><b>HOLAP</b><b>Mistura</b> os dois</div></div>`,
      av: ['<b>Drill down</b> desce: mais detalhe. <b>Roll up</b> sobe: menos detalhe.', '<b>Slice</b> fixa um valor. <b>Dice</b> filtra várias dimensões.', '<b>Pivot</b> só gira: não muda o detalhe.'] }
  ],
  bizus: ['OLTP opera; OLAP analisa.', 'Inmon desce; Kimball sobe.', 'No ETL, arruma antes de guardar.', 'Fato mede; dimensão descreve.', 'Down detalha; up resume.'],
  jogos: [
    { id: 'wb-j1', tipo: 'liga', t: 'OLTP ou OLAP?', op: ['OLTP', 'OLAP'], itens: [
      { q: 'Registrar o pagamento de uma guia', r: 0, e: 'É operação do dia a dia.' }, { q: 'Comparar a arrecadação de dez anos', r: 1, e: 'É análise de histórico.' }] },
    { id: 'wb-j2', tipo: 'liga', t: 'Qual característica do DW?', op: ['Integrado', 'Não volátil', 'Variável no tempo'], itens: [
      { q: '“M” e “Masc.” viram um só código', r: 0, e: 'As fontes seguem um padrão.' }, { q: 'O dado carregado não é apagado', r: 1, e: 'Ele permanece estável.' }, { q: 'Guarda dados de vários anos', r: 2, e: 'Mantém o histórico.' }] },
    { id: 'wb-j3', tipo: 'liga', t: 'Qual é a etapa do ETL?', op: ['Extrair', 'Transformar', 'Carregar'], itens: [
      { q: 'Ler os dados do sistema de vendas', r: 0, e: 'Busca na fonte.' }, { q: 'Padronizar as datas', r: 1, e: 'Arruma o dado.' }, { q: 'Gravar no DW', r: 2, e: 'Põe no destino.' }] },
    { id: 'wb-j4', tipo: 'liga', t: 'Vai no fato ou na dimensão?', op: ['Fato', 'Dimensão'], itens: [
      { q: 'Quantidade vendida', r: 0, e: 'É uma medida.' }, { q: 'Cor do produto', r: 1, e: 'É uma descrição.' }] },
    { id: 'wb-j5', tipo: 'liga', t: 'Qual é a operação?', op: ['Drill down', 'Roll up', 'Pivot'], itens: [
      { q: 'De trimestre para dia', r: 0, e: 'Ganhou detalhe.' }, { q: 'De dia para ano', r: 1, e: 'Perdeu detalhe.' }, { q: 'Trocar linhas por colunas', r: 2, e: 'Girou os eixos.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['sis', 'BI e tipos de sistema'], ['dw', 'Data Warehouse e Data Mart'], ['etl', 'ETL, ELT e Data Lake'], ['fat', 'Fatos, dimensões e esquemas'], ['ola', 'Operações OLAP']],
  tec: [],
  cards: [
    { id: 'wb-c1', f: 'OLTP × OLAP?', v: '• OLTP: <b>opera</b> o dia a dia<br>• OLAP: <b>analisa</b>' },
    { id: 'wb-c2', f: 'Quais são as 4 características do DW?', v: '• Por assunto<br>• Integrado<br>• Variável no tempo<br>• Não volátil' },
    { id: 'wb-c3', f: 'O que é DW não volátil?', v: 'O dado carregado <b>não é alterado nem apagado</b>, em regra' },
    { id: 'wb-c4', f: 'O que é Data Mart?', v: 'Parte do DW para <b>um setor ou assunto</b>' },
    { id: 'wb-c5', f: 'Inmon × Kimball?', v: '• Inmon: começa pelo <b>DW</b><br>• Kimball: começa pelos <b>Data Marts</b>' },
    { id: 'wb-c6', f: 'ETL × ELT?', v: '• ETL: transforma <b>antes</b> de carregar<br>• ELT: transforma <b>depois</b>' },
    { id: 'wb-c7', f: 'O que se faz na transformação?', v: '<b>Limpar</b>, padronizar e combinar' },
    { id: 'wb-c8', f: 'O que é staging area?', v: 'Área <b>temporária</b> entre a fonte e o DW' },
    { id: 'wb-c9', f: 'O que guarda o Data Lake?', v: 'Dados <b>brutos</b>, de qualquer formato' },
    { id: 'wb-c10', f: 'Fato × dimensão?', v: '• Fato: <b>medidas</b><br>• Dimensão: <b>descrições</b>' },
    { id: 'wb-c11', f: 'Estrela × floco de neve?', v: 'No floco, as dimensões são <b>normalizadas</b>' },
    { id: 'wb-c12', f: 'O que é granularidade?', v: 'Nível de <b>detalhe</b> dos dados' },
    { id: 'wb-c13', f: 'Drill down × roll up?', v: '• Down: <b>mais</b> detalhe<br>• Up: <b>menos</b> detalhe' },
    { id: 'wb-c14', f: 'Slice × dice?', v: '• Slice: fixa <b>um valor</b><br>• Dice: filtra <b>várias</b> dimensões' },
    { id: 'wb-c15', f: 'O que faz o pivot?', v: '<b>Gira</b> os eixos do cubo' },
    { id: 'wb-c16', f: 'ROLAP × MOLAP?', v: '• ROLAP: banco <b>relacional</b><br>• MOLAP: <b>cubos</b>' },
    { id: 'wb-c17', f: 'O que é medida semiaditiva?', v: 'Só se soma em <b>algumas</b> dimensões<br>Ex.: saldo de conta' }
  ],
  questoes: [
    { id: 'wb-ce01', b: 'Cebraspe', tipo: 'CE', s: 'sis', d: 2, k: 'wb-c1', pg: 'i', q: 'Os sistemas OLTP são voltados à análise de dados históricos.', gab: 'E', x: ['à análise de dados históricos', 'às operações do dia a dia'], com: '<b>O correto seria:</b> a análise de dados históricos cabe ao <b>OLAP</b>.' },
    { id: 'wb-ce02', b: 'Cebraspe', tipo: 'CE', s: 'dw', d: 3, k: 'wb-c3', q: 'Dizer que o Data Warehouse é não volátil significa que os dados carregados, em regra, não são alterados nem apagados.', gab: 'C', com: 'As novas cargas <b>acrescentam</b> dados.' },
    { id: 'wb-ce03', b: 'Cebraspe', tipo: 'CE', s: 'dw', d: 3, k: 'wb-c5', pg: 'c', q: 'A abordagem que começa pelos Data Marts, de baixo para cima, é atribuída a Inmon.', gab: 'E', x: ['Inmon', 'Kimball'], com: '<b>O correto seria:</b> Inmon começa pelo <b>Data Warehouse</b> da organização.' },
    { id: 'wb-ce04', b: 'Cebraspe', tipo: 'CE', s: 'etl', d: 2, k: 'wb-c6', q: 'No ELT, os dados são carregados no destino antes de serem transformados.', gab: 'C', com: 'A ordem das letras mostra: <b>L antes de T</b>.' },
    { id: 'wb-ce05', b: 'Cebraspe', tipo: 'CE', s: 'etl', d: 3, k: 'wb-c9', pg: 'x', q: 'O Data Lake armazena somente dados já tratados e estruturados.', gab: 'E', x: ['somente dados já tratados e estruturados', 'dados brutos, em diversos formatos'], com: '<b>O correto seria:</b> o dado já tratado é típico do <b>Data Warehouse</b>.' },
    { id: 'wb-ce06', b: 'Cebraspe', tipo: 'CE', s: 'fat', d: 2, k: 'wb-c10', q: 'Na modelagem multidimensional, as medidas numéricas do negócio ficam na tabela fato.', gab: 'C', com: 'As <b>descrições</b> ficam nas dimensões.' },
    { id: 'wb-ce07', b: 'Cebraspe', tipo: 'CE', s: 'fat', d: 3, k: 'wb-c11', pg: 'i', q: 'No esquema floco de neve, as tabelas de dimensão são desnormalizadas.', gab: 'E', x: ['desnormalizadas', 'normalizadas'], com: '<b>O correto seria:</b> as dimensões sem normalização são do esquema <b>estrela</b>.' },
    { id: 'wb-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ola', d: 2, k: 'wb-c13', q: 'Passar da visão das vendas por ano para a visão das vendas por mês é uma operação de drill down.', gab: 'C', com: 'O nível de <b>detalhe</b> aumentou.' },
    { id: 'wb-ce09', b: 'Cebraspe', tipo: 'CE', s: 'ola', d: 3, k: 'wb-c16', q: 'Na arquitetura ROLAP, os dados analisados ficam armazenados em banco de dados relacional.', gab: 'C', com: 'Já o <b>MOLAP</b> usa cubos multidimensionais.' },
    { id: 'wb-fgv01', b: 'FGV', tipo: 'ME', s: 'dw', d: 3, k: 'wb-c2', pg: 'ccc-c', q: 'Um órgão recebeu dados de três sistemas. Em um, a situação do contribuinte era “A”; em outro, “ativo”; no terceiro, “1”. No Data Warehouse, tudo passou a usar um só código. A característica atendida foi a de ser:',
      alt: ['não volátil;', 'variável no tempo;', 'orientado por assunto;', 'integrado;', 'normalizado.'], gab: 3, com: 'Fontes diferentes passaram a seguir um <b>padrão único</b>.', ex: ['Ela trata da permanência do dado.', 'Ela trata do histórico.', 'Ela trata dos temas do negócio.', '', 'Não é uma das quatro características do DW.'] },
    { id: 'wb-fgv02', b: 'FGV', tipo: 'ME', s: 'etl', d: 3, k: 'wb-c7', pg: 'c-ccc', q: 'Durante a carga de um Data Warehouse, uma rotina corrige datas em formatos diferentes e elimina cadastros repetidos. Essa atividade faz parte da etapa de:',
      alt: ['extração;', 'transformação;', 'carga;', 'visualização;', 'mineração.'], gab: 1, com: 'É a hora de <b>limpar e padronizar</b>.', ex: ['Ela busca os dados nas fontes.', '', 'Ela grava no destino.', 'Ela mostra os dados ao usuário.', 'Ela procura padrões nos dados.'] },
    { id: 'wb-fgv03', b: 'FGV', tipo: 'ME', s: 'fat', d: 3, k: 'wb-c10', pg: 'cccc-', q: 'Em um modelo estrela sobre vendas, o analista precisa decidir onde ficará o campo “valor vendido”. Ele deve ficar:',
      alt: ['na dimensão Tempo;', 'na dimensão Produto;', 'na dimensão Loja;', 'na staging area;', 'na tabela fato.'], gab: 4, com: 'É uma <b>medida</b>, que será somada e comparada.', ex: ['Ela descreve as datas.', 'Ela descreve o produto.', 'Ela descreve a loja.', 'Ela é só uma área de passagem.', ''] },
    { id: 'wb-fgv04', b: 'FGV', tipo: 'ME', s: 'ola', d: 3, k: 'wb-c14', pg: 'cc-cc', q: 'Em um cubo com produto, loja e ano, a gestora fixou apenas o ano de 2026 e analisou todos os produtos em todas as lojas. A operação feita foi:',
      alt: ['drill down;', 'roll up;', 'slice;', 'pivot;', 'dice.'], gab: 2, com: 'Fixou <b>um valor</b> de uma só dimensão.', ex: ['Ela aumenta o detalhe.', 'Ela diminui o detalhe.', '', 'Ela gira os eixos.', 'Ela filtra várias dimensões.'] },
    { id: 'wb-fgv05', b: 'FGV', tipo: 'ME', s: 'fat', d: 3, k: 'wb-c12', pg: '-cccc', q: 'Dois Data Warehouses guardam vendas. O primeiro tem uma linha por produto e por dia. O segundo tem uma linha por produto e por mês. Em relação ao segundo, o primeiro permite:',
      alt: ['análise mais detalhada no tempo;', 'análise menos detalhada no tempo;', 'o mesmo detalhe no tempo;', 'só consultas por ano;', 'guardar menos linhas.'], gab: 0, com: 'Por dia, há <b>mais detalhe</b> do que por mês.', ex: ['', 'O dia é mais detalhado do que o mês.', 'Os níveis são diferentes.', 'Do dia se chega ao mês e ao ano.', 'Mais detalhe costuma exigir mais linhas.'] },
    { id: 'wb-fgv06', b: 'FGV', tipo: 'ME', s: 'fat', d: 3, k: 'wb-c17', pg: 'rrr-r', q: 'Uma conta teve saldo de R$ 100 em janeiro, R$ 100 em fevereiro e R$ 100 em março, sem movimentos. Um relatório somou os três e mostrou saldo de R$ 300. O erro ocorreu porque o saldo:',
      alt: ['só pode ser guardado em dimensão;', 'não pode ser somado entre contas diferentes;', 'precisa ser gravado como texto;', 'não deve ser somado ao longo do tempo;', 'só existe em sistemas OLTP.'], gab: 3, com: 'O saldo é medida <b>semiaditiva</b>.', ex: ['O saldo é medida e fica no fato.', 'Entre contas, na mesma data, a soma é possível.', 'O saldo é número.', '', 'Ele também pode estar no DW.'] },
    { id: 'wb-fgv07', b: 'FGV', tipo: 'ME', s: 'sis', d: 3, k: 'wb-c1', pg: 'c-ccc', q: 'Uma secretaria quer comparar a arrecadação de dez anos, por região e por tributo, sem atrapalhar o sistema que emite guias. A solução mais adequada é usar:',
      alt: ['o próprio sistema de emissão, de tipo OLTP;', 'um Data Warehouse, com ferramentas OLAP;', 'uma planilha por guia emitida;', 'a staging area como fonte dos relatórios;', 'um backup do sistema.'], gab: 1, com: 'É ambiente <b>separado</b>, próprio para análise.', ex: ['A consulta pesada atrapalharia a emissão.', '', 'Não integra os dados.', 'Ela é só uma área de passagem.', 'Ele serve para recuperar dados perdidos.'] },
    { id: 'wb-fcc01', b: 'FCC', tipo: 'ME', s: 'dw', d: 2, k: 'wb-c4', pg: 'cccc-', q: 'O subconjunto do Data Warehouse voltado a um setor ou assunto específico é o',
      alt: ['metadado.', 'Data Lake.', 'OLTP.', 'ETL.', 'Data Mart.'], gab: 4, com: 'Exemplo: um só para o setor de <b>compras</b>.', ex: ['É dado sobre outro dado.', 'Ele guarda dados brutos.', 'É o sistema do dia a dia.', 'É o processo de carga.', ''] },
    { id: 'wb-fcc02', b: 'FCC', tipo: 'ME', s: 'etl', d: 2, k: 'wb-c6', pg: 'cc-cc', q: 'As etapas do ETL ocorrem na seguinte ordem:',
      alt: ['carga, extração e transformação.', 'transformação, extração e carga.', 'extração, transformação e carga.', 'extração, carga e transformação.', 'carga, transformação e extração.'], gab: 2, com: 'As letras vêm do inglês: <b>extract, transform, load</b>.', ex: ['A carga é a última.', 'A extração é a primeira.', '', 'Essa é a ordem do ELT.', 'A ordem está invertida.'] },
    { id: 'wb-fcc03', b: 'FCC', tipo: 'ME', s: 'etl', d: 2, k: 'wb-c8', pg: '-cccc', q: 'A área temporária onde os dados ficam entre as fontes e o Data Warehouse é chamada de',
      alt: ['staging area.', 'cubo.', 'dimensão.', 'tabela fato.', 'Data Mart.'], gab: 0, com: 'Nela, os dados <b>esperam</b> ou passam pelo tratamento.', ex: ['', 'Ele organiza os dados para análise.', 'Ela guarda as descrições.', 'Ela guarda as medidas.', 'Ele atende a um setor.'] },
    { id: 'wb-fcc04', b: 'FCC', tipo: 'ME', s: 'fat', d: 2, k: 'wb-c11', pg: 'ccc-c', q: 'O esquema com uma tabela fato no centro, ligada diretamente a dimensões não normalizadas, é o',
      alt: ['hierárquico.', 'floco de neve.', 'em rede.', 'estrela.', 'orientado a objetos.'], gab: 3, com: 'O desenho lembra uma <b>estrela</b>.', ex: ['Ele tem forma de árvore.', 'As dimensões são normalizadas.', 'Não é esquema dimensional.', '', 'Não é esquema dimensional.'] },
    { id: 'wb-fcc05', b: 'FCC', tipo: 'ME', s: 'ola', d: 2, k: 'wb-c13', pg: 'c-ccc', q: 'A operação OLAP que resume os dados, como ao passar de cidade para Estado, é o',
      alt: ['drill down.', 'roll up.', 'pivot.', 'slice.', 'dice.'], gab: 1, com: 'O nível de detalhe <b>diminui</b>.', ex: ['Ela aumenta o detalhe.', '', 'Ela gira os eixos.', 'Ela fixa um valor.', 'Ela filtra várias dimensões.'] },
    { id: 'wb-fcc06', b: 'FCC', tipo: 'ME', s: 'ola', d: 2, k: 'wb-c15', pg: 'cccc-', q: 'A operação OLAP que troca a posição dos eixos, como linhas por colunas, é o',
      alt: ['dice.', 'slice.', 'drill down.', 'roll up.', 'pivot.'], gab: 4, com: 'Muda a <b>visão</b>, sem mudar os dados.', ex: ['Ela filtra várias dimensões.', 'Ela fixa um valor.', 'Ela aumenta o detalhe.', 'Ela diminui o detalhe.', ''] },
    { id: 'wb-fcc07', b: 'FCC', tipo: 'ME', s: 'dw', d: 3, k: 'wb-c2', pg: 'rr-rr', q: 'É característica do Data Warehouse',
      alt: ['guardar só os dados do dia.', 'ser alterado a cada operação do usuário.', 'ser orientado por assunto.', 'manter cada fonte em seu formato original.', 'substituir o sistema que registra as vendas.'], gab: 2, com: 'As outras são: <b>integrado</b>, variável no tempo e não volátil.', ex: ['Ele guarda o histórico.', 'Ele é não volátil.', '', 'Ele é integrado.', 'Ele serve para análise.'] },
    { id: 'wb-fcc08', b: 'FCC', tipo: 'ME', s: 'sis', d: 1, k: 'wb-c1', pg: '-rrrr', q: 'As ferramentas OLAP servem principalmente para',
      alt: ['analisar dados por várias dimensões.', 'criar senhas de usuários.', 'fazer cópia de segurança.', 'registrar vendas no caixa.', 'enviar mensagens.'], gab: 0, com: 'Elas permitem ver os dados por <b>vários ângulos</b>.', ex: ['', 'Não é função do OLAP.', 'Não é função do OLAP.', 'É função de sistema OLTP.', 'Não é função do OLAP.'] },
    { id: 'wb-ce10', b: 'Cebraspe', tipo: 'CE', s: 'dw', d: 1, k: 'wb-c2', q: 'O Data Warehouse é orientado por assunto, integrado, variável no tempo e não volátil.', gab: 'C', com: 'São as <b>quatro</b> características clássicas.' },
    { id: 'wb-ce11', b: 'Cebraspe', tipo: 'CE', s: 'dw', d: 1, k: 'wb-c4', pg: 'x', q: 'O Data Mart reúne os dados de todos os setores da organização.', gab: 'E', x: ['de todos os setores da organização', 'de um setor ou assunto'], com: '<b>O correto seria:</b> a visão da organização inteira é a do <b>Data Warehouse</b>.' },
    { id: 'wb-ce12', b: 'Cebraspe', tipo: 'CE', s: 'etl', d: 1, k: 'wb-c7', q: 'Padronizar formatos de datas é tarefa da etapa de transformação do ETL.', gab: 'C', com: 'Nela também se <b>limpam</b> e combinam dados.' },
    { id: 'wb-ce13', b: 'Cebraspe', tipo: 'CE', s: 'etl', d: 2, k: 'wb-c8', pg: 'c', q: 'A staging area é o local de armazenamento definitivo dos dados analisados pelos gestores.', gab: 'E', x: ['de armazenamento definitivo dos dados analisados pelos gestores', 'temporário dos dados, entre as fontes e o Data Warehouse'], com: '<b>O correto seria:</b> ela é só uma área de <b>passagem</b>.' },
    { id: 'wb-ce14', b: 'Cebraspe', tipo: 'CE', s: 'fat', d: 2, k: 'wb-c12', pg: 'i', q: 'Quanto mais detalhados são os dados, mais grosso é o grão da tabela fato.', gab: 'E', x: ['mais grosso', 'mais fino'], com: '<b>O correto seria:</b> o grão <b>grosso</b> é o dos dados resumidos.' },
    { id: 'wb-ce15', b: 'Cebraspe', tipo: 'CE', s: 'ola', d: 2, k: 'wb-c14', q: 'Na operação dice, o usuário filtra valores de mais de uma dimensão do cubo.', gab: 'C', com: 'No <b>slice</b>, fixa-se um valor de uma dimensão.' },
    { id: 'wb-ce16', b: 'Cebraspe', tipo: 'CE', s: 'ola', d: 1, k: 'wb-c15', pg: 'c', q: 'A operação pivot aumenta o nível de detalhe dos dados.', gab: 'E', x: ['aumenta o nível de detalhe dos dados', 'gira os eixos da visão dos dados'], com: '<b>O correto seria:</b> quem aumenta o detalhe é o <b>drill down</b>.' },
    { id: 'wb-ce17', b: 'Cebraspe', tipo: 'CE', s: 'fat', d: 2, k: 'wb-c17', q: 'O saldo de uma conta é medida semiaditiva, pois pode ser somado entre contas, mas não ao longo do tempo.', gab: 'C', com: 'Já o valor vendido é <b>aditivo</b>: soma em todas as dimensões.' },
    { id: 'wb-fgv08', b: 'FGV', tipo: 'ME', s: 'dw', d: 2, k: 'wb-c3', pg: 'x-xxx', q: 'Um contribuinte mudou de cidade. No Data Warehouse, o dado antigo foi mantido, e o novo foi acrescentado. Manter o dado já carregado é efeito da característica de ser:',
      alt: ['integrado;', 'não volátil;', 'orientado por assunto;', 'normalizado;', 'temporário.'], gab: 1, com: 'O dado carregado, em regra, <b>não é apagado nem alterado</b>.', ex: ['Isso é unir e padronizar fontes.', '', 'Isso é organizar por tema.', 'Isso não é característica do DW.', 'O DW guarda a história.'] },
    { id: 'wb-fgv09', b: 'FGV', tipo: 'ME', s: 'dw', d: 1, k: 'wb-c4', pg: '-ccxx', q: 'O setor de recursos humanos quer um repositório só com dados de pessoal, tirados do repositório central de análise. O que ele quer é um:',
      alt: ['Data Mart;', 'sistema OLTP;', 'Data Lake;', 'banco de testes;', 'staging area.'], gab: 0, com: 'Ele serve a <b>um setor</b>.', ex: ['', 'Ele opera o dia a dia.', 'Ele guarda dados brutos.', 'Ele não serve à análise.', 'Ela é área de passagem.'] },
    { id: 'wb-fgv10', b: 'FGV', tipo: 'ME', s: 'dw', d: 2, k: 'wb-c5', pg: 'xxxx-', q: 'Uma empresa fez primeiro um Data Mart de vendas e outro de compras, com dimensões comuns, e deles formou o Data Warehouse. Ela seguiu a abordagem de:',
      alt: ['Inmon, de cima para baixo;', 'Inmon, de baixo para cima;', 'Codd, relacional;', 'Kimball, de cima para baixo;', 'Kimball, de baixo para cima.'], gab: 4, com: 'Kimball parte dos <b>Data Marts</b>.', ex: ['Inmon parte do DW.', 'A abordagem de Inmon é de cima para baixo.', 'Codd criou o modelo relacional.', 'A de Kimball é de baixo para cima.', ''] },
    { id: 'wb-fgv11', b: 'FGV', tipo: 'ME', s: 'etl', d: 2, k: 'wb-c6', pg: 'xxx-x', q: 'Uma equipe copia os dados brutos para a nuvem e só depois os limpa, usando a força do próprio destino. O processo é:',
      alt: ['ETL;', 'OLTP;', 'OLAP;', 'ELT;', 'backup.'], gab: 3, com: 'A <b>carga</b> vem antes da transformação.', ex: ['Nele, a transformação vem antes.', 'Ele é tipo de sistema.', 'Ele é tipo de análise.', '', 'O fim não é guardar cópia.'] },
    { id: 'wb-fgv12', b: 'FGV', tipo: 'ME', s: 'etl', d: 2, k: 'wb-c8', pg: 'xx-xx', q: 'Para não sobrecarregar os sistemas de origem, uma equipe copia os dados para uma área provisória e ali os trata, antes de levá-los ao Data Warehouse. Essa área é:',
      alt: ['o Data Mart;', 'a tabela fato;', 'a staging area;', 'o cubo OLAP;', 'a dimensão tempo.'], gab: 2, com: 'É uma área <b>temporária</b>.', ex: ['Ele serve à análise de um setor.', 'Ela guarda as medidas.', '', 'Ele serve à análise.', 'Ela descreve datas.'] },
    { id: 'wb-fgv13', b: 'FGV', tipo: 'ME', s: 'etl', d: 2, k: 'wb-c9', pg: 'ccx-x', q: 'Um órgão quer guardar, no formato original, vídeos, planilhas e mensagens, sem saber ainda como vai usá-los. O repositório indicado é o:',
      alt: ['Data Warehouse;', 'Data Mart;', 'cubo MOLAP;', 'Data Lake;', 'sistema OLTP.'], gab: 3, com: 'Ele aceita dados <b>brutos</b> de qualquer formato.', ex: ['Ele recebe dados já tratados.', 'Ele recebe dados já tratados.', 'Ele guarda dados já calculados.', '', 'Ele registra operações.'] },
    { id: 'wb-fgv14', b: 'FGV', tipo: 'ME', s: 'fat', d: 2, k: 'wb-c11', pg: '-xxxx', q: 'Em um modelo, a dimensão Produto foi dividida em três tabelas ligadas: produto, categoria e departamento. Com isso, o esquema passou de estrela para:',
      alt: ['floco de neve;', 'em rede;', 'hierárquico;', 'relacional puro;', 'chave-valor.'], gab: 0, com: 'No floco, a dimensão é <b>normalizada</b>.', ex: ['', 'Ele é outro modelo de dados.', 'Ele é outro modelo de dados.', 'O modelo ainda tem fato e dimensões.', 'Ele é tipo de NoSQL.'] },
    { id: 'wb-fgv15', b: 'FGV', tipo: 'ME', s: 'ola', d: 2, k: 'wb-c13', pg: 'i-cxx', q: 'O painel mostra a arrecadação por Estado. A gestora clica em um Estado e vê a arrecadação de cada município. A operação é:',
      alt: ['roll up;', 'drill down;', 'pivot;', 'slice por ano;', 'carga.'], gab: 1, com: 'Ela foi para <b>mais detalhe</b>.', ex: ['Ele vai para menos detalhe.', '', 'Ele troca os eixos.', 'Nenhum ano foi fixado.', 'Ela é etapa do ETL.'] },
    { id: 'wb-fgv16', b: 'FGV', tipo: 'ME', s: 'ola', d: 1, k: 'wb-c15', pg: 'ccxx-', q: 'Um relatório mostra os anos nas linhas e as regiões nas colunas. O analista inverteu: regiões nas linhas e anos nas colunas. A operação foi:',
      alt: ['dice;', 'roll up;', 'slice;', 'drill down;', 'pivot.'], gab: 4, com: 'Os dados são os mesmos; só <b>giram os eixos</b>.', ex: ['Ele filtra dimensões.', 'Ele resume os dados.', 'Ele fixa um valor.', 'Ele detalha os dados.', ''] },
    { id: 'wb-fgv17', b: 'FGV', tipo: 'ME', s: 'ola', d: 2, k: 'wb-c16', pg: 'xx-xx', q: 'Uma ferramenta guarda os dados em cubos com totais já calculados, para responder rápido. A arquitetura é:',
      alt: ['ROLAP;', 'OLTP;', 'MOLAP;', 'ELT;', 'relacional normalizada.'], gab: 2, com: 'O M é de <b>multidimensional</b>.', ex: ['Ela usa banco relacional.', 'Ele é para o dia a dia.', '', 'Ele é processo de carga.', 'Ela não guarda cubos.'] },
    { id: 'wb-fcc09', b: 'FCC', tipo: 'ME', s: 'dw', d: 1, k: 'wb-c3', pg: 'x-xxx', q: 'A característica de não volatilidade do Data Warehouse indica que os dados',
      alt: ['são apagados todo mês.', 'em regra não são alterados nem excluídos após a carga.', 'ficam só na memória.', 'são criptografados.', 'vêm de uma só fonte.'], gab: 1, com: 'O uso é de <b>carga e consulta</b>.', ex: ['Eles são mantidos.', '', 'Eles são gravados.', 'Isso é segurança.', 'Eles vêm de várias.'] },
    { id: 'wb-fcc10', b: 'FCC', tipo: 'ME', s: 'dw', d: 2, k: 'wb-c5', pg: 'xx-xx', q: 'Na abordagem de Inmon, a construção começa pelo',
      alt: ['Data Mart de vendas.', 'cubo MOLAP.', 'Data Warehouse corporativo.', 'Data Lake.', 'sistema OLTP.'], gab: 2, com: 'É de <b>cima para baixo</b>.', ex: ['Isso é da abordagem de Kimball.', 'Ele é forma de armazenar a análise.', '', 'Ele não faz parte dessa abordagem.', 'Ele é a fonte dos dados.'] },
    { id: 'wb-fcc11', b: 'FCC', tipo: 'ME', s: 'etl', d: 1, k: 'wb-c7', pg: '-ccxx', q: 'No ETL, limpar e padronizar os dados é tarefa da etapa de',
      alt: ['transformação.', 'carga.', 'extração.', 'consulta.', 'modelagem.'], gab: 0, com: 'É o <b>T</b> da sigla.', ex: ['', 'Ela grava os dados no destino.', 'Ela busca os dados nas fontes.', 'Ela não é etapa do ETL.', 'Ela não é etapa do ETL.'] },
    { id: 'wb-fcc12', b: 'FCC', tipo: 'ME', s: 'etl', d: 1, k: 'wb-c9', pg: 'xxx-x', q: 'O Data Lake é um repositório que armazena dados',
      alt: ['só em tabelas.', 'só de um setor.', 'só já tratados.', 'brutos, estruturados ou não.', 'só numéricos.'], gab: 3, com: 'O tratamento é feito <b>quando os dados são usados</b>.', ex: ['Ele aceita outros formatos.', 'Isso é do Data Mart.', 'Isso é do DW.', '', 'Ele aceita texto, imagem e vídeo.'] },
    { id: 'wb-fcc13', b: 'FCC', tipo: 'ME', s: 'fat', d: 1, k: 'wb-c10', pg: 'xxxx-', q: 'No modelo multidimensional, a tabela que contém as descrições usadas para filtrar e agrupar é a',
      alt: ['tabela fato.', 'tabela temporária.', 'staging area.', 'tabela associativa.', 'dimensão.'], gab: 4, com: 'Exemplos: tempo, <b>produto</b> e loja.', ex: ['Ela guarda as medidas.', 'Ela não faz parte do modelo.', 'Ela é área de passagem.', 'Ela é do modelo relacional.', ''] },
    { id: 'wb-fcc14', b: 'FCC', tipo: 'ME', s: 'fat', d: 1, k: 'wb-c12', pg: 'xx-xx', q: 'A granularidade de uma tabela fato indica',
      alt: ['a velocidade da consulta.', 'o número de usuários.', 'o nível de detalhe dos dados.', 'o tipo de SGBD.', 'a quantidade de backups.'], gab: 2, com: 'Uma linha <b>por venda</b> é mais detalhada que uma por mês.', ex: ['Ela a afeta, mas não é isso.', 'Ela não trata disso.', '', 'Ela não trata disso.', 'Ela não trata disso.'] },
    { id: 'wb-fcc15', b: 'FCC', tipo: 'ME', s: 'ola', d: 1, k: 'wb-c14', pg: '-ccxx', q: 'A operação OLAP que fixa um único valor de uma dimensão é o',
      alt: ['slice.', 'pivot.', 'dice.', 'roll up.', 'drill down.'], gab: 0, com: 'Ela tira uma <b>fatia</b> do cubo.', ex: ['', 'Ele gira os eixos.', 'Ele filtra várias dimensões.', 'Ele resume os dados.', 'Ele detalha os dados.'] },
    { id: 'wb-fcc16', b: 'FCC', tipo: 'ME', s: 'ola', d: 1, k: 'wb-c16', pg: 'xxxx-', q: 'A arquitetura OLAP que consulta os dados em banco relacional é a',
      alt: ['MOLAP.', 'OLTP.', 'ETL.', 'HTML.', 'ROLAP.'], gab: 4, com: 'O R é de <b>relacional</b>.', ex: ['Ela usa cubos.', 'Ele é sistema de operação.', 'Ele é processo de carga.', 'Ele é linguagem de páginas.', ''] },
    { id: 'wb-fcc17', b: 'FCC', tipo: 'ME', s: 'fat', d: 2, k: 'wb-c17', pg: 'x-xxx', q: 'A medida que pode ser somada em algumas dimensões, mas não em todas, é a',
      alt: ['aditiva.', 'semiaditiva.', 'descritiva.', 'textual.', 'chave.'], gab: 1, com: 'O <b>saldo</b> é o exemplo clássico.', ex: ['Ela soma em todas.', '', 'Descrição é da dimensão.', 'Texto não se soma.', 'A chave identifica a linha.'] }
  ]
});
