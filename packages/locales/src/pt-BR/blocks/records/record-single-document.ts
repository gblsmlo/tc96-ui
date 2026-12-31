import type { RecordSingleDocument1Labels } from '@tc96/blocks/records/record-single'
import { recordSingleLabels } from './shared/record-single'
import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordSingleDocument1Texts = {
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
  properties: {
    properties: {
      owner: {
        label: 'Autor',
      },
      tags: {
        label: vocabulary.property.tags,
      },
      createdAt: {
        label: vocabulary.property.createdAt,
      },
      updatedAt: {
        label: vocabulary.property.updatedAt,
      },
      visibility: {
        label: vocabulary.property.visibility,
        options: {
          private: {
            label: 'Só quem escreveu',
          },
          shared: {
            label: 'Pessoas escolhidas',
          },
          workspace: {
            label: 'Todos',
          },
        },
      },
      pinned: {
        label: 'Fixada',
      },
    },
  },
} satisfies TextTree

export const recordSingleDocument1Labels: RecordSingleDocument1Labels = {
  ...recordSingleLabels,
  moreActions: 'Mais ações',
  title: 'Título',
}
