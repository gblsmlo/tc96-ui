import type { RecordSingleLabels } from '@tc96/blocks/records/shared/record-single/types'
import { recordSingleLabels } from './shared/record-single'
import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordSingleTask1Texts = {
  activity: {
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
        label: 'Respondido',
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
  },
  groups: {
    documents: {
      labels: {
        add: 'Novo documento',
        empty: 'Nenhum documento ainda',
        loading: 'Carregando documentos',
      },
      title: 'Documentos',
    },
    record: {
      fields: {
        id: {
          label: vocabulary.property.id,
        },
        createdAt: {
          label: vocabulary.property.createdAt,
        },
        updatedAt: {
          label: vocabulary.property.updatedAt,
        },
        createdBy: {
          label: 'Criado por',
        },
      },
      labels: {
        loading: 'Carregando registro',
      },
      title: 'Registro',
    },
  },
  properties: {
    properties: {
      status: {
        label: vocabulary.property.status,
        options: {
          todo: {
            label: vocabulary.status.todo,
          },
          'in-progress': {
            label: vocabulary.status['in-progress'],
          },
          'in-review': {
            label: vocabulary.status['in-review'],
          },
          done: {
            label: vocabulary.status.done,
          },
          canceled: {
            label: vocabulary.status.canceled,
          },
        },
      },
      priority: {
        label: vocabulary.property.priority,
        options: {
          urgent: {
            label: vocabulary.priority.urgent,
          },
          high: {
            label: vocabulary.priority.high,
          },
          medium: {
            label: vocabulary.priority.medium,
          },
          low: {
            label: vocabulary.priority.low,
          },
        },
      },
      owner: {
        label: vocabulary.property.owner,
      },
      dueDate: {
        label: vocabulary.property.dueDate,
      },
    },
  },
} satisfies TextTree

export const recordSingleTask1Labels: RecordSingleLabels = recordSingleLabels
