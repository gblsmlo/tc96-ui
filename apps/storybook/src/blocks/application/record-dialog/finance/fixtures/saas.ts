import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogCategoryOption,
  FinanceRecordDialogOption,
  FinanceRecordDialogPerson,
} from '@tc96/ui/blocks/application/record-dialog/finance'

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

export const saasClients: readonly FinanceRecordDialogOption[] = [
  { id: 'atlas', label: 'Atlas Logística Ltda.' },
  { id: 'nimbus', label: 'Nimbus Educação' },
  { id: 'trilha', label: 'Trilha Saúde Digital' },
  { id: 'orbita', label: 'Órbita Varejo S.A.' },
  { id: 'pixel', label: 'Studio Pixel' },
]

export const saasOwners: readonly FinanceRecordDialogPerson[] = [
  { fallback: 'MA', label: 'Marina Albuquerque', value: 'marina' },
  { fallback: 'IT', label: 'Igor Tavares', value: 'igor' },
  { fallback: 'PS', label: 'Paula Sampaio', value: 'paula' },
]

export const saasCurrentUserId = 'marina'
