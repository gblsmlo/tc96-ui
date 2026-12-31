import type { RecordGroupActivity1Labels } from '@tc96/blocks/records/record-group'
import { recordActivityLabels } from './shared/record-single'
import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordGroupActivity1Texts = {
  filters: {
    kind: {
      allLabel: 'Todos',
      label: vocabulary.property.type,
    },
    actor: {
      allLabel: 'Todos',
      label: 'Quem',
    },
  },
  groupBy: {
    label: 'Agrupar por',
    options: {
      none: {
        label: 'Nenhum',
      },
      day: {
        label: 'Dia',
      },
      actor: {
        label: 'Pessoa',
      },
      kind: {
        label: vocabulary.property.type,
      },
    },
  },
  sort: {
    label: 'Ordenar',
    options: {
      newest: {
        label: 'Mais recentes',
      },
      oldest: {
        label: 'Mais antigas',
      },
    },
  },
  connectors: {
    email: {
      label: vocabulary.property.email,
    },
  },
  connectorStates: {
    unanswered: {
      label: 'Sem resposta',
    },
    answered: {
      label: 'Resposta',
    },
  },
  labels: {
    clearFilters: 'Limpar filtros',
    commented: 'comentou',
    edited: 'editado',
    empty: 'Nenhuma atividade ainda',
    entryActions: 'Ações',
    filter: 'Filtrar, agrupar e ordenar',
    markEntryRead: 'Marcar como lida',
    markRead: 'Marcar todas como lidas',
    sending: 'Enviando…',
    title: 'Atividades',
    unreadCount: {
      one: '{count} nova',
      other: '{count} novas',
    },
    updates: '{count} atualizações de {actors}',
    filterSection: 'Filtrar',
    kind: {
      action: 'Mudanças',
      comment: 'Comentários',
      connector: 'E-mails',
    },
  },
} satisfies TextTree

export const recordGroupActivity1Labels: RecordGroupActivity1Labels = {
  ...recordActivityLabels,
  errorDescription: 'Tente de novo em instantes.',
  errorTitle: 'Não foi possível carregar a atividade',
  retry: 'Tentar de novo',
}
