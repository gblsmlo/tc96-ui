import type { RecordSingleLegal2Labels } from '@tc96/blocks/records/record-single'
import type { RecordSingleLegal1Labels } from '@tc96/blocks/records/record-single'
import { recordSingleLabels } from './shared/record-single'
import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordSingleLegal1Texts = {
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
      publications: {
        label: 'DJEN',
      },
    },
    connectorStates: {
      undecided: {
        label: 'Sem decisão',
      },
      decided: {
        label: 'Decidida',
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
        action: 'Andamentos e mudanças',
        comment: 'Comentários',
        connector: 'Publicações',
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
    lawsuit: {
      fields: {
        number: {
          label: 'Número',
          placeholder: 'Sem número',
        },
        justice: {
          label: 'Justiça',
          options: {
            state: {
              label: 'Estadual',
            },
            federal: {
              label: 'Federal',
            },
            labor: {
              label: 'Trabalhista',
            },
          },
          placeholder: 'Sem justiça',
        },
        court: {
          label: 'Tribunal',
          placeholder: 'Sem tribunal',
        },
        division: {
          label: 'Juízo',
          placeholder: 'Sem juízo',
        },
        venue: {
          label: 'Foro',
          placeholder: 'Sem foro',
        },
        actionClass: {
          label: 'Ação',
          placeholder: 'Sem ação',
        },
        subject: {
          label: 'Objeto',
          placeholder: 'Sem objeto',
        },
        instance: {
          label: 'Instância',
          options: {
            first: {
              label: '1º grau',
            },
            second: {
              label: '2º grau',
            },
            higher: {
              label: 'Tribunal superior',
            },
          },
          placeholder: 'Sem instância',
        },
        claimAmount: {
          label: vocabulary.property.amount,
          placeholder: 'Sem valor',
        },
      },
      labels: {
        loading: 'Carregando informações do processo',
      },
      title: 'Informações do processo',
    },
    money: {
      fields: {
        received: {
          label: 'Recebido',
        },
        open: {
          label: vocabulary.state.open,
        },
        overdue: {
          label: vocabulary.state.overdue,
        },
        successFee: {
          label: 'Êxito previsto',
        },
        expenses: {
          label: 'Despesas',
        },
        refundable: {
          label: 'A reembolsar',
        },
      },
      labels: {
        empty: 'Nenhum valor ainda',
        loading: 'Carregando valores',
      },
      title: 'Dinheiro',
    },
    parties: {
      labels: {
        add: 'Nova parte ou recurso',
        empty: 'Nenhuma parte',
        loading: 'Carregando partes',
      },
      title: 'Partes e recursos',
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
      plaintiff: {
        label: 'Autor',
      },
      defendant: {
        label: 'Réu',
      },
      phase: {
        label: vocabulary.property.phase,
      },
      owner: {
        label: vocabulary.property.owner,
      },
      contract: {
        label: vocabulary.property.contract,
      },
      tags: {
        label: vocabulary.property.tags,
      },
    },
  },
} satisfies TextTree

export const recordSingleLegal2Texts = {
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
    associations: {
      add: {
        items: {
          case: {
            label: vocabulary.property.case,
          },
          contract: {
            label: vocabulary.property.contract,
          },
        },
      },
      labels: {
        add: 'Novo vínculo',
        empty: 'Nenhum vínculo ainda',
        loading: 'Carregando vínculos',
      },
      sections: {
        leads: {
          label: 'Lead',
        },
        cases: {
          label: vocabulary.property.case,
        },
        contracts: {
          label: vocabulary.property.contract,
        },
      },
      title: 'Vínculos',
    },
    documents: {
      labels: {
        add: 'Novo documento',
        empty: 'Nenhum documento ainda',
        loading: 'Carregando documentos',
      },
      title: 'Documentos',
    },
    fees: {
      labels: {
        add: 'Lançar honorários',
        empty: 'Nenhum honorário lançado',
        loading: 'Carregando honorários',
      },
      metrics: {
        received: {
          label: 'Recebido',
        },
        open: {
          label: vocabulary.state.open,
        },
        overdue: {
          label: vocabulary.state.overdue,
        },
        successFee: {
          label: 'Êxito previsto',
        },
      },
      title: 'Honorários',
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
      client: {
        label: vocabulary.property.client,
      },
      otherParty: {
        label: 'Outra parte',
        placeholder: 'Sem outra parte',
      },
      phase: {
        label: vocabulary.property.phase,
        placeholder: 'Sem fase',
      },
      owner: {
        label: vocabulary.property.owner,
        placeholder: 'Sem responsável',
      },
      area: {
        label: 'Área do Direito',
        placeholder: 'Sem área',
      },
      tags: {
        label: vocabulary.property.tags,
        placeholder: 'Sem tags',
      },
    },
  },
} satisfies TextTree

export const recordSingleLegal1Labels: RecordSingleLegal1Labels = {
  ...recordSingleLabels,
  cancelPublication: 'Cancelar',
  closePublication: 'Fechar',
  decisions: {
    deadline: 'Criar prazo',
    hearing: 'Marcar audiência',
    history: 'Só histórico',
    task: 'Criar tarefa',
  },
  publication: 'Publicação',
}

export const recordSingleLegal2Labels: RecordSingleLegal2Labels = {
  ...recordSingleLabels,
  moreActions: 'Mais ações',
  title: 'Título',
}
