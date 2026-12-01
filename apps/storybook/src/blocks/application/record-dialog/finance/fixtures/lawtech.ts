import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogAlvaraDivision,
  FinanceRecordDialogCaseExpenseValues,
  FinanceRecordDialogCategoryOption,
  FinanceRecordDialogClientMoneyValues,
  FinanceRecordDialogEntryValues,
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

export const lawtechSingleIncomeCategory: readonly FinanceRecordDialogCategoryOption[] =
  [
    { direction: 'income', id: 'honorarios', label: 'Honorários' },
    { direction: 'expense', id: 'custas', label: 'Custas processuais' },
    { direction: 'expense', id: 'aluguel', label: 'Aluguel' },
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

export const lawtechAlvaraError =
  'Não foi possível calcular a divisão do alvará.'

export const lawtechIncomeEditValues: Partial<FinanceRecordDialogEntryValues> =
  {
    accountId: 'itau',
    amountCents: 450000,
    caseId: 'cobranca-farinha',
    categoryId: 'honorarios',
    clientId: 'moinho',
    contractId: 'contrato-moinho',
    costCenterId: null,
    dueOn: '2026-12-10',
    feeType: 'contractual',
    kind: 'fee',
    ownerId: 'beatriz',
    title: 'Honorários contratuais de dezembro',
  }

export const lawtechSuccessFeeEditValues: Partial<FinanceRecordDialogEntryValues> =
  {
    ...lawtechIncomeEditValues,
    amountCents: 980000,
    feeType: 'success',
    title: 'Honorários de êxito do acordo',
  }

export const lawtechExpenseEditValues: Partial<FinanceRecordDialogEntryValues> =
  {
    accountId: 'bb',
    amountCents: 125000,
    caseId: 'trabalhista-motorista',
    categoryId: 'custas',
    costCenterId: 'trabalhista',
    dueOn: '2026-12-03',
    kind: 'expense',
    ownerId: 'rafael',
    title: 'Custas de distribuição',
  }

export const lawtechReimbursementEditValues: Partial<FinanceRecordDialogEntryValues> =
  {
    accountId: 'bb',
    amountCents: 38000,
    caseId: 'trabalhista-motorista',
    categoryId: 'custas',
    dueOn: '2026-11-18',
    kind: 'expense_reimbursement',
    ownerId: 'rafael',
    title: 'Reembolso de diligência',
  }

export const lawtechCaseExpenseEditValues: Partial<FinanceRecordDialogCaseExpenseValues> =
  {
    accountId: 'itau',
    amountCents: 8640,
    categoryId: 'custas',
    dueOn: '2026-11-18',
    reimbursable: false,
    title: 'Autenticação em cartório',
  }

export const lawtechCaseExpenseFutureValues: Partial<FinanceRecordDialogCaseExpenseValues> =
  { ...lawtechCaseExpenseEditValues, dueOn: '2026-12-20' }

export const lawtechCaseExpenseTomorrowValues: Partial<FinanceRecordDialogCaseExpenseValues> =
  { ...lawtechCaseExpenseEditValues, dueOn: '2026-12-02' }

export const lawtechTransferFutureValues: Partial<FinanceRecordDialogEntryValues> =
  {
    accountId: 'itau',
    amountCents: 123456,
    counterpartAccountId: 'caixa',
    dueOn: '2026-12-20',
    kind: 'transfer',
  }

export const lawtechTransferTomorrowValues: Partial<FinanceRecordDialogEntryValues> =
  { ...lawtechTransferFutureValues, dueOn: '2026-12-02' }

export const lawtechClientReceivedEditValues: Partial<FinanceRecordDialogClientMoneyValues> =
  {
    accountId: 'itau',
    amountCents: 1500000,
    caseId: 'inventario-prado',
    clientId: 'helena',
    dueOn: '2026-11-20',
    kind: 'client_money_in',
    ownerId: 'camila',
    title: 'Valor recebido do alvará',
  }

export const lawtechClientTransferEditValues: Partial<FinanceRecordDialogClientMoneyValues> =
  {
    accountId: 'itau',
    amountCents: 1200000,
    caseId: 'inventario-prado',
    clientId: 'helena',
    dueOn: '2026-12-05',
    kind: 'client_money_out',
    ownerId: 'camila',
    title: 'Repasse à herdeira',
  }

export const lawtechTransferEditValues: Partial<FinanceRecordDialogEntryValues> =
  {
    accountId: 'itau',
    amountCents: 300000,
    counterpartAccountId: 'caixa',
    dueOn: '2026-11-12',
    kind: 'transfer',
  }
