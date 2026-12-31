import type {
  RecordSingleFinance2Labels,
  RecordSingleFinance3Labels,
} from '@tc96/blocks/records/record-single'
import type { RecordSingleFinance1Labels } from '@tc96/blocks/records/record-single'
import { recordSingleHeadingLabels } from './shared/record-single'
import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordSingleFinance1Texts = {
  activity: {
    filters: {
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
  },
  groups: {
    case: {
      labels: {
        add: 'Escolher um caso ou processo',
        empty: 'Nenhum caso ou processo vinculado',
        loading: 'Carregando caso ou processo',
      },
      title: vocabulary.property.case,
    },
    charge: {
      fields: {
        status: {
          label: vocabulary.property.status,
        },
        lastContact: {
          label: 'Último contato',
        },
        failedOn: {
          label: 'Falhou em',
        },
        contract: {
          label: vocabulary.property.contract,
        },
      },
      labels: {
        loading: 'Carregando cobrança',
      },
      title: 'Cobrança e contrato',
    },
    client: {
      labels: {
        add: 'Escolher um cliente',
        empty: 'Nenhum cliente vinculado',
        loading: 'Carregando cliente',
      },
      title: vocabulary.property.client,
    },
    documents: {
      labels: {
        add: 'Novo documento',
        empty: 'Nenhum documento ainda',
        loading: 'Carregando documentos',
      },
      title: 'Documentos',
      actions: {
        download: {
          label: 'Baixar',
        },
        rename: {
          label: 'Renomear',
        },
        pin: {
          label: 'Fixar',
        },
        unpin: {
          label: 'Desafixar',
        },
        delete: {
          label: 'Excluir',
        },
      },
    },
    expected: {
      labels: {
        empty: 'Nenhum honorário esperado',
        loading: 'Carregando honorários esperados',
      },
      title: 'Honorários esperados',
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
      kind: {
        label: vocabulary.property.entryKind,
        options: {
          fee: {
            label: 'Receita',
          },
          other_income: {
            label: 'Receita',
          },
          expense_reimbursement: {
            label: 'Reembolso de despesa',
          },
          client_money_in: {
            label: 'Valor do cliente',
          },
          expense: {
            label: 'Despesa',
          },
          client_money_out: {
            label: 'Repasse ao cliente',
          },
          transfer: {
            label: 'Transferência',
          },
        },
      },
      status: {
        label: vocabulary.property.status,
        options: {
          open: {
            label: vocabulary.state.open,
          },
          overdue: {
            label: vocabulary.state.overdue,
          },
          settled: {
            label: vocabulary.state.paid,
          },
          renegotiated: {
            label: vocabulary.state.renegotiated,
          },
          canceled: {
            label: vocabulary.status.canceled,
          },
        },
      },
      amount: {
        label: vocabulary.property.amount,
      },
      discount: {
        label: 'Desconto',
        placeholder: 'Sem desconto',
      },
      discountReason: {
        label: 'Motivo do desconto',
      },
      paidAmount: {
        label: 'Valor pago',
      },
      paidDifference: {
        label: 'Diferença',
      },
      dueOn: {
        label: vocabulary.property.due,
      },
      account: {
        label: vocabulary.property.account,
        placeholder: 'Sem conta',
      },
      counterpartAccount: {
        label: 'Conta de contrapartida',
      },
      category: {
        label: vocabulary.property.category,
        placeholder: 'Sem categoria',
      },
      costCenter: {
        label: vocabulary.property.costCenter,
        placeholder: 'Sem centro de custo',
      },
      feeType: {
        label: vocabulary.property.feeType,
        options: {
          contractual: {
            label: 'Contratual',
          },
          success: {
            label: 'Êxito',
          },
          sucumbencia: {
            label: 'Sucumbência',
          },
        },
      },
      owner: {
        label: vocabulary.property.owner,
        placeholder: 'Sem responsável',
      },
    },
  },
} satisfies TextTree

export const recordSingleFinance2Texts = {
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
      provider: {
        label: 'Meio de pagamento',
      },
    },
    connectorStates: {
      failed: {
        label: vocabulary.state.failed,
      },
      confirmed: {
        label: 'Confirmado',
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
        connector: 'Eventos do pagamento',
      },
    },
  },
  groups: {
    client: {
      labels: {
        add: 'Escolher um cliente',
        empty: 'Nenhum cliente vinculado',
        loading: 'Carregando cliente',
      },
      title: vocabulary.property.client,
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
    refund: {
      fields: {
        amount: {
          label: vocabulary.property.amount,
        },
        refundedOn: {
          label: 'Estornado em',
        },
        reason: {
          label: 'Motivo',
        },
      },
      labels: {
        loading: 'Carregando reembolso',
      },
      title: 'Estorno',
    },
    transaction: {
      fields: {
        id: {
          label: vocabulary.property.id,
        },
        authorization: {
          label: 'Autorização',
        },
        card: {
          label: 'Cartão',
        },
        availableOn: {
          label: 'Disponível em',
        },
      },
      labels: {
        empty: 'Sem dados da transação',
        loading: 'Carregando transação',
      },
      title: 'Transação',
    },
  },
  properties: {
    properties: {
      status: {
        label: vocabulary.property.status,
        options: {
          settled: {
            label: vocabulary.state.paid,
          },
          pending: {
            label: vocabulary.state.pending,
          },
          refunded: {
            label: vocabulary.state.refunded,
          },
          failed: {
            label: vocabulary.state.failed,
          },
        },
      },
      amount: {
        label: vocabulary.property.amount,
      },
      paidAt: {
        label: vocabulary.property.schedule,
      },
      method: {
        label: vocabulary.property.method,
        options: {
          pix: {
            label: 'Pix',
          },
          boleto: {
            label: 'Boleto',
          },
          card: {
            label: 'Cartão',
          },
        },
      },
      account: {
        label: vocabulary.property.account,
        placeholder: 'Sem conta',
      },
    },
  },
} satisfies TextTree

