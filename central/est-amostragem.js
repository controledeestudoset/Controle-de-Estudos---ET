/* Central de Estudos — Estatística › Amostragem. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'est-amostragem', revisado: '2026-12-27',
  fontes: 'Técnicas de amostragem e distribuição amostral em resumo nosso, conferidas em material de estudo; situações e contas próprias',
  novo: 1,
  resumo: [
    { t: '🥄 População, amostra e erros', ini: 'para saber se a sopa está salgada, basta provar uma colher. A sopa é a população; a colher é a amostra.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>População</th><th>Amostra</th></tr></thead><tbody><tr><td><b>É</b></td><td>O grupo <b>todo</b></td><td>Uma <b>parte</b></td></tr><tr><td><b>Medida</b></td><td><b>Parâmetro</b></td><td><b>Estatística</b></td></tr></tbody></table></div>
      <p><b>Censo:</b> pesquisa com <b>todos</b> os elementos.</p>
      <div class="ce-cp"><div class="ce-az"><b>Erro amostral</b>Surge porque só uma <b>parte</b> foi vista. Tende a cair com amostra maior.</div><div class="ce-vm"><b>Erro não amostral</b>Falha de <b>execução</b>, como digitação errada ou pergunta confusa.</div></div>`,
      av: ['O erro <b>não amostral</b> pode ocorrer até no <b>censo</b>.', '<b>Parâmetro</b> é da população. <b>Estatística</b> é da amostra.', 'Amostra maior não conserta <b>pergunta confusa</b>.'] },
    { t: '🎲 Amostragem probabilística', ini: 'é probabilística quando há sorteio, e cada elemento tem uma chance conhecida de entrar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Como se faz</th></tr></thead><tbody><tr><td><b>Simples</b></td><td>Sorteio direto, com a <b>mesma chance</b></td></tr><tr><td><b>Sistemática</b></td><td>Um a cada <b>k</b>, com início sorteado</td></tr><tr><td><b>Estratificada</b></td><td>Sorteia <b>dentro de todos</b> os grupos</td></tr><tr><td><b>Conglo&shy;merados</b></td><td>Sorteia <b>alguns grupos</b> e pesquisa neles</td></tr></tbody></table></div>
      <h4>A diferença que mais cai</h4>
      <div class="ce-cp"><div class="ce-az"><b>Estratos</b><small>faixas de renda</small>Iguais <b>por dentro</b> e diferentes entre si</div><div class="ce-am"><b>Conglomerados</b><small>quarteirões</small>Variados <b>por dentro</b>, como uma miniatura da população</div></div>`,
      av: ['Estratificada sorteia em <b>todos</b> os grupos. Conglomerados sorteia <b>alguns</b> grupos.', '<b>Proporcional</b>: grupo com 20% da população tem 20% da amostra.', 'Na sistemática, o <b>início</b> é sorteado.'] },
    { t: '🙋 Amostragem não probabilística', ini: 'aqui não há sorteio. Quem pesquisa, ou o próprio entrevistado, decide quem entra.', h: `
      <div class="ce-cp"><div><b>Conveniência</b>Quem está mais <b>fácil</b> de alcançar</div><div><b>Julgamento</b>Quem o pesquisador <b>considera</b> adequado</div><div><b>Cotas</b>Imita as proporções da população, mas <b>sem sorteio</b></div><div><b>Voluntários</b>Quem se <b>oferece</b></div><div><b>Bola de neve</b>Um participante <b>indica</b> outro</div></div>`,
      av: ['Não se conhece a chance de cada um entrar. Por isso, não dá para medir o erro amostral <b>pelas regras de probabilidade</b>.', '<b>Cotas</b> e <b>estratificada</b> respeitam proporções. Só a estratificada <b>sorteia</b>.', '<b>Conveniência</b> não é amostra aleatória simples.'] },
    { t: '🎯 Distribuição da média da amostra', ini: 'cada amostra dá uma média um pouco diferente. Essas médias também têm centro e dispersão.', h: `
      <p>População com média μ e desvio σ, e amostra de tamanho n:</p>
      <div class="ce-cp"><div class="ce-az"><b>Média das médias</b>A própria <b>μ</b></div><div class="ce-az"><b>Variância da média</b>σ² ÷ <b>n</b></div><div class="ce-vd"><b>Erro padrão</b>σ ÷ <b>raiz de n</b></div></div>
      <div class="ce-cx ce-az"><b>🧮 Exemplo</b>σ = 10 e n = 4. Erro padrão: 10 ÷ 2 = <b>5</b>.</div>`,
      av: ['Metade do erro padrão exige amostra <b>4 vezes</b> maior, por causa da raiz.', 'No Z da média da amostra, use o <b>erro padrão</b>, e não o desvio σ.', 'A média das médias <b>não depende</b> de n.'] },
    { t: '🍰 Proporção e população finita', ini: 'proporção é a fatia da amostra que tem uma característica, como 20% de notas com erro.', h: `
      <p>Se a proporção na população é p:</p>
      <div class="ce-cp"><div class="ce-az"><b>Média</b><b>p</b></div><div class="ce-az"><b>Variância</b>p × (1 − p) ÷ <b>n</b></div><div class="ce-vd"><b>Erro padrão</b>Raiz da variância</div></div>
      <div class="ce-cx ce-az"><b>🧮 Exemplo</b>p = 0,1 e n = 9. Variância: 0,1 × 0,9 ÷ 9 = 0,01. Erro padrão: <b>0,1</b>.</div>
      <div class="ce-cx ce-am"><b>População finita, sem reposição</b>Multiplique a <b>variância</b> por (N − n) ÷ (N − 1).</div>`,
      av: ['O fator de correção multiplica a <b>variância</b>, e não o erro padrão.', 'Para amostra maior que 1, ele é <b>menor que 1</b> e reduz a variância.', 'Pediu <b>erro padrão</b>? Tire a raiz no fim.'] }
  ],
  bizus: ['Parâmetro é da população.', 'Estrato: todos os grupos. Conglomerado: alguns grupos.', 'Cotas não têm sorteio.', 'Metade do erro, quatro vezes a amostra.', 'Sem reposição: use o fator de correção.'],
  jogos: [
    { id: 'wu-j1', tipo: 'liga', t: 'Erro amostral ou não amostral?', op: ['Amostral', 'Não amostral'], itens: [
      { q: 'Diferença por só ver uma parte', r: 0, e: 'Vem do sorteio da amostra.' }, { q: 'Resposta anotada errada', r: 1, e: 'É falha de execução.' }] },
    { id: 'wu-j2', tipo: 'liga', t: 'Qual é o tipo?', op: ['Sistemática', 'Estratificada', 'Conglomerados'], itens: [
      { q: 'Uma nota a cada 30', r: 0, e: 'Segue um intervalo fixo.' }, { q: 'Sorteio dentro de cada cargo', r: 1, e: 'Todos os cargos participam.' }, { q: 'Sorteio de 5 escolas inteiras', r: 2, e: 'Só alguns grupos participam.' }] },
    { id: 'wu-j3', tipo: 'liga', t: 'Há sorteio?', op: ['Há', 'Não há'], itens: [
      { q: 'Estratificada', r: 0, e: 'Sorteia em cada grupo.' }, { q: 'Cotas', r: 1, e: 'O pesquisador escolhe.' }] },
    { id: 'wu-j4', tipo: 'liga', t: 'O desvio é 30. Qual é o erro padrão?', op: ['10', '5', '3'], itens: [
      { q: 'n = 9', r: 0, e: '30 ÷ 3.' }, { q: 'n = 36', r: 1, e: '30 ÷ 6.' }, { q: 'n = 100', r: 2, e: '30 ÷ 10.' }] },
    { id: 'wu-j5', tipo: 'liga', t: 'Usa o fator de correção?', op: ['Usa', 'Não usa'], itens: [
      { q: 'População pequena, sem reposição', r: 0, e: 'Cada retirada muda o grupo.' }, { q: 'Sorteio com reposição', r: 1, e: 'O grupo é sempre o mesmo.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['ini', 'População, amostra e erros'], ['pro', 'Amostragem probabilística'], ['nao', 'Amostragem não probabilística'], ['dis', 'Distribuição da média'], ['prp', 'Proporção e população finita']],
  tec: [],
  cards: [
    { id: 'wu-c1', f: 'População, amostra e censo?', v: '• População: o <b>todo</b><br>• Amostra: uma <b>parte</b><br>• Censo: pesquisa com todos' },
    { id: 'wu-c2', f: 'Parâmetro × estatística?', v: '• Parâmetro: <b>população</b><br>• Estatística: <b>amostra</b>' },
    { id: 'wu-c3', f: 'Erro amostral × não amostral?', v: '• Amostral: viu só uma <b>parte</b><br>• Não amostral: falha de <b>execução</b>' },
    { id: 'wu-c4', f: 'O que é amostragem aleatória simples?', v: 'Sorteio direto, com a <b>mesma chance</b>' },
    { id: 'wu-c5', f: 'O que é amostragem sistemática?', v: 'Um a cada <b>k</b><br>k = população ÷ amostra' },
    { id: 'wu-c6', f: 'O que é amostragem estratificada?', v: 'Sorteio em <b>todos</b> os grupos<br>Grupos <b>iguais por dentro</b>' },
    { id: 'wu-c7', f: 'O que é amostragem por conglomerados?', v: 'Sorteio de <b>alguns</b> grupos<br>Grupos <b>variados por dentro</b>' },
    { id: 'wu-c8', f: 'Estratificada proporcional: quantos de cada grupo?', v: 'A <b>mesma fatia</b> da população' },
    { id: 'wu-c9', f: 'Cotas é amostragem probabilística?', v: '<b>Não</b><br>Imita proporções, mas não sorteia' },
    { id: 'wu-c10', f: 'O que é amostra por conveniência?', v: 'Quem está mais <b>fácil</b> de alcançar' },
    { id: 'wu-c11', f: 'O que é amostra bola de neve?', v: 'Um participante <b>indica</b> outro' },
    { id: 'wu-c12', f: 'Variância e erro padrão da média?', v: '• Variância: σ² ÷ <b>n</b><br>• Erro padrão: σ ÷ <b>raiz de n</b>' },
    { id: 'wu-c13', f: 'Como reduzir o erro padrão à metade?', v: 'Amostra <b>4 vezes</b> maior' },
    { id: 'wu-c14', f: 'Proporção amostral: qual é a variância?', v: 'p × (1 − p) <b>÷ n</b>' },
    { id: 'wu-c15', f: 'Qual é o fator de correção da variância?', v: '(N − n) ÷ (N − 1)<br>População finita, <b>sem reposição</b>' }
  ],
  questoes: [
    { id: 'wu-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ini', d: 2, k: 'wu-c2', q: 'O parâmetro descreve uma característica da população, e a estatística descreve uma característica da amostra.', gab: 'C', com: 'Lembre do <b>P</b>: parâmetro é da população.' },
    { id: 'wu-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ini', d: 3, k: 'wu-c3', pg: 'c', q: 'A digitação errada das respostas de uma pesquisa é exemplo de erro amostral.', gab: 'E', x: ['amostral', 'não amostral'], com: '<b>O correto seria:</b> é falha de <b>execução</b>, que pode ocorrer até em um censo.' },
    { id: 'wu-ce03', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 2, k: 'wu-c6', q: 'Na amostragem estratificada, há sorteio de elementos dentro de todos os estratos.', gab: 'C', com: 'Nenhum grupo fica <b>de fora</b>.' },
    { id: 'wu-ce04', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 3, k: 'wu-c7', pg: 'i', q: 'Na amostragem por conglomerados, o ideal é que os elementos de cada grupo sejam parecidos entre si.', gab: 'E', x: ['parecidos', 'variados'], com: '<b>O correto seria:</b> cada grupo deve ser uma <b>miniatura</b> da população.' },
    { id: 'wu-ce05', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 2, k: 'wu-c5', q: 'Para tirar uma amostra sistemática de 50 elementos de uma população de 1.000, seleciona-se um elemento a cada 20.', gab: 'C', com: '1.000 ÷ 50 = <b>20</b>.' },
    { id: 'wu-ce06', b: 'Cebraspe', tipo: 'CE', s: 'nao', d: 3, k: 'wu-c9', q: 'A amostragem por cotas é não probabilística, ainda que respeite as proporções da população.', gab: 'C', com: 'Falta o <b>sorteio</b>.' },
    { id: 'wu-ce07', b: 'Cebraspe', tipo: 'CE', s: 'dis', d: 3, k: 'wu-c12', pg: 'k', q: 'Em uma população com desvio padrão 12, o erro padrão da média de amostras de 36 elementos é igual a 0,33.', gab: 'E', x: ['0,33', '2'], com: '<b>O correto seria:</b> a conta é 12 ÷ 6. O resultado 0,33 vem de dividir por 36, <b>sem a raiz</b>.' },
    { id: 'wu-ce08', b: 'Cebraspe', tipo: 'CE', s: 'dis', d: 3, k: 'wu-c13', pg: 'k', q: 'Para reduzir o erro padrão da média à metade, é preciso dobrar o tamanho da amostra.', gab: 'E', x: ['dobrar', 'quadruplicar'], com: '<b>O correto seria:</b> a amostra entra na conta pela sua <b>raiz quadrada</b>.' },
    { id: 'wu-ce09', b: 'Cebraspe', tipo: 'CE', s: 'prp', d: 3, k: 'wu-c14', q: 'Se a proporção na população é 0,2 e a amostra tem 100 elementos, a variância da proporção amostral é 0,0016.', gab: 'C', com: '0,2 × 0,8 ÷ 100 = 0,16 ÷ 100 = <b>0,0016</b>.' },
    { id: 'wu-fgv01', b: 'FGV', tipo: 'ME', s: 'pro', d: 3, k: 'wu-c6', pg: 'cccc-', q: 'Um auditor separou as empresas em pequenas, médias e grandes. Depois, sorteou algumas em cada um dos três grupos. A amostragem usada foi:',
      alt: ['sistemática;', 'por conveniência;', 'por conglomerados;', 'por cotas;', 'estratificada.'], gab: 4, com: 'Houve sorteio em <b>todos</b> os grupos.', ex: ['Não houve intervalo fixo.', 'Nela, não há sorteio.', 'Nela, só alguns grupos são sorteados.', 'Nela, não há sorteio.', ''] },
    { id: 'wu-fgv02', b: 'FGV', tipo: 'ME', s: 'pro', d: 3, k: 'wu-c7', pg: 'cc-cc', q: 'Um instituto dividiu a cidade em 400 quarteirões, sorteou 10 deles e entrevistou os moradores de todas as casas desses quarteirões. A amostragem usada foi:',
      alt: ['aleatória simples;', 'estratificada;', 'por conglomerados;', 'por cotas;', 'bola de neve.'], gab: 2, com: 'Foram sorteados <b>grupos inteiros</b>, e não pessoas.', ex: ['Nela, o sorteio é direto entre os moradores.', 'Nela, todos os quarteirões participariam.', '', 'Nela, não há sorteio.', 'Nela, um participante indica outro.'] },
    { id: 'wu-fgv03', b: 'FGV', tipo: 'ME', s: 'pro', d: 3, k: 'wu-c8', pg: 'k-kkk', q: 'Um cadastro tem 600 empresas pequenas, 300 médias e 100 grandes. Será feita uma amostra estratificada proporcional com 50 empresas. O número de empresas médias na amostra será:',
      alt: ['5;', '15;', '17;', '30;', '45.'], gab: 1, com: 'Elas são 300 em 1.000, ou 30%. Então, 30% de 50 = <b>15</b>.', ex: ['É o número de grandes.', '', 'Dividiu 50 em partes quase iguais.', 'É o número de pequenas.', 'Somou pequenas e médias.'] },
    { id: 'wu-fgv04', b: 'FGV', tipo: 'ME', s: 'nao', d: 3, k: 'wu-c11', pg: '-rrrr', q: 'Para estudar um grupo difícil de localizar, uma pesquisadora entrevistou uma pessoa, que indicou outras duas, e assim por diante. A amostragem usada foi:',
      alt: ['bola de neve;', 'sistemática;', 'estratificada;', 'por conglomerados;', 'por cotas.'], gab: 0, com: 'A amostra <b>cresce por indicação</b>.', ex: ['', 'Ela segue um intervalo fixo.', 'Ela sorteia dentro de grupos.', 'Ela sorteia grupos inteiros.', 'Ela fixa proporções a cumprir.'] },
    { id: 'wu-fgv05', b: 'FGV', tipo: 'ME', s: 'dis', d: 3, k: 'wu-c12', pg: '-kkkk', q: 'O valor de um serviço tem distribuição normal, com média 200 e desvio padrão 30. Na normal padrão, a probabilidade entre 0 e 2 é 0,477. A probabilidade de a média de uma amostra de 100 serviços ser maior que 206 é:',
      alt: ['0,023;', '0,046;', '0,421;', '0,477;', '0,977.'], gab: 0, com: 'Erro padrão: 30 ÷ 10 = 3. Z = 6 ÷ 3 = 2. A cauda é 0,5 − 0,477 = <b>0,023</b>.', ex: ['', 'Somou as duas caudas.', 'Usou o desvio 30, sem dividir pela raiz de n.', 'É a chance entre 200 e 206.', 'É a chance abaixo de 206.'] },
    { id: 'wu-fgv06', b: 'FGV', tipo: 'ME', s: 'dis', d: 3, k: 'wu-c12', pg: 'kk-kk', q: 'Uma população tem variância 64. Para amostras com 16 elementos, tiradas com reposição, a variância da média da amostra é:',
      alt: ['0,5;', '2;', '4;', '8;', '16.'], gab: 2, com: '64 ÷ 16 = <b>4</b>.', ex: ['Dividiu o desvio padrão, 8, por 16.', 'É o erro padrão.', '', 'É o desvio padrão da população.', 'Dividiu 64 pela raiz de 16.'] },
    { id: 'wu-fgv07', b: 'FGV', tipo: 'ME', s: 'prp', d: 3, k: 'wu-c14', pg: 'k-kkk', q: 'Em uma grande população, metade das pessoas aprova uma medida. Para amostras de 400 pessoas, o erro padrão da proporção de aprovação é:',
      alt: ['0,00125;', '0,025;', '0,05;', '0,25;', '0,5.'], gab: 1, com: 'Raiz de (0,5 × 0,5 ÷ 400) = 0,5 ÷ 20 = <b>0,025</b>.', ex: ['Dividiu 0,5 por 400, sem a raiz.', '', 'Dividiu 1 por 20.', 'É p × (1 − p).', 'É a proporção.'] },
    { id: 'wu-fcc01', b: 'FCC', tipo: 'ME', s: 'ini', d: 2, k: 'wu-c1', pg: 'ccc-c', q: 'A pesquisa que examina todos os elementos da população é chamada de',
      alt: ['amostra.', 'estimativa.', 'estrato.', 'censo.', 'parâmetro.'], gab: 3, com: 'Exemplo: a contagem da população do país.', ex: ['Ela é só uma parte.', 'Ela é o valor calculado com a amostra.', 'Ele é um grupo da população.', '', 'Ele é uma medida da população.'] },
    { id: 'wu-fcc02', b: 'FCC', tipo: 'ME', s: 'pro', d: 2, k: 'wu-c5', pg: 'c-ccc', q: 'Sortear um início e, a partir dele, escolher uma nota fiscal a cada 10 é usar a amostragem',
      alt: ['estratificada.', 'sistemática.', 'por conglomerados.', 'por julgamento.', 'por voluntários.'], gab: 1, com: 'O intervalo entre as notas é <b>fixo</b>.', ex: ['Ela sorteia dentro de grupos.', '', 'Ela sorteia grupos inteiros.', 'Ela depende da escolha do pesquisador.', 'Ela depende de quem se oferece.'] },
    { id: 'wu-fcc03', b: 'FCC', tipo: 'ME', s: 'pro', d: 2, k: 'wu-c4', pg: 'cccc-', q: 'O sorteio direto de elementos de uma lista, todos com a mesma chance, caracteriza a amostragem',
      alt: ['por cotas.', 'estratificada.', 'por conglomerados.', 'por julgamento.', 'aleatória simples.'], gab: 4, com: 'É como tirar nomes de uma <b>urna</b>.', ex: ['Nela, não há sorteio.', 'Nela, a população é dividida antes.', 'Nela, sorteiam-se grupos.', 'Nela, não há sorteio.', ''] },
    { id: 'wu-fcc04', b: 'FCC', tipo: 'ME', s: 'nao', d: 2, k: 'wu-c10', pg: 'cc-cc', q: 'Entrevistar as pessoas que estão passando em frente ao órgão, por serem mais fáceis de alcançar, é usar a amostragem',
      alt: ['sistemática.', 'aleatória simples.', 'por conveniência.', 'bola de neve.', 'estratificada.'], gab: 2, com: 'O critério é a <b>facilidade</b>.', ex: ['Ela exige um intervalo e um início sorteado.', 'Ela exige sorteio.', '', 'Ela depende de indicação.', 'Ela exige sorteio em cada grupo.'] },
    { id: 'wu-fcc05', b: 'FCC', tipo: 'ME', s: 'dis', d: 2, k: 'wu-c12', pg: 'k-kkk', q: 'Uma população tem desvio padrão 20. Para amostras de 25 elementos, o erro padrão da média é',
      alt: ['0,8.', '4.', '5.', '20.', '100.'], gab: 1, com: '20 ÷ 5 = <b>4</b>.', ex: ['Dividiu por 25, sem a raiz.', '', 'É a raiz de 25.', 'É o desvio da população.', 'Multiplicou 20 por 5.'] },
    { id: 'wu-fcc06', b: 'FCC', tipo: 'ME', s: 'dis', d: 3, k: 'wu-c13', pg: 'k-kkk', q: 'O erro padrão da média é 6 para amostras de 50 elementos. Para amostras de 200 elementos da mesma população, ele será',
      alt: ['1,5.', '3.', '6.', '12.', '24.'], gab: 1, com: 'A amostra ficou 4 vezes maior, e a raiz de 4 é 2: 6 ÷ 2 = <b>3</b>.', ex: ['Dividiu por 4, sem a raiz.', '', 'Ignorou a mudança.', 'Multiplicou por 2.', 'Multiplicou por 4.'] },
    { id: 'wu-fcc07', b: 'FCC', tipo: 'ME', s: 'prp', d: 3, k: 'wu-c15', pg: 'kkk-k', q: 'De uma população com 101 elementos, tira-se uma amostra de 21, sem reposição. O fator de correção da variância da média é',
      alt: ['0,20.', '0,21.', '0,79.', '0,80.', '1,25.'], gab: 3, com: '(101 − 21) ÷ (101 − 1) = 80 ÷ 100 = <b>0,80</b>.', ex: ['É o que falta para 1.', 'Dividiu 21 por 101.', 'Dividiu 80 por 101.', '', 'Inverteu a divisão.'] },
    { id: 'wu-fcc08', b: 'FCC', tipo: 'ME', s: 'ini', d: 1, k: 'wu-c1', pg: '-cccc', q: 'Em Estatística, amostra é',
      alt: ['uma parte da população.', 'o conjunto de todos os elementos.', 'a medida da população.', 'o erro de digitação.', 'a média de todos os dados.'], gab: 0, com: 'Ela serve para tirar conclusões sobre o <b>todo</b>.', ex: ['', 'Essa é a população.', 'Esse é o parâmetro.', 'Esse é um erro não amostral.', 'Ela é uma medida, e não um grupo.'] },
    { id: 'wu-ce10', b: 'Cebraspe', tipo: 'CE', s: 'ini', d: 1, k: 'wu-c1', q: 'Se um órgão entrevista todos os seus 80 servidores para conhecer a opinião deles, a pesquisa é um censo.', gab: 'C', com: 'Ele ouviu a <b>população inteira</b>.' },
    { id: 'wu-ce11', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 1, k: 'wu-c4', pg: 'c', q: 'Na amostragem aleatória simples, a chance de cada elemento ser sorteado depende do grupo a que ele pertence.', gab: 'E', x: ['depende do grupo a que ele pertence', 'é a mesma'], com: '<b>O correto seria:</b> o sorteio é <b>direto</b>, sem dividir em grupos.' },
    { id: 'wu-ce12', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 2, k: 'wu-c8', q: 'Em uma amostra estratificada proporcional de 40 elementos, um estrato com 25% da população contribui com 10 elementos.', gab: 'C', com: '25% de 40 = <b>10</b>.' },
    { id: 'wu-ce13', b: 'Cebraspe', tipo: 'CE', s: 'nao', d: 1, k: 'wu-c10', pg: 'c', q: 'A amostragem por conveniência é probabilística, pois todos têm a mesma chance de participar.', gab: 'E', x: ['probabilística, pois todos têm a mesma chance de participar', 'não probabilística, pois participa quem está mais fácil de alcançar'], com: '<b>O correto seria:</b> <b>não há sorteio</b>.' },
    { id: 'wu-ce14', b: 'Cebraspe', tipo: 'CE', s: 'nao', d: 1, k: 'wu-c11', q: 'Na amostragem bola de neve, os próprios participantes indicam novos participantes.', gab: 'C', com: 'Ela ajuda a chegar a grupos <b>difíceis de achar</b>.' },
    { id: 'wu-ce15', b: 'Cebraspe', tipo: 'CE', s: 'prp', d: 2, k: 'wu-c15', pg: 'c', q: 'O fator de correção para população finita é usado quando a amostra é tirada com reposição.', gab: 'E', x: ['com reposição', 'sem reposição'], com: '<b>O correto seria:</b> com reposição, a população <b>não se esgota</b>.' },
    { id: 'wu-fgv08', b: 'FGV', tipo: 'ME', s: 'ini', d: 2, k: 'wu-c1', pg: 'ccx-x', q: 'Um Estado tem 12 mil empresas. Uma equipe sorteou 300 delas, e 270 responderam ao questionário. A população da pesquisa é formada por:',
      alt: ['300 empresas;', '270 empresas;', '30 empresas;', '12 mil empresas;', '11.700 empresas.'], gab: 3, com: 'População é o <b>todo</b> que se quer conhecer.', ex: ['Isso é a amostra sorteada.', 'Isso é quem respondeu.', 'Isso é quem não respondeu.', '', 'Isso é quem não foi sorteado.'] },
    { id: 'wu-fgv09', b: 'FGV', tipo: 'ME', s: 'ini', d: 2, k: 'wu-c2', pg: '-xxxx', q: 'A idade média de todos os servidores de um órgão é 44 anos. Em uma amostra de 50 deles, a média foi 42 anos. Os valores 44 e 42 são, nessa ordem:',
      alt: ['parâmetro e estatística;', 'estatísticas, os dois;', 'estatística e parâmetro;', 'parâmetros, os dois;', 'variável e constante.'], gab: 0, com: 'Parâmetro: <b>população</b>. Estatística: <b>amostra</b>.', ex: ['', 'O 44 é da população.', 'A ordem está trocada.', 'O 42 é da amostra.', 'Os dois são médias.'] },
    { id: 'wu-fgv10', b: 'FGV', tipo: 'ME', s: 'ini', d: 2, k: 'wu-c3', pg: 'i-iii', q: 'É exemplo de erro amostral em uma pesquisa:',
      alt: ['a pergunta mal escrita, que confundiu as pessoas;', 'a diferença entre a média da amostra e a da população, pelo acaso do sorteio;', 'a recusa de muitas pessoas em responder;', 'a digitação de 90 no lugar de 9;', 'o uso de um cadastro velho.'], gab: 1, com: 'Ele surge por se ver <b>só uma parte</b> do todo.', ex: ['É falha de execução.', '', 'É falha de execução.', 'É falha de execução.', 'É falha de execução.'] },
    { id: 'wu-fgv11', b: 'FGV', tipo: 'ME', s: 'pro', d: 1, k: 'wu-c4', pg: 'ccxx-', q: 'Uma ouvidoria numerou as 900 reclamações do mês, e um programa sorteou 60 números, sem formar grupos nem seguir intervalos. A amostragem usada foi:',
      alt: ['sistemática;', 'estratificada;', 'por cotas;', 'por conglomerados;', 'aleatória simples.'], gab: 4, com: 'Foi um <b>sorteio direto</b> na lista toda.', ex: ['Não houve intervalo fixo.', 'Não houve estratos.', 'Houve sorteio.', 'Não houve grupos sorteados.', ''] },
    { id: 'wu-fgv12', b: 'FGV', tipo: 'ME', s: 'pro', d: 2, k: 'wu-c5', pg: 'ccxx-', q: 'De 1.200 processos numerados em ordem, será tirada uma amostra sistemática de 80. O primeiro sorteado foi o de número 7. O terceiro da amostra será o de número:',
      alt: ['22;', '52;', '45;', '21;', '37.'], gab: 4, com: 'k = 1.200 ÷ 80 = 15. Seguem 7, 22 e <b>37</b>.', ex: ['Esse é o segundo.', 'Esse é o quarto.', 'Isso é 3 × 15, sem o início.', 'Isso é 3 × 7.', ''] },
    { id: 'wu-fgv13', b: 'FGV', tipo: 'ME', s: 'nao', d: 2, k: 'wu-c9', pg: 'c-cxx', q: 'Cada entrevistador recebeu a ordem de ouvir 12 homens e 13 mulheres, à sua escolha, para imitar a população. A amostragem usada foi:',
      alt: ['estratificada proporcional;', 'por cotas;', 'aleatória simples;', 'sistemática;', 'por conglomerados.'], gab: 1, com: 'Ela respeita as proporções, mas <b>não há sorteio</b>.', ex: ['Nela, há sorteio em cada grupo.', '', 'Não houve sorteio.', 'Não houve intervalo fixo.', 'Não se sortearam grupos.'] },
    { id: 'wu-fgv14', b: 'FGV', tipo: 'ME', s: 'nao', d: 2, k: 'wu-c10', pg: '-xxxx', q: 'Uma escola ouviu só os pais que estavam na porta na hora da saída e quer estender o resultado a todos os pais. O principal problema é que a amostra:',
      alt: ['não foi sorteada, e pode não representar todos;', 'foi tirada sem reposição;', 'é grande demais;', 'é um censo;', 'tem erro padrão igual a zero.'], gab: 0, com: 'Foi amostra por <b>conveniência</b>.', ex: ['', 'Isso não impede a conclusão.', 'Tamanho não é o problema.', 'Nem todos foram ouvidos.', 'Ela não permite nem calcular bem esse erro.'] },
    { id: 'wu-fgv15', b: 'FGV', tipo: 'ME', s: 'dis', d: 2, k: 'wu-c13', pg: 'cc-xx', q: 'Com uma amostra de 90 elementos, o erro padrão da média foi 8. Para que ele caia para 4, a amostra deve ter:',
      alt: ['180 elementos;', '270 elementos;', '360 elementos;', '45 elementos;', '720 elementos.'], gab: 2, com: 'Metade do erro pede amostra <b>4 vezes maior</b>: 4 × 90.', ex: ['Dobrar não basta.', 'Triplicar não basta.', '', 'Diminuir aumenta o erro.', 'Isso é 8 vezes.'] },
    { id: 'wu-fgv16', b: 'FGV', tipo: 'ME', s: 'prp', d: 3, k: 'wu-c15', pg: 'ccx-x', q: 'Uma população tem 201 elementos e variância 40. Tira-se, sem reposição, uma amostra de 41. A variância da média da amostra é σ² ÷ n, multiplicada pelo fator de correção. Esse fator é:',
      alt: ['0,20;', '0,75;', '1,00;', '0,80;', '0,25.'], gab: 3, com: '(201 − 41) ÷ (201 − 1) = 160 ÷ 200 = <b>0,80</b>.', ex: ['Isso é o que falta para 1.', 'Isso não vem da fórmula.', 'Isso ignora a correção.', '', 'Isso não vem da fórmula.'] },
    { id: 'wu-fcc09', b: 'FCC', tipo: 'ME', s: 'ini', d: 1, k: 'wu-c2', pg: 'ccx-x', q: 'A medida numérica que descreve uma característica da população é chamada de',
      alt: ['estatística.', 'amostra.', 'estimativa.', 'parâmetro.', 'variável.'], gab: 3, com: 'A da amostra é a <b>estatística</b>.', ex: ['Ela é da amostra.', 'Ela é uma parte da população.', 'Ela é o valor obtido na amostra.', '', 'Ela é a característica estudada.'] },
    { id: 'wu-fcc10', b: 'FCC', tipo: 'ME', s: 'ini', d: 1, k: 'wu-c3', pg: '-xxxx', q: 'O erro não amostral',
      alt: ['decorre de falhas na execução da pesquisa.', 'some em um censo.', 'decorre do acaso do sorteio.', 'é igual ao erro padrão.', 'só ocorre em amostras pequenas.'], gab: 0, com: 'Exemplos: pergunta ruim e <b>digitação errada</b>.', ex: ['', 'O censo também tem falhas de execução.', 'Isso é o erro amostral.', 'O erro padrão mede o acaso.', 'Ele ocorre em qualquer tamanho.'] },
    { id: 'wu-fcc11', b: 'FCC', tipo: 'ME', s: 'pro', d: 1, k: 'wu-c6', pg: 'x-xxx', q: 'Na amostragem estratificada, os estratos devem ser',
      alt: ['variados por dentro.', 'parecidos por dentro e diferentes entre si.', 'sorteados, ficando só alguns.', 'todos do mesmo tamanho.', 'escolhidos pelo entrevistador.'], gab: 1, com: 'Sorteiam-se elementos em <b>todos</b> eles.', ex: ['Isso é o ideal dos conglomerados.', '', 'Isso é a amostragem por conglomerados.', 'Os tamanhos podem variar.', 'Há critério técnico.'] },
    { id: 'wu-fcc12', b: 'FCC', tipo: 'ME', s: 'pro', d: 2, k: 'wu-c7', pg: 'cc-xx', q: 'Uma rede tem 60 escolas. Sorteiam-se 5 delas, e todos os alunos das sorteadas são ouvidos. A amostragem é',
      alt: ['estratificada.', 'sistemática.', 'por conglomerados.', 'por cotas.', 'bola de neve.'], gab: 2, com: 'Sorteou-se o <b>grupo</b>, e não o aluno.', ex: ['Nela, haveria alunos de todas as escolas.', 'Não houve intervalo fixo.', '', 'Houve sorteio.', 'Não houve indicação.'] },
    { id: 'wu-fcc13', b: 'FCC', tipo: 'ME', s: 'pro', d: 2, k: 'wu-c8', pg: 'ccxx-', q: 'Um órgão tem 500 servidores de nível médio e 300 de nível superior. Em uma amostra estratificada proporcional de 40, o número de servidores de nível superior é',
      alt: ['20.', '25.', '30.', '12.', '15.'], gab: 4, com: '300 ÷ 800 × 40 = <b>15</b>.', ex: ['Isso divide ao meio.', 'Isso é o número do nível médio.', 'Isso não segue a proporção.', 'Isso não segue a proporção.', ''] },
    { id: 'wu-fcc14', b: 'FCC', tipo: 'ME', s: 'nao', d: 1, k: 'wu-c9', pg: 'ii-ii', q: 'É técnica de amostragem não probabilística',
      alt: ['a aleatória simples.', 'a estratificada.', 'a por cotas.', 'a sistemática.', 'a por conglomerados.'], gab: 2, com: 'Nela, o entrevistador <b>escolhe</b> as pessoas.', ex: ['Ela usa sorteio.', 'Ela usa sorteio.', '', 'Ela usa sorteio.', 'Ela usa sorteio.'] },
    { id: 'wu-fcc15', b: 'FCC', tipo: 'ME', s: 'nao', d: 1, k: 'wu-c11', pg: 'ccxx-', q: 'A técnica em que cada participante indica outros para a pesquisa é a amostragem',
      alt: ['por conveniência.', 'por cotas.', 'por conglomerados.', 'sistemática.', 'bola de neve.'], gab: 4, com: 'A amostra <b>cresce</b> pelas indicações.', ex: ['Nela, ouve-se quem está mais fácil.', 'Nela, há número fixo por grupo.', 'Nela, sorteiam-se grupos.', 'Nela, há intervalo fixo.', ''] },
    { id: 'wu-fcc16', b: 'FCC', tipo: 'ME', s: 'prp', d: 2, k: 'wu-c14', pg: '-ccxx', q: 'Em uma grande população, a proporção de irregulares é 0,1. Para amostras de 90 elementos, a variância da proporção amostral é',
      alt: ['0,001.', '0,01.', '0,09.', '0,1.', '0,0001.'], gab: 0, com: '0,1 × 0,9 ÷ 90 = <b>0,001</b>.', ex: ['', 'Isso não vem da fórmula.', 'Falta dividir por 90.', 'Isso é a proporção.', 'Isso não vem da fórmula.'] }
  ]
});
