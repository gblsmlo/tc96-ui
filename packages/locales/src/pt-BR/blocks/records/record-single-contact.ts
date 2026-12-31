import type { RecordSingleContact2Labels } from '@tc96/blocks/records/record-single-contact/record-single-contact-2/types'
import type { RecordSingleContact1Labels } from '@tc96/blocks/records/record-single'
import { recordSingleLabels } from './shared/record-single'
import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordSingleContact1Texts = {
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
    address: {
      fields: {
        postalCode: {
          label: 'CEP',
          placeholder: 'Sem CEP',
        },
        street: {
          label: 'Logradouro',
          placeholder: 'Sem logradouro',
        },
        number: {
          label: 'Número',
          placeholder: 'Sem número',
        },
        city: {
          label: 'Cidade',
          placeholder: 'Sem cidade',
        },
        state: {
          label: 'UF',
          placeholder: 'Sem UF',
        },
      },
      labels: {
        loading: 'Carregando endereço',
      },
      title: 'Endereço',
    },
    campaigns: {
      labels: {
        add: 'Adicionar a uma campanha',
        empty: 'Nenhuma campanha',
        loading: 'Carregando campanhas',
      },
      title: 'Campanhas',
    },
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
      phone: {
        label: vocabulary.property.phone,
      },
      email: {
        label: vocabulary.property.email,
      },
      company: {
        label: vocabulary.property.company,
        placeholder: 'Nenhuma empresa vinculada',
      },
      taxId: {
        label: 'CPF',
      },
      tags: {
        label: vocabulary.property.tags,
      },
    },
  },
} satisfies TextTree

export const recordSingleContact2Texts = {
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
    address: {
      fields: {
        postalCode: {
          label: 'CEP',
          placeholder: 'Sem CEP',
        },
        street: {
          label: 'Logradouro',
          placeholder: 'Sem logradouro',
        },
        number: {
          label: 'Número',
          placeholder: 'Sem número',
        },
        city: {
          label: 'Cidade',
          placeholder: 'Sem cidade',
        },
        state: {
          label: 'UF',
          placeholder: 'Sem UF',
        },
      },
      labels: {
        loading: 'Carregando endereço',
      },
      title: 'Endereço',
    },
    documents: {
      labels: {
        add: 'Novo documento',
        empty: 'Nenhum documento ainda',
        loading: 'Carregando documentos',
      },
      title: 'Documentos',
    },
    leads: {
      labels: {
        add: 'Novo lead',
        empty: 'Nenhum lead ainda',
        loading: 'Carregando leads',
      },
      title: 'Leads',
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
    associations: {
      add: {
        items: {
          contact: {
            label: 'Contato',
          },
          task: {
            label: 'Tarefa',
          },
          appointment: {
            label: 'Compromisso',
          },
        },
      },
      labels: {
        add: 'Novo vínculo',
        empty: 'Nenhum vínculo',
        loading: 'Carregando vínculos',
      },
      sections: {
        contacts: {
          label: 'Contatos',
        },
        tasks: {
          label: 'Tarefas',
        },
        appointments: {
          label: 'Compromissos',
        },
      },
      title: 'Vínculos',
    },
  },
  properties: {
    properties: {
      taxId: {
        label: 'CNPJ',
      },
      phone: {
        label: vocabulary.property.phone,
      },
      email: {
        label: vocabulary.property.email,
      },
      owner: {
        label: vocabulary.property.owner,
      },
      tags: {
        label: vocabulary.property.tags,
      },
    },
  },
} satisfies TextTree

export const recordSingleContact1Labels: RecordSingleContact1Labels = {
  ...recordSingleLabels,
  notesPlaceholder:
    "Escreva sobre esta pessoa, ou digite '/' para ver os blocos",
  openCompany: (name) => `Abrir ${name}`,
  title: 'Título',
}

export const recordSingleContact2Labels: RecordSingleContact2Labels = {
  ...recordSingleLabels,
  title: 'Título',
}
