/* Central de Estudos — Contabilidade Geral › Estrutura conceitual. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'cg-conceitual', revisado: '2026-12-27',
  fontes: 'CPC 00 (R2), em resumo nosso, conferido em material de estudo; exemplos e questões próprios',
  novo: 1,
  resumo: [
    { t: '🧭 Para que serve', ini: 'a estrutura conceitual é a base das normas contábeis. Ela diz para que serve a informação.', h: `
      <div class="ce-cx ce-az"><b>🎯 Objetivo dos relatórios</b>Ajudar quem decide <b>colocar dinheiro</b> na empresa.</div>
      <div class="ce-cp"><div class="ce-vd"><b>Usuários principais</b><small>já investem ou estão pensando em investir</small><ul><li><b>Investidores</b></li><li><b>Credores</b> por empréstimos</li><li><b>Outros credores</b></li></ul></div><div><b>Não são principais</b><ul><li><b>Administração</b></li><li>Órgãos <b>reguladores</b></li><li><b>Público</b> em geral</li></ul></div></div>
      <div class="ce-cp"><div class="ce-am"><b>Não é uma norma</b>Se houver conflito, vale o <b>pronunciamento</b> específico.</div><div class="ce-am"><b>Continuidade</b>Supõe-se que a empresa vai <b>continuar funcionando</b>. Se for fechar, a base muda.</div></div>`,
      av: ['A <b>administração</b> usa os relatórios, mas não é usuário principal.', 'No conflito, a estrutura conceitual <b>perde</b> para o pronunciamento.', 'O investidor <b>em potencial</b> também é usuário principal.'] },
    { t: '⭐ As duas qualidades fundamentais', ini: 'sem estas duas, a informação não é útil.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Relevância</b><ul><li>Pode <b>mudar a decisão</b></li><li>Valor <b>preditivo</b>: ajuda a prever</li><li>Valor <b>confirmatório</b>: confirma ou corrige</li><li><b>Materialidade</b>: o que falta faria diferença</li></ul></div><div class="ce-vd"><b>Representação fidedigna</b><ul><li>Mostra o que <b>realmente</b> aconteceu</li><li><b>Completa</b></li><li><b>Neutra</b></li><li><b>Livre de erros</b></li></ul></div></div>
      <div class="ce-cp"><div class="ce-am"><b>Essência antes da forma</b>Vale o que o negócio <b>é</b>, e não só o que está no papel.</div><div class="ce-am"><b>Prudência</b>É <b>cautela</b> na dúvida. Apoia a neutralidade.</div></div>`,
      av: ['<b>Livre de erros</b> não quer dizer exata. Uma <b>estimativa</b> pode ser fidedigna.', 'Prudência <b>não</b> autoriza diminuir o ativo de propósito.', 'Materialidade faz parte da <b>relevância</b>, e não da representação fidedigna.'] },
    { t: '✨ As quatro de melhoria', ini: 'estas deixam melhor uma informação que já é relevante e fidedigna.', h: `
      <div class="ce-cp"><div><b>Comparabilidade</b>Ver o que é <b>igual</b> e o que é diferente.</div><div><b>Capacidade de verificação</b>Pessoas diferentes chegam a um <b>consenso</b>.</div><div><b>Tempestividade</b>Chega <b>a tempo</b> da decisão.</div><div><b>Compreensibilidade</b>É <b>clara</b>.</div></div>
      <div class="ce-cx ce-am"><b>💰 Limite de tudo: o custo</b>O benefício da informação deve compensar.</div>`,
      av: ['As de melhoria <b>não salvam</b> informação ruim. Sem relevância ou fidelidade, ela continua inútil.', '<b>Consistência</b> é usar o mesmo método: é o meio. <b>Comparabilidade</b> é a meta.', 'Assunto difícil <b>não</b> pode ser omitido em nome da clareza.'] },
    { t: '🧱 Ativo, passivo, receita e despesa', ini: 'cinco elementos formam as demonstrações.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Ativo</b>Recurso econômico <b>presente</b>, <b>controlado</b>, vindo de evento <b>passado</b></div><div class="ce-vm"><b>Passivo</b><b>Obrigação</b> presente de transferir recurso, vinda de evento <b>passado</b></div><div><b>Patrimônio líquido</b>O que <b>sobra</b>: ativo menos passivo</div></div>
      <div class="ce-cp"><div class="ce-vd"><b>Receita</b><b>Aumenta</b> o PL, sem ser aporte dos sócios</div><div class="ce-vm"><b>Despesa</b><b>Reduz</b> o PL, sem ser distribuição aos sócios</div></div>
      <p><b>Recurso econômico</b> é um <b>direito</b> com <b>potencial</b> de gerar benefício.</p>`,
      av: ['<b>Controlar não é ser dono.</b> Importa poder <b>usar</b> o recurso e ficar com os benefícios.', 'O benefício não precisa ser certo <b>nem provável</b>. Basta o potencial.', '<b>Planejar</b> uma compra não cria passivo: ainda não há obrigação.'] },
    { t: '📏 Reconhecer e medir', ini: 'reconhecer é colocar no balanço ou no resultado. Medir é dizer por quanto.', h: `
      <h4>Para reconhecer um item</h4>
      <div class="ce-pa"><div>Ele tem a <b>definição</b> de um dos elementos?</div><div>Gera informação <b>relevante</b>?</div><div>Pode ser mostrado com <b>fidelidade</b>?</div></div>
      <h4>As medidas</h4>
      <div class="ce-cp"><div><b>Custo histórico</b>Quanto <b>custou</b>?</div><div class="ce-az"><b>Valor justo</b><small>valor atual</small>Por quanto se <b>venderia</b> no mercado?</div><div class="ce-az"><b>Valor em uso</b><small>valor atual</small>Quanto vale <b>usar</b> até o fim?</div><div class="ce-az"><b>Custo corrente</b><small>valor atual</small>Quanto custaria <b>hoje</b>?</div></div>
      <p><b>Desreconhecer</b> é tirar do balanço. No ativo, ocorre em geral quando se perde o <b>controle</b>.</p>`,
      av: ['<b>Custo corrente</b> é valor atual, apesar da palavra “custo”.', 'Para o <b>passivo</b>, fala-se em <b>valor de cumprimento</b>, e não em valor em uso.', 'Atender à definição não basta: a informação também deve ser <b>relevante</b> e <b>fiel</b>.'] }
  ],
  bizus: ['Usuário principal é quem põe dinheiro.', 'Fundamentais: Relevância e Representação, os dois R.', 'Melhoria: compara, verifica, chega a tempo, entende.', 'Ativo se controla; não precisa ser dono.', 'Valor atual: justo, em uso, corrente.'],
  jogos: [
    { id: 'jd-j1', tipo: 'liga', t: 'É usuário principal?', op: ['É', 'Não é'], itens: [
      { q: 'O diretor da empresa', r: 1, e: 'Ele já tem acesso às informações.' }, { q: 'Um banco que pode emprestar', r: 0, e: 'É credor em potencial.' }] },
    { id: 'jd-j2', tipo: 'liga', t: 'Relevância ou fidelidade?', op: ['Relevância', 'Representação fidedigna'], itens: [
      { q: 'Neutra', r: 1, e: 'Sem puxar para um lado.' }, { q: 'Valor preditivo', r: 0, e: 'Ajuda a prever.' }] },
    { id: 'jd-j3', tipo: 'liga', t: 'Fundamental ou de melhoria?', op: ['Fundamental', 'De melhoria'], itens: [
      { q: 'Tempestividade', r: 1, e: 'Chegar a tempo melhora a informação.' }, { q: 'Relevância', r: 0, e: 'É um dos dois R.' }] },
    { id: 'jd-j4', tipo: 'liga', t: 'É passivo hoje?', op: ['É', 'Não é'], itens: [
      { q: 'Plano de comprar um caminhão', r: 1, e: 'Ainda não há obrigação.' }, { q: 'Mercadoria recebida e não paga', r: 0, e: 'O evento já aconteceu.' }] },
    { id: 'jd-j5', tipo: 'liga', t: 'Qual medida?', op: ['Custo histórico', 'Valor justo', 'Valor em uso'], itens: [
      { q: 'O preço de venda no mercado', r: 1, e: 'É o preço de saída.' }, { q: 'O preço pago na compra', r: 0, e: 'Vem da transação.' }, { q: 'O caixa que o bem vai gerar no uso', r: 2, e: 'Depende da própria empresa.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['obj', 'Para que serve'], ['fun', 'Qualidades fundamentais'], ['mel', 'Qualidades de melhoria'], ['ele', 'Os cinco elementos'], ['med', 'Reconhecer e medir']],
  tec: [],
  cards: [
    { id: 'jd-c1', f: 'Quem são os usuários principais?', v: '<b>Investidores</b> e <b>credores</b>, atuais e futuros' },
    { id: 'jd-c2', f: 'Conflito entre a estrutura e um pronunciamento?', v: 'Vale o <b>pronunciamento</b>' },
    { id: 'jd-c3', f: 'O que é continuidade?', v: 'Supor que a empresa vai <b>continuar</b> funcionando' },
    { id: 'jd-c4', f: 'Duas qualidades fundamentais?', v: '<b>Relevância</b> e <b>representação fidedigna</b>' },
    { id: 'jd-c5', f: 'Representação fidedigna perfeita?', v: '<b>Completa</b>, <b>neutra</b> e <b>livre de erros</b>' },
    { id: 'jd-c6', f: 'Livre de erros é o mesmo que exata?', v: '<b>Não</b><br>Estimativa também serve' },
    { id: 'jd-c7', f: 'O que é prudência?', v: '<b>Cautela</b> na incerteza<br>Não autoriza diminuir o ativo' },
    { id: 'jd-c8', f: 'Quatro qualidades de melhoria?', v: 'Comparar, verificar, chegar <b>a tempo</b>, entender' },
    { id: 'jd-c9', f: 'Consistência × comparabilidade?', v: '• Consistência: <b>mesmo método</b><br>• Comparabilidade: a <b>meta</b>' },
    { id: 'jd-c10', f: 'Qual é o limite para gerar informação?', v: 'O <b>custo</b>' },
    { id: 'jd-c11', f: 'O que é ativo?', v: 'Recurso presente, <b>controlado</b>, de evento passado' },
    { id: 'jd-c12', f: 'O que é passivo?', v: '<b>Obrigação</b> presente, de evento passado' },
    { id: 'jd-c13', f: 'O benefício do ativo precisa ser provável?', v: '<b>Não</b><br>Basta o potencial' },
    { id: 'jd-c14', f: 'Aporte dos sócios é receita?', v: '<b>Não</b>' },
    { id: 'jd-c15', f: 'Quais são as formas de valor atual?', v: 'Valor <b>justo</b>, valor <b>em uso</b> e custo <b>corrente</b>' },
    { id: 'jd-c16', f: 'O que é materialidade?', v: 'O que, se faltar, pode <b>mudar a decisão</b>' }
  ],
  questoes: [
    { id: 'jd-ce01', b: 'Cebraspe', tipo: 'CE', s: 'obj', d: 2, k: 'jd-c1', q: 'Um banco que ainda não emprestou dinheiro à empresa, mas pode vir a emprestar, está entre os usuários principais dos relatórios financeiros.', gab: 'C', com: 'A estrutura inclui os credores <b>potenciais</b>.' },
    { id: 'jd-ce02', b: 'Cebraspe', tipo: 'CE', s: 'obj', d: 3, k: 'jd-c2', q: 'Se a estrutura conceitual e um pronunciamento específico entrarem em conflito, prevalece o pronunciamento.', gab: 'C', com: 'A estrutura é a <b>base</b> das normas, mas não é uma delas.' },
    { id: 'jd-ce03', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 3, k: 'jd-c6', pg: 't', q: 'Uma estimativa não pode ser considerada representação fidedigna, ainda que o processo usado esteja bem descrito e sem erros.', gab: 'E', x: ['não pode ser considerada', 'pode ser considerada'], com: '<b>O correto seria:</b> livre de erros <b>não</b> quer dizer exata.' },
    { id: 'jd-ce04', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 3, k: 'jd-c4', q: 'Uma informação financeira pode ser relevante só por confirmar uma avaliação anterior, mesmo sem ajudar a prever.', gab: 'C', com: 'Basta o valor preditivo, o <b>confirmatório</b> ou os dois.' },
    { id: 'jd-ce05', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 3, k: 'jd-c7', pg: 'x', q: 'O exercício da prudência autoriza registrar ativos por valor menor que o devido, como margem de segurança.', gab: 'E', x: ['autoriza', 'não autoriza'], com: '<b>O correto seria:</b> a prudência é <b>cautela</b>, e não distorção.' },
    { id: 'jd-ce06', b: 'Cebraspe', tipo: 'CE', s: 'mel', d: 3, k: 'jd-c9', pg: 'c', q: 'Consistência e comparabilidade são sinônimos na estrutura conceitual.', gab: 'E', x: ['são sinônimos', 'são conceitos diferentes'], com: '<b>O correto seria:</b> a consistência é o meio, e a comparabilidade é a <b>meta</b>.' },
    { id: 'jd-ce07', b: 'Cebraspe', tipo: 'CE', s: 'ele', d: 3, k: 'jd-c13', q: 'Um direito pode ser recurso econômico mesmo que seja baixa a chance de ele gerar benefício.', gab: 'C', com: 'O que se exige é o <b>potencial</b>, e não a probabilidade.' },
    { id: 'jd-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ele', d: 2, k: 'jd-c14', pg: 'r', q: 'O dinheiro que os sócios colocam na empresa como capital é receita, pois aumenta o patrimônio líquido.', gab: 'E', x: ['é receita, pois', 'não é receita, embora'], com: '<b>O correto seria:</b> a definição de receita <b>exclui</b> os aportes dos sócios.' },
    { id: 'jd-ce09', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 3, k: 'jd-c15', q: 'O custo corrente é uma das formas de medir um item pelo valor atual.', gab: 'C', com: 'As outras são o valor <b>justo</b> e o valor <b>em uso</b>.' },
    { id: 'jd-fgv01', b: 'FGV', tipo: 'ME', s: 'fun', d: 3, k: 'jd-c5', pg: 'c-ccc', q: 'Uma empresa mostrou no relatório todos os ganhos do ano, mas deixou de fora uma perda importante. A qualidade mais diretamente atingida foi a:',
      alt: ['comparabilidade, pois o método usado mudou de um ano para outro;', 'representação fidedigna, pois o retrato ficou incompleto;', 'tempestividade, pois o relatório chegou tarde a quem decide;', 'compreensibilidade, pois o texto ficou difícil de ler;', 'capacidade de verificação, pois faltou um auditor externo.'], gab: 1, com: 'Faltou informação: o retrato não está <b>completo</b>.', ex: ['O caso não fala em troca de método.', '', 'O caso não fala em atraso.', 'O problema é a falta, e não a clareza.', 'O auditor não é requisito dessa qualidade.'] },
    { id: 'jd-fgv02', b: 'FGV', tipo: 'ME', s: 'fun', d: 3, k: 'jd-c16', pg: 'tccc-', q: 'Uma indústria deixou de detalhar a compra de clipes de R$ 40. Nenhum investidor mudaria a decisão por causa disso. A omissão é aceitável com base na ideia de:',
      alt: ['comparabilidade;', 'continuidade;', 'prudência;', 'tempestividade;', 'materialidade.'], gab: 4, com: 'O que não muda a decisão não é <b>material</b>.', ex: ['Trata de comparar itens.', 'Trata da empresa que segue funcionando.', 'Trata da cautela na incerteza.', 'Trata de chegar a tempo.', ''] },
    { id: 'jd-fgv03', b: 'FGV', tipo: 'ME', s: 'ele', d: 3, k: 'jd-c11', pg: 'cc-cc', q: 'Uma transportadora usa um caminhão que está no nome de outra empresa. Pelo contrato, ela decide como usar o veículo por toda a vida útil dele e fica com os benefícios. Para a transportadora, o caminhão:',
      alt: ['não é ativo, pois falta a propriedade;', 'não é ativo, pois o benefício é incerto;', 'é ativo, pois ela controla o recurso;', 'é passivo, pois o bem é de outro;', 'é despesa integral no dia da assinatura.'], gab: 2, com: 'Vale o <b>controle</b>, e não o nome no documento.', ex: ['A propriedade não é exigida.', 'O potencial basta.', '', 'O bem é o recurso; a dívida é outra coisa.', 'O recurso vai gerar benefício por anos.'] },
    { id: 'jd-fgv04', b: 'FGV', tipo: 'ME', s: 'ele', d: 3, k: 'jd-c12', pg: '-cccc', q: 'Em dezembro, a diretoria decidiu comprar máquinas em março, mas ainda não assinou nada. No balanço de dezembro, essa decisão:',
      alt: ['não gera passivo, pois não há obrigação presente;', 'gera um passivo pelo valor estimado das máquinas;', 'gera um ativo pelo valor estimado das máquinas;', 'gera um ativo e um passivo de mesmo valor;', 'gera uma despesa, pois o gasto é certo.'], gab: 0, com: 'Sem evento passado, não há <b>obrigação presente</b>.', ex: ['', 'Ainda não há obrigação com ninguém.', 'A empresa ainda não controla as máquinas.', 'Nenhum dos dois nasceu.', 'Nada foi consumido.'] },
    { id: 'jd-fgv05', b: 'FGV', tipo: 'ME', s: 'mel', d: 3, k: 'jd-c8', pg: 'ccc-c', q: 'Dois peritos independentes examinaram o mesmo saldo e chegaram a um consenso de que ele retrata bem a situação. Isso mostra a qualidade chamada:',
      alt: ['comparabilidade;', 'relevância;', 'tempestividade;', 'capacidade de verificação;', 'compreensibilidade.'], gab: 3, com: 'Pessoas <b>diferentes</b> e independentes concordam.', ex: ['Seria comparar dois itens.', 'Seria poder mudar a decisão.', 'Seria chegar a tempo.', '', 'Seria estar clara.'] },
    { id: 'jd-fgv06', b: 'FGV', tipo: 'ME', s: 'med', d: 3, k: 'jd-c15', pg: 'cc-cc', q: 'Uma máquina foi comprada por R$ 90.000. Hoje seria vendida no mercado por R$ 70.000. Usada até o fim, vai gerar caixa que vale hoje R$ 82.000. O valor em uso é de:',
      alt: ['R$ 12.000;', 'R$ 70.000;', 'R$ 82.000;', 'R$ 90.000;', 'R$ 152.000.'], gab: 2, com: 'É o valor presente do caixa que o <b>uso</b> vai gerar.', ex: ['É só a diferença entre uso e venda.', 'É o preço de venda, ligado ao valor justo.', '', 'É o custo histórico.', 'Soma duas medidas diferentes.'] },
    { id: 'jd-fgv07', b: 'FGV', tipo: 'ME', s: 'obj', d: 3, k: 'jd-c3', pg: 'c-ccc', q: 'Uma loja vai encerrar as atividades em dois meses e vender tudo. Ao preparar as demonstrações, o contador percebe que não vale mais a suposição de:',
      alt: ['representação fidedigna;', 'continuidade operacional;', 'comparabilidade;', 'materialidade;', 'neutralidade.'], gab: 1, com: 'Supõe-se que a empresa vai <b>continuar</b> funcionando.', ex: ['Essa qualidade continua exigida.', '', 'É qualidade de melhoria, e não suposição.', 'Continua valendo.', 'Continua valendo.'] },
    { id: 'jd-fcc01', b: 'FCC', tipo: 'ME', s: 'obj', d: 2, k: 'jd-c1', pg: 'cccc-', q: 'De acordo com a estrutura conceitual, são usuários principais dos relatórios financeiros para fins gerais',
      alt: ['a administração e os empregados.', 'o governo e os órgãos reguladores.', 'os auditores e os contadores.', 'os clientes e o público em geral.', 'os investidores e os credores, atuais e potenciais.'], gab: 4, com: 'São os que <b>fornecem recursos</b> e não podem exigir informação sob medida.', ex: ['A administração já tem acesso à informação.', 'Podem usar, mas não são os principais.', 'Eles atuam sobre a informação.', 'Não são o alvo principal.', ''] },
    { id: 'jd-fcc02', b: 'FCC', tipo: 'ME', s: 'fun', d: 2, k: 'jd-c4', pg: 'cc-cc', q: 'São características qualitativas fundamentais',
      alt: ['a relevância e a comparabilidade.', 'a tempestividade e a representação fidedigna.', 'a relevância e a representação fidedigna.', 'a compreensibilidade e a relevância.', 'a comparabilidade e a tempestividade.'], gab: 2, com: 'São os <b>dois R</b>.', ex: ['A segunda é de melhoria.', 'A primeira é de melhoria.', '', 'A primeira é de melhoria.', 'As duas são de melhoria.'] },
    { id: 'jd-fcc03', b: 'FCC', tipo: 'ME', s: 'mel', d: 2, k: 'jd-c8', pg: '-cccc', q: 'É característica qualitativa de melhoria a',
      alt: ['tempestividade.', 'relevância.', 'neutralidade.', 'materialidade.', 'representação fidedigna.'], gab: 0, com: 'São <b>quatro</b>: comparar, verificar, chegar a tempo e entender.', ex: ['', 'É fundamental.', 'Faz parte da representação fidedigna.', 'É um aspecto da relevância.', 'É fundamental.'] },
    { id: 'jd-fcc04', b: 'FCC', tipo: 'ME', s: 'mel', d: 3, k: 'jd-c10', pg: 'ccc-c', q: 'A restrição que limita a informação fornecida pelos relatórios financeiros é',
      alt: ['o tamanho do relatório.', 'a dificuldade do assunto.', 'a vontade dos sócios.', 'o custo de gerar a informação.', 'o prazo do auditor.'], gab: 3, com: 'O <b>benefício</b> deve justificar o que se gasta.', ex: ['Não há limite de páginas.', 'Tema difícil não pode ser omitido.', 'Ela não limita a informação útil.', '', 'Não é a restrição da estrutura.'] },
    { id: 'jd-fcc05', b: 'FCC', tipo: 'ME', s: 'ele', d: 2, k: 'jd-c12', pg: 'c-ccc', q: 'Passivo é definido como',
      alt: ['a obrigação futura que a entidade pretende assumir.', 'a obrigação presente de transferir um recurso econômico, como resultado de eventos passados.', 'a obrigação presente de receber um recurso econômico.', 'a participação residual nos ativos da entidade.', 'o recurso econômico presente controlado pela entidade.'], gab: 1, com: 'São três partes: obrigação <b>presente</b>, transferir recurso, evento <b>passado</b>.', ex: ['A obrigação deve ser presente.', '', 'Receber é próprio do ativo.', 'É o patrimônio líquido.', 'É o ativo.'] },
    { id: 'jd-fcc06', b: 'FCC', tipo: 'ME', s: 'fun', d: 3, k: 'jd-c5', pg: 'cccc-', q: 'Uma representação perfeitamente fidedigna tem três atributos:',
      alt: ['completa, comparável e neutra.', 'relevante, neutra e exata.', 'clara, rápida e livre de erros.', 'prudente, exata e completa.', 'completa, neutra e livre de erros.'], gab: 4, com: 'As outras palavras vêm de <b>outras</b> qualidades.', ex: ['A comparação é qualidade de melhoria.', 'Não se exige exatidão.', 'Clareza e rapidez são de melhoria.', 'Não se exige exatidão.', ''] },
    { id: 'jd-fcc07', b: 'FCC', tipo: 'ME', s: 'mel', d: 3, k: 'jd-c9', pg: 'cc-cc', q: 'Uma empresa usa o mesmo método de depreciação para as mesmas máquinas todos os anos. Essa prática é chamada de',
      alt: ['materialidade.', 'neutralidade.', 'consistência.', 'verificação.', 'essência sobre a forma.'], gab: 2, com: 'Usar o <b>mesmo método</b> ajuda a comparar.', ex: ['Trata do que muda a decisão.', 'Trata de não puxar para um lado.', '', 'Trata do consenso entre pessoas.', 'Trata do que o negócio realmente é.'] },
    { id: 'jd-fcc08', b: 'FCC', tipo: 'ME', s: 'ele', d: 1, k: 'jd-c11', pg: '-cccc', q: 'Segundo a estrutura conceitual, o ativo é um recurso econômico presente que a entidade',
      alt: ['controla, como resultado de eventos passados.', 'possui, com documento em seu nome.', 'pretende comprar no próximo exercício.', 'deve entregar a terceiros.', 'recebeu dos sócios, em qualquer caso.'], gab: 0, com: 'O ativo se <b>controla</b>.', ex: ['', 'A propriedade não é exigida.', 'O recurso deve ser presente.', 'Isso é próprio do passivo.', 'A origem não precisa ser dos sócios.'] }
  ]
});
