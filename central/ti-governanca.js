/* Central de Estudos — Tecnologia da Informação › Governança e gestão de TI. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'ti-governanca', revisado: '2026-12-27',
  fontes: 'Conceitos do COBIT 2019, da ITIL 4, do PMBOK 7 e de BPM em resumo nosso, conferidos em material de estudo; existência de versões mais novas conferida em páginas da ISACA, da PeopleCert e do PMI; situações próprias',
  novo: 1,
  resumo: [
    { t: '🧭 Governança e gestão', ini: 'a governança decide para onde ir. A gestão faz o caminho acontecer.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Governança</b><small>em geral, a alta administração</small><b>Avalia, dirige e monitora</b></div><div class="ce-vd"><b>Gestão</b><small>os gestores</small><b>Planeja, constrói, executa e monitora</b></div></div>
      <p><b>PDTI:</b> Plano Diretor de TI. Liga as ações de TI aos <b>objetivos da organização</b>.</p>
      <div class="ce-cx ce-am"><b>Atenção à versão pedida no edital</b>Há versões mais novas dos três guias.</div>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Guia</th><th>Aqui</th><th>Mais nova</th></tr></thead><tbody><tr><td><b>COBIT</b></td><td>2019</td><td>7</td></tr><tr><td><b>ITIL</b></td><td>4</td><td>Versão 5</td></tr><tr><td><b>PMBOK</b></td><td>7ª edição</td><td>8ª edição</td></tr></tbody></table></div>`,
      av: ['<b>Monitorar</b> aparece nos dois. <b>Dirigir</b> é da governança.', '<b>Executar</b> é da gestão.', 'Confira no edital <b>qual versão</b> do guia é cobrada.'] },
    { t: '🏛️ COBIT 2019', ini: 'é um guia para governar a informação e a tecnologia de toda a organização.', h: `
      <p>São <b>40 objetivos</b>, em <b>5 domínios</b>:</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Sigla</th><th>Domínio</th><th>Tipo</th></tr></thead><tbody><tr><td><b>EDM</b></td><td>Avaliar, Dirigir e Monitorar</td><td><b>Governança</b></td></tr><tr><td><b>APO</b></td><td>Alinhar, Planejar e Organizar</td><td>Gestão</td></tr><tr><td><b>BAI</b></td><td>Construir, Adquirir e Implementar</td><td>Gestão</td></tr><tr><td><b>DSS</b></td><td>Entregar, Servir e Suportar</td><td>Gestão</td></tr><tr><td><b>MEA</b></td><td>Monitorar, Avaliar e Analisar</td><td>Gestão</td></tr></tbody></table></div>
      <div class="ce-cp"><div class="ce-az"><b>Governança</b><b>1</b> domínio e <b>5</b> objetivos</div><div class="ce-vd"><b>Gestão</b><b>4</b> domínios e <b>35</b> objetivos</div></div>`,
      av: ['Só o <b>EDM</b> é de governança.', 'O <b>MEA</b> também monitora, mas é de <b>gestão</b>.', 'Não é receita única: cada organização <b>adapta</b> o sistema à sua realidade.'] },
    { t: '🛎️ ITIL 4', ini: 'é um guia de boas práticas para cuidar dos serviços de TI, como o atendimento ao usuário.', h: `
      <div class="ce-cx ce-az"><b>Serviço</b>Ajuda o cliente a obter o <b>resultado</b> que deseja, <b>sem</b> que ele cuide de custos e riscos específicos.</div>
      <p><b>Sistema de valor (SVS):</b> princípios orientadores, governança, cadeia de valor, práticas e melhoria contínua.</p>
      <h4>As 4 dimensões</h4>
      <div class="ce-cp"><div><b>Pessoas</b>E organizações</div><div><b>Tecnologia</b>E informação</div><div><b>Parceiros</b>E fornecedores</div><div><b>Processos</b>E fluxos de valor</div></div>
      <div class="ce-cp"><div class="ce-vm"><b>Incidente</b>Interrupção não planejada ou <b>queda de qualidade</b></div><div class="ce-am"><b>Problema</b><b>Causa</b> de um ou mais incidentes</div></div>`,
      av: ['<b>Incidente</b> é o efeito. <b>Problema</b> é a causa.', 'São <b>34 práticas</b>.', '<b>Queda de qualidade</b> já é incidente, mesmo sem parar tudo.'] },
    { t: '📋 Projetos e PMBOK 7', ini: 'projeto tem começo, fim e um resultado próprio. A rotina, não.', h: `
      <div class="ce-fx"><div><b>Projeto</b><span>Esforço <b>temporário</b> para criar algo <b>único</b></span></div><div class="ce-am"><b>Programa</b><span>Projetos <b>relacionados</b>, para ganhar benefícios juntos</span></div><div class="ce-az"><b>Portfólio</b><span>Projetos, programas e operações ligados à <b>estratégia</b></span></div></div>
      <p><b>PMBOK 7:</b> <b>12 princípios</b> e <b>8 domínios de desempenho</b>. O foco é a <b>entrega de valor</b>.</p>
      <div class="ce-cp"><div><b>Preditiva</b>Escopo definido <b>no início</b></div><div><b>Adaptativa</b>Escopo ajustado <b>ao longo</b> do trabalho</div><div><b>Híbrida</b><b>Mistura</b> as duas</div></div>`,
      av: ['<b>Portfólio</b> se liga à estratégia; os projetos nele não precisam ser relacionados entre si.', 'Projeto é <b>temporário</b>. Operação é contínua.', '<b>Tailoring</b> é <b>adaptar</b> o método a cada projeto.'] },
    { t: '🔄 Processos: BPM e BPMN', ini: 'processo é o passo a passo que transforma uma entrada em um resultado. Ao contrário do projeto, ele se repete.', h: `
      <div class="ce-cp"><div class="ce-az"><b>BPM</b>Disciplina para <b>gerir processos</b></div><div class="ce-am"><b>BPMN</b>Os <b>símbolos</b> para desenhá-los</div></div>
      <div class="ce-fx"><div><b>AS-IS</b><span>O processo <b>como é</b></span></div><div class="ce-vd"><b>TO-BE</b><span>Como <b>deverá ser</b></span></div></div>
      <h4>Tipos de processo</h4>
      <div class="ce-cp"><div><b>Primário</b>Entrega valor <b>direto</b> ao cliente</div><div><b>De suporte</b><b>Apoia</b> outros processos</div><div><b>De gestão</b>Mede, controla e <b>administra</b></div></div>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Símbolo</th><th>Significa</th></tr></thead><tbody><tr><td><b>Retângulo</b> de cantos arredondados</td><td>Atividade</td></tr><tr><td><b>Círculo</b></td><td>Evento, como início e fim</td></tr><tr><td><b>Losango</b> (gateway)</td><td>Ponto em que o caminho se divide ou se une</td></tr><tr><td><b>Raia</b></td><td>Quem executa</td></tr></tbody></table></div>`,
      av: ['<b>BPM</b> gere. <b>BPMN</b> desenha.', '<b>Losango</b> divide ou une caminhos. <b>Círculo</b> é evento.', 'Processo de <b>suporte</b> não entrega valor direto ao cliente.'] }
  ],
  bizus: ['Governança dirige; gestão executa.', 'EDM é o único de governança.', 'Incidente é o efeito; problema é a causa.', 'Projeto acaba; processo se repete.', 'AS-IS é hoje; TO-BE é o futuro.'],
  jogos: [
    { id: 'wg-j1', tipo: 'liga', t: 'Governança ou gestão?', op: ['Governança', 'Gestão'], itens: [
      { q: 'Definir a direção da organização', r: 0, e: 'É dirigir.' }, { q: 'Executar o plano de trabalho', r: 1, e: 'É fazer acontecer.' }] },
    { id: 'wg-j2', tipo: 'liga', t: 'O domínio do COBIT 2019 é de quê?', op: ['Governança', 'Gestão'], itens: [
      { q: 'EDM', r: 0, e: 'É o único de governança.' }, { q: 'DSS', r: 1, e: 'Cuida da entrega e do suporte.' }] },
    { id: 'wg-j3', tipo: 'liga', t: 'Incidente ou problema?', op: ['Incidente', 'Problema'], itens: [
      { q: 'O e-mail parou agora', r: 0, e: 'É a interrupção.' }, { q: 'O defeito que derruba o e-mail toda semana', r: 1, e: 'É a causa.' }] },
    { id: 'wg-j4', tipo: 'liga', t: 'É projeto ou rotina?', op: ['Projeto', 'Rotina'], itens: [
      { q: 'Criar um novo aplicativo em seis meses', r: 0, e: 'Tem fim e resultado único.' }, { q: 'Fechar a folha todo mês', r: 1, e: 'Repete-se sempre.' }] },
    { id: 'wg-j5', tipo: 'liga', t: 'Qual é o símbolo no BPMN?', op: ['Retângulo', 'Círculo', 'Losango'], itens: [
      { q: 'Início do processo', r: 1, e: 'É um evento.' }, { q: 'Conferir documento', r: 0, e: 'É uma atividade.' }, { q: 'Aprovado ou não?', r: 2, e: 'O caminho se divide.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['gov', 'Governança e gestão'], ['cob', 'COBIT 2019'], ['iti', 'ITIL 4'], ['prj', 'Projetos e PMBOK 7'], ['bpm', 'Processos: BPM e BPMN']],
  tec: [],
  cards: [
    { id: 'wg-c1', f: 'Governança × gestão?', v: '• Governança: avalia, <b>dirige</b> e monitora<br>• Gestão: planeja e <b>executa</b>' },
    { id: 'wg-c2', f: 'Para que serve o PDTI?', v: 'Ligar a TI aos <b>objetivos da organização</b>' },
    { id: 'wg-c3', f: 'COBIT 2019: qual domínio é de governança?', v: 'Só o <b>EDM</b>' },
    { id: 'wg-c4', f: 'COBIT 2019: quantos objetivos?', v: '<b>40</b><br>5 de governança e 35 de gestão' },
    { id: 'wg-c5', f: 'O que faz cada domínio de gestão do COBIT?', v: '• APO: planeja<br>• BAI: constrói<br>• DSS: entrega<br>• MEA: monitora' },
    { id: 'wg-c6', f: 'Incidente × problema?', v: '• Incidente: a <b>interrupção</b><br>• Problema: a <b>causa</b>' },
    { id: 'wg-c7', f: 'Quais são as 4 dimensões da ITIL 4?', v: '• Pessoas<br>• Tecnologia<br>• Parceiros<br>• Processos' },
    { id: 'wg-c8', f: 'ITIL 4: quantas práticas?', v: '<b>34</b>' },
    { id: 'wg-c9', f: 'O que é projeto?', v: 'Esforço <b>temporário</b> para algo <b>único</b>' },
    { id: 'wg-c10', f: 'Programa × portfólio?', v: '• Programa: projetos <b>relacionados</b><br>• Portfólio: ligado à <b>estratégia</b>' },
    { id: 'wg-c11', f: 'PMBOK 7 tem o quê?', v: '<b>12</b> princípios<br><b>8</b> domínios de desempenho' },
    { id: 'wg-c12', f: 'Preditiva × adaptativa?', v: '• Preditiva: escopo <b>no início</b><br>• Adaptativa: escopo <b>ao longo</b>' },
    { id: 'wg-c13', f: 'AS-IS × TO-BE?', v: '• AS-IS: <b>como é</b><br>• TO-BE: <b>como será</b>' },
    { id: 'wg-c14', f: 'Processo primário × de suporte?', v: '• Primário: valor <b>direto</b> ao cliente<br>• Suporte: <b>apoia</b> os outros' },
    { id: 'wg-c15', f: 'BPM × BPMN?', v: '• BPM: <b>gerir</b> processos<br>• BPMN: <b>símbolos</b> do desenho' },
    { id: 'wg-c16', f: 'O que é o losango no BPMN?', v: '<b>Gateway</b><br>O caminho se divide ou se une' },
    { id: 'wg-c17', f: 'O que é tailoring?', v: '<b>Adaptar</b> o método ao projeto' }
  ],
  questoes: [
    { id: 'wg-ce01', b: 'Cebraspe', tipo: 'CE', s: 'gov', d: 2, k: 'wg-c1', pg: 'i', q: 'Avaliar, dirigir e monitorar são funções próprias da gestão de TI.', gab: 'E', x: ['gestão', 'governança'], com: '<b>O correto seria:</b> à gestão cabe <b>planejar e executar</b>, seguindo a direção definida.' },
    { id: 'wg-ce02', b: 'Cebraspe', tipo: 'CE', s: 'cob', d: 3, k: 'wg-c3', q: 'No COBIT 2019, o domínio Avaliar, Dirigir e Monitorar (EDM) é o único de governança.', gab: 'C', com: 'Os outros <b>quatro</b> são de gestão.' },
    { id: 'wg-ce03', b: 'Cebraspe', tipo: 'CE', s: 'cob', d: 3, k: 'wg-c4', pg: 'k', q: 'O COBIT 2019 reúne 35 objetivos de governança e de gestão.', gab: 'E', x: ['35', '40'], com: '<b>O correto seria:</b> são <b>5</b> de governança e <b>35</b> de gestão.' },
    { id: 'wg-ce04', b: 'Cebraspe', tipo: 'CE', s: 'iti', d: 2, k: 'wg-c6', pg: 'c', q: 'Na ITIL 4, a causa de um ou mais incidentes é chamada de evento.', gab: 'E', x: ['evento', 'problema'], com: '<b>O correto seria:</b> evento é uma <b>mudança de estado</b> relevante, que nem sempre indica falha.' },
    { id: 'wg-ce05', b: 'Cebraspe', tipo: 'CE', s: 'iti', d: 3, k: 'wg-c7', q: 'Na ITIL 4, parceiros e fornecedores formam uma das quatro dimensões do gerenciamento de serviços.', gab: 'C', com: 'As outras tratam de <b>pessoas, tecnologia e processos</b>.' },
    { id: 'wg-ce06', b: 'Cebraspe', tipo: 'CE', s: 'prj', d: 2, k: 'wg-c9', q: 'O projeto é um esforço temporário para criar um produto, serviço ou resultado único.', gab: 'C', com: 'Temporário não quer dizer <b>curto</b>: quer dizer que tem fim.' },
    { id: 'wg-ce07', b: 'Cebraspe', tipo: 'CE', s: 'prj', d: 3, k: 'wg-c11', pg: 'k', q: 'O PMBOK 7 está organizado em 8 princípios e 12 domínios de desempenho.', gab: 'E', x: ['8 princípios e 12 domínios', '12 princípios e 8 domínios'], com: '<b>O correto seria:</b> a afirmação <b>trocou os números</b>.' },
    { id: 'wg-ce08', b: 'Cebraspe', tipo: 'CE', s: 'bpm', d: 2, k: 'wg-c13', q: 'Na gestão de processos, AS-IS é o retrato do processo como ele funciona hoje.', gab: 'C', com: 'O desenho do futuro é o <b>TO-BE</b>.' },
    { id: 'wg-ce09', b: 'Cebraspe', tipo: 'CE', s: 'bpm', d: 3, k: 'wg-c16', q: 'No BPMN, o losango (gateway) controla os pontos em que o fluxo se divide ou se une.', gab: 'C', com: 'Um exemplo é a pergunta “<b>aprovado?</b>”.' },
    { id: 'wg-fgv01', b: 'FGV', tipo: 'ME', s: 'iti', d: 3, k: 'wg-c6', pg: '-cccc', q: 'O sistema de notas ficou fora do ar por uma hora. A equipe reiniciou o servidor, e tudo voltou. Agora, ela investiga por que isso ocorre todo mês. Na ITIL 4, a investigação da causa pertence à prática de gerenciamento de:',
      alt: ['problemas;', 'liberação;', 'incidentes;', 'portfólio;', 'catálogo de serviços.'], gab: 0, com: 'A volta do serviço tratou o <b>incidente</b>; a causa é o problema.', ex: ['', 'Ela disponibiliza versões e recursos.', 'Ela busca restaurar logo o serviço.', 'Ela cuida do conjunto de investimentos.', 'Ela mantém a lista de serviços.'] },
    { id: 'wg-fgv02', b: 'FGV', tipo: 'ME', s: 'cob', d: 3, k: 'wg-c5', pg: 'ccc-c', q: 'Um órgão está desenvolvendo e implantando um novo sistema de cobrança. No COBIT 2019, o domínio que trata de construir, adquirir e implementar soluções é o:',
      alt: ['EDM;', 'APO;', 'DSS;', 'BAI;', 'MEA.'], gab: 3, com: 'A sigla vem de <b>Build, Acquire and Implement</b>.', ex: ['Ele avalia, dirige e monitora.', 'Ele alinha, planeja e organiza.', 'Ele entrega e dá suporte.', '', 'Ele monitora e avalia o desempenho.'] },
    { id: 'wg-fgv03', b: 'FGV', tipo: 'ME', s: 'prj', d: 3, k: 'wg-c10', pg: 'c-ccc', q: 'Uma secretaria tem quatro projetos ligados entre si: novo portal, aplicativo, integração de dados e treinamento. Ela os administra de forma coordenada, para obter benefícios que não teria com cada um isolado. Esse conjunto é:',
      alt: ['um portfólio;', 'um programa;', 'uma operação;', 'um processo;', 'uma raia.'], gab: 1, com: 'Os projetos são <b>relacionados</b> e geram ganho conjunto.', ex: ['Seu critério é a ligação com a estratégia, e os itens podem não ter relação.', '', 'Ela é a rotina, sem fim previsto.', 'Ele é o trabalho que se repete.', 'Ela indica quem executa, no BPMN.'] },
    { id: 'wg-fgv04', b: 'FGV', tipo: 'ME', s: 'bpm', d: 3, k: 'wg-c14', pg: 'cccc-', q: 'Em uma prefeitura, a emissão de alvará atende diretamente o cidadão. Já o processo de manutenção dos computadores ajuda os outros setores a trabalhar. A manutenção é um processo:',
      alt: ['primário;', 'de governança;', 'temporário;', 'de gestão;', 'de suporte.'], gab: 4, com: 'Ele <b>apoia</b> os demais processos.', ex: ['Ele entrega valor direto ao cliente, como o alvará.', 'Ele define a direção.', 'Essa é marca do projeto.', 'Ele mede e administra os outros.', ''] },
    { id: 'wg-fgv05', b: 'FGV', tipo: 'ME', s: 'gov', d: 3, k: 'wg-c1', pg: 'cc-cc', q: 'O conselho de um órgão avaliou as opções, escolheu a direção e passou a monitorar os resultados. Os gestores fizeram os planos e executaram as ações. O conselho exerceu a função de:',
      alt: ['operação;', 'gestão;', 'governança;', 'suporte;', 'auditoria externa.'], gab: 2, com: 'Avaliar, dirigir e monitorar são tarefas de <b>governança</b>.', ex: ['É a execução da rotina.', 'Foi o papel dos gestores.', '', 'É o atendimento e o apoio.', 'Ela é feita por quem está fora da organização.'] },
    { id: 'wg-fgv06', b: 'FGV', tipo: 'ME', s: 'prj', d: 3, k: 'wg-c12', pg: '-cccc', q: 'Uma equipe criará um aplicativo sem saber todos os requisitos. A cada duas semanas, mostrará uma parte pronta e ajustará o escopo. A abordagem adotada é:',
      alt: ['adaptativa;', 'de rotina;', 'de suporte;', 'preditiva;', 'sem gestão.'], gab: 0, com: 'O escopo é ajustado <b>ao longo</b> do trabalho.', ex: ['', 'O trabalho tem fim e resultado único.', 'O termo é de tipo de processo.', 'O escopo seria definido no início.', 'Há entregas e ajustes planejados.'] },
    { id: 'wg-fgv07', b: 'FGV', tipo: 'ME', s: 'prj', d: 3, k: 'wg-c17', pg: 'rrr-r', q: 'Um projeto pequeno, de um mês, adotou só parte dos documentos e reuniões previstos no método da organização. Pelo PMBOK 7, essa escolha é:',
      alt: ['proibida, pois o método é igual para todos;', 'permitida só em projetos de mais de um ano;', 'permitida só em obras de engenharia;', 'adequada, por ajustar o método ao projeto;', 'obrigatória, com corte de metade dos documentos.'], gab: 3, com: 'É o <b>tailoring</b>: adaptar o método ao contexto.', ex: ['O guia incentiva a adaptação.', 'Não há esse limite.', 'Não há esse limite.', '', 'Não há medida fixa.'] },
    { id: 'wg-fcc01', b: 'FCC', tipo: 'ME', s: 'cob', d: 2, k: 'wg-c3', pg: 'c-ccc', q: 'No COBIT 2019, é domínio de governança',
      alt: ['Alinhar, Planejar e Organizar.', 'Avaliar, Dirigir e Monitorar.', 'Construir, Adquirir e Implementar.', 'Entregar, Servir e Suportar.', 'Monitorar, Avaliar e Analisar.'], gab: 1, com: 'Ele se liga à <b>alta administração</b>.', ex: ['É de gestão.', '', 'É de gestão.', 'É de gestão.', 'É de gestão.'] },
    { id: 'wg-fcc02', b: 'FCC', tipo: 'ME', s: 'iti', d: 2, k: 'wg-c6', pg: 'cccc-', q: 'Na ITIL 4, a interrupção não planejada de um serviço é chamada de',
      alt: ['prática.', 'problema.', 'mudança.', 'valor.', 'incidente.'], gab: 4, com: 'A prioridade é <b>restaurar</b> o serviço.', ex: ['É o conjunto de recursos para um trabalho.', 'É a causa de incidentes.', 'É a alteração que pode afetar o serviço.', 'É o benefício percebido.', ''] },
    { id: 'wg-fcc03', b: 'FCC', tipo: 'ME', s: 'iti', d: 3, k: 'wg-c8', pg: 'kkk-k', q: 'A ITIL 4 apresenta práticas de gerenciamento em número de',
      alt: ['4.', '7.', '12.', '34.', '40.'], gab: 3, com: 'Elas se dividem em <b>gerais, de serviço e técnicas</b>.', ex: ['É o número de dimensões.', 'É o número de princípios orientadores.', 'É o número de princípios do PMBOK 7.', '', 'É o número de objetivos do COBIT 2019.'] },
    { id: 'wg-fcc04', b: 'FCC', tipo: 'ME', s: 'gov', d: 2, k: 'wg-c2', pg: 'cc-cc', q: 'O Plano Diretor de TI (PDTI) tem como função principal',
      alt: ['registrar as senhas da rede.', 'substituir o orçamento.', 'alinhar as ações de TI aos objetivos da organização.', 'vender serviços de TI.', 'consertar equipamentos.'], gab: 2, com: 'Ele evita investir em TI <b>sem ligação</b> com as metas.', ex: ['Não é papel do plano.', 'Ele não substitui a lei orçamentária.', '', 'Não é papel do plano.', 'É tarefa de suporte.'] },
    { id: 'wg-fcc05', b: 'FCC', tipo: 'ME', s: 'prj', d: 2, k: 'wg-c9', pg: '-cccc', q: 'Uma característica que diferencia o projeto da rotina é ter',
      alt: ['início e fim definidos.', 'pessoas envolvidas.', 'controle.', 'custo.', 'objetivo.'], gab: 0, com: 'A rotina se <b>repete</b> e não tem fim previsto.', ex: ['', 'A rotina também as tem.', 'A rotina também é controlada.', 'A rotina também tem custo.', 'A rotina também tem objetivo.'] },
    { id: 'wg-fcc06', b: 'FCC', tipo: 'ME', s: 'bpm', d: 2, k: 'wg-c15', pg: 'ccc-c', q: 'A notação de símbolos usada para desenhar processos de negócio é',
      alt: ['o SQL.', 'o PMBOK.', 'o COBIT.', 'o BPMN.', 'a ITIL.'], gab: 3, com: 'O <b>N</b> vem de notação.', ex: ['É linguagem de banco de dados.', 'É guia de projetos.', 'É guia de governança.', '', 'É guia de serviços.'] },
    { id: 'wg-fcc07', b: 'FCC', tipo: 'ME', s: 'bpm', d: 1, k: 'wg-c13', pg: 'c-ccc', q: 'O desenho do processo como ele deverá funcionar no futuro é chamado de',
      alt: ['AS-IS.', 'TO-BE.', 'EDM.', 'SVS.', 'PDTI.'], gab: 1, com: 'Vem <b>depois</b> da análise do processo atual.', ex: ['É o processo como é hoje.', '', 'É domínio do COBIT.', 'É o sistema de valor da ITIL.', 'É o plano de TI.'] },
    { id: 'wg-fcc08', b: 'FCC', tipo: 'ME', s: 'cob', d: 3, k: 'wg-c5', pg: 'cccc-', q: 'No COBIT 2019, o atendimento aos usuários e a entrega dos serviços de TI ligam-se ao domínio',
      alt: ['EDM.', 'APO.', 'BAI.', 'MEA.', 'DSS.'], gab: 4, com: 'A sigla vem de <b>Deliver, Service and Support</b>.', ex: ['Ele é de governança.', 'Ele trata de planejamento e organização.', 'Ele trata de construção e implantação.', 'Ele trata de monitoramento.', ''] },
    { id: 'wg-ce10', b: 'Cebraspe', tipo: 'CE', s: 'gov', d: 1, k: 'wg-c2', q: 'O PDTI alinha as ações de TI aos objetivos da organização.', gab: 'C', com: 'É instrumento de <b>planejamento</b> da TI.' },
    { id: 'wg-ce11', b: 'Cebraspe', tipo: 'CE', s: 'cob', d: 2, k: 'wg-c5', pg: 'c', q: 'No COBIT 2019, o domínio APO trata da entrega dos serviços e do suporte.', gab: 'E', x: ['APO', 'DSS'], com: '<b>O correto seria:</b> o APO <b>alinha, planeja e organiza</b>.' },
    { id: 'wg-ce12', b: 'Cebraspe', tipo: 'CE', s: 'iti', d: 1, k: 'wg-c8', pg: 'c', q: 'A ITIL 4 reúne 40 práticas de gerenciamento.', gab: 'E', x: ['40', '34'], com: '<b>O correto seria:</b> 40 são os objetivos do <b>COBIT 2019</b>.' },
    { id: 'wg-ce13', b: 'Cebraspe', tipo: 'CE', s: 'prj', d: 2, k: 'wg-c10', q: 'O portfólio reúne projetos, programas e operações para alcançar objetivos estratégicos.', gab: 'C', com: 'Eles <b>não precisam</b> estar ligados entre si.' },
    { id: 'wg-ce14', b: 'Cebraspe', tipo: 'CE', s: 'prj', d: 1, k: 'wg-c12', pg: 'i', q: 'Na abordagem preditiva, o escopo é definido aos poucos, ao longo do projeto.', gab: 'E', x: ['aos poucos, ao longo do projeto', 'logo no início do projeto'], com: '<b>O correto seria:</b> quem define aos poucos é a <b>adaptativa</b>.' },
    { id: 'wg-ce15', b: 'Cebraspe', tipo: 'CE', s: 'bpm', d: 1, k: 'wg-c14', q: 'O processo primário entrega valor diretamente ao cliente.', gab: 'C', com: 'O de <b>suporte</b> apoia outros processos.' },
    { id: 'wg-ce16', b: 'Cebraspe', tipo: 'CE', s: 'bpm', d: 1, k: 'wg-c15', pg: 'i', q: 'BPMN é a disciplina de gestão de processos, e BPM é a notação usada para desenhá-los.', gab: 'E', x: ['BPMN é a disciplina de gestão de processos, e BPM é a notação usada para desenhá-los', 'BPM é a disciplina de gestão de processos, e BPMN é a notação usada para desenhá-los'], com: '<b>O correto seria:</b> o <b>N</b> é de notação.' },
    { id: 'wg-ce17', b: 'Cebraspe', tipo: 'CE', s: 'prj', d: 1, k: 'wg-c17', q: 'No PMBOK 7, tailoring é a adaptação da abordagem e dos processos às características do projeto.', gab: 'C', com: 'Cada projeto usa só o que lhe <b>serve</b>.' },
    { id: 'wg-fgv08', b: 'FGV', tipo: 'ME', s: 'gov', d: 2, k: 'wg-c2', pg: '-xxxx', q: 'Um órgão compra computadores e sistemas sem ligação com suas metas. Para planejar a TI conforme os objetivos do órgão, o instrumento indicado é:',
      alt: ['o PDTI;', 'o backup;', 'a carta de correção;', 'o diagrama de classes;', 'o contrato de limpeza.'], gab: 0, com: 'É o <b>Plano Diretor</b> de TI.', ex: ['', 'Ele guarda cópias.', 'Ela corrige nota fiscal.', 'Ele descreve um sistema.', 'Ele não trata de TI.'] },
    { id: 'wg-fgv09', b: 'FGV', tipo: 'ME', s: 'cob', d: 2, k: 'wg-c3', pg: 'cc-xx', q: 'No COBIT 2019, o conselho de um banco quer se guiar pelos objetivos próprios da governança. Ele deve ler o domínio:',
      alt: ['APO;', 'BAI;', 'EDM;', 'DSS;', 'MEA.'], gab: 2, com: 'A sigla vem de <b>avaliar, dirigir e monitorar</b>.', ex: ['Ele é de gestão.', 'Ele é de gestão.', '', 'Ele é de gestão.', 'Ele é de gestão, apesar de também monitorar.'] },
    { id: 'wg-fgv10', b: 'FGV', tipo: 'ME', s: 'cob', d: 2, k: 'wg-c4', pg: 'xxxx-', q: 'Um consultor afirmou que o COBIT 2019 tem 40 objetivos. A divisão correta deles é:',
      alt: ['20 de governança e 20 de gestão;', '35 de governança e 5 de gestão;', '40 de gestão;', '6 de governança e 34 de gestão;', '5 de governança e 35 de gestão.'], gab: 4, com: 'A <b>gestão</b> fica com a maior parte.', ex: ['A divisão não é igual.', 'A ordem está trocada.', 'Há também os de governança.', 'Trinta e quatro são as práticas da ITIL 4.', ''] },
    { id: 'wg-fgv11', b: 'FGV', tipo: 'ME', s: 'iti', d: 2, k: 'wg-c7', pg: 'x-xxx', q: 'Para melhorar um serviço, a equipe olhou só a tecnologia. Esqueceu pessoas, parceiros e processos. Pela ITIL 4, ela ignorou:',
      alt: ['os cinco Vs;', 'três das quatro dimensões do gerenciamento de serviços;', 'os princípios da LGPD;', 'as formas normais;', 'os domínios do COBIT.'], gab: 1, com: 'As quatro devem ser vistas <b>em conjunto</b>.', ex: ['Eles são do Big Data.', '', 'Eles tratam de dados pessoais.', 'Elas são de banco de dados.', 'O COBIT é outro modelo.'] },
    { id: 'wg-fgv12', b: 'FGV', tipo: 'ME', s: 'iti', d: 1, k: 'wg-c8', pg: 'xx-xx', q: 'Um candidato confundiu os números dos modelos. As práticas da ITIL 4 e os objetivos do COBIT 2019 são, nessa ordem:',
      alt: ['40 e 34;', '12 e 8;', '34 e 40;', '35 e 5;', '34 e 34.'], gab: 2, com: 'ITIL: <b>34</b>. COBIT: <b>40</b>.', ex: ['A ordem está trocada.', 'Esses são do PMBOK 7.', '', 'Esses dividem os objetivos do COBIT.', 'O segundo é maior.'] },
    { id: 'wg-fgv13', b: 'FGV', tipo: 'ME', s: 'prj', d: 1, k: 'wg-c9', pg: 'iiii-', q: 'Em uma prefeitura, é exemplo de projeto:',
      alt: ['o pagamento mensal da folha;', 'o atendimento diário no balcão;', 'a limpeza das salas;', 'a emissão diária de certidões;', 'a construção de um novo portal, com início e fim.'], gab: 4, com: 'Projeto é <b>temporário</b> e gera algo único.', ex: ['Isso é rotina.', 'Isso é rotina.', 'Isso é rotina.', 'Isso é rotina.', ''] },
    { id: 'wg-fgv14', b: 'FGV', tipo: 'ME', s: 'prj', d: 2, k: 'wg-c11', pg: '-xxxx', q: 'Um gerente procurou no PMBOK 7 os grupos de processos como base da estrutura. A 7ª edição se organiza em:',
      alt: ['12 princípios e 8 domínios de desempenho;', '34 práticas;', '5 grupos e 49 processos;', '40 objetivos;', '4 dimensões.'], gab: 0, com: 'O foco saiu do processo e foi para o <b>valor</b>.', ex: ['', 'Elas são da ITIL 4.', 'Essa era a base da 6ª edição.', 'Eles são do COBIT 2019.', 'Elas são da ITIL 4.'] },
    { id: 'wg-fgv15', b: 'FGV', tipo: 'ME', s: 'bpm', d: 2, k: 'wg-c13', pg: 'xxx-x', q: 'Uma equipe desenhou a concessão de alvará como ela ocorre hoje, com filas e retrabalho. Agora, desenhará a versão melhorada. Os dois desenhos são, nessa ordem:',
      alt: ['TO-BE e AS-IS;', 'BPM e BPMN;', 'primário e de suporte;', 'AS-IS e TO-BE;', 'gateway e evento.'], gab: 3, com: 'AS-IS: <b>como é</b>. TO-BE: <b>como será</b>.', ex: ['A ordem está trocada.', 'Eles são gestão e notação.', 'Eles são tipos de processo.', '', 'Eles são símbolos.'] },
    { id: 'wg-fgv16', b: 'FGV', tipo: 'ME', s: 'bpm', d: 1, k: 'wg-c15', pg: 'x-xxx', q: 'Um órgão já faz a gestão dos seus processos e procura uma forma padronizada de desenhá-los. Ele deve adotar:',
      alt: ['o COBIT;', 'a BPMN;', 'a LGPD;', 'o BPM;', 'o SQL.'], gab: 1, com: 'Ela traz os <b>símbolos</b> do desenho.', ex: ['Ele é modelo de governança.', '', 'Ela protege dados pessoais.', 'Ele é a gestão, que o órgão já faz.', 'Ele consulta bancos.'] },
    { id: 'wg-fgv17', b: 'FGV', tipo: 'ME', s: 'bpm', d: 2, k: 'wg-c16', pg: 'ccx-x', q: 'No desenho de um processo em BPMN, depois da análise o pedido segue por um de dois caminhos: deferido ou indeferido. O símbolo dessa divisão é:',
      alt: ['o círculo de início;', 'o retângulo de tarefa;', 'a seta de mensagem;', 'o losango;', 'a raia.'], gab: 3, com: 'É o <b>gateway</b>.', ex: ['Ele marca o início.', 'Ele marca uma tarefa.', 'Ela mostra comunicação.', '', 'Ela mostra o responsável.'] },
    { id: 'wg-fcc09', b: 'FCC', tipo: 'ME', s: 'gov', d: 1, k: 'wg-c1', pg: 'xxxx-', q: 'São funções da governança de TI',
      alt: ['planejar, construir e executar.', 'comprar, instalar e consertar.', 'atender, registrar e fechar chamados.', 'programar, testar e implantar.', 'avaliar, dirigir e monitorar.'], gab: 4, com: 'A <b>gestão</b> planeja e executa conforme a direção dada.', ex: ['Isso é da gestão.', 'Isso é da operação.', 'Isso é do suporte.', 'Isso é do desenvolvimento.', ''] },
    { id: 'wg-fcc10', b: 'FCC', tipo: 'ME', s: 'cob', d: 1, k: 'wg-c4', pg: 'cc-cc', q: 'O total de objetivos de governança e de gestão do COBIT 2019 é de',
      alt: ['5.', '35.', '40.', '34.', '12.'], gab: 2, com: 'São <b>5 + 35</b>.', ex: ['Esses são só os de governança.', 'Esses são só os de gestão.', '', 'Essas são as práticas da ITIL 4.', 'Esses são os princípios do PMBOK 7.'] },
    { id: 'wg-fcc11', b: 'FCC', tipo: 'ME', s: 'iti', d: 2, k: 'wg-c7', pg: 'x-xxx', q: 'É uma das quatro dimensões do gerenciamento de serviços da ITIL 4',
      alt: ['volume e velocidade.', 'organizações e pessoas.', 'escopo e custo.', 'atomicidade.', 'consentimento.'], gab: 1, com: 'As outras: <b>tecnologia</b>, parceiros e processos.', ex: ['Eles são do Big Data.', '', 'Eles são de projetos.', 'Ela é de banco de dados.', 'Ele é da LGPD.'] },
    { id: 'wg-fcc12', b: 'FCC', tipo: 'ME', s: 'prj', d: 1, k: 'wg-c10', pg: '-ccxx', q: 'O conjunto de projetos relacionados, geridos de forma coordenada para obter benefícios, é o',
      alt: ['programa.', 'processo.', 'portfólio.', 'produto.', 'escopo.'], gab: 0, com: 'O <b>portfólio</b> se liga à estratégia.', ex: ['', 'Ele é rotina.', 'Nele, os projetos podem não ter relação.', 'Ele é o resultado.', 'Ele é o que será feito.'] },
    { id: 'wg-fcc13', b: 'FCC', tipo: 'ME', s: 'prj', d: 1, k: 'wg-c11', pg: 'cc-cc', q: 'O PMBOK 7 apresenta',
      alt: ['8 princípios e 12 domínios.', '10 princípios e 10 domínios.', '12 princípios e 8 domínios de desempenho.', '5 princípios e 35 domínios.', '4 princípios e 34 domínios.'], gab: 2, com: 'Entre os domínios estão <b>equipe</b>, planejamento e entrega.', ex: ['Os números estão trocados.', 'Esses números não são dele.', '', 'Esses números lembram o COBIT.', 'Esses números lembram a ITIL.'] },
    { id: 'wg-fcc14', b: 'FCC', tipo: 'ME', s: 'prj', d: 1, k: 'wg-c12', pg: 'x-xxx', q: 'A abordagem de projeto em que o escopo é definido no início é a',
      alt: ['adaptativa.', 'preditiva.', 'ágil.', 'iterativa sem plano.', 'reativa.'], gab: 1, com: 'Serve quando os requisitos são <b>estáveis</b>.', ex: ['Nela, o escopo muda ao longo do projeto.', '', 'Nela, o escopo muda ao longo do projeto.', 'Nela, falta o escopo inicial.', 'Ela não é abordagem de projeto.'] },
    { id: 'wg-fcc15', b: 'FCC', tipo: 'ME', s: 'bpm', d: 1, k: 'wg-c14', pg: 'iiii-', q: 'É exemplo de processo de suporte',
      alt: ['o atendimento ao cidadão.', 'a venda ao cliente.', 'a entrega do produto.', 'a emissão de alvará ao cidadão.', 'a gestão de pessoas.'], gab: 4, com: 'Ele <b>apoia</b> os processos primários.', ex: ['Ele é primário.', 'Ela é primária.', 'Ela é primária.', 'Ela é primária.', ''] },
    { id: 'wg-fcc16', b: 'FCC', tipo: 'ME', s: 'bpm', d: 1, k: 'wg-c16', pg: '-ccxx', q: 'No BPMN, o elemento que divide ou une os caminhos do fluxo é o',
      alt: ['gateway.', 'artefato.', 'evento.', 'pool.', 'objeto de dados.'], gab: 0, com: 'Ele é desenhado como <b>losango</b>.', ex: ['', 'Ele dá informação extra.', 'Ele é algo que acontece, em círculo.', 'Ele representa um participante.', 'Ele representa um documento.'] },
    { id: 'wg-fcc17', b: 'FCC', tipo: 'ME', s: 'prj', d: 1, k: 'wg-c17', pg: 'xxx-x', q: 'Em gerenciamento de projetos, a adaptação do método às necessidades de cada projeto é chamada de',
      alt: ['backlog.', 'benchmarking.', 'outsourcing.', 'tailoring.', 'gateway.'], gab: 3, com: 'A palavra lembra o <b>alfaiate</b>, que ajusta a roupa.', ex: ['Ele é a lista de trabalho.', 'Ele é a comparação com outros.', 'Ele é a terceirização.', '', 'Ele é símbolo do BPMN.'] }
  ]
});
