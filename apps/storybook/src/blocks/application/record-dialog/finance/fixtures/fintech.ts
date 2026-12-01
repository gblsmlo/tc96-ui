import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogOption,
  FinanceRecordDialogPaymentValues,
  FinanceRecordDialogStatementAdjustmentValues,
} from '@tc96/ui/blocks/application/record-dialog/finance'

export const fintechAccounts: readonly FinanceRecordDialogAccount[] = [
  { id: 'itau', isDefault: true, label: 'Itaú PJ', type: 'bank' },
  { id: 'conta-pagamentos', label: 'Conta de pagamentos', type: 'bank' },
  { id: 'reserva', label: 'Reserva de chargeback', type: 'other' },
  { id: 'cartao', label: 'Cartão corporativo', type: 'credit_card' },
]

export const fintechAdjustmentCategories: readonly FinanceRecordDialogOption[] =
  [
    { id: 'recebimentos-pix', label: 'Recebimentos Pix' },
    { id: 'recebimentos-cartao', label: 'Recebimentos de cartão' },
    { id: 'tarifas', label: 'Tarifas' },
  ]

export const fintechAdjustmentEntries: readonly FinanceRecordDialogOption[] = [
  { id: 'fin-lanc-1', label: 'Infraestrutura de nuvem' },
  { id: 'fin-lanc-2', label: 'Pagamento da fatura' },
]

export const fintechPaymentEditValues: Partial<FinanceRecordDialogPaymentValues> =
  {
    amountCents: 18990,
    client: 'Juliana Ferraz',
    lastFour: null,
    method: 'pix',
    occurredAt: '2026-11-29T21:14:00.000Z',
    status: 'settled',
    title: 'Pedido #58213 · Loja Vila Verde',
  }

export const fintechCardPaymentEditValues: Partial<FinanceRecordDialogPaymentValues> =
  {
    amountCents: 45900,
    client: 'Carlos Eduardo Nunes',
    lastFour: '5512',
    method: 'card',
    occurredAt: '2026-11-29T19:02:00.000Z',
    status: 'settled',
    title: 'Assinatura anual · Plano Pro',
  }

export const fintechAdjustmentEditValues: Partial<FinanceRecordDialogStatementAdjustmentValues> =
  {
    accountId: 'itau',
    amountCents: -6490,
    category: 'Recebimentos de cartão',
    day: '2026-11-28',
    entryId: null,
    kind: 'reversal',
    reason: 'Devolução do pedido #58166',
    title: 'Devolução do pedido #58166',
  }
