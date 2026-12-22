import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogCategoryOption,
  FinanceRecordDialogPerson,
} from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-1'
import type { PropertyOption } from '@tc96/patterns'

export const saasAccounts: readonly FinanceRecordDialogAccount[] = [
  { id: 'itau', isDefault: true, label: 'Itaú PJ', type: 'bank' },
  { id: 'recebimentos', label: 'Conta de recebimentos', type: 'bank' },
  { id: 'reserva', label: 'Reserva operacional', type: 'other' },
  { id: 'cartao', label: 'Cartão corporativo', type: 'credit_card' },
]

export const saasCategories: readonly FinanceRecordDialogCategoryOption[] = [
  { direction: 'income', id: 'assinaturas', label: 'Assinaturas' },
  { direction: 'income', id: 'implantacao', label: 'Implantação' },
  { direction: 'expense', id: 'hospedagem', label: 'Hospedagem e nuvem' },
  { direction: 'expense', id: 'folha', label: 'Folha de pagamento' },
  { direction: 'expense', id: 'marketing', label: 'Marketing' },
]

export const saasClients: readonly PropertyOption[] = [
  { label: 'Atlas Logística Ltda.', value: 'atlas' },
  { label: 'Nimbus Educação', value: 'nimbus' },
  { label: 'Trilha Saúde Digital', value: 'trilha' },
  { label: 'Órbita Varejo S.A.', value: 'orbita' },
  { label: 'Studio Pixel', value: 'pixel' },
]

export const saasOwners: readonly FinanceRecordDialogPerson[] = [
  { fallback: 'MA', label: 'Marina Albuquerque', value: 'marina' },
  { fallback: 'IT', label: 'Igor Tavares', value: 'igor' },
  { fallback: 'PS', label: 'Paula Sampaio', value: 'paula' },
]

export const saasCurrentUserId = 'marina'
