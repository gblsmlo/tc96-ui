import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordGroupProperties1CalendarTexts = {
  fields: {
    kind: {
      label: vocabulary.property.type,
      options: {
        appointment: {
          label: 'Compromisso',
        },
        task: {
          label: 'Tarefa',
        },
        due: {
          label: vocabulary.property.dueDate,
        },
        deadline: {
          label: vocabulary.property.dueDate,
        },
      },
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
    },
    date: {
      label: vocabulary.property.schedule,
    },
    owner: {
      label: vocabulary.property.owner,
    },
    attendees: {
      label: 'Participantes',
    },
    location: {
      label: vocabulary.property.location,
    },
  },
  labels: {
    loading: 'Carregando propriedades',
  },
  title: 'Propriedades',
} satisfies TextTree

export const recordGroupProperties1ContactsTexts = {
  fields: {
    company: {
      label: vocabulary.property.company,
    },
    email: {
      label: vocabulary.property.email,
    },
    phone: {
      label: vocabulary.property.phone,
    },
    owner: {
      label: vocabulary.property.owner,
    },
    tags: {
      label: vocabulary.property.tags,
    },
    createdAt: {
      label: vocabulary.property.createdAt,
    },
  },
  labels: {
    loading: 'Carregando propriedades',
  },
  title: 'Propriedades',
} satisfies TextTree

export const recordGroupProperties1DocumentsTexts = {
  fields: {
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
  },
  labels: {
    loading: 'Carregando propriedades',
  },
  title: 'Propriedades',
} satisfies TextTree

export const recordGroupProperties1LeadsTexts = {
  fields: {
    status: {
      label: vocabulary.property.status,
      options: {
        open: {
          label: vocabulary.state.open,
        },
        won: {
          label: vocabulary.state.won,
        },
        lost: {
          label: vocabulary.state.lost,
        },
      },
    },
    stage: {
      label: vocabulary.property.stage,
    },
    amount: {
      label: vocabulary.property.amount,
    },
    origin: {
      label: vocabulary.property.source,
      options: {
        referral: {
          label: 'Indicação',
        },
        website: {
          label: 'Site',
        },
        'social-media': {
          label: 'Redes sociais',
        },
        'paid-ads': {
          label: 'Anúncios pagos',
        },
        event: {
          label: 'Evento',
        },
        'existing-client': {
          label: 'Cliente atual',
        },
        other: {
          label: 'Outra',
        },
      },
    },
    owner: {
      label: vocabulary.property.owner,
    },
    tags: {
      label: vocabulary.property.tags,
    },
    createdAt: {
      label: vocabulary.property.createdAt,
    },
  },
  labels: {
    loading: 'Carregando propriedades',
  },
  title: 'Propriedades',
} satisfies TextTree

export const recordGroupProperties1LegalTexts = {
  fields: {
    number: {
      label: 'Número',
      placeholder: 'Sem número',
    },
    phase: {
      label: vocabulary.property.phase,
      placeholder: 'Sem fase',
    },
    area: {
      label: 'Área',
      options: {
        civil: {
          label: 'Cível',
        },
        consumer: {
          label: 'Consumidor',
        },
        corporate: {
          label: 'Societário',
        },
        labor: {
          label: 'Trabalhista',
        },
        tax: {
          label: 'Tributário',
        },
      },
      placeholder: 'Sem área',
    },
    contract: {
      label: vocabulary.property.contract,
      placeholder: 'Sem contrato',
    },
    client: {
      label: vocabulary.property.client,
      placeholder: 'Sem cliente',
    },
    owner: {
      label: vocabulary.property.owner,
      placeholder: 'Sem responsável',
    },
    dueDate: {
      label: vocabulary.property.dueDate,
      placeholder: 'Sem vencimento',
    },
    tags: {
      label: vocabulary.property.tags,
      placeholder: 'Sem tags',
    },
  },
  labels: {
    loading: 'Carregando propriedades',
  },
  title: 'Propriedades',
} satisfies TextTree

export const recordGroupProperties1ProjectsTexts = {
  fields: {
    status: {
      label: vocabulary.property.status,
      options: {
        backlog: {
          label: vocabulary.status.backlog,
        },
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
    members: {
      label: 'Membros',
    },
    dueDate: {
      label: vocabulary.property.dueDate,
    },
    tags: {
      label: vocabulary.property.tags,
    },
  },
  labels: {
    loading: 'Carregando propriedades',
  },
  title: 'Propriedades',
} satisfies TextTree

export const recordGroupProperties1Texts = {
  fields: {
    status: {
      label: vocabulary.property.status,
      placeholder: 'Sem status',
      options: {
        todo: {
          label: vocabulary.status.todo,
        },
        'in-progress': {
          label: vocabulary.status['in-progress'],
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
      placeholder: vocabulary.priority.none,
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
    type: {
      label: vocabulary.property.type,
      placeholder: 'Sem tipo',
      options: {
        internal: {
          label: 'Atividade interna',
        },
        meeting: {
          label: 'Reunião',
        },
        call: {
          label: 'Ligação',
        },
      },
    },
    tags: {
      countLabel: {
        one: '{count} tag',
        other: '{count} tags',
      },
      label: vocabulary.property.tags,
      placeholder: 'Sem tags',
      options: {
        campaign: {
          label: 'Campanha',
        },
        proposal: {
          label: 'Proposta',
        },
        urgent: {
          label: vocabulary.priority.urgent,
        },
      },
    },
    owner: {
      label: vocabulary.property.owner,
      placeholder: 'Sem responsável',
    },
    visibility: {
      label: vocabulary.property.visibility,
      placeholder: 'Sem visibilidade',
      options: {
        public: {
          label: 'Público',
        },
        private: {
          label: 'Privado',
        },
        owner: {
          label: vocabulary.property.owner,
        },
        team: {
          label: vocabulary.property.team,
        },
        followers: {
          label: 'Seguidores',
        },
      },
    },
  },
  labels: {
    loading: 'Carregando propriedades',
  },
  title: 'Propriedades',
} satisfies TextTree
