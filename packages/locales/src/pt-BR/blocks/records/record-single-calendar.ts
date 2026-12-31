import type { RecordSingleCalendar1Labels } from '@tc96/blocks/records/record-single'
import { recordSingleLabels } from './shared/record-single'
import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordSingleCalendar1Texts = {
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
      schedule: {
        label: vocabulary.property.schedule,
      },
      endsOn: {
        label: vocabulary.property.end,
      },
      canceledOn: {
        label: 'Cancelado em',
      },
      modality: {
        label: 'Modalidade',
        options: {
          'in-person': {
            label: 'Presencial',
          },
          video: {
            label: 'Videochamada',
          },
          phone: {
            label: vocabulary.property.phone,
          },
        },
        placeholder: 'Sem modalidade',
      },
      location: {
        label: vocabulary.property.location,
        placeholder: 'Sem local',
      },
      meetingUrl: {
        label: 'Link da reunião',
        placeholder: 'Sem link',
      },
      phone: {
        label: vocabulary.property.phone,
        placeholder: 'Sem telefone',
      },
      attendees: {
        label: 'Participantes',
        placeholder: 'Sem participantes',
      },
      owner: {
        label: vocabulary.property.owner,
      },
      calendar: {
        label: vocabulary.property.calendar,
        options: {
          personal: {
            label: 'Pessoal',
          },
          sales: {
            label: 'Comercial',
          },
          appointments: {
            label: 'Atendimentos',
          },
        },
      },
      availability: {
        label: vocabulary.property.availability,
        options: {
          busy: {
            label: 'Ocupado',
          },
          free: {
            label: 'Livre',
          },
        },
      },
      tags: {
        label: vocabulary.property.tags,
        placeholder: 'Sem tags',
      },
    },
  },
} satisfies TextTree

export const recordSingleCalendar1Labels: RecordSingleCalendar1Labels = {
  ...recordSingleLabels,
  description: 'Descrição',
  descriptionPlaceholder: 'Adicione uma descrição',
  moreActions: 'Mais ações',
  title: 'Título',
}
