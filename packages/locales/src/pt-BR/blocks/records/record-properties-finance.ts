import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordPropertiesFinance1Texts = {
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
} satisfies TextTree
