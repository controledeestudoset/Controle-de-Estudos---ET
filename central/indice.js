/* Índice da Central de Estudos: só o que está listado aqui aparece no site.
   Matéria: id curto e FIXO · niv = versão do nivelamento (arquivo central/niv-<id>.js).
   Assunto: g = grupo; sem "v" = ainda em preparo (aparece na lista, mas não abre). Para liberar um assunto: crie central/<id>.js e acrescente v, nq e bancas.
   Ao editar um conteúdo, aumente o "v" dele (evita versão antiga no navegador). Os ids nunca mudam: o progresso depende deles. */
const CENTRAL_INDICE = [
  { id: 'const', nome: 'Direito Constitucional', ico: '⚖️', niv: 1, topicos: [
    { g: 'Base', id: 'const-teoria', titulo: 'Teoria da Constituição', sub: 'Classificações, eficácia das normas e poder constituinte' },
    { g: 'Base', id: 'const-principios', titulo: 'Princípios fundamentais', sub: 'Fundamentos, objetivos e relações internacionais (arts. 1º a 4º)' },
    { g: 'Direitos e garantias', id: 'const-individuais', titulo: 'Direitos e deveres individuais e coletivos', sub: 'Igualdade, liberdades, domicílio, associação e processo (art. 5º)' },
    { g: 'Direitos e garantias', id: 'const-remedios', titulo: 'Remédios Constitucionais', sub: 'HC, HD, MS, MI e ação popular (art. 5º)', v: 10, nq: 24, bancas: ['Cebraspe', 'FGV', 'FCC'] },
    { g: 'Direitos e garantias', id: 'const-sociais', titulo: 'Direitos sociais', sub: 'Trabalhadores, sindicatos e greve (arts. 6º a 11)' },
    { g: 'Direitos e garantias', id: 'const-nacionalidade', titulo: 'Nacionalidade', sub: 'Natos, naturalizados, cargos privativos e perda (arts. 12 e 13)' },
    { g: 'Direitos e garantias', id: 'const-politicos', titulo: 'Direitos políticos e partidos', sub: 'Voto, elegibilidade, inelegibilidades e partidos (arts. 14 a 17)' },
    { g: 'Estado e administração', id: 'const-estado', titulo: 'Organização do Estado', sub: 'Entes federados, competências e intervenção (arts. 18 a 36)' },
    { g: 'Estado e administração', id: 'const-adm', titulo: 'Administração pública e servidores', sub: 'Princípios, concurso, acumulação e estabilidade (arts. 37 a 41)' },
    { g: 'Poderes', id: 'const-legislativo', titulo: 'Poder Legislativo', sub: 'Congresso, parlamentares e processo legislativo (arts. 44 a 69)' },
    { g: 'Poderes', id: 'const-fiscalizacao', titulo: 'Fiscalização e tribunais de contas', sub: 'Controle externo, controle interno e TCU (arts. 70 a 75)' },
    { g: 'Poderes', id: 'const-executivo', titulo: 'Poder Executivo', sub: 'Presidente, atribuições e responsabilidade (arts. 76 a 91)' },
    { g: 'Poderes', id: 'const-judiciario', titulo: 'Poder Judiciário', sub: 'Garantias, STF, STJ, CNJ e precatórios (arts. 92 a 126)' },
    { g: 'Poderes', id: 'const-funcoes', titulo: 'Funções essenciais à Justiça', sub: 'Ministério Público, advocacia e Defensoria (arts. 127 a 135)' },
    { g: 'Controle, defesa e ordem', id: 'const-controle', titulo: 'Controle de constitucionalidade', sub: 'Difuso, concentrado, ADI, ADC e ADPF' },
    { g: 'Controle, defesa e ordem', id: 'const-defesa', titulo: 'Defesa do Estado', sub: 'Estado de defesa, estado de sítio e segurança pública (arts. 136 a 144)' },
    { g: 'Controle, defesa e ordem', id: 'const-ordem', titulo: 'Ordem econômica e social', sub: 'Atividade econômica, seguridade e educação (arts. 170 a 232)' }
  ] }
];
/* matérias que ainda vão entrar: aparecem só como aviso no fim da Central */
const CENTRAL_PROXIMAS = ['Direito Administrativo', 'Direito Tributário', 'Direito Civil', 'Direito Empresarial', 'Direito Penal', 'Direito Financeiro e AFO', 'Contabilidade Geral', 'Contabilidade de Custos', 'Contabilidade Pública', 'Auditoria', 'Economia e Finanças', 'Estatística', 'Matemática Financeira', 'Raciocínio Lógico', 'Língua Portuguesa', 'Tecnologia da Informação', 'Administração Pública'];
