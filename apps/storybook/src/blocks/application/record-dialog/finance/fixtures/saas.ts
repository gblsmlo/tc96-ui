import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogCategoryOption,
  FinanceRecordDialogEntryValues,
  FinanceRecordDialogOption,
  FinanceRecordDialogPaymentValues,
  FinanceRecordDialogPerson,
  FinanceRecordDialogStatementAdjustmentValues,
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

export const saasAdjustmentCategories: readonly FinanceRecordDialogOption[] = [
  { id: 'assinaturas', label: 'Assinaturas' },
  { id: 'gateway', label: 'Tarifas do gateway' },
  { id: 'reembolsos', label: 'Reembolsos' },
]

export const saasAdjustmentEntries: readonly FinanceRecordDialogOption[] = [
  { id: 'saas-lanc-1', label: 'Hospedagem em nuvem de novembro' },
  { id: 'saas-lanc-2', label: 'Assinatura Business · Atlas Logística' },
]

export const saasIncomeEditValues: Partial<FinanceRecordDialogEntryValues> = {
  accountId: 'itau',
  amountCents: 89900,
  categoryId: 'assinaturas',
  clientId: 'atlas',
  dueOn: '2026-12-10',
  kind: 'other_income',
  ownerId: 'marina',
  title: 'Assinatura Business · dezembro',
}

export const saasExpenseEditValues: Partial<FinanceRecordDialogEntryValues> = {
  accountId: 'cartao',
  amountCents: 1245000,
  categoryId: 'hospedagem',
  dueOn: '2026-12-05',
  kind: 'expense',
  ownerId: 'igor',
  title: 'Hospedagem em nuvem de dezembro',
}

export const saasPaymentEditValues: Partial<FinanceRecordDialogPaymentValues> =
  {
    amountCents: 89900,
    client: 'Atlas Logística Ltda.',
    lastFour: null,
    method: 'boleto',
    occurredAt: '2026-11-28T13:20:00.000Z',
    status: 'pending',
    title: 'Fatura de novembro · 25 licenças',
  }

export const saasAdjustmentEditValues: Partial<FinanceRecordDialogStatementAdjustmentValues> =
  {
    accountId: 'itau',
    amountCents: -2490,
    category: 'Tarifas do gateway',
    day: '2026-11-28',
    entryId: null,
    kind: 'reversal',
    reason: 'Tarifa cobrada em duplicidade',
    title: 'Tarifa cobrada em duplicidade',
  }
