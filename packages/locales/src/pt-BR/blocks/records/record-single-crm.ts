import type { RecordSingleCrm1Labels } from '@tc96/blocks/records/record-single-crm/record-single-crm-1/types'
import type {
  RecordSingleCrm2Labels,
  RecordSingleCrm3Labels,
  RecordSingleCrm4Labels,
} from '@tc96/blocks/records/record-single'
import {
  recordSingleHeadingLabels,
  recordSingleLabels,
} from './shared/record-single'
import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordSingleCrm1Texts = {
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
    firstContact: {
      fields: {
        arrivedAt: {
          label: 'Chegada',
        },
        answeredAt: {
          label: 'Resposta',
          placeholder: 'Sem resposta',
        },
        wait: {
          label: 'Espera',
        },
      },
      labels: {
        loading: 'Carregando primeiro contato',
      },
      title: 'Primeiro contato',
    },
    origin: {
      fields: {
        campaign: {
          label: 'Campanha',
          placeholder: 'Sem campanha',
        },
        referredBy: {
          label: 'Indicado por',
          placeholder: 'Ninguém',
        },
      },
      labels: {
        loading: 'Carregando indicação e campanha',
      },
      title: 'Indicação e campanha',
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
      stage: {
        label: vocabulary.property.stage,
      },
      owner: {
        label: vocabulary.property.owner,
      },
      phone: {
        label: vocabulary.property.phone,
      },
      amount: {
        label: vocabulary.property.amount,
      },
      source: {
        label: vocabulary.property.source,
      },
      tags: {
        label: vocabulary.property.tags,
      },
    },
  },
} satisfies TextTree

export const recordSingleCrm2Texts = {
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
    opportunities: {
      labels: {
        add: 'Nova oportunidade',
        empty: 'Nenhuma oportunidade ainda',
        loading: 'Carregando oportunidades',
      },
      title: 'Oportunidades',
    },
    people: {
      labels: {
        add: 'Vincular pessoa',
        empty: 'Nenhuma pessoa vinculada',
        loading: 'Carregando pessoas',
      },
      title: 'Pessoas',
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
      website: {
        label: 'Site',
      },
      owner: {
        label: vocabulary.property.owner,
      },
      annualRevenue: {
        label: 'Receita anual',
      },
      linkedin: {
        label: 'LinkedIn',
      },
    },
  },
} satisfies TextTree

export const recordSingleCrm3Texts = {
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
    opportunities: {
      labels: {
        add: 'Nova oportunidade',
        empty: 'Nenhuma oportunidade ainda',
        loading: 'Carregando oportunidades',
      },
      title: 'Oportunidades',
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
      email: {
        label: vocabulary.property.email,
      },
      phone: {
        label: vocabulary.property.phone,
      },
      company: {
        label: vocabulary.property.company,
        placeholder: 'Nenhuma empresa vinculada',
      },
      jobTitle: {
        label: 'Cargo',
      },
      linkedin: {
        label: 'LinkedIn',
      },
    },
  },
} satisfies TextTree

export const recordSingleCrm4Texts = {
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
    company: {
      labels: {
        add: 'Escolher uma empresa',
        empty: 'Nenhuma empresa vinculada',
        loading: 'Carregando empresa',
      },
      title: vocabulary.property.company,
    },
    contact: {
      labels: {
        add: 'Escolher o contato principal',
        empty: 'Nenhum contato principal',
        loading: 'Carregando contato principal',
      },
      title: 'Contato principal',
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
      stage: {
        label: vocabulary.property.stage,
      },
      amount: {
        label: vocabulary.property.amount,
      },
      closeDate: {
        label: 'Fechamento',
      },
      owner: {
        label: vocabulary.property.owner,
      },
      lossReason: {
        label: 'Motivo da perda',
        placeholder: 'Escolher o motivo',
      },
    },
  },
} satisfies TextTree

export const recordSingleCrm1Labels: RecordSingleCrm1Labels = {
  ...recordSingleLabels,
  title: 'Título',
}

export const recordSingleCrm2Labels: RecordSingleCrm2Labels =
  recordSingleHeadingLabels

export const recordSingleCrm3Labels: RecordSingleCrm3Labels = {
  ...recordSingleHeadingLabels,
  newCompany: 'Nova empresa',
  openWebsite: (name) => `Abrir o site de ${name}`,
}

export const recordSingleCrm4Labels: RecordSingleCrm4Labels = {
  ...recordSingleHeadingLabels,
  noNextStep: 'Sem próximo passo: criar um',
}
