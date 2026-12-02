import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogAlvaraDivision,
  FinanceRecordDialogCategoryOption,
  FinanceRecordDialogOption,
  FinanceRecordDialogPerson,
} from '@tc96/ui/blocks/application/record-dialog/finance'

export const lawtechAccounts: readonly FinanceRecordDialogAccount[] = [
  { id: 'itau', isDefault: true, label: 'Itaú PJ', type: 'bank' },
  { id: 'bb', label: 'Banco do Brasil', type: 'bank' },
  { id: 'caixa', label: 'Caixa do escritório', type: 'cash' },
  { id: 'cartao', label: 'Cartão corporativo', type: 'credit_card' },
]

export const lawtechCategories: readonly FinanceRecordDialogCategoryOption[] = [
  { direction: 'income', id: 'honorarios', label: 'Honorários' },
  { direction: 'income', id: 'reembolsos', label: 'Reembolsos' },
  { direction: 'expense', id: 'custas', label: 'Custas processuais' },
  { direction: 'expense', id: 'aluguel', label: 'Aluguel' },
  { direction: 'expense', id: 'software', label: 'Software' },
]

export const lawtechClients: readonly FinanceRecordDialogOption[] = [
  { id: 'moinho', label: 'Moinho Santa Clara Ltda.' },
  { id: 'transvale', label: 'TransVale Logística S.A.' },
  { id: 'helena', label: 'Helena Prado' },
  { id: 'orion', label: 'Orion Tecnologia Ltda.' },
  { id: 'clinica', label: 'Clínica Vida Plena' },
]

export const lawtechCases: readonly FinanceRecordDialogOption[] = [
  { id: 'cobranca-farinha', label: 'Ação de cobrança' },
  { id: 'trabalhista-motorista', label: 'Reclamação trabalhista' },
  { id: 'inventario-prado', label: 'Inventário de Joaquim Prado' },
  { id: 'consultoria-orion', label: 'Consultoria societária' },
]

export const lawtechContracts: readonly FinanceRecordDialogOption[] = [
  { id: 'contrato-moinho', label: 'Contrato de honorários 2025/014' },
  { id: 'contrato-orion', label: 'Contrato de consultoria 2026/003' },
]

export const lawtechCostCenters: readonly FinanceRecordDialogOption[] = [
  { id: 'civel', label: 'Contencioso cível' },
  { id: 'trabalhista', label: 'Trabalhista' },
  { id: 'consultivo', label: 'Consultivo' },
]

export const lawtechOwners: readonly FinanceRecordDialogPerson[] = [
  { fallback: 'BN', label: 'Beatriz Nogueira', value: 'beatriz' },
  { fallback: 'RA', label: 'Rafael Antunes', value: 'rafael' },
  { fallback: 'CD', label: 'Camila Duarte', value: 'camila' },
  { fallback: 'TF', label: 'Thiago Freitas', value: 'thiago' },
]

export const lawtechCurrentUserId = 'beatriz'

export const lawtechSucumbenciaPayers: readonly FinanceRecordDialogOption[] = [
  { id: 'meridional', label: 'Banco Meridional S.A.' },
  { id: 'atlantico', label: 'Seguradora Atlântico S.A.' },
]

export const lawtechCaseTarget: FinanceRecordDialogOption = {
  id: 'trabalhista-motorista',
  label: 'Reclamação trabalhista',
}

export const lawtechLawsuit = {
  id: 'inventario-prado',
  title: 'Inventário de Joaquim Prado',
}

export const lawtechAlvaraDivision: FinanceRecordDialogAlvaraDivision = {
  reimbursements: [
    {
      amountCents: 125000,
      entryId: 'lanc-120',
      label: 'Custas de preparo do recurso',
    },
  ],
  remainder: { amountCents: 5875000, dueOn: '2026-12-15' },
  successFee: { amountCents: 3000000, percent: 30 },
  sucumbencia: { amountCents: 1000000, payer: 'Banco Meridional S.A.' },
}
