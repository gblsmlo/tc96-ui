import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogOption,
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
