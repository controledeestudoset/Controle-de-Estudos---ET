/* Central de Estudos — Língua Portuguesa › Sintaxe do período. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'port-periodo', revisado: '2026-12-27',
  fontes: 'Coordenação e subordinação em resumo nosso, conferidas em material de estudo; frases e questões próprias',
  novo: 1,
  resumo: [
    { t: '🚃 Coordenação', ini: 'cada verbo costuma formar uma oração. Quando elas são independentes, há coordenação.', h: `
      <p><b>Período simples:</b> uma oração. <b>Período composto:</b> duas ou mais.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Coordenada</th><th>Exemplo</th></tr></thead><tbody><tr><td><b>Aditiva:</b> soma</td><td>Estuda <b>e</b> trabalha. Não come <b>nem</b> dorme.</td></tr><tr><td><b>Adver&shy;sativa:</b> opõe</td><td>Tentou, <b>mas</b> falhou.</td></tr><tr><td><b>Alternativa:</b> escolhe</td><td><b>Ora</b> ri, <b>ora</b> chora.</td></tr><tr><td><b>Conclusiva:</b> conclui</td><td>Pagou; <b>logo</b>, está em dia.</td></tr><tr><td><b>Explicativa:</b> justifica</td><td>Entre, <b>que</b> está frio.</td></tr></tbody></table></div>`,
      av: ['O <b>“e”</b> pode opor: “Estudou muito <b>e</b> não passou” vale “mas”.', 'Sem conjunção, a oração é <b>assindética</b>: “Cheguei, sentei, dormi.”', '<b>“Que”</b> também pode ser explicativo: “Entre, <b>que</b> está frio.”'] },
    { t: '🧩 Orações substantivas', ini: 'são orações que ocupam o lugar de um nome. Dá para trocar por “isso”.', h: `
      <div class="ce-cx ce-vd"><b>Teste</b>Troque a oração por <b>isso</b>. “Sei <b>que ele vem</b>”: “Sei <b>isso</b>.”</div>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Função</th><th>Exemplo</th></tr></thead><tbody><tr><td><b>Subjetiva:</b> sujeito</td><td>É certo <b>que ele vem</b>.</td></tr><tr><td><b>Objetiva direta</b></td><td>Disse <b>que vem</b>.</td></tr><tr><td><b>Objetiva indireta</b></td><td>Preciso <b>de que venha</b>.</td></tr><tr><td><b>Completiva nominal</b></td><td>Tenho medo <b>de que caia</b>.</td></tr><tr><td><b>Predicativa</b></td><td>A verdade é <b>que caiu</b>.</td></tr><tr><td><b>Apositiva</b></td><td>Só peço isto: <b>que venha</b>.</td></tr></tbody></table></div>`,
      av: ['“É certo <b>que</b>”: subjetiva, sem sujeito antes. “<b>A verdade</b> é que”: <b>predicativa</b>.', 'O “que” e o <b>“se”</b>, aqui, são conjunções integrantes: “Não sei <b>se</b> ele vem.”', 'Nome que pede preposição: completiva <b>nominal</b>. Verbo que pede: objetiva <b>indireta</b>.'] },
    { t: '🎨 Orações adjetivas', ini: 'são orações que caracterizam um nome. Começam com um pronome relativo.', h: `
      <div class="ce-cx ce-vd"><b>Teste</b>O “que” vale <b>o qual</b> ou <b>a qual</b>.</div>
      <div class="ce-cp"><div class="ce-am"><b>Restritiva: sem vírgula</b><small>Os carros <b>que são velhos</b> poluem.</small>Alcança só <b>uma parte</b></div><div class="ce-az"><b>Explicativa: com vírgula</b><small>O Sol, <b>que é uma estrela</b>, brilha.</small>Alcança <b>todos</b></div></div>
      <h4>O relativo tem função na oração dele</h4>
      <div class="ce-cp"><div><b>“O aluno <b>que</b> saiu”</b>O aluno saiu: <b>sujeito</b></div><div><b>“O livro <b>que</b> li”</b>Li o livro: <b>objeto direto</b></div></div>`,
      av: ['Tirar ou pôr a vírgula <b>muda o sentido</b>, mesmo com a gramática certa.', 'Vale <b>o qual</b>? Adjetiva. Vale <b>isso</b>? Substantiva.', 'A função do “que” se vê na oração <b>dele</b>, e não na principal.'] },
    { t: '⏳ Orações adverbiais', ini: 'são orações que dizem quando, por que, para que ou em que condição.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Exemplo</th></tr></thead><tbody><tr><td><b>Causal</b></td><td><b>Como</b> choveu, fiquei.</td></tr><tr><td><b>Consecutiva</b></td><td>Falou <b>tanto que</b> ficou rouco.</td></tr><tr><td><b>Concessiva</b></td><td><b>Mesmo que</b> chova, irei.</td></tr><tr><td><b>Condicional</b></td><td><b>Contanto que</b> pague, pode ficar.</td></tr><tr><td><b>Conformativa</b></td><td>Fiz <b>conforme</b> pediram.</td></tr><tr><td><b>Comparativa</b></td><td>Corre <b>mais do que</b> eu.</td></tr><tr><td><b>Final</b></td><td>Estudo <b>para que</b> eu passe.</td></tr><tr><td><b>Proporcional</b></td><td><b>Quanto mais</b> lê, mais aprende.</td></tr><tr><td><b>Temporal</b></td><td><b>Assim que</b> chegar, ligue.</td></tr></tbody></table></div>
      <div class="ce-cx ce-az"><b>Causa × consequência</b>“Falou tanto que ficou rouco”: falar é a <b>causa</b>, e ficar rouco é a <b>consequência</b>.</div>`,
      av: ['<b>“Tanto que”</b> marca a consequência.', '<b>Concessiva</b> não impede: “<b>Mesmo que</b> chova, irei”.', '<b>Contanto que</b> é condição, e não tempo.'] },
    { t: '✂️ Reduzidas e palavras de vários usos', ini: 'a oração pode perder a conjunção. O verbo fica em uma forma sem tempo definido.', h: `
      <p><b>Reduzida:</b> sem conjunção, com o verbo no <b>infinitivo, gerúndio ou particípio</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Reduzida</th><th>Desenvolvida</th></tr></thead><tbody><tr><td><b>Ao chegar</b>, ligue.</td><td><b>Quando chegar</b>, ligue.</td></tr><tr><td><b>Estudando</b>, passará.</td><td><b>Se estudar</b>, passará.</td></tr><tr><td><b>Terminada</b> a aula, saiu.</td><td><b>Quando terminou</b> a aula, saiu.</td></tr></tbody></table></div>
      <h4>A mesma palavra, sentidos diferentes</h4>
      <div class="ce-cp"><div class="ce-az"><b>Como</b><ul><li>Causa, no começo: “Como choveu, fiquei”</li><li>Comparação: “Forte como um touro”</li><li>Conformidade: “Fiz como pediu”</li></ul></div><div class="ce-am"><b>Desde que</b><ul><li>Tempo: “desde que nasceu”</li><li>Condição: “desde que pague”</li></ul></div><div class="ce-vd"><b>Se</b><ul><li>Condição: “Se chover, fico”</li><li>Integrante: “Não sei se chove”</li></ul></div></div>`,
      av: ['<b>Estudando</b>, passará = <b>se estudar</b>: é condição, e não só tempo.', 'O <b>“se”</b> integrante cabe em “isso”.', 'Olhe o <b>sentido</b>, e não a palavra decorada.'] }
  ],
  bizus: ['Coordenada anda sozinha.', 'Cabe “isso”: substantiva.', 'Com vírgula, todos; sem vírgula, parte.', 'Tanto que: consequência.', 'Sem conjunção e com -ndo: reduzida.'],
  jogos: [
    { id: 'yt-j1', tipo: 'liga', t: 'Qual coordenada?', op: ['Aditiva', 'Adversativa', 'Conclusiva'], itens: [
      { q: 'Correu, porém não alcançou.', r: 1, e: 'Há oposição.' }, { q: 'Chegou e sentou.', r: 0, e: 'Há soma.' }, { q: 'É menor; portanto, não vota.', r: 2, e: 'Há conclusão.' }] },
    { id: 'yt-j2', tipo: 'liga', t: 'Sujeito ou objeto direto?', op: ['Subjetiva', 'Objetiva direta'], itens: [
      { q: 'Convém que todos leiam.', r: 0, e: 'Isso convém: é sujeito.' }, { q: 'Notei que todos leram.', r: 1, e: 'Notei isso: é objeto.' }] },
    { id: 'yt-j3', tipo: 'liga', t: 'Restritiva ou explicativa?', op: ['Restritiva', 'Explicativa'], itens: [
      { q: 'A água, que é um bem comum, deve ser poupada.', r: 1, e: 'Há vírgulas: fala de toda a água.' }, { q: 'A água que sobrou foi guardada.', r: 0, e: 'Só a parte que sobrou.' }] },
    { id: 'yt-j4', tipo: 'liga', t: 'Qual adverbial?', op: ['Causal', 'Temporal', 'Consecutiva'], itens: [
      { q: 'Comeu tanto que passou mal.', r: 2, e: 'Passar mal é o resultado.' }, { q: 'Visto que atrasou, perdeu o voo.', r: 0, e: 'O atraso é o motivo.' }, { q: 'Logo que acordou, saiu.', r: 1, e: 'Marca o momento.' }] },
    { id: 'yt-j5', tipo: 'liga', t: 'Reduzida ou desenvolvida?', op: ['Reduzida', 'Desenvolvida'], itens: [
      { q: 'Feitas as contas, sobrou pouco.', r: 0, e: 'Particípio, sem conjunção.' }, { q: 'Quando fez as contas, sobrou pouco.', r: 1, e: 'Tem conjunção.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['coo', 'Coordenação'], ['sbs', 'Orações substantivas'], ['adj', 'Orações adjetivas'], ['adv', 'Orações adverbiais'], ['red', 'Reduzidas e palavras de vários usos']],
  tec: [],
  cards: [
    { id: 'yt-c1', f: 'Quais são as coordenadas?', v: 'Aditiva, <b>adversativa</b>, alternativa, <b>conclusiva</b>, explicativa' },
    { id: 'yt-c2', f: 'O “e” pode ter valor de “mas”?', v: '<b>Sim</b><br>Estudou <b>e</b> não passou' },
    { id: 'yt-c3', f: 'Como reconhecer a oração substantiva?', v: 'Cabe <b>isso</b> no lugar' },
    { id: 'yt-c4', f: 'Subjetiva × objetiva direta?', v: '• É certo <b>que vem</b>: sujeito<br>• Disse <b>que vem</b>: objeto' },
    { id: 'yt-c5', f: 'Objetiva indireta × completiva nominal?', v: '• Indireta: completa <b>verbo</b><br>• Nominal: completa <b>nome</b>' },
    { id: 'yt-c6', f: 'O que é conjunção integrante?', v: '“Que” ou “se” que abre oração <b>substantiva</b>' },
    { id: 'yt-c7', f: 'Restritiva × explicativa?', v: '• Restritiva: <b>sem</b> vírgula, parte<br>• Explicativa: <b>com</b> vírgula, todos' },
    { id: 'yt-c8', f: 'O relativo “que” tem função?', v: '<b>Sim</b>, na oração dele<br>o aluno que saiu: <b>sujeito</b>' },
    { id: 'yt-c9', f: 'Causal × consecutiva?', v: '• Causal: o <b>motivo</b><br>• Consecutiva: o <b>resultado</b>, tanto que' },
    { id: 'yt-c10', f: 'Concessiva × condicional?', v: '• Concessiva: <b>não impede</b><br>• Condicional: <b>depende</b>' },
    { id: 'yt-c11', f: 'O que é oração reduzida?', v: 'Sem conjunção, com <b>infinitivo, gerúndio ou particípio</b>' },
    { id: 'yt-c12', f: 'Quais sentidos tem “como”?', v: '<b>Causa</b>, comparação e <b>conformidade</b>' },
    { id: 'yt-c13', f: 'Quais sentidos tem “desde que”?', v: '<b>Tempo</b> e <b>condição</b>' }
  ],
  questoes: [
    { id: 'yt-ce01', b: 'Cebraspe', tipo: 'CE', s: 'coo', d: 2, k: 'yt-c1', q: 'Em “O sinal fechou, mas o ônibus avançou”, a segunda oração é coordenada adversativa.', gab: 'C', com: '“<b>Mas</b>” indica oposição.' },
    { id: 'yt-ce02', b: 'Cebraspe', tipo: 'CE', s: 'coo', d: 3, k: 'yt-c2', q: 'Em “Prometeu ajuda e não apareceu”, a conjunção “e” tem valor de oposição.', gab: 'C', com: 'Cabe “<b>mas</b>” no lugar.' },
    { id: 'yt-ce03', b: 'Cebraspe', tipo: 'CE', s: 'sbs', d: 3, k: 'yt-c4', pg: 'c', q: 'Em “Convém que você descanse”, a oração “que você descanse” exerce a função de objeto direto.', gab: 'E', x: ['objeto direto', 'sujeito'], com: '<b>O correto seria:</b> <b>isso</b> convém: é o termo de que se fala.' },
    { id: 'yt-ce04', b: 'Cebraspe', tipo: 'CE', s: 'sbs', d: 2, k: 'yt-c6', q: 'Em “Ninguém sabe se o show será adiado”, a palavra “se” é conjunção integrante.', gab: 'C', com: 'Ninguém sabe <b>isso</b>.' },
    { id: 'yt-ce05', b: 'Cebraspe', tipo: 'CE', s: 'adj', d: 2, k: 'yt-c7', pg: 'i', q: 'Em “Os livros que têm mapas ficam na estante azul”, a oração “que têm mapas” se refere a todos os livros.', gab: 'E', x: ['a todos os livros', 'só a uma parte dos livros'], com: '<b>O correto seria:</b> sem vírgulas, a oração é <b>restritiva</b>.' },
    { id: 'yt-ce06', b: 'Cebraspe', tipo: 'CE', s: 'adj', d: 3, k: 'yt-c8', pg: 't', q: 'Em “A carta que recebi era longa”, o pronome “que” exerce a função de sujeito de “recebi”.', gab: 'E', x: ['sujeito', 'objeto direto'], com: '<b>O correto seria:</b> eu recebi <b>a carta</b>: o sujeito é “eu”.' },
    { id: 'yt-ce07', b: 'Cebraspe', tipo: 'CE', s: 'adv', d: 2, k: 'yt-c9', q: 'Em “Trabalhou tanto que adoeceu”, a oração “que adoeceu” indica consequência.', gab: 'C', com: 'O excesso de trabalho é a <b>causa</b>.' },
    { id: 'yt-ce08', b: 'Cebraspe', tipo: 'CE', s: 'adv', d: 3, k: 'yt-c10', pg: 'c', q: 'Em “Ainda que o preço suba, compraremos o terreno”, a primeira oração indica condição.', gab: 'E', x: ['condição', 'concessão'], com: '<b>O correto seria:</b> a alta do preço <b>não impede</b> a compra.' },
    { id: 'yt-ce09', b: 'Cebraspe', tipo: 'CE', s: 'red', d: 3, k: 'yt-c11', q: 'Em “Ao sair, apague a luz”, a oração “Ao sair” equivale a “Quando sair”.', gab: 'C', com: 'É uma oração <b>reduzida</b> de infinitivo, com ideia de tempo.' },
    { id: 'yt-fgv01', b: 'FGV', tipo: 'ME', s: 'red', d: 3, k: 'yt-c12', pg: 'ccc-c', q: 'A frase em que “como” indica causa é:',
      alt: ['Não sei como ele entrou;', 'Ele nada como um peixe;', 'Fiz o bolo como a receita manda;', 'Como o elevador quebrou, subimos a pé;', 'Ela é tão alta como o pai.'], gab: 3, com: 'Cabe “<b>já que</b>”.', ex: ['Indica modo.', 'Indica comparação.', 'Indica conformidade.', '', 'Indica comparação.'] },
    { id: 'yt-fgv02', b: 'FGV', tipo: 'ME', s: 'adj', d: 3, k: 'yt-c7', pg: 'c-ccc', q: '“Os médicos que fizeram greve voltaram ao trabalho.” Se o trecho “que fizeram greve” for colocado entre vírgulas, o texto passa a dizer que:',
      alt: ['só alguns médicos fizeram greve;', 'todos os médicos de que se fala fizeram greve;', 'os médicos continuam em greve;', 'nenhum médico fez greve;', 'os médicos farão greve.'], gab: 1, com: 'A oração vira <b>explicativa</b>.', ex: ['Esse é o sentido sem as vírgulas.', '', 'A frase diz que voltaram.', 'A frase afirma a greve.', 'O verbo está no passado.'] },
    { id: 'yt-fgv03', b: 'FGV', tipo: 'ME', s: 'sbs', d: 3, k: 'yt-c5', pg: 'cccc-', q: 'A oração destacada completa o sentido de um nome, e não de um verbo, em:',
      alt: ['Duvido <b>de que ele volte</b>;', 'Lembrei-me <b>de que era feriado</b>;', 'Insisto <b>em que fiquem</b>;', 'Preciso <b>de que me ajudem</b>;', 'Tenho certeza <b>de que ele volta</b>.'], gab: 4, com: 'Ela completa o nome “<b>certeza</b>”.', ex: ['Completa o verbo “duvidar”.', 'Completa o verbo “lembrar-se”.', 'Completa o verbo “insistir”.', 'Completa o verbo “precisar”.', ''] },
    { id: 'yt-fgv04', b: 'FGV', tipo: 'ME', s: 'adv', d: 3, k: 'yt-c9', pg: 'cc-cc', q: '“A enchente foi tão forte que derrubou a ponte.” A relação entre as duas orações é a mesma que há em:',
      alt: ['A ponte caiu porque era antiga;', 'Se chover, a ponte cairá;', 'Gritou tanto que perdeu a voz;', 'A ponte caiu, embora fosse nova;', 'A ponte caiu quando choveu.'], gab: 2, com: 'A primeira traz a causa, e a segunda, o <b>resultado</b>.', ex: ['A segunda oração traz a causa.', 'Há condição.', '', 'Há concessão.', 'Há tempo.'] },
    { id: 'yt-fgv05', b: 'FGV', tipo: 'ME', s: 'red', d: 3, k: 'yt-c13', pg: '-cccc', q: 'A frase em que “desde que” indica condição é:',
      alt: ['Emprestarei o carro, desde que você o devolva cedo;', 'Mora aqui desde que nasceu;', 'Está calado desde que chegou;', 'Desde que se casou, não viaja;', 'Não o vejo desde que saiu da empresa.'], gab: 0, com: 'Cabe “<b>se</b>” ou “contanto que”.', ex: ['', 'Indica tempo.', 'Indica tempo.', 'Indica tempo.', 'Indica tempo.'] },
    { id: 'yt-fgv06', b: 'FGV', tipo: 'ME', s: 'red', d: 3, k: 'yt-c11', pg: 'ccc-c', q: '“Terminada a reunião, todos saíram.” A forma desenvolvida que mantém o sentido é:',
      alt: ['Para terminar a reunião, todos saíram;', 'Embora a reunião tenha terminado, todos saíram;', 'Se a reunião terminasse, todos sairiam;', 'Depois que a reunião terminou, todos saíram;', 'Todos saíram sem que a reunião terminasse.'], gab: 3, com: 'Uma ação vem <b>depois</b> da outra: há tempo.', ex: ['Indica finalidade.', 'Indica concessão.', 'Indica condição.', '', 'Nega o fim da reunião.'] },
    { id: 'yt-fgv07', b: 'FGV', tipo: 'ME', s: 'coo', d: 3, k: 'yt-c1', pg: 'c-ccc', q: '“O prazo acabou; portanto, não aceitaremos novos pedidos.” A segunda oração, em relação à primeira, expressa:',
      alt: ['oposição;', 'conclusão;', 'soma;', 'escolha;', 'comparação.'], gab: 1, com: 'É o que <b>resulta</b> do fim do prazo.', ex: ['As ideias não se opõem.', '', 'A segunda decorre da primeira.', 'Não há opções.', 'Nada foi comparado.'] },
    { id: 'yt-fcc01', b: 'FCC', tipo: 'ME', s: 'coo', d: 2, k: 'yt-c1', pg: 'cccc-', q: 'É coordenada alternativa a oração presente em',
      alt: ['Saiu e voltou.', 'Correu, mas perdeu.', 'Entre, que vai chover.', 'Leu; logo, entendeu.', 'Fique ou saia.'], gab: 4, com: 'Há duas <b>opções</b>.', ex: ['É aditiva.', 'É adversativa.', 'É explicativa.', 'É conclusiva.', ''] },
    { id: 'yt-fcc02', b: 'FCC', tipo: 'ME', s: 'sbs', d: 2, k: 'yt-c3', pg: 'cc-cc', q: 'Há oração subordinada substantiva em',
      alt: ['O carro que sumiu apareceu.', 'Quando anoiteceu, saíram.', 'A testemunha disse que viu o acidente.', 'Estudou, mas esqueceu.', 'Se puder, venha.'], gab: 2, com: 'A testemunha disse <b>isso</b>.', ex: ['É adjetiva.', 'É adverbial de tempo.', '', 'É coordenada.', 'É adverbial de condição.'] },
    { id: 'yt-fcc03', b: 'FCC', tipo: 'ME', s: 'adv', d: 3, k: 'yt-c10', pg: '-cccc', q: 'A oração que expressa condição está em',
      alt: ['Poderá viajar, contanto que tenha visto.', 'Mesmo que tenha visto, não viajará.', 'Viajou porque tinha visto.', 'Viajou assim que teve o visto.', 'Viajou conforme combinou.'], gab: 0, com: 'Só poderá viajar <b>se</b> tiver o visto.', ex: ['', 'Indica concessão.', 'Indica causa.', 'Indica tempo.', 'Indica conformidade.'] },
    { id: 'yt-fcc04', b: 'FCC', tipo: 'ME', s: 'adj', d: 2, k: 'yt-c7', pg: 'ccc-c', q: 'A oração adjetiva explicativa está em',
      alt: ['Disse que a Lua está cheia.', 'A rua que dá acesso ao porto está fechada.', 'O aluno que faltou fará outra prova.', 'A Lua, que gira em torno da Terra, está cheia.', 'As casas que têm piscina são caras.'], gab: 3, com: 'As vírgulas mostram que se fala de <b>toda</b> a Lua.', ex: ['É substantiva.', 'É restritiva.', 'É restritiva.', '', 'É restritiva.'] },
    { id: 'yt-fcc05', b: 'FCC', tipo: 'ME', s: 'sbs', d: 3, k: 'yt-c4', pg: 'c-ccc', q: 'A oração destacada exerce a função de objeto direto em',
      alt: ['É provável <b>que chova</b>.', 'O gerente percebeu <b>que choveu</b>.', 'Tenho medo <b>de que chova</b>.', 'Gostaria <b>de que chovesse</b>.', 'O certo é <b>que choveu</b>.'], gab: 1, com: 'O gerente percebeu <b>isso</b>.', ex: ['É sujeito.', '', 'Completa um nome.', 'É objeto indireto.', 'É predicativo.'] },
    { id: 'yt-fcc06', b: 'FCC', tipo: 'ME', s: 'adj', d: 3, k: 'yt-c8', pg: 'cccc-', q: 'O pronome relativo “que” é o sujeito da oração em que está em',
      alt: ['O filme que vimos é longo.', 'A casa que comprei é antiga.', 'A música que ouvi é linda.', 'O bolo que você fez acabou.', 'A professora que chegou é nova.'], gab: 4, com: '<b>A professora</b> chegou.', ex: ['Vimos o filme: é objeto direto.', 'Comprei a casa: é objeto direto.', 'Ouvi a música: é objeto direto.', 'Você fez o bolo: é objeto direto.', ''] },
    { id: 'yt-fcc07', b: 'FCC', tipo: 'ME', s: 'adv', d: 2, k: 'yt-c9', pg: 'cc-cc', q: 'Em “Uma vez que o réu confessou, o processo foi rápido”, a primeira oração indica',
      alt: ['consequência.', 'finalidade.', 'causa.', 'concessão.', 'proporção.'], gab: 2, com: 'Cabe “<b>já que</b>”.', ex: ['O resultado é a rapidez do processo.', 'Não há objetivo.', '', 'As ideias não se opõem.', 'Nada cresce junto.'] },
    { id: 'yt-fcc08', b: 'FCC', tipo: 'ME', s: 'red', d: 1, k: 'yt-c12', pg: '-cccc', q: 'Em “Ela canta como um pássaro”, a palavra “como” indica',
      alt: ['comparação.', 'causa.', 'conformidade.', 'condição.', 'tempo.'], gab: 0, com: 'O canto dela <b>se parece</b> com o do pássaro.', ex: ['', 'Não há motivo.', 'Não há regra seguida.', 'Nada depende de algo.', 'Não se marca o momento.'] },
    { id: 'yt-ce10', b: 'Cebraspe', tipo: 'CE', s: 'sbs', d: 1, k: 'yt-c3', q: 'Em “Espero que o voo saia no horário”, a oração “que o voo saia no horário” pode ser trocada por “isso”, o que mostra que ela é substantiva.', gab: 'C', com: 'Espero <b>isso</b>: a oração ocupa o lugar de um substantivo.' },
    { id: 'yt-ce11', b: 'Cebraspe', tipo: 'CE', s: 'sbs', d: 2, k: 'yt-c5', pg: 'c', q: 'Em “Tenho certeza de que ele virá”, a oração “de que ele virá” é objetiva indireta.', gab: 'E', x: ['objetiva indireta', 'completiva nominal'], com: '<b>O correto seria:</b> ela completa o <b>nome</b> “certeza”, e não um verbo.' },
    { id: 'yt-ce12', b: 'Cebraspe', tipo: 'CE', s: 'red', d: 2, k: 'yt-c12', q: 'Em “Como estava sem dinheiro, voltou a pé”, a palavra “como” pode ser trocada por “já que”.', gab: 'C', com: 'Aqui “como” indica <b>causa</b>.' },
    { id: 'yt-ce13', b: 'Cebraspe', tipo: 'CE', s: 'red', d: 2, k: 'yt-c13', pg: 'c', q: 'Em “Moro aqui desde que nasci”, a expressão “desde que” indica condição.', gab: 'E', x: ['condição', 'tempo'], com: '<b>O correto seria:</b> a oração marca <b>a partir de quando</b> a pessoa mora ali.' },
    { id: 'yt-fgv08', b: 'FGV', tipo: 'ME', s: 'coo', d: 2, k: 'yt-c2', pg: 'c-ccc', q: 'A frase em que a conjunção “e” pode ser trocada por “mas” é:',
      alt: ['ela abriu a porta e entrou;', 'correu muito e perdeu o ônibus;', 'comprou pão e leite;', 'chegou cedo e fez o café;', 'canta e dança bem.'], gab: 1, com: 'Quem corre espera alcançar o ônibus: há <b>oposição</b>.', ex: ['As ações se somam, em sequência.', '', 'Há apenas soma de dois itens.', 'As ações se somam, em sequência.', 'Há soma de duas habilidades.'] },
    { id: 'yt-fgv09', b: 'FGV', tipo: 'ME', s: 'sbs', d: 2, k: 'yt-c3', pg: 'cc-cc', q: 'A oração introduzida por “que” é substantiva em:',
      alt: ['o filme que vimos era longo;', 'choveu tanto que a rua alagou;', 'percebi que a luz estava acesa;', 'a camisa que comprei encolheu;', 'falou tão baixo que ninguém ouviu.'], gab: 2, com: 'Percebi <b>isso</b>: a troca funciona.', ex: ['A oração se refere a “filme”: é adjetiva.', 'A oração indica consequência: é adverbial.', '', 'A oração se refere a “camisa”: é adjetiva.', 'A oração indica consequência: é adverbial.'] },
    { id: 'yt-fgv10', b: 'FGV', tipo: 'ME', s: 'sbs', d: 2, k: 'yt-c4', pg: 'iii-i', q: 'A oração introduzida por “que” exerce a função de sujeito em:',
      alt: ['o guia avisou que a trilha fechou;', 'nós sabemos que o prazo acabou;', 'ela prometeu que voltaria;', 'é importante que todos participem;', 'o médico disse que não há risco.'], gab: 3, com: '<b>Isso</b> é importante: a oração é o sujeito de “é”.', ex: ['É objeto direto de “avisou”.', 'É objeto direto de “sabemos”.', 'É objeto direto de “prometeu”.', '', 'É objeto direto de “disse”.'] },
    { id: 'yt-fgv11', b: 'FGV', tipo: 'ME', s: 'sbs', d: 2, k: 'yt-c6', pg: 'cccc-', q: 'A palavra “se” é conjunção integrante em:',
      alt: ['se fizer frio, leve o casaco;', 'ela se machucou na escada;', 'se você quiser, eu ajudo;', 'alugam-se bicicletas;', 'não sei se a loja abre hoje.'], gab: 4, com: 'Não sei <b>isso</b>: o “se” abre uma oração substantiva.', ex: ['Indica condição.', 'É pronome reflexivo.', 'Indica condição.', 'Forma a voz passiva.', ''] },
    { id: 'yt-fgv12', b: 'FGV', tipo: 'ME', s: 'adj', d: 3, k: 'yt-c8', pg: '-iiii', q: 'O pronome “que” exerce a função de objeto direto na oração em que está em:',
      alt: ['o bolo que você fez acabou;', 'a loja que fechou vendia roupas;', 'o menino que caiu já se levantou;', 'o cachorro que latia fugiu;', 'a árvore que caiu era antiga.'], gab: 0, com: 'Você fez <b>o bolo</b>: o “que” está no lugar do objeto.', ex: ['', 'A loja fechou: o “que” é sujeito.', 'O menino caiu: o “que” é sujeito.', 'O cachorro latia: o “que” é sujeito.', 'A árvore caiu: o “que” é sujeito.'] },
    { id: 'yt-fgv13', b: 'FGV', tipo: 'ME', s: 'adv', d: 2, k: 'yt-c10', pg: '-cccc', q: '“Embora estivesse cansado, terminou o trabalho.” A primeira oração apresenta:',
      alt: ['um obstáculo que não impediu o término do trabalho;', 'o motivo de ter terminado o trabalho;', 'a condição para terminar o trabalho;', 'o resultado do trabalho;', 'a finalidade do trabalho.'], gab: 0, com: 'É a ideia de <b>concessão</b>: havia uma dificuldade, mas o fato ocorreu.', ex: ['', 'O cansaço não foi o motivo de terminar.', 'A condição usaria “se” ou “caso”.', 'O cansaço não é apresentado como resultado.', 'A finalidade usaria “para que”.'] },
    { id: 'yt-fcc09', b: 'FCC', tipo: 'ME', s: 'coo', d: 2, k: 'yt-c2', pg: 'cccc-', q: 'A conjunção “e” tem valor adversativo em',
      alt: ['Lavou a louça e varreu a sala.', 'Pegou a chave e saiu.', 'Leu a carta e respondeu.', 'O gato e o cão dormem.', 'Plantou e não colheu.'], gab: 4, com: 'Quem planta espera colher: o “e” vale por <b>mas</b>.', ex: ['Há soma de ações.', 'Há sequência de ações.', 'Há sequência de ações.', 'Há soma de seres.', ''] },
    { id: 'yt-fcc10', b: 'FCC', tipo: 'ME', s: 'sbs', d: 3, k: 'yt-c5', pg: 'i-iii', q: 'A oração que completa o sentido de um verbo, com preposição, está em',
      alt: ['Tenho medo de que ele caia.', 'Lembrei-me de que era feriado.', 'Havia a esperança de que chovesse.', 'Estou certo de que vencerá.', 'Tive a impressão de que me seguiam.'], gab: 1, com: 'Lembrar-se <b>de</b> algo: a oração é <b>objetiva indireta</b>.', ex: ['Completa o nome “medo”.', '', 'Completa o nome “esperança”.', 'Completa o nome “certo”.', 'Completa o nome “impressão”.'] },
    { id: 'yt-fcc11', b: 'FCC', tipo: 'ME', s: 'sbs', d: 2, k: 'yt-c6', pg: 'ccc-c', q: 'A palavra “que” é conjunção integrante em',
      alt: ['A casa que alugamos tem varanda.', 'O livro que perdi era raro.', 'O carro que passou era azul.', 'Notei que a porta rangia.', 'As flores que colhi murcharam.'], gab: 3, com: 'Notei <b>isso</b>: o “que” abre uma oração substantiva.', ex: ['É pronome relativo: retoma “casa”.', 'É pronome relativo: retoma “livro”.', 'É pronome relativo: retoma “carro”.', '', 'É pronome relativo: retoma “flores”.'] },
    { id: 'yt-fcc12', b: 'FCC', tipo: 'ME', s: 'red', d: 2, k: 'yt-c11', pg: 'cc-cc', q: 'Há oração reduzida de gerúndio em',
      alt: ['Quando cheguei, ele saiu.', 'Para vencer, treine mais.', 'Entrando na sala, acendeu a luz.', 'Feito o acordo, todos assinaram.', 'Embora chova, iremos.'], gab: 2, com: '“Entrando” é <b>gerúndio</b> e não há conjunção.', ex: ['A oração tem conjunção: é desenvolvida.', 'É reduzida de infinitivo.', '', 'É reduzida de particípio.', 'A oração tem conjunção: é desenvolvida.'] },
    { id: 'yt-fcc13', b: 'FCC', tipo: 'ME', s: 'red', d: 2, k: 'yt-c13', pg: 'ccc-c', q: 'A expressão “desde que” indica tempo em',
      alt: ['Empresto o carro, desde que você o devolva hoje.', 'Pode entrar, desde que tire os sapatos.', 'Aceito a vaga, desde que haja transporte.', 'Ele não telefona desde que se mudou.', 'Vou à festa, desde que você vá.'], gab: 3, com: 'A oração marca <b>o momento</b> a partir do qual ele não telefona.', ex: ['Indica condição.', 'Indica condição.', 'Indica condição.', '', 'Indica condição.'] }
  ]
});
