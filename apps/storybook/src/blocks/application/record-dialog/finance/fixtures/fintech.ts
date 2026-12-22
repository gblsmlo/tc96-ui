import type { FinanceRecordDialogAccount } from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-1'
import type { PropertyOption } from '@tc96/patterns'

export const fintechAccounts: readonly FinanceRecordDialogAccount[] = [
  { id: 'itau', isDefault: true, label: 'Itaú PJ', type: 'bank' },
  { id: 'conta-pagamentos', label: 'Conta de pagamentos', type: 'bank' },
  { id: 'reserva', label: 'Reserva de chargeback', type: 'other' },
  { id: 'cartao', label: 'Cartão corporativo', type: 'credit_card' },
]

export const fintechAdjustmentCategories: readonly PropertyOption[] = [
  { label: 'Recebimentos Pix', value: 'recebimentos-pix' },
  { label: 'Recebimentos de cartão', value: 'recebimentos-cartao' },
  { label: 'Tarifas', value: 'tarifas' },
]

export const fintechAdjustmentEntries: readonly PropertyOption[] = [
  { label: 'Infraestrutura de nuvem', value: 'fin-lanc-1' },
  { label: 'Pagamento da fatura', value: 'fin-lanc-2' },
]
