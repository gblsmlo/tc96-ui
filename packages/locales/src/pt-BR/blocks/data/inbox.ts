import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const inbox1Texts = {
  labels: {
    columns: {
      read: 'Leitura',
      entry: 'Entrada',
      area: 'Área',
      origin: vocabulary.property.source,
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
      deadlines: vocabulary.property.calendar,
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
    title: 'Caixa de entrada',
    toolbar: 'Controles da Inbox',
    viewCount: {
      one: '{label}, {count} não lida',
      other: '{label}, {count} não lidas',
    },
    viewList: 'Categorias',
  },
} satisfies TextTree
