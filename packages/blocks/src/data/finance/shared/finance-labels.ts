import type {
  FinanceAccountType,
  FinanceChargeStatus,
  FinanceEntryKind,
  FinanceEntryType,
  FinanceFeeType,
  FinancePaymentMethod,
  FinancePaymentStatus,
  FinanceSituation,
  FinanceStatementLineKind,
} from './types'

export const financeTerms = {
  account: 'Conta',
  amount: 'Valor',
  balance: 'Saldo',
  case: 'Caso ou processo',
  category: 'Categoria',
  charge: 'Cobrança',
  client: 'Cliente',
  counterpartAccount: 'Conta de contrapartida',
  date: 'Data',
  due: 'Vencimento',
  entryKind: 'Tipo de lançamento',
  feeType: 'Tipo de honorário',
  id: 'ID',
  method: 'Forma de pagamento',
  noAccount: 'Sem conta',
  noCategory: 'Sem categoria',
  noCharge: 'Sem cobrança',
  owner: 'Responsável',
  status: 'Status',
  type: 'Tipo',
  unassigned: 'Sem responsável',
} as const

export const financeStateLabels = {
  canceled: 'Cancelado',
  failed: 'Falhou',
  open: 'Em aberto',
  overdue: 'Vencido',
  paid: 'Pago',
  pending: 'Pendente',
  refunded: 'Estornado',
  renegotiated: 'Renegociado',
} as const

export const financeAccountTypeLabels = {
  bank: 'Banco',
  cash: 'Caixa',
  credit_card: 'Cartão de crédito',
  other: 'Outra',
} as const satisfies Record<FinanceAccountType, string>

export const financePaymentMethodLabels = {
  boleto: 'Boleto',
  card: 'Cartão',
  pix: 'Pix',
} as const satisfies Record<FinancePaymentMethod, string>

/** Texts every finance definition carries, merged into its `texts`. */
export const financeTexts = {
  accountTypes: financeAccountTypeLabels,
  accountWithType: '{account} ({type})',
  amountIn: 'Entrada de {amount}',
  amountOut: 'Saída de {amount}',
  export: 'Exportar',
  noValue: '—',
  transferAccounts: '{from} → {to}',
  viewList: 'Visões',
  visibleColumns: 'Colunas exibidas',
}

/** The option labels the finance definitions and cells share. */
export const financeLabels = {
  chargeStatuses: {
    active: 'Ativa',
    amount_mismatch: 'Valor divergente',
    canceled: financeStateLabels.canceled,
    paid: 'Paga',
    paid_after_cancel: 'Paga após cancelamento',
  },
  feeTypes: {
    contractual: 'Contratual',
    success: 'Êxito',
    sucumbencia: 'Sucumbência',
  },
  kinds: {
    client_money_in: 'Valor do cliente',
    client_money_out: 'Repasse ao cliente',
    expense: 'Despesa',
    expense_reimbursement: 'Reembolso de despesa',
    fee: 'Receita',
    other_income: 'Receita',
    transfer: 'Transferência',
  },
  paymentStatuses: {
    failed: financeStateLabels.failed,
    pending: financeStateLabels.pending,
    refunded: financeStateLabels.refunded,
    settled: financeStateLabels.paid,
  },
  situations: {
    canceled: financeStateLabels.canceled,
    open: financeStateLabels.open,
    overdue: financeStateLabels.overdue,
    renegotiated: financeStateLabels.renegotiated,
    settled: financeStateLabels.paid,
  },
  statementKinds: {
    opening: 'Saldo inicial',
    reversal: 'Estorno',
    settlement: 'Pagamento',
    transfer_in: 'Transferência recebida',
    transfer_out: 'Transferência enviada',
  },
  types: { expense: 'Despesa', income: 'Receita', transfer: 'Transferência' },
} as const satisfies {
  chargeStatuses: Record<FinanceChargeStatus, string>
  feeTypes: Record<FinanceFeeType, string>
  kinds: Record<FinanceEntryKind, string>
  paymentStatuses: Record<FinancePaymentStatus, string>
  situations: Record<FinanceSituation, string>
  statementKinds: Record<FinanceStatementLineKind, string>
  types: Record<FinanceEntryType, string>
}
