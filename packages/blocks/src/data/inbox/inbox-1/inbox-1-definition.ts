import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import {
  inboxCategories,
  inboxKindsByCategory,
  inboxReadFilters,
  inboxReceivedFilters,
  inboxSorts,
} from './inbox-options'
import type { InboxEntry } from './types'

export const inbox1Definition = defineCollection({
  key: 'inbox',
  record: {
    type: collectionType<InboxEntry>(),
    key: 'id',
    label: 'title',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  views: { all: true, items: inboxCategories },
  columns: [
    { id: 'read', size: 44, headerHidden: true, loading: 'none' },
    { id: 'entry', size: 420, loading: 'title' },
    { id: 'area', size: 160, grow: true, loading: 'avatar' },
    { id: 'origin', size: 140, grow: true, loading: 'text' },
    { id: 'reason', size: 220, grow: true, loading: 'text' },
    { id: 'due', size: 180, grow: true, loading: 'text' },
    { id: 'received', size: 120, grow: true, loading: 'text' },
  ],
  sorts: inboxSorts,
  filters: {
    read: { options: inboxReadFilters },
    kind: { options: { by: 'view', map: inboxKindsByCategory } },
    received: { options: inboxReceivedFilters },
  },
  actions: {
    open: { on: 'selection', max: 1, when: { openable: true } },
    markRead: { on: 'selection', when: { read: false } },
  },
  edits: ['read'],
  pagination: true,
  pageSizes: [6, 12, 24],
  selection: true,
  defaults: {
    pageSize: 6,
    sort: { id: 'newest', direction: 'desc' },
  },
  labels: {
    columns: {
      read: 'Leitura',
      entry: 'Entrada',
      area: 'Área',
      origin: 'Origem',
      reason: 'Motivo',
      due: 'Vencimento',
      received: 'Recebida',
    },
    sorts: {
      newest: 'Mais recentes',
      oldest: 'Mais antigas',
      unread: 'Não lidas primeiro',
    },
    filters: {
      read: 'Leitura',
      kind: 'Motivo',
      received: 'Recebida',
    },
    options: {
      read: {
        unread: 'Não lidas',
        read: 'Lidas',
      },
      kind: {
        'deadline-at-risk': 'Prazo em risco',
        'deadline-fatal': 'Data fatal do prazo',
        'deadline-internal': 'Data interna do prazo',
        'deadline-stalled': 'Prazo parado',
        'failure-opened': 'Aviso do monitoramento',
        movement: 'Nova movimentação',
        publication: 'Nova publicação',
        'task-assigned': 'Tarefa atribuída a você',
        'task-due': 'Tarefa vencendo',
      },
      received: {
        today: 'Hoje',
        last7: 'Últimos 7 dias',
        last30: 'Últimos 30 dias',
      },
    },
    anyValue: {
      read: 'Todas',
      kind: 'Todos',
      received: 'Qualquer data',
    },
    actions: {
      open: 'Abrir',
      markRead: 'Marcar como lida',
    },
    views: {
      all: 'Todos',
      tasks: 'Tarefas',
      deadlines: 'Agenda',
      court: 'Jurídico',
      monitoring: 'Monitoramento',
    },
  },
  texts: {
    empty: 'Nenhuma entrada na sua Inbox.',
    emptyFiltered: 'Nenhuma entrada no filtro escolhido.',
    errorTitle: 'Não foi possível carregar a Inbox',
    loading: 'Carregando entradas',
    markError: 'Não foi possível marcar a entrada. Tente de novo.',
    markRead: 'Marcar {title} como lida',
    markUnread: 'Marcar {title} como não lida',
    noDue: 'Sem vencimento',
    noDueMark: '—',
    openRecord: 'Abrir {label}',
    origins: {
      deadline: 'Prazo',
      monitoring: 'Monitoramento',
      movement: 'Movimentação',
      publication: 'Publicação',
      task: 'Tarefa',
    },
    pagination: 'Paginação da Inbox',
    selectAll: 'Selecionar todas as entradas',
    selectRecord: 'Selecionar {label}',
    selectedCount: {
      one: '{count} selecionada',
      other: '{count} selecionadas',
    },
    selectionActions: 'Ações das entradas selecionadas',
    title: 'Inbox',
    toolbar: 'Controles da Inbox',
    viewCount: {
      one: '{label}, {count} não lida',
      other: '{label}, {count} não lidas',
    },
    viewList: 'Categorias',
  },
})
