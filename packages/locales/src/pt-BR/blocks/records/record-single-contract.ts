import type { RecordSingleContract1Labels } from '@tc96/blocks/records/record-single'
import { recordSingleLabels } from './shared/record-single'
import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordSingleContract1Texts = {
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
    costs: {
      actions: {
        open: {
          label: 'Abrir',
        },
        status: {
          label: vocabulary.property.status,
          options: {
            open: {
              label: vocabulary.state.open,
            },
            settled: {
              label: vocabulary.state.paid,
            },
          },
        },
        contact: {
          label: 'Cobrar',
        },
        receipt: {
          label: 'Enviar recibo',
        },
      },
      add: {
        items: {
          expense: {
            label: 'Despesa',
          },
          reimbursement: {
            label: 'Reembolso de despesa',
          },
        },
      },
      labels: {
        add: 'Novo custo',
        empty: 'Nenhum custo ainda',
        loading: 'Carregando custos',
      },
      sections: {
        expenses: {
          label: 'Despesas',
        },
        reimbursements: {
          label: 'Reembolsos',
        },
      },
      title: 'Custos',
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
    installments: {
      actions: {
        settle: {
          label: 'Registrar pagamento',
        },
        contact: {
          label: 'Cobrar',
        },
        issueCharge: {
          label: 'Emitir cobrança',
        },
        reissueCharge: {
          label: 'Reemitir cobrança',
        },
        receipt: {
          label: 'Enviar recibo',
        },
        reverse: {
          label: 'Estornar pagamento',
        },
      },
      labels: {
        empty: 'Nenhuma parcela',
        loading: 'Carregando parcelas',
      },
      title: 'Parcelas',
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
      status: {
        label: vocabulary.property.status,
        options: {
          active: {
            label: vocabulary.state.active,
          },
          closed: {
            label: 'Encerrados',
          },
        },
      },
      billingModel: {
        label: 'Modelo',
        options: {
          fixed: {
            label: 'Valor fixo',
          },
          hourly: {
            label: 'Por hora',
          },
          subscription: {
            label: 'Mensalidade',
          },
          contingency: {
            label: 'Êxito',
          },
          other: {
            label: 'Outra',
          },
        },
        placeholder: 'Sem modelo',
      },
      amount: {
        label: vocabulary.property.amount,
        placeholder: 'Sem valor',
      },
      successFee: {
        label: 'Êxito',
        placeholder: 'Sem percentual',
      },
      signedOn: {
        label: 'Assinado em',
        placeholder: 'Sem assinatura',
      },
      owner: {
        label: vocabulary.property.owner,
        placeholder: 'Sem responsável',
      },
      area: {
        label: 'Área do Direito',
        placeholder: 'Sem área',
      },
    },
  },
} satisfies TextTree

export const recordSingleContract1Labels: RecordSingleContract1Labels = {
  ...recordSingleLabels,
  moreActions: 'Mais ações',
  title: 'Título',
}
