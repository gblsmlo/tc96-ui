export const legalTerms = {
  amount: 'Valor',
  client: 'Cliente',
  contract: 'Contrato',
  dueDate: 'Prazo',
  lawsuit: 'Processo',
  matter: 'Caso',
  noLawsuit: 'Sem processo',
  owner: 'Responsável',
  phase: 'Fase',
  situation: 'Situação',
  status: 'Status',
  tags: 'Tags',
  type: 'Tipo',
  unassigned: 'Sem responsável',
} as const

export const legalStatusLabels = {
  clients: {
    active: 'Ativo',
    defaulting: 'Inadimplente',
    inactive: 'Inativo',
    prospect: 'Prospecto',
  },
  contracts: {
    draft: 'Rascunho',
    expired: 'Expirado',
    review: 'Em revisão',
    signed: 'Assinado',
  },
  deadlines: {
    cancelled: 'Cancelado',
    done: 'Concluído',
    drafting: 'Em elaboração',
    filed: 'Protocolado',
    missed: 'Perdido',
    no_action: 'Sem providência',
    open: 'Em aberto',
    proposed: 'Proposto',
  },
  fees: { active: 'Ativo', closed: 'Encerrado' },
  monitoring: { active: 'Ativo', failed: 'Falhou', off: 'Desligado' },
} as const

export const legalTexts = {
  archived: 'Arquivado',
  copyNumber: 'Copiar número',
  groupBy: 'Agrupar',
  noGrouping: 'Nenhum',
  noValue: '—',
  organizeBy: 'Exibição',
  savedViews: {
    create: 'Salvar visão atual…',
    savedViews: 'Minhas visões',
    search: 'Buscar visualizações',
    searchPlaceholder: 'Buscar visualizações...',
    update: 'Atualizar “{label}”',
  },
  showAllColumns: 'Mostrar todas as colunas',
  sortBy: 'Ordenar',
  unassigned: legalTerms.unassigned,
  viewList: 'Visões',
  visibleColumns: 'Colunas exibidas',
} as const

export const legalSortLabels = { recent: 'Mais recentes' } as const
