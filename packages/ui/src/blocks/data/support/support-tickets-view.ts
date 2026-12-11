import {
  collectionViewType,
  defineCollectionView,
} from '@tc96/ui/patterns/collection-view/core'
import {
  supportTicketsQueues,
  supportTicketsSorts,
  supportTicketsStatuses,
} from './options'
import type { SupportTicket } from './types'

const columnLabels = {
  ticket: 'Chamado',
  requester: 'Solicitante',
  queue: 'Fila',
  priority: 'Prioridade',
  sla: 'SLA',
  status: 'Status',
} as const

const empty = 'Nenhum chamado para exibir.'

export const supportTicketsView = defineCollectionView({
  key: 'support-tickets',
  record: {
    type: collectionViewType<SupportTicket>(),
    key: 'id',
    label: 'code',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'ticket', size: 380, loading: 'title' },
    { id: 'requester', size: 210, hideable: true, loading: 'avatar' },
    { id: 'queue', size: 170, hideable: true, loading: 'badge' },
    { id: 'priority', size: 130, hideable: true, loading: 'badge' },
    { id: 'sla', size: 200, hideable: true, loading: 'title' },
    { id: 'status', size: 140, hideable: true, loading: 'badge' },
  ],
  views: { saved: true },
  sorts: supportTicketsSorts,
  filters: {
    queue: { options: supportTicketsQueues, icon: 'queue' },
    status: { options: supportTicketsStatuses, icon: 'status' },
  },
  actions: {
    assignOwner: { on: 'selection', choices: 'owners', icon: 'assignOwner' },
    status: {
      on: 'selection',
      choices: supportTicketsStatuses,
      icon: 'updateStatus',
    },
  },
  events: {
    export: collectionViewType<null>(),
    pageSize: collectionViewType<number>(),
    search: collectionViewType<string>(),
  },
  create: {},
  selection: true,
  savePreference: true,
  density: true,
  labels: {
    columns: columnLabels,
    sorts: columnLabels,
    filters: { queue: 'Fila', status: 'Status' },
    options: {
      queue: {
        authentication: 'Autenticação',
        billing: 'Faturamento',
        integrations: 'Integrações',
        platform: 'Plataforma',
      },
      status: { open: 'Aberto', pending: 'Pendente', resolved: 'Resolvido' },
    },
    anyValue: { queue: 'Todas as filas', status: 'Todos os status' },
    actions: {
      assignOwner: 'Atribuir responsável',
      status: 'Atualizar status',
    },
  },
  texts: {
    create: 'Novo chamado',
    densities: {
      comfortable: 'Confortável',
      compact: 'Compacta',
      medium: 'Padrão',
    },
    density: 'Altura das linhas',
    empty,
    emptyFiltered: empty,
    errorDescription: 'Verifique sua conexão e tente novamente.',
    errorTitle: 'Não foi possível carregar os chamados',
    export: 'Exportar CSV',
    loading: 'Carregando chamados',
    pagination: 'Paginação da tabela',
    retry: 'Tentar novamente',
    rowsPerPage: 'Linhas por página',
    savePreference: 'Salvar visão',
    savedViews: {
      create: 'Criar nova view',
      empty: 'Nenhuma view encontrada',
      savedViews: 'Views',
      search: 'Buscar views',
      searchPlaceholder: 'Buscar views...',
    },
    search: 'Buscar chamados',
    selectAll: 'Selecionar todos os chamados da página',
    selectedCount: {
      one: '{count} chamado selecionado',
      other: '{count} chamados selecionados',
    },
    selectionActions: 'Ações dos chamados selecionados',
    title: 'Fila de suporte',
    toolbar: 'Controles da fila de suporte',
    viewList: 'Selecionar view',
  },
})