export const recordSingleFinance3Texts = {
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
    cases: {
      labels: {
        add: 'Escolher um caso ou processo',
        empty: 'Nenhum caso ou processo vinculado',
        loading: 'Carregando caso ou processo',
      },
      title: vocabulary.property.case,
    },
    documents: {
      labels: {
        add: 'Novo documento',
        empty: 'Nenhum documento ainda',
        loading: 'Carregando documentos',
      },
      title: 'Documentos',
    },
    movements: {
      add: {
        items: {
          received: {
            label: 'Valor recebido',
          },
          transfer: {
            label: 'Repasse ao cliente',
          },
        },
      },
      labels: {
        add: 'Nova movimentação',
        empty: 'Nenhuma movimentação ainda',
        loading: 'Carregando movimentações',
      },
      title: 'Movimentações',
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
      beneficiary: {
        label: 'Beneficiário',
        placeholder: 'Sem beneficiário',
      },
      pixKey: {
        label: 'Chave Pix',
        placeholder: 'Sem chave Pix',
      },
      bank: {
        label: 'Banco',
        placeholder: 'Sem banco',
      },
      account: {
        label: vocabulary.property.account,
        placeholder: 'Sem conta',
      },
      owner: {
        label: vocabulary.property.owner,
        placeholder: 'Sem responsável',
      },
      tags: {
        label: vocabulary.property.tags,
      },
    },
  },
} satisfies TextTree

export const recordSingleFinance1Labels: RecordSingleFinance1Labels = {
  ...recordSingleHeadingLabels,
  title: 'Título',
}

export const recordSingleFinance2Labels: RecordSingleFinance2Labels =
  recordSingleHeadingLabels

export const recordSingleFinance3Labels: RecordSingleFinance3Labels =
  recordSingleHeadingLabels
