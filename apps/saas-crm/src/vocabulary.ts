/** The words of this product, over the texts that come with the blocks. */

export const contactsVocabulary = {
  labels: { columns: { name: 'Contato' } },
  texts: {
    create: 'Novo contato',
    empty: 'Nenhum contato cadastrado.',
    emptyFiltered: 'Nenhum contato com esses filtros.',
    errorTitle: 'Não foi possível listar os contatos',
    loading: 'Carregando contatos',
    pagination: 'Paginação de contatos',
    search: 'Buscar contatos',
    selectAll: 'Selecionar todos os contatos',
    selectionActions: 'Ações dos contatos selecionados',
    title: 'Contatos',
    toolbar: 'Controles de contatos',
  },
} as const

export const dealsVocabulary = {
  labels: {
    columns: { title: 'Negócio' },
    views: { all: 'Todos os negócios' },
  },
  texts: {
    boardHasMore:
      'Algumas etapas mostram só os primeiros negócios. Filtre ou use a tabela para ver o resto.',
    create: 'Novo negócio',
    createInStage: 'Novo negócio em {stage}',
    empty: 'Nenhum negócio ainda.',
    emptyColumn: 'Nenhum negócio nesta etapa.',
    emptyFiltered: 'Nenhum negócio com esses filtros.',
    errorTitle: 'Não foi possível listar os negócios',
    loading: 'Carregando negócios',
    pagination: 'Paginação de negócios',
    selectAll: 'Selecionar todos os negócios',
    selectedCount: {
      one: '{count} negócio selecionado',
      other: '{count} negócios selecionados',
    },
    selectionActions: 'Ações dos negócios selecionados',
    title: 'Negócios',
    toolbar: 'Controles de negócios',
    viewCount: {
      one: '{label}, {count} negócio',
      other: '{label}, {count} negócios',
    },
  },
} as const

export const dealDialogVocabulary = {
  submit: 'Criar negócio',
  titleAncestor: 'Negócios',
  titlePlaceholder: 'Título do negócio',
  titleText: 'Novo negócio',
} as const
