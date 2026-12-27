/* Central de Estudos — Direito Administrativo › Regime jurídico e princípios. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm', P = 'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm';
centralAdd({
  id: 'adm-regime', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, art. 37, e Lei 9.784/1999, arts. 2º e 53, conferidos no Planalto; princípios implícitos e Súmula Vinculante 13 em resumo nosso, conferidos em material de estudo; casos e questões próprios',
  novo: 1,
  resumo: [
    { t: '⚖️ Os dois pilares do regime', ini: 'a Administração tem poderes que o particular não tem. Em troca, tem limites que o particular também não tem.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Supremacia do interesse público</b>Dá <b>poderes</b>. Ex.: desapropriar, multar.</div><div class="ce-am"><b>Indisponibilidade do interesse público</b>Dá <b>limites</b>. Ex.: fazer concurso e licitação.</div></div>
      <p><b>Por que há limites?</b> O agente cuida de algo que <b>não é dele</b>. Por isso, não pode abrir mão do interesse público.</p>
      <div class="ce-cp"><div><b>Interesse primário</b>O da <b>coletividade</b></div><div><b>Interesse secundário</b>O do <b>caixa</b> do Estado. Só vale se respeitar o primário.</div></div>`,
      av: ['A supremacia <b>não aparece em tudo</b>: no aluguel de um imóvel para repartição, ela fica <b>em segundo plano</b>.', 'Interesse do <b>caixa</b> é o secundário, e não o primário.', 'Nenhum princípio vence sempre: pesa-se o <b>caso concreto</b>.'] },
    { t: '📜 Princípios expressos', ini: 'cinco princípios estão escritos na Constituição. As iniciais formam a palavra LIMPE.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Princípio</th><th>Ideia</th></tr></thead><tbody><tr><td><b>Legalidade</b></td><td>Só faz o que a lei <b>permite</b></td></tr><tr><td><b>Impes&shy;soalidade</b></td><td>Sem favorecer nem perseguir; sem promoção pessoal</td></tr><tr><td><b>Moralidade</b></td><td>Agir com <b>honestidade</b> e boa-fé</td></tr><tr><td><b>Publicidade</b></td><td>Atos <b>abertos</b>, salvo sigilo previsto</td></tr><tr><td><b>Eficiência</b></td><td>Bom resultado com bom uso dos recursos</td></tr></tbody></table></div>
      <div class="ce-cx ce-az"><b>Impessoalidade: quatro lados</b><ul><li>Finalidade pública</li><li>Tratamento igual</li><li>Proibição de promoção pessoal</li><li>O ato é <b>do órgão</b>, e não do agente</li></ul></div>
      <p><b>Juridicidade:</b> é uma legalidade <b>mais ampla</b>. O agente segue a lei e também os <b>princípios</b>.</p>`,
      av: ['<b>Nepotismo</b> não depende de lei: a proibição vem direto da Constituição (Súmula Vinculante 13).', 'Vai até o <b>3º grau</b> e inclui a <b>troca de favores</b> entre autoridades.', '<b>Promoção pessoal</b> fere a impessoalidade.'] },
    { t: '🧠 Razoabilidade, proporcionalidade e motivação', ini: 'a punição não pode ser maior do que a falta. E a decisão precisa ser explicada.', h: `
      <h4>Proporcionalidade: três testes</h4>
      <div class="ce-fx"><div><b>Adequação</b><span>O meio <b>serve</b> para o fim?</span></div><div><b>Necessidade</b><span>Há meio <b>menos pesado</b>?</span></div><div><b>Proporção em sentido estrito</b><span>O ganho <b>compensa</b> a perda?</span></div></div>
      <div class="ce-cx ce-az"><b>✍️ Motivação</b>Dizer por escrito os <b>fatos</b> e o <b>direito</b> que levaram à decisão.</div>`,
      av: ['Não aparecem no <b>caput do art. 37</b>, mas estão <b>escritos</b> na Lei 9.784/1999.', 'O juiz <b>pode anular</b> ato discricionário desproporcional. É controle de legalidade, e não troca de mérito.', '<b>Meio menos pesado</b> é o teste da necessidade, e não o da adequação.'] },
    { t: '🔒 Segurança jurídica e confiança', ini: 'as regras não podem mudar para trás e pegar a pessoa de surpresa.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Lado objetivo: segurança jurídica</b>A <b>estabilidade</b> das relações</div><div class="ce-vd"><b>Lado subjetivo: proteção à confiança</b>A <b>crença</b> da pessoa de que o ato era válido</div></div>
      <p><b>Outros exemplos:</b> prazo para anular atos, prescrição e respeito ao direito adquirido.</p>
      <div class="ce-cp"><div><b>Contraditório</b>Saber e poder <b>responder</b></div><div><b>Ampla defesa</b>Usar todos os <b>meios de defesa</b>, como provas e recursos</div></div>`,
      av: ['A Administração <b>pode mudar</b> de entendimento, mas <b>não pode aplicar</b> o novo a fatos passados.', '<b>Confiança</b> é o lado <b>subjetivo</b>; estabilidade, o objetivo.', 'Usar <b>provas e recursos</b> é ampla defesa. Poder <b>responder</b> é contraditório.'] },
    { t: '🛠️ Autotutela, tutela e continuidade', ini: 'a Administração corrige os próprios erros. Ela não precisa pedir ao juiz.', h: `
      <div class="ce-cp"><div class="ce-az"><b>Autotutela</b>Sobre os <b>próprios</b> atos</div><div class="ce-am"><b>Tutela</b>Sobre as <b>entidades</b> da administração indireta. Há vinculação, <b>sem hierarquia</b>.</div></div>
      <h4>A autotutela em ação</h4>
      <div class="ce-cp"><div class="ce-vm"><b>Ato ilegal</b><b>Deve</b> anular</div><div class="ce-am"><b>Ato legal, mas inconveniente</b><b>Pode</b> revogar</div></div>
      <h4>Mais princípios</h4>
      <ul><li><b>Continuidade:</b> o serviço público não deve parar.</li><li><b>Especialidade:</b> a entidade criada só atua no <b>fim definido</b> para ela.</li><li><b>Presunção de legitimidade:</b> o ato vale até prova em contrário.</li><li><b>Sindicabilidade:</b> todo ato pode ser <b>controlado</b>.</li></ul>`,
      av: ['A anulação <b>atinge direitos de alguém</b>? É preciso ouvir essa pessoa antes.', '<b>Ilegal</b> se anula. <b>Inconveniente</b> se revoga.', 'Ministério sobre autarquia é <b>tutela</b>, e não autotutela.'] }
  ],
  bizus: ['Supremacia dá poder; indisponibilidade dá limite.', 'LIMPE está escrito no art. 37.', 'Adequado, necessário e na medida.', 'Pode mudar de ideia, mas só para a frente.', 'Autotutela: meus atos. Tutela: as entidades.'],
  jogos: [
    { id: 'yu-j1', tipo: 'liga', t: 'Qual pilar?', op: ['Supremacia', 'Indisponibilidade'], itens: [
      { q: 'O agente não pode vender um terreno público como quiser', r: 1, e: 'É um limite: o bem não é dele.' }, { q: 'O poder público desapropria um terreno', r: 0, e: 'É um poder sobre o particular.' }] },
    { id: 'yu-j2', tipo: 'liga', t: 'Qual princípio foi ferido?', op: ['Impessoalidade', 'Publicidade', 'Eficiência'], itens: [
      { q: 'A placa da obra traz o nome do prefeito', r: 0, e: 'É promoção pessoal.' }, { q: 'O órgão esconde um contrato comum', r: 1, e: 'O ato deveria ser aberto.' }, { q: 'O posto gasta muito e atende mal', r: 2, e: 'O resultado é ruim.' }] },
    { id: 'yu-j3', tipo: 'liga', t: 'Qual teste da proporcionalidade?', op: ['Adequação', 'Necessidade'], itens: [
      { q: 'Havia uma medida mais leve?', r: 1, e: 'Compara os meios.' }, { q: 'A medida resolve o problema?', r: 0, e: 'Vê se o meio serve.' }] },
    { id: 'yu-j4', tipo: 'liga', t: 'A Administração pode?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Mudar a interpretação para casos futuros', r: 0, e: 'Vale para a frente.' }, { q: 'Aplicar a nova interpretação a casos antigos', r: 1, e: 'A lei proíbe.' }] },
    { id: 'yu-j5', tipo: 'liga', t: 'Autotutela ou tutela?', op: ['Autotutela', 'Tutela'], itens: [
      { q: 'O ministério fiscaliza uma autarquia', r: 1, e: 'São pessoas diferentes.' }, { q: 'O órgão anula a própria portaria', r: 0, e: 'É o próprio ato.' }] }
  ],
  fonte: {
    c37: { r: 'CF, art. 37, caput', u: C, t: 'Artigo 37. A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de <b>legalidade, impessoalidade, moralidade, publicidade e eficiência</b> […]' },
    c37p1: { r: 'CF, art. 37, § 1º', u: C, t: '§ 1º A publicidade dos atos, programas, obras, serviços e campanhas dos órgãos públicos deverá ter caráter <b>educativo, informativo ou de orientação social</b>, dela não podendo constar nomes, símbolos ou imagens que caracterizem <b>promoção pessoal</b> de autoridades ou servidores públicos.' },
    p2: { r: 'Lei 9.784/1999, art. 2º, caput', u: P, t: 'Artigo 2º A Administração Pública obedecerá, dentre outros, aos princípios da legalidade, finalidade, <b>motivação, razoabilidade, proporcionalidade</b>, moralidade, ampla defesa, contraditório, <b>segurança jurídica</b>, interesse público e eficiência.' },
    p2u: { r: 'Lei 9.784/1999, art. 2º, p. único, VI, VII e XIII', u: P, t: 'VI - <b>adequação entre meios e fins</b>, vedada a imposição de obrigações, restrições e sanções em medida superior àquelas estritamente necessárias ao atendimento do interesse público; VII - indicação dos <b>pressupostos de fato e de direito</b> que determinarem a decisão; […] XIII - interpretação da norma administrativa da forma que melhor garanta o atendimento do fim público a que se dirige, <b>vedada aplicação retroativa de nova interpretação</b>.' },
    p53: { r: 'Lei 9.784/1999, art. 53', u: P, t: 'Artigo 53. A Administração <b>deve anular</b> seus próprios atos, quando eivados de vício de legalidade, e <b>pode revogá-los</b> por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos.' }
  },
  lei: [[], ['c37', 'c37p1'], ['p2', 'p2u'], ['p2u'], ['p53']],
  subs: [['pil', 'Os dois pilares do regime'], ['exp', 'Princípios expressos'], ['raz', 'Razoabilidade, proporcionalidade e motivação'], ['seg', 'Segurança jurídica e confiança'], ['aut', 'Autotutela, tutela e continuidade']],
  tec: [],
  cards: [
    { id: 'yu-c1', f: 'Supremacia × indisponibilidade?', v: '• Supremacia: <b>poderes</b><br>• Indisponibilidade: <b>limites</b>' },
    { id: 'yu-c2', f: 'Interesse primário × secundário?', v: '• Primário: da <b>coletividade</b><br>• Secundário: do <b>caixa</b> do Estado' },
    { id: 'yu-c3', f: 'Legalidade para o agente público?', v: 'Só faz o que a lei <b>permite</b>' },
    { id: 'yu-c4', f: 'O que é juridicidade?', v: 'Seguir a lei <b>e os princípios</b>' },
    { id: 'yu-c5', f: 'Nome do prefeito na obra: qual princípio?', v: '<b>Impessoalidade</b><br>É promoção pessoal' },
    { id: 'yu-c6', f: 'Nepotismo: até que grau? Exige lei?', v: 'Até o <b>3º grau</b><br><b>Não</b> exige lei' },
    { id: 'yu-c7', f: 'Quais são os testes da proporcionalidade?', v: '• <b>Adequação</b><br>• <b>Necessidade</b><br>• Proporção em sentido estrito' },
    { id: 'yu-c8', f: 'Razoabilidade está escrita onde?', v: 'Na <b>Lei 9.784</b><br>Não no caput do art. 37' },
    { id: 'yu-c9', f: 'O que é motivação?', v: 'Indicar <b>fatos</b> e <b>direito</b> da decisão' },
    { id: 'yu-c10', f: 'Nova interpretação vale para trás?', v: '<b>Não</b>' },
    { id: 'yu-c11', f: 'Segurança jurídica × proteção à confiança?', v: '• Segurança: lado <b>objetivo</b><br>• Confiança: lado <b>subjetivo</b>' },
    { id: 'yu-c12', f: 'Autotutela × tutela?', v: '• Autotutela: <b>próprios atos</b><br>• Tutela: <b>entidades</b>, sem hierarquia' },
    { id: 'yu-c13', f: 'Anular × revogar?', v: '• Ilegal: <b>anula</b><br>• Inconveniente: <b>revoga</b>' },
    { id: 'yu-c14', f: 'O que é o princípio da especialidade?', v: 'A entidade só atua no <b>fim definido</b> para ela' }
  ],
  questoes: [
    { id: 'yu-ce01', b: 'Cebraspe', tipo: 'CE', s: 'pil', d: 2, k: 'yu-c1', q: 'Da supremacia do interesse público decorrem as prerrogativas da Administração sobre os particulares.', gab: 'C', com: 'As <b>restrições</b> decorrem da indisponibilidade do interesse público.' },
    { id: 'yu-ce02', b: 'Cebraspe', tipo: 'CE', s: 'pil', d: 3, k: 'yu-c2', pg: 'i', q: 'O interesse secundário do Estado é o da coletividade, e deve prevalecer.', gab: 'E', x: ['secundário', 'primário'], com: '<b>O correto seria:</b> o secundário é o interesse <b>patrimonial</b> do próprio Estado.' },
    { id: 'yu-ce03', b: 'Cebraspe', tipo: 'CE', s: 'exp', d: 3, k: 'yu-c6', pg: 'r', q: 'A proibição do nepotismo na Administração depende da edição de lei formal.', gab: 'E', x: ['depende da edição de lei formal', 'decorre diretamente da Constituição'], com: '<b>O correto seria:</b> os princípios do art. 37 já <b>bastam</b> para proibir a prática.' },
    { id: 'yu-ce04', b: 'Cebraspe', tipo: 'CE', s: 'exp', d: 2, k: 'yu-c4', q: 'Pelo princípio da juridicidade, o administrador se sujeita à lei e também aos princípios do ordenamento jurídico.', gab: 'C', com: 'É uma visão <b>mais ampla</b> da legalidade.' },
    { id: 'yu-ce05', b: 'Cebraspe', tipo: 'CE', s: 'raz', d: 3, k: 'yu-c8', l: ['c37', 'p2'], pg: 'c', q: 'Os princípios da razoabilidade e da proporcionalidade estão expressos no caput do art. 37 da Constituição.', gab: 'E', x: ['no caput do art. 37 da Constituição', 'na Lei 9.784/1999'], com: '<b>O correto seria:</b> o caput traz só legalidade, impessoalidade, moralidade, publicidade e <b>eficiência</b>.' },
    { id: 'yu-ce06', b: 'Cebraspe', tipo: 'CE', s: 'raz', d: 2, k: 'yu-c9', l: ['p2u'], q: 'A motivação exige a indicação dos pressupostos de fato e de direito que determinaram a decisão.', gab: 'C', com: 'É a <b>explicação</b> escrita do ato.' },
    { id: 'yu-ce07', b: 'Cebraspe', tipo: 'CE', s: 'seg', d: 3, k: 'yu-c10', l: ['p2u'], q: 'É vedada à Administração a aplicação retroativa de nova interpretação da norma administrativa.', gab: 'C', com: 'A mudança vale só <b>para a frente</b>.' },
    { id: 'yu-ce08', b: 'Cebraspe', tipo: 'CE', s: 'aut', d: 2, k: 'yu-c13', l: ['p53'], pg: 't', q: 'A Administração deve revogar os próprios atos quando houver vício de legalidade.', gab: 'E', x: ['deve revogar', 'deve anular'], com: '<b>O correto seria:</b> revogar é para ato <b>legal</b>, mas inconveniente.' },
    { id: 'yu-ce09', b: 'Cebraspe', tipo: 'CE', s: 'aut', d: 3, k: 'yu-c12', q: 'A tutela é o controle exercido pela administração direta sobre as entidades da administração indireta, sem relação de hierarquia.', gab: 'C', com: 'Já a <b>autotutela</b> recai sobre os próprios atos.' },
    { id: 'yu-fgv01', b: 'FGV', tipo: 'ME', s: 'raz', d: 3, k: 'yu-c7', l: ['p2u'], pg: 'c-ccc', q: 'Um órgão puniu com a sanção mais grave uma falta leve, embora uma advertência bastasse para corrigir a conduta. O teste da proporcionalidade que ficou mais claramente desatendido foi o da:',
      alt: ['publicidade;', 'necessidade;', 'especialidade;', 'impessoalidade;', 'continuidade.'], gab: 1, com: 'Havia um meio <b>menos pesado</b> com o mesmo efeito.', ex: ['Ela não é um teste da proporcionalidade.', '', 'Ela trata do fim das entidades criadas.', 'Ela não é um teste da proporcionalidade.', 'Ela trata dos serviços públicos.'] },
    { id: 'yu-fgv02', b: 'FGV', tipo: 'ME', s: 'exp', d: 3, k: 'yu-c5', l: ['c37p1'], pg: 'cccc-', q: 'Um governador mandou colocar a sua foto em todas as ambulâncias compradas pelo estado. A conduta fere, de modo mais direto, o princípio da:',
      alt: ['eficiência;', 'continuidade;', 'segurança jurídica;', 'autotutela;', 'impessoalidade.'], gab: 4, com: 'A Constituição proíbe a <b>promoção pessoal</b>.', ex: ['O problema não é o resultado do serviço.', 'O serviço não parou.', 'Não houve mudança de regra.', 'Ela é o poder de rever os próprios atos.', ''] },
    { id: 'yu-fgv03', b: 'FGV', tipo: 'ME', s: 'seg', d: 3, k: 'yu-c10', l: ['p2u'], pg: 'cc-cc', q: 'Durante anos, um órgão pagou certa parcela a servidores com base em uma leitura razoável da lei. Depois, mudou essa leitura. Quanto ao novo entendimento, a Administração:',
      alt: ['deve aplicá-lo também ao passado;', 'não pode adotá-lo;', 'pode aplicá-lo apenas dali em diante;', 'só pode adotá-lo por ordem judicial;', 'pode aplicá-lo ao passado, se houver economia.'], gab: 2, com: 'A lei proíbe a aplicação <b>retroativa</b>.', ex: ['A lei proíbe a retroação.', 'Ela pode mudar a interpretação.', '', 'Ela pode mudar por conta própria.', 'A lei proíbe a retroação, mesmo nesse caso.'] },
    { id: 'yu-fgv04', b: 'FGV', tipo: 'ME', s: 'aut', d: 3, k: 'yu-c13', l: ['p53'], pg: '-cccc', q: 'Um secretário editou uma portaria legal, mas percebeu que ela deixou de ser conveniente. Para retirá-la, sem recorrer ao Judiciário, ele deve:',
      alt: ['revogá-la;', 'convalidá-la;', 'anulá-la;', 'pedir autorização ao juiz;', 'pedir a anulação ao Legislativo.'], gab: 0, com: 'O ato é legal: cabe <b>revogação</b>, com efeitos dali em diante.', ex: ['', 'Isso corrige um vício e mantém o ato.', 'A anulação exige ilegalidade.', 'A autotutela dispensa o juiz.', 'O próprio órgão revê o ato.'] },
    { id: 'yu-fgv05', b: 'FGV', tipo: 'ME', s: 'pil', d: 3, k: 'yu-c1', pg: 'ccc-c', q: 'Um agente quis dispensar, sem base em lei, a cobrança de uma multa devida a um município, por achar o valor pequeno. O pilar do regime administrativo que impede essa conduta é a:',
      alt: ['supremacia do interesse público;', 'presunção de legitimidade;', 'continuidade do serviço público;', 'indisponibilidade do interesse público;', 'especialidade.'], gab: 3, com: 'O agente <b>não é dono</b> do crédito público.', ex: ['Ela dá poderes, e não esse limite.', 'Ela trata da validade aparente dos atos.', 'O caso não trata de serviço parado.', '', 'Ela trata do fim das entidades criadas.'] },
    { id: 'yu-fgv06', b: 'FGV', tipo: 'ME', s: 'exp', d: 3, k: 'yu-c6', pg: 'c-ccc', q: 'Duas autoridades de órgãos diferentes combinaram que cada uma nomearia, para cargo em comissão administrativo, o irmão da outra. Segundo a Súmula Vinculante 13, essa prática é:',
      alt: ['lícita, pois não há parentesco com quem nomeia;', 'vedada, por ser nepotismo cruzado;', 'lícita, se os irmãos forem capazes;', 'vedada só se houver lei local;', 'lícita, pois irmão está fora do limite.'], gab: 1, com: 'A súmula inclui o ajuste por <b>designações recíprocas</b>.', ex: ['A troca de favores também é proibida.', '', 'A capacidade não afasta a proibição.', 'A proibição não depende de lei.', 'O irmão é parente de 2º grau.'] },
    { id: 'yu-fgv07', b: 'FGV', tipo: 'ME', s: 'aut', d: 3, k: 'yu-c14', pg: 'cccc-', q: 'Uma autarquia criada para cuidar de parques passou a vender seguros, sem previsão em lei. O princípio diretamente desrespeitado é o da:',
      alt: ['publicidade;', 'continuidade;', 'autotutela;', 'presunção de legitimidade;', 'especialidade.'], gab: 4, com: 'Ela saiu do <b>fim definido</b> em lei.', ex: ['O caso não trata de sigilo.', 'O caso não trata de serviço parado.', 'Ela trata da revisão dos próprios atos.', 'Ela trata da validade aparente dos atos.', ''] },
    { id: 'yu-fcc01', b: 'FCC', tipo: 'ME', s: 'exp', d: 2, k: 'yu-c3', l: ['c37'], pg: 'cc-cc', q: 'Enquanto o particular pode fazer tudo o que a lei não proíbe, o agente público',
      alt: ['pode agir contra a lei, se for eficiente.', 'pode fazer tudo o que for útil.', 'só pode fazer o que a lei permite.', 'só age com ordem judicial.', 'segue apenas o costume.'], gab: 2, com: 'É a <b>legalidade</b> na Administração.', ex: ['A eficiência não afasta a lei.', 'A utilidade não basta.', '', 'A lei já autoriza a atuação.', 'O costume não substitui a lei.'] },
    { id: 'yu-fcc02', b: 'FCC', tipo: 'ME', s: 'seg', d: 3, k: 'yu-c11', pg: '-cccc', q: 'A proteção da crença do cidadão de que os atos do poder público são válidos corresponde',
      alt: ['ao lado subjetivo da segurança jurídica.', 'ao princípio da eficiência.', 'ao lado objetivo da segurança jurídica.', 'à supremacia do interesse público.', 'ao princípio da publicidade.'], gab: 0, com: 'É a <b>proteção à confiança</b>.', ex: ['', 'Ele trata do resultado.', 'Ele trata da estabilidade das relações.', 'Ela trata de poderes.', 'Ele trata da abertura dos atos.'] },
    { id: 'yu-fcc03', b: 'FCC', tipo: 'ME', s: 'raz', d: 2, k: 'yu-c9', l: ['p2u'], pg: 'ccc-c', q: 'A obrigação de indicar os fatos e o direito que justificam a decisão administrativa decorre do princípio da',
      alt: ['continuidade.', 'especialidade.', 'autotutela.', 'motivação.', 'supremacia.'], gab: 3, com: 'O motivo precisa ser <b>explicado</b>.', ex: ['Ela trata de serviço que não para.', 'Ela trata do fim das entidades.', 'Ela trata da revisão dos atos.', '', 'Ela trata de poderes.'] },
    { id: 'yu-fcc04', b: 'FCC', tipo: 'ME', s: 'aut', d: 2, k: 'yu-c12', pg: 'c-ccc', q: 'O controle de um ministério sobre uma autarquia a ele vinculada é chamado de',
      alt: ['autotutela.', 'tutela.', 'poder hierárquico.', 'controle judicial.', 'avocação.'], gab: 1, com: 'Não há <b>hierarquia</b> entre os dois.', ex: ['Ela recai sobre os próprios atos.', '', 'Ele existe dentro da mesma pessoa jurídica.', 'Ele é feito por juízes.', 'Ela é a tomada de tarefa de um subordinado.'] },
    { id: 'yu-fcc05', b: 'FCC', tipo: 'ME', s: 'pil', d: 2, k: 'yu-c2', pg: 'cccc-', q: 'O interesse público secundário é o interesse',
      alt: ['da coletividade.', 'do servidor.', 'do Poder Judiciário.', 'dos partidos.', 'patrimonial do próprio Estado.'], gab: 4, com: 'Só vale se estiver de acordo com o <b>primário</b>.', ex: ['É o primário.', 'É interesse particular.', 'A divisão não trata disso.', 'É interesse particular.', ''] },
    { id: 'yu-fcc06', b: 'FCC', tipo: 'ME', s: 'raz', d: 3, k: 'yu-c7', pg: 'cc-cc', q: 'Verificar se a medida escolhida é capaz de alcançar o fim pretendido corresponde ao teste da',
      alt: ['proporcionalidade em sentido estrito.', 'necessidade.', 'adequação.', 'moralidade.', 'publicidade.'], gab: 2, com: 'O meio <b>serve</b> para o fim?', ex: ['Ela compara ganhos e perdas.', 'Ela procura um meio menos pesado.', '', 'Ela não é um teste da proporcionalidade.', 'Ela não é um teste da proporcionalidade.'] },
    { id: 'yu-fcc07', b: 'FCC', tipo: 'ME', s: 'exp', d: 2, k: 'yu-c4', l: ['c37'], pg: '-cccc', q: 'São princípios expressos no caput do art. 37 da Constituição',
      alt: ['impessoalidade, publicidade e eficiência.', 'moralidade, autotutela e publicidade.', 'legalidade, motivação e eficiência.', 'razoabilidade, legalidade e moralidade.', 'continuidade, eficiência e publicidade.'], gab: 0, com: 'As iniciais formam <b>LIMPE</b>.', ex: ['', 'A autotutela não está no caput.', 'A motivação não está no caput.', 'A razoabilidade não está no caput.', 'A continuidade não está no caput.'] },
    { id: 'yu-fcc08', b: 'FCC', tipo: 'ME', s: 'aut', d: 1, k: 'yu-c13', l: ['p53'], pg: 'ccc-c', q: 'A Administração, ao perceber que um ato seu é ilegal, deve',
      alt: ['revogá-lo.', 'mantê-lo sempre.', 'esperar a ordem do juiz.', 'anulá-lo.', 'publicá-lo de novo.'], gab: 3, com: 'É a <b>autotutela</b>.', ex: ['A revogação é para ato legal.', 'O vício de legalidade exige providência.', 'Ela pode agir por conta própria.', '', 'A nova publicação não corrige o vício.'] }
  ]
});
})();
