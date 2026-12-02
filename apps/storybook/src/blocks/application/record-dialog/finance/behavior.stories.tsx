import type { Meta, StoryObj } from '@storybook/react-vite'
import type {
  FinanceRecordDialogAlvaraDivision,
  FinanceRecordDialogAlvaraPreviewInput,
  FinanceRecordDialogAlvaraValues,
  FinanceRecordDialogCaseExpenseValues,
  FinanceRecordDialogClientMoneyKind,
  FinanceRecordDialogClientMoneyValues,
  FinanceRecordDialogEntryType,
  FinanceRecordDialogEntryValues,
  FinanceRecordDialogMode,
  FinanceRecordDialogPaymentValues,
  FinanceRecordDialogScheduleRow,
  FinanceRecordDialogScheduleTerms,
  FinanceRecordDialogStatementAdjustmentValues,
} from '@tc96/ui/blocks/application/record-dialog/finance'
import { defaultFinanceRecordDialogLabels } from '@tc96/ui/blocks/application/record-dialog/finance'
import { useState } from 'react'
import {
  expect,
  fn,
  mocked,
  screen,
  userEvent,
  waitFor,
  within,
} from 'storybook/test'
import {
  ComposedAlvarasDialog,
  type ComposedAlvarasDialogProps,
  ComposedCaseExpensesDialog,
  type ComposedCaseExpensesDialogProps,
  ComposedClientMoneyDialog,
  type ComposedClientMoneyDialogProps,
  ComposedEntriesDialog,
  type ComposedEntriesDialogProps,
  ComposedPaymentsDialog,
  type ComposedPaymentsDialogProps,
  ComposedScheduledEntriesDialog,
  ComposedStatementAdjustmentsDialog,
  type ComposedStatementAdjustmentsDialogProps,
  scheduledEntriesRows,
} from './finance-record-dialog-layouts.tsx'
import {
  choose,
  clearDate,
  closed,
  dateOf,
  dialogNamed,
  divisionOf,
  divisionRegion,
  elapsed,
  expectNoLegalFields,
  fieldOf,
  optionsOf,
  pickDay,
  pickDayOfPreviousMonth,
  pressModEnter,
  selectOf,
  submitOf,
  textOf,
  typeInto,
  typeText,
} from './finance-record-dialog-plays.ts'
import {
  fintechAdjustmentEditValues,
  fintechPaymentEditValues,
} from './fixtures/fintech.ts'
import {
  lawtechAccounts,
  lawtechCaseExpenseFutureValues,
  lawtechCaseExpenseTomorrowValues,
  lawtechReimbursementEditValues,
  lawtechSingleIncomeCategory,
  lawtechSuccessFeeEditValues,
  lawtechTransferFutureValues,
  lawtechTransferTomorrowValues,
} from './fixtures/lawtech.ts'
import { withDefaultAccount, withoutDefaultAccount } from './fixtures/shared.ts'

interface BehaviorArgs {
  onChangeEntry: NonNullable<ComposedEntriesDialogProps['onChange']>
  onKindChange: NonNullable<ComposedEntriesDialogProps['onKindChange']>
  onRowsChange: (rows: readonly FinanceRecordDialogScheduleRow[]) => void
  onTermsChange: (terms: FinanceRecordDialogScheduleTerms) => void
  onAnswered: () => void
  onOpenChange: (open: boolean) => void
  onPreview: (input: FinanceRecordDialogAlvaraPreviewInput) => void
  onSaveAdjustment: (
    values: FinanceRecordDialogStatementAdjustmentValues,
    meta: { mode: FinanceRecordDialogMode },
  ) => void
  onSaveAlvara: (
    values: FinanceRecordDialogAlvaraValues,
    division: FinanceRecordDialogAlvaraDivision,
  ) => void
  onSaveCaseExpense: (values: FinanceRecordDialogCaseExpenseValues) => void
  onSaveClientMoney: (
    values: FinanceRecordDialogClientMoneyValues,
    meta: {
      mode: FinanceRecordDialogMode
      type: FinanceRecordDialogClientMoneyKind
    },
  ) => void
  onSaveEntry: (
    values: FinanceRecordDialogEntryValues,
    meta: { mode: FinanceRecordDialogMode; type: FinanceRecordDialogEntryType },
  ) => void
  onSavePayment: (
    values: FinanceRecordDialogPaymentValues,
    meta: { mode: FinanceRecordDialogMode },
  ) => void
}

const meta = {
  args: {
    onAnswered: fn(),
    onChangeEntry: fn(),
    onKindChange: fn(),
    onRowsChange: fn(),
    onTermsChange: fn(),
    onOpenChange: fn(),
    onPreview: fn(),
    onSaveAdjustment: fn(),
    onSaveAlvara: fn(),
    onSaveCaseExpense: fn(),
    onSaveClientMoney: fn(),
    onSaveEntry: fn(),
    onSavePayment: fn(),
  },
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Finance/Behavior',
} satisfies Meta<BehaviorArgs>

export default meta

type Story = StoryObj<BehaviorArgs>
type Play = NonNullable<Story['play']>

const entries = (
  props: Omit<ComposedEntriesDialogProps, 'onOpenChange' | 'onSave'>,
  play: Play,
): Story => ({
  play,
  render: ({ onOpenChange, onSaveEntry }) => (
    <ComposedEntriesDialog
      {...props}
      onOpenChange={onOpenChange}
      onSave={onSaveEntry}
    />
  ),
})

const clientMoney = (
  props: Omit<ComposedClientMoneyDialogProps, 'onOpenChange' | 'onSave'>,
  play: Play,
): Story => ({
  play,
  render: ({ onOpenChange, onSaveClientMoney }) => (
    <ComposedClientMoneyDialog
      {...props}
      onOpenChange={onOpenChange}
      onSave={onSaveClientMoney}
    />
  ),
})

const caseExpenses = (
  props: Omit<ComposedCaseExpensesDialogProps, 'onOpenChange' | 'onSave'>,
  play: Play,
): Story => ({
  play,
  render: ({ onOpenChange, onSaveCaseExpense }) => (
    <ComposedCaseExpensesDialog
      {...props}
      onOpenChange={onOpenChange}
      onSave={onSaveCaseExpense}
    />
  ),
})

const alvaras = (
  props: Omit<
    ComposedAlvarasDialogProps,
    'onOpenChange' | 'onPreview' | 'onSave'
  >,
  play: Play,
): Story => ({
  play,
  render: ({ onAnswered, onOpenChange, onPreview, onSaveAlvara }) => (
    <ComposedAlvarasDialog
      previewDelayMs={60}
      {...props}
      onAnswered={onAnswered}
      onOpenChange={onOpenChange}
      onPreview={onPreview}
      onSave={onSaveAlvara}
    />
  ),
})

const payments = (
  props: Omit<ComposedPaymentsDialogProps, 'onOpenChange' | 'onSave'>,
  play: Play,
): Story => ({
  play,
  render: ({ onOpenChange, onSavePayment }) => (
    <ComposedPaymentsDialog
      {...props}
      onOpenChange={onOpenChange}
      onSave={onSavePayment}
    />
  ),
})

const adjustments = (
  props: Omit<
    ComposedStatementAdjustmentsDialogProps,
    'onOpenChange' | 'onSave'
  >,
  play: Play,
): Story => ({
  play,
  render: ({ onOpenChange, onSaveAdjustment }) => (
    <ComposedStatementAdjustmentsDialog
      {...props}
      onOpenChange={onOpenChange}
      onSave={onSaveAdjustment}
    />
  ),
})

const entriesTitle = 'Novo lançamento'
const contractName = 'Contrato de honorários 2025/014'
const caseName = 'Reclamação trabalhista'
const clientName = 'Moinho Santa Clara Ltda.'
const bank = 'Itaú PJ · Banco'
const cash = 'Caixa do escritório · Caixa'
const card = 'Cartão corporativo · Cartão de crédito'
const issues = {
  digits: 'Informe exatamente 4 dígitos.',
  future: 'A data não pode ser futura.',
  invalid: 'Valor inválido.',
  notPositive: 'O valor deve ser maior que zero.',
  range: 'Informe um número inteiro dentro do limite.',
  sameAccount: 'Escolha contas diferentes.',
}

const noIssue = (dialog: HTMLElement) =>
  expect(within(dialog).queryByRole('alert')).toBeNull()

type IncomeField = 'amount' | 'anchor' | 'category' | 'client' | 'description'

const incomeSteps: Record<IncomeField, (dialog: HTMLElement) => Promise<void>> =
  {
    amount: (dialog) => typeInto(dialog, 'Valor', '4.500,00'),
    anchor: (dialog) => choose(dialog, 'Contrato', contractName),
    category: (dialog) => choose(dialog, 'Categoria', 'Honorários'),
    client: (dialog) => choose(dialog, 'Cliente', clientName),
    description: (dialog) =>
      typeText(dialog, 'Descrição', 'Honorários contratuais de dezembro'),
  }

const fillIncomeExcept = async (dialog: HTMLElement, skipped?: IncomeField) => {
  for (const [field, step] of Object.entries(incomeSteps)) {
    if (field !== skipped) await step(dialog)
  }
}

const incomeNeeds = (missing: IncomeField): Story =>
  entries({ kind: 'income' }, async () => {
    const dialog = await dialogNamed(entriesTitle)
    const submit = submitOf(dialog, 'Criar receita')

    await expect(submit).toBeDisabled()
    await fillIncomeExcept(dialog, missing)
    await expect(submit).toBeDisabled()
    await incomeSteps[missing](dialog)
    await expect(submit).toBeEnabled()
  })

export const IncomeNeedsADescription = incomeNeeds('description')
export const IncomeNeedsAnAmount = incomeNeeds('amount')
export const IncomeNeedsAClient = incomeNeeds('client')
export const IncomeNeedsACategory = incomeNeeds('category')
export const IncomeNeedsAContractOrACase = incomeNeeds('anchor')

export const IncomeAcceptsACaseAsTheAnchor = entries(
  { kind: 'income' },
  async () => {
    const dialog = await dialogNamed(entriesTitle)
    const submit = submitOf(dialog, 'Criar receita')

    await fillIncomeExcept(dialog, 'anchor')
    await expect(submit).toBeDisabled()
    await choose(dialog, 'Caso ou processo', caseName)
    await expect(submit).toBeEnabled()
    await expect(
      within(dialog).queryByRole('combobox', { name: /^Tipo de honorário/ }),
    ).toBeNull()
  },
)

export const IncomeSavesTheExactValues = entries(
  { kind: 'income' },
  async ({ args }) => {
    const dialog = await dialogNamed(entriesTitle)

    await fillIncomeExcept(dialog)
    await userEvent.click(submitOf(dialog, 'Criar receita'))

    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      {
        accountId: 'itau',
        amountCents: 450000,
        caseId: null,
        categoryId: 'honorarios',
        clientId: 'moinho',
        contractId: 'contrato-moinho',
        costCenterId: null,
        counterpartAccountId: null,
        dueOn: '2026-12-01',
        feeType: 'contractual',
        installments: 1,
        kind: 'fee',
        ownerId: 'beatriz',
        title: 'Honorários contratuais de dezembro',
      },
      { mode: 'create', type: 'income' },
    )
    await closed()
  },
)

type ExpenseField = 'amount' | 'case' | 'category' | 'description'

const expenseSteps: Record<
  ExpenseField,
  (dialog: HTMLElement) => Promise<void>
> = {
  amount: (dialog) => typeInto(dialog, 'Valor', '1.250,00'),
  case: (dialog) => choose(dialog, 'Caso ou processo', caseName),
  category: (dialog) => choose(dialog, 'Categoria', 'Custas processuais'),
  description: (dialog) =>
    typeText(dialog, 'Descrição', 'Custas de distribuição'),
}

const fillExpenseExcept = async (
  dialog: HTMLElement,
  skipped?: ExpenseField,
) => {
  for (const [field, step] of Object.entries(expenseSteps)) {
    if (field !== skipped) await step(dialog)
  }
}

const expenseNeeds = (missing: ExpenseField): Story =>
  entries({ kind: 'expense' }, async () => {
    const dialog = await dialogNamed(entriesTitle)
    const submit = submitOf(dialog, 'Criar despesa')

    await expect(submit).toBeDisabled()
    await fillExpenseExcept(dialog, missing)
    await expect(submit).toBeDisabled()
    await expenseSteps[missing](dialog)
    await expect(submit).toBeEnabled()
  })

export const ExpenseNeedsADescription = expenseNeeds('description')
export const ExpenseNeedsAnAmount = expenseNeeds('amount')
export const ExpenseNeedsACase = expenseNeeds('case')
export const ExpenseNeedsACategory = expenseNeeds('category')

export const ExpenseHasNoClientNorContract = entries(
  { kind: 'expense' },
  async () => {
    const dialog = await dialogNamed(entriesTitle)

    await expect(selectOf(dialog, 'Caso ou processo')).toBeVisible()
    await expect(
      within(dialog).queryByRole('combobox', { name: /^Cliente/ }),
    ).toBeNull()
    await expect(
      within(dialog).queryByRole('combobox', { name: /^Contrato/ }),
    ).toBeNull()
  },
)

export const ExpenseSavesTheExactValues = entries(
  { kind: 'expense' },
  async ({ args }) => {
    const dialog = await dialogNamed(entriesTitle)

    await fillExpenseExcept(dialog)
    await userEvent.click(submitOf(dialog, 'Criar despesa'))

    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      {
        accountId: 'itau',
        amountCents: 125000,
        caseId: 'trabalhista-motorista',
        categoryId: 'custas',
        clientId: null,
        contractId: null,
        costCenterId: null,
        counterpartAccountId: null,
        dueOn: '2026-12-01',
        feeType: null,
        installments: 1,
        kind: 'expense',
        ownerId: 'beatriz',
        title: 'Custas de distribuição',
      },
      { mode: 'create', type: 'expense' },
    )
    await closed()
  },
)

type TransferField = 'amount' | 'from' | 'to'

const transferSteps: Record<
  TransferField,
  (dialog: HTMLElement) => Promise<void>
> = {
  amount: (dialog) => typeInto(dialog, 'Valor', '1.234,56'),
  from: (dialog) => choose(dialog, 'Conta de origem', bank),
  to: (dialog) => choose(dialog, 'Conta de destino', cash),
}

const transferNeeds = (missing: TransferField): Story =>
  entries({ kind: 'transfer' }, async () => {
    const dialog = await dialogNamed('Nova transferência')
    const submit = submitOf(dialog, 'Transferir')

    await expect(submit).toBeDisabled()
    for (const [field, step] of Object.entries(transferSteps)) {
      if (field !== missing) await step(dialog)
    }
    await expect(submit).toBeDisabled()
    await transferSteps[missing](dialog)
    await expect(submit).toBeEnabled()
  })

export const TransferNeedsTheSourceAccount = transferNeeds('from')
export const TransferNeedsTheDestinationAccount = transferNeeds('to')
export const TransferNeedsAnAmount = transferNeeds('amount')

export const TransferHasNoDescription = entries(
  { kind: 'transfer' },
  async () => {
    const dialog = await dialogNamed('Nova transferência')

    await expect(selectOf(dialog, 'Conta de origem')).toBeVisible()
    await expect(dateOf(dialog, 'Data')).toBeVisible()
    await expect(
      within(dialog).queryByRole('textbox', { name: 'Descrição' }),
    ).toBeNull()
  },
)

export const TransferSavesTheExactValues = entries(
  { kind: 'transfer' },
  async ({ args }) => {
    const dialog = await dialogNamed('Nova transferência')

    await transferSteps.from(dialog)
    await transferSteps.to(dialog)
    await transferSteps.amount(dialog)
    await userEvent.click(submitOf(dialog, 'Transferir'))

    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      {
        accountId: 'itau',
        amountCents: 123456,
        caseId: null,
        categoryId: null,
        clientId: null,
        contractId: null,
        costCenterId: null,
        counterpartAccountId: 'caixa',
        dueOn: '2026-12-01',
        feeType: null,
        installments: null,
        kind: 'transfer',
        ownerId: null,
        title: '',
      },
      { mode: 'create', type: 'transfer' },
    )
  },
)

export const TransferRefusesTheSameAccountOnBothSides = entries(
  { kind: 'transfer' },
  async ({ args }) => {
    const dialog = await dialogNamed('Nova transferência')
    const submit = submitOf(dialog, 'Transferir')
    const destination = () => fieldOf(dialog, 'Conta de destino')

    await choose(dialog, 'Conta de origem', bank)
    await choose(dialog, 'Conta de destino', bank)
    await transferSteps.amount(dialog)

    await expect(destination()).toHaveAccessibleDescription(issues.sameAccount)
    await expect(submit).toBeDisabled()
    await pressModEnter(dialog, 'Valor')
    await expect(destination()).toHaveAccessibleDescription(issues.sameAccount)
    await expect(dialog).toBeInTheDocument()
    await expect(args.onSaveEntry).not.toHaveBeenCalled()

    await choose(dialog, 'Conta de destino', cash)
    await noIssue(dialog)
    await expect(submit).toBeEnabled()
    await pressModEnter(dialog, 'Valor')
    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({
        accountId: 'itau',
        amountCents: 123456,
        counterpartAccountId: 'caixa',
      }),
      { mode: 'create', type: 'transfer' },
    )
    await closed()
  },
)

const amountOf = (dialog: HTMLElement) => fieldOf(dialog, 'Valor')

export const ANegativeAmountIsRefused = entries(
  { kind: 'transfer' },
  async () => {
    const dialog = await dialogNamed('Nova transferência')

    await transferSteps.from(dialog)
    await transferSteps.to(dialog)
    await typeInto(dialog, 'Valor', '-50')
    await expect(amountOf(dialog)).toHaveAccessibleDescription(issues.invalid)
    await expect(submitOf(dialog, 'Transferir')).toBeDisabled()
  },
)

export const MoreThanTwoDecimalsAreRefused = entries(
  { kind: 'transfer' },
  async () => {
    const dialog = await dialogNamed('Nova transferência')

    await transferSteps.from(dialog)
    await transferSteps.to(dialog)
    await typeInto(dialog, 'Valor', '0,001')
    await expect(amountOf(dialog)).toHaveAccessibleDescription(issues.invalid)
    await expect(submitOf(dialog, 'Transferir')).toBeDisabled()
  },
)

export const ADotAsTheDecimalSeparatorIsRefused = entries(
  { kind: 'transfer' },
  async () => {
    const dialog = await dialogNamed('Nova transferência')

    await transferSteps.from(dialog)
    await transferSteps.to(dialog)
    await typeInto(dialog, 'Valor', '12.34')
    await expect(amountOf(dialog)).toHaveAccessibleDescription(issues.invalid)
    await expect(submitOf(dialog, 'Transferir')).toBeDisabled()
  },
)

export const ZeroIsRefusedAsNotPositive = entries(
  { kind: 'transfer' },
  async () => {
    const dialog = await dialogNamed('Nova transferência')

    await transferSteps.from(dialog)
    await transferSteps.to(dialog)
    await typeInto(dialog, 'Valor', '0')
    await expect(amountOf(dialog)).toHaveAccessibleDescription(
      issues.notPositive,
    )
    await expect(submitOf(dialog, 'Transferir')).toBeDisabled()
  },
)

const savesCents = (typed: string, cents: number): Story =>
  entries({ kind: 'transfer' }, async ({ args }) => {
    const dialog = await dialogNamed('Nova transferência')

    await transferSteps.from(dialog)
    await transferSteps.to(dialog)
    await typeInto(dialog, 'Valor', typed)
    await noIssue(dialog)
    await userEvent.click(submitOf(dialog, 'Transferir'))

    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({ amountCents: cents }),
      { mode: 'create', type: 'transfer' },
    )
  })

export const AGroupedAmountSavesItsCents = savesCents('1.234,56', 123456)
export const AnAmountWithoutGroupingSavesItsCents = savesCents(
  '1234,56',
  123456,
)
export const OneDecimalDigitSavesTensOfCents = savesCents('1,5', 150)
export const AWholeAmountSavesWholeUnits = savesCents('90', 9000)

export const AnInvalidAmountKeepsItsTextAndTabKeepsFocusInsideTheDialog =
  entries({ kind: 'transfer' }, async () => {
    const dialog = await dialogNamed('Nova transferência')

    await typeText(dialog, 'Valor', '-50')
    await userEvent.tab()

    await expect(await within(dialog).findByRole('alert')).toHaveTextContent(
      issues.invalid,
    )
    await expect(textOf(dialog, 'Valor')).toHaveValue('-50')
    await expect(dialog).toContainElement(document.activeElement as HTMLElement)
    await expect(document.body).not.toHaveFocus()
  })

export const TheFieldMessageIsAnnounced = entries(
  { kind: 'transfer' },
  async () => {
    const dialog = await dialogNamed('Nova transferência')

    await noIssue(dialog)
    await typeInto(dialog, 'Valor', '0')

    const alert = await within(dialog).findByRole('alert')
    await expect(alert).toHaveTextContent(issues.notPositive)
    await expect(amountOf(dialog)).toHaveAccessibleDescription(
      issues.notPositive,
    )
    await expect(amountOf(dialog)).toContainElement(alert)

    await typeInto(dialog, 'Valor', '10')
    await noIssue(dialog)
  },
)

export const FeeTypeOffersOnlyContractualAndSucumbencia = entries(
  { kind: 'income' },
  async () => {
    const dialog = await dialogNamed(entriesTitle)

    await expect(
      within(dialog).queryByRole('combobox', { name: /^Tipo de honorário/ }),
    ).toBeNull()

    await choose(dialog, 'Contrato', contractName)
    const feeType = selectOf(dialog, 'Tipo de honorário')
    await expect(feeType).toHaveAccessibleName('Tipo de honorário: Contratual')

    await expect(await optionsOf(dialog, 'Tipo de honorário')).toEqual([
      'Contratual',
      'Sucumbência',
    ])
    await choose(dialog, 'Tipo de honorário', 'Sucumbência')
    await expect(selectOf(dialog, 'Tipo de honorário')).toHaveAccessibleName(
      'Tipo de honorário: Sucumbência',
    )
  },
)

export const ChoosingSucumbenciaAsTheFeeTypeIsReported = entries(
  { kind: 'income' },
  async ({ args }) => {
    const dialog = await dialogNamed(entriesTitle)

    await fillIncomeExcept(dialog)
    await choose(dialog, 'Tipo de honorário', 'Sucumbência')
    await userEvent.click(submitOf(dialog, 'Criar receita'))

    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({
        contractId: 'contrato-moinho',
        feeType: 'sucumbencia',
        kind: 'fee',
      }),
      { mode: 'create', type: 'income' },
    )
  },
)

export const AnEditedSuccessFeeIsKeptAndOffered = entries(
  { kind: 'income', values: lawtechSuccessFeeEditValues },
  async ({ args }) => {
    const dialog = await dialogNamed('Editar lançamento')

    await expect(selectOf(dialog, 'Tipo de honorário')).toHaveAccessibleName(
      'Tipo de honorário: Honorário de êxito',
    )
    await expect(await optionsOf(dialog, 'Tipo de honorário')).toEqual([
      'Contratual',
      'Honorário de êxito',
      'Sucumbência',
    ])

    await userEvent.click(submitOf(dialog, 'Salvar'))
    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({ feeType: 'success', kind: 'fee' }),
      { mode: 'edit', type: 'income' },
    )
  },
)

export const AnIncomeWithoutAContractIsOtherIncome = entries(
  { kind: 'income' },
  async ({ args }) => {
    const dialog = await dialogNamed(entriesTitle)

    await fillIncomeExcept(dialog, 'anchor')
    await choose(dialog, 'Caso ou processo', caseName)
    await userEvent.click(submitOf(dialog, 'Criar receita'))

    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({
        caseId: 'trabalhista-motorista',
        contractId: null,
        feeType: null,
        kind: 'other_income',
      }),
      { mode: 'create', type: 'income' },
    )
  },
)

export const AnIncomeWithAContractAndACaseSavesBoth = entries(
  { kind: 'income' },
  async ({ args }) => {
    const dialog = await dialogNamed(entriesTitle)

    await fillIncomeExcept(dialog)
    await choose(dialog, 'Caso ou processo', caseName)
    await userEvent.click(submitOf(dialog, 'Criar receita'))

    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({
        caseId: 'trabalhista-motorista',
        contractId: 'contrato-moinho',
        kind: 'fee',
      }),
      { mode: 'create', type: 'income' },
    )
  },
)

export const AnEditedReimbursementKeepsItsKind = entries(
  { kind: 'expense', values: lawtechReimbursementEditValues },
  async ({ args }) => {
    const dialog = await dialogNamed('Editar lançamento')

    await userEvent.click(submitOf(dialog, 'Salvar'))
    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({ kind: 'expense_reimbursement' }),
      { mode: 'edit', type: 'expense' },
    )
  },
)

export const InstallmentsAboveOneRenameTheDueDate = entries(
  { kind: 'income' },
  async () => {
    const dialog = await dialogNamed(entriesTitle)

    await expect(dateOf(dialog, 'Vencimento')).toHaveAccessibleName(
      'Vencimento: 1 de dez.',
    )

    await typeInto(dialog, 'Parcelas', '2')
    await expect(dateOf(dialog, 'Primeiro vencimento')).toHaveAccessibleName(
      'Primeiro vencimento: 1 de dez.',
    )
    await expect(
      within(dialog).queryByRole('button', { name: /^Vencimento/ }),
    ).toBeNull()

    await typeInto(dialog, 'Parcelas', '1')
    await expect(dateOf(dialog, 'Vencimento')).toBeVisible()
    await expect(
      within(dialog).queryByRole('button', { name: /^Primeiro vencimento/ }),
    ).toBeNull()
  },
)

export const InstallmentsRefuseFractionsAndAboveTheLimit = entries(
  { kind: 'income' },
  async ({ args }) => {
    const dialog = await dialogNamed(entriesTitle)
    const submit = submitOf(dialog, 'Criar receita')
    const installments = () => fieldOf(dialog, 'Parcelas')

    await fillIncomeExcept(dialog)
    await expect(submit).toBeEnabled()

    await typeInto(dialog, 'Parcelas', '1.5')
    await expect(installments()).toHaveAccessibleDescription(
      'Informe um número de parcelas entre 1 e 120.',
    )
    await expect(submit).toBeDisabled()

    await typeInto(dialog, 'Parcelas', '121')
    await expect(installments()).toHaveAccessibleDescription(issues.range)
    await expect(submit).toBeDisabled()

    await typeInto(dialog, 'Parcelas', '120')
    await noIssue(dialog)
    await expect(submit).toBeEnabled()
    await userEvent.click(submit)

    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({ installments: 120 }),
      { mode: 'create', type: 'income' },
    )
  },
)

export const ZeroInstallmentsAreRefused = entries(
  { kind: 'income' },
  async () => {
    const dialog = await dialogNamed(entriesTitle)

    await fillIncomeExcept(dialog)
    await typeInto(dialog, 'Parcelas', '0')
    await expect(fieldOf(dialog, 'Parcelas')).toHaveAccessibleDescription(
      issues.range,
    )
    await expect(submitOf(dialog, 'Criar receita')).toBeDisabled()
  },
)

export const InstallmentsAboveOneAreReportedWithTheFirstDueDate = entries(
  { kind: 'income' },
  async ({ args }) => {
    const dialog = await dialogNamed(entriesTitle)

    await fillIncomeExcept(dialog)
    await typeInto(dialog, 'Parcelas', '3')
    await pickDay(
      dateOf(dialog, 'Primeiro vencimento'),
      /20 de dezembro de 2026/,
    )
    await expect(dateOf(dialog, 'Primeiro vencimento')).toHaveAccessibleName(
      'Primeiro vencimento: 20 de dez.',
    )
    await userEvent.click(submitOf(dialog, 'Criar receita'))

    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({ dueOn: '2026-12-20', installments: 3 }),
      { mode: 'create', type: 'income' },
    )
  },
)

export const TheSingleCategoryAndTheDefaultAccountComePreselected = entries(
  { categories: lawtechSingleIncomeCategory, kind: 'income' },
  async () => {
    const dialog = await dialogNamed(entriesTitle)

    await expect(selectOf(dialog, 'Categoria')).toHaveAccessibleName(
      'Categoria: Honorários',
    )
    await expect(selectOf(dialog, 'Conta')).toHaveAccessibleName(
      `Conta: ${bank}`,
    )
  },
)

export const SeveralCategoriesStartUnchosen = entries(
  { kind: 'income' },
  async () => {
    const dialog = await dialogNamed(entriesTitle)

    await expect(selectOf(dialog, 'Categoria')).toHaveAccessibleName(
      'Categoria',
    )
    await expect(await optionsOf(dialog, 'Categoria')).toEqual([
      'Honorários',
      'Reembolsos',
    ])
  },
)

export const AnExpenseListsOnlyExpenseCategories = entries(
  { kind: 'expense' },
  async () => {
    const dialog = await dialogNamed(entriesTitle)

    await expect(await optionsOf(dialog, 'Categoria')).toEqual([
      'Custas processuais',
      'Aluguel',
      'Software',
    ])
  },
)

export const TheCurrentUserIsTheDefaultResponsible = entries(
  { kind: 'income' },
  async () => {
    const dialog = await dialogNamed(entriesTitle)

    await expect(selectOf(dialog, 'Responsável')).toHaveAccessibleName(
      'Responsável: Beatriz Nogueira',
    )
  },
)

export const WithoutTheCurrentUserTheResponsibleIsEmpty = entries(
  { currentUserId: null, kind: 'income' },
  async ({ args }) => {
    const dialog = await dialogNamed(entriesTitle)

    await expect(selectOf(dialog, 'Responsável')).toHaveAccessibleName(
      'Responsável: Escolher responsável',
    )

    await fillIncomeExcept(dialog)
    await userEvent.click(submitOf(dialog, 'Criar receita'))
    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({ ownerId: null }),
      { mode: 'create', type: 'income' },
    )
  },
)

export const EntryEditUsesTheEditTitleAndFillsTheFields = entries(
  { editing: true, kind: 'income' },
  async ({ args }) => {
    const dialog = await dialogNamed('Editar lançamento')

    await expect(textOf(dialog, 'Descrição')).toHaveValue(
      'Honorários contratuais de dezembro',
    )
    await expect(textOf(dialog, 'Valor').value).toMatch(/^R\$\s4\.500,00$/)
    await expect(dateOf(dialog, 'Vencimento')).toHaveAccessibleName(
      'Vencimento: 10 de dez.',
    )
    await expect(selectOf(dialog, 'Cliente')).toHaveAccessibleName(
      `Cliente: ${clientName}`,
    )
    await expect(selectOf(dialog, 'Contrato')).toHaveAccessibleName(
      `Contrato: ${contractName}`,
    )
    await expect(selectOf(dialog, 'Categoria')).toHaveAccessibleName(
      'Categoria: Honorários',
    )
    await expect(
      within(dialog).queryByRole('textbox', { name: 'Parcelas' }),
    ).toBeNull()
    await expect(
      within(dialog).queryByRole('button', { name: 'Criar receita' }),
    ).toBeNull()

    const submit = submitOf(dialog, 'Salvar')
    await expect(submit).toBeEnabled()
    await userEvent.click(submit)
    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({
        amountCents: 450000,
        dueOn: '2026-12-10',
        kind: 'fee',
        title: 'Honorários contratuais de dezembro',
      }),
      { mode: 'edit', type: 'income' },
    )
  },
)

export const AnUntouchedDateIsReportedUnchangedInEditMode = entries(
  { editing: true, kind: 'income' },
  async ({ args }) => {
    const dialog = await dialogNamed('Editar lançamento')

    await userEvent.click(dateOf(dialog, 'Vencimento'))
    await expect(
      await screen.findByRole('button', {
        name: /10 de dezembro de 2026, selecionado/,
      }),
    ).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')

    await userEvent.click(submitOf(dialog, 'Salvar'))
    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({ dueOn: '2026-12-10' }),
      { mode: 'edit', type: 'income' },
    )
  },
)

export const ModEnterSavesAValidEntry = entries(
  { kind: 'income' },
  async ({ args }) => {
    const dialog = await dialogNamed(entriesTitle)

    await fillIncomeExcept(dialog)
    await pressModEnter(dialog, 'Valor')

    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({
        amountCents: 450000,
        title: 'Honorários contratuais de dezembro',
      }),
      { mode: 'create', type: 'income' },
    )
    await closed()
  },
)

const saveFailure = 'Não foi possível salvar. Tente de novo.'

const failOnce = <TArgs extends unknown[]>(save: (...args: TArgs) => void) => {
  let calls = 0
  return (...args: TArgs) => {
    save(...args)
    calls += 1
    if (calls === 1) throw new Error(saveFailure)
  }
}

function FlakyEntries({
  onSaveEntry,
}: Readonly<Pick<BehaviorArgs, 'onSaveEntry'>>) {
  const [save] = useState(() => failOnce(onSaveEntry))
  return <ComposedEntriesDialog kind="income" onSave={save} />
}

export const AFailingSaveKeepsTheEntryOpenWithTheFailureAndRetries: Story = {
  render: ({ onSaveEntry }) => <FlakyEntries onSaveEntry={onSaveEntry} />,
  play: async ({ args }) => {
    const dialog = await dialogNamed(entriesTitle)

    await fillIncomeExcept(dialog)
    await userEvent.click(submitOf(dialog, 'Criar receita'))

    await expect(await within(dialog).findByRole('alert')).toHaveTextContent(
      saveFailure,
    )
    await expect(dialog).toBeInTheDocument()
    await expect(args.onSaveEntry).toHaveBeenCalledTimes(1)

    await userEvent.click(submitOf(dialog, 'Criar receita'))
    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(2))
    await closed()
  },
}

export const EscapeClosesTheDialogAndReopeningStartsEmpty = entries(
  { kind: 'income' },
  async ({ args, canvasElement }) => {
    const dialog = await dialogNamed(entriesTitle)

    await typeText(dialog, 'Descrição', 'Rascunho')
    await expect(textOf(dialog, 'Descrição')).toHaveValue('Rascunho')
    await userEvent.keyboard('{Escape}')

    await closed()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false)
    await expect(args.onSaveEntry).not.toHaveBeenCalled()

    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Abrir' }),
    )
    const reopened = await dialogNamed(entriesTitle)
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(true)
    await expect(textOf(reopened, 'Descrição')).toHaveValue('')
  },
)

export const ReopeningAnEditDialogRestoresTheSavedValues = entries(
  { editing: true, kind: 'income' },
  async ({ canvasElement }) => {
    const dialog = await dialogNamed('Editar lançamento')

    await typeText(dialog, 'Descrição', ' alterada')
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Cancelar' }),
    )
    await closed()
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Abrir' }),
    )

    const reopened = await dialogNamed('Editar lançamento')
    await expect(textOf(reopened, 'Descrição')).toHaveValue(
      'Honorários contratuais de dezembro',
    )
  },
)

export const TheDefaultLabelsAreEnglish = entries(
  { kind: 'income', labels: defaultFinanceRecordDialogLabels },
  async () => {
    const dialog = await dialogNamed('New entry')

    await expect(submitOf(dialog, 'Create income')).toBeDisabled()
    await expect(selectOf(dialog, 'Client')).toBeVisible()
  },
)

export const ATransferWithAFutureDateIsRefused = entries(
  { kind: 'transfer', values: lawtechTransferFutureValues },
  async ({ args }) => {
    const dialog = await dialogNamed('Editar transferência')

    await expect(fieldOf(dialog, 'Data')).toHaveAccessibleDescription(
      issues.future,
    )
    await expect(submitOf(dialog, 'Salvar')).toBeDisabled()
    await pressModEnter(dialog, 'Valor')
    await expect(fieldOf(dialog, 'Data')).toHaveAccessibleDescription(
      issues.future,
    )
    await expect(args.onSaveEntry).not.toHaveBeenCalled()

    await pickDayOfPreviousMonth(
      dateOf(dialog, 'Data'),
      /25 de novembro de 2026/,
    )
    await noIssue(dialog)
    await pressModEnter(dialog, 'Valor')
    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({
        accountId: 'itau',
        counterpartAccountId: 'caixa',
        dueOn: '2026-11-25',
      }),
      { mode: 'edit', type: 'transfer' },
    )
    await closed()
  },
)

export const PickingTodayInATransferIsAccepted = entries(
  { kind: 'transfer' },
  async ({ args }) => {
    const dialog = await dialogNamed('Nova transferência')

    await transferSteps.from(dialog)
    await transferSteps.to(dialog)
    await transferSteps.amount(dialog)
    await pickDayOfPreviousMonth(
      dateOf(dialog, 'Data'),
      /25 de novembro de 2026/,
    )
    await expect(dateOf(dialog, 'Data')).toHaveAccessibleName(
      'Data: 25 de nov.',
    )
    await userEvent.click(dateOf(dialog, 'Data'))
    await userEvent.click(
      await screen.findByRole('button', { name: /próximo mês/i }),
    )
    await userEvent.click(
      await screen.findByRole('button', { name: /\b1 de dezembro de 2026/ }),
    )
    await expect(dateOf(dialog, 'Data')).toHaveAccessibleName('Data: 1 de dez.')
    await noIssue(dialog)

    await userEvent.click(submitOf(dialog, 'Transferir'))
    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({ dueOn: '2026-12-01' }),
      { mode: 'create', type: 'transfer' },
    )
  },
)

export const TomorrowInATransferIsRefused = entries(
  { kind: 'transfer', values: lawtechTransferTomorrowValues },
  async ({ args }) => {
    const dialog = await dialogNamed('Editar transferência')

    await expect(fieldOf(dialog, 'Data')).toHaveAccessibleDescription(
      issues.future,
    )
    await expect(submitOf(dialog, 'Salvar')).toBeDisabled()

    await userEvent.click(dateOf(dialog, 'Data'))
    const tomorrow = await screen.findAllByRole('button', {
      name: /2 de dezembro de 2026/,
    })
    for (const day of tomorrow) await expect(day).toBeDisabled()
    await expect(
      screen.getByRole('button', { name: /\b1 de dezembro de 2026/ }),
    ).toBeEnabled()
    await userEvent.keyboard('{Escape}')
    await expect(args.onSaveEntry).not.toHaveBeenCalled()
  },
)

export const TheCalendarMarksTheStoredDayAsSelected = entries(
  { kind: 'income' },
  async () => {
    const dialog = await dialogNamed(entriesTitle)

    await userEvent.click(dateOf(dialog, 'Vencimento'))
    await expect(
      await screen.findByRole('button', {
        name: /1 de dezembro de 2026, selecionado/,
      }),
    ).toBeInTheDocument()
    await expect(
      screen.queryByRole('button', {
        name: /30 de novembro de 2026, selecionado/,
      }),
    ).toBeNull()
    await userEvent.keyboard('{Escape}')
  },
)

export const TheDateClearActionIsInPortuguese = entries(
  { kind: 'income' },
  async () => {
    const dialog = await dialogNamed(entriesTitle)

    await userEvent.click(dateOf(dialog, 'Vencimento'))
    await userEvent.click(await clearDate())

    await expect(dateOf(dialog, 'Vencimento')).toHaveAccessibleName(
      'Vencimento: Escolher vencimento',
    )
  },
)

export const ADueDateIsRequired = entries({ kind: 'income' }, async () => {
  const dialog = await dialogNamed(entriesTitle)
  const submit = submitOf(dialog, 'Criar receita')

  await fillIncomeExcept(dialog)
  await expect(submit).toBeEnabled()
  await userEvent.click(dateOf(dialog, 'Vencimento'))
  await userEvent.click(await clearDate())
  await expect(submit).toBeDisabled()
})

const accountOptionsOf = (dialog: HTMLElement, label: string) =>
  optionsOf(dialog, label)

export const AnExpenseOffersTheCreditCard = entries(
  { kind: 'expense' },
  async () => {
    const dialog = await dialogNamed(entriesTitle)

    await expect(await accountOptionsOf(dialog, 'Conta')).toEqual([
      bank,
      'Banco do Brasil · Banco',
      cash,
      card,
    ])
  },
)

export const AnIncomeNeverOffersTheCreditCard = entries(
  { kind: 'income' },
  async () => {
    const dialog = await dialogNamed(entriesTitle)

    await expect(await accountOptionsOf(dialog, 'Conta')).toEqual([
      bank,
      'Banco do Brasil · Banco',
      cash,
    ])
  },
)

export const ATransferNeverStartsFromTheCreditCard = entries(
  { kind: 'transfer' },
  async () => {
    const dialog = await dialogNamed('Nova transferência')

    await expect(await accountOptionsOf(dialog, 'Conta de origem')).toEqual([
      bank,
      'Banco do Brasil · Banco',
      cash,
    ])
  },
)

export const ATransferOffersTheCreditCardAsDestination = entries(
  { kind: 'transfer' },
  async () => {
    const dialog = await dialogNamed('Nova transferência')

    await expect(await accountOptionsOf(dialog, 'Conta de destino')).toEqual([
      bank,
      'Banco do Brasil · Banco',
      cash,
      card,
    ])
  },
)

export const ATransferFromABankToTheCreditCardPaysTheBill = entries(
  { kind: 'transfer' },
  async ({ args }) => {
    const dialog = await dialogNamed('Nova transferência')

    await choose(dialog, 'Conta de origem', bank)
    await choose(dialog, 'Conta de destino', card)
    await typeInto(dialog, 'Valor', '4.200,00')
    await noIssue(dialog)
    await userEvent.click(submitOf(dialog, 'Transferir'))

    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({
        accountId: 'itau',
        amountCents: 420000,
        counterpartAccountId: 'cartao',
        kind: 'transfer',
      }),
      { mode: 'create', type: 'transfer' },
    )
  },
)

export const AnExpenseOnTheCreditCardSavesItsAccount = entries(
  { kind: 'expense' },
  async ({ args }) => {
    const dialog = await dialogNamed(entriesTitle)

    await fillExpenseExcept(dialog)
    await choose(dialog, 'Conta', card)
    await userEvent.click(submitOf(dialog, 'Criar despesa'))

    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({ accountId: 'cartao', kind: 'expense' }),
      { mode: 'create', type: 'expense' },
    )
  },
)

export const TheCreditCardIsNeverPreselected = entries(
  {
    accounts: withDefaultAccount(lawtechAccounts, 'cartao'),
    kind: 'expense',
  },
  async ({ args }) => {
    const dialog = await dialogNamed(entriesTitle)

    await expect(selectOf(dialog, 'Conta')).toHaveAccessibleName('Conta')
    await fillExpenseExcept(dialog)
    await userEvent.click(submitOf(dialog, 'Criar despesa'))

    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({ accountId: null }),
      { mode: 'create', type: 'expense' },
    )
  },
)

export const WithoutADefaultAccountTheFieldStartsEmpty = entries(
  { accounts: withoutDefaultAccount(lawtechAccounts), kind: 'income' },
  async () => {
    const dialog = await dialogNamed(entriesTitle)

    await expect(selectOf(dialog, 'Conta')).toHaveAccessibleName('Conta')
  },
)
const clientMoneyFill = async (dialog: HTMLElement) => {
  await choose(dialog, 'Cliente', 'Helena Prado')
  await typeInto(dialog, 'Valor', '15.000,00')
}

export const ClientMoneyReceivedNeedsADescriptionAClientAndAnAmount =
  clientMoney({ kind: 'received' }, async () => {
    const dialog = await dialogNamed('Valor de cliente recebido')
    const submit = submitOf(dialog, 'Registrar recebimento')

    await expect(submit).toBeDisabled()
    await typeText(dialog, 'Descrição', 'Valor recebido do alvará')
    await expect(submit).toBeDisabled()
    await choose(dialog, 'Cliente', 'Helena Prado')
    await expect(submit).toBeDisabled()
    await typeInto(dialog, 'Valor', '15.000,00')
    await expect(submit).toBeEnabled()
  })

export const ClientMoneyReceivedReportsClientMoneyIn = clientMoney(
  { kind: 'received' },
  async ({ args }) => {
    const dialog = await dialogNamed('Valor de cliente recebido')

    await typeText(dialog, 'Descrição', 'Valor recebido do alvará')
    await clientMoneyFill(dialog)
    await choose(dialog, 'Caso ou processo', 'Inventário de Joaquim Prado')
    await userEvent.click(submitOf(dialog, 'Registrar recebimento'))

    await waitFor(() => expect(args.onSaveClientMoney).toHaveBeenCalledTimes(1))
    await expect(args.onSaveClientMoney).toHaveBeenCalledWith(
      {
        accountId: 'itau',
        amountCents: 1500000,
        caseId: 'inventario-prado',
        clientId: 'helena',
        dueOn: '2026-12-01',
        kind: 'client_money_in',
        ownerId: 'beatriz',
        title: 'Valor recebido do alvará',
      },
      { mode: 'create', type: 'received' },
    )
    await closed()
  },
)

export const ClientMoneyTransferReportsClientMoneyOut = clientMoney(
  { kind: 'transfer' },
  async ({ args }) => {
    const dialog = await dialogNamed('Repasse ao cliente')

    await typeText(dialog, 'Descrição', 'Repasse à herdeira')
    await clientMoneyFill(dialog)
    await userEvent.click(submitOf(dialog, 'Registrar repasse'))

    await waitFor(() => expect(args.onSaveClientMoney).toHaveBeenCalledTimes(1))
    await expect(args.onSaveClientMoney).toHaveBeenCalledWith(
      {
        accountId: 'itau',
        amountCents: 1500000,
        caseId: null,
        clientId: 'helena',
        dueOn: '2026-12-01',
        kind: 'client_money_out',
        ownerId: 'beatriz',
        title: 'Repasse à herdeira',
      },
      { mode: 'create', type: 'transfer' },
    )
  },
)

export const ClientMoneyNeverOffersTheCreditCard = clientMoney(
  { kind: 'received' },
  async () => {
    const dialog = await dialogNamed('Valor de cliente recebido')

    await expect(await optionsOf(dialog, 'Conta')).toEqual([
      bank,
      'Banco do Brasil · Banco',
      cash,
    ])
  },
)

export const ClientMoneyReceivedRefusesAFutureDate = clientMoney(
  {
    kind: 'received',
    values: {
      amountCents: 5000,
      clientId: 'helena',
      dueOn: '2026-12-20',
      title: 'Repasse',
    },
  },
  async ({ args }) => {
    const dialog = await dialogNamed('Editar valor de cliente recebido')

    await expect(fieldOf(dialog, 'Recebido em')).toHaveAccessibleDescription(
      issues.future,
    )
    await expect(submitOf(dialog, 'Salvar')).toBeDisabled()
    await expect(args.onSaveClientMoney).not.toHaveBeenCalled()
  },
)

export const ClientMoneyTransferAcceptsAFutureDate = clientMoney(
  {
    kind: 'transfer',
    values: {
      amountCents: 5000,
      clientId: 'helena',
      dueOn: '2026-12-20',
      title: 'Repasse',
    },
  },
  async ({ args }) => {
    const dialog = await dialogNamed('Editar repasse ao cliente')

    await noIssue(dialog)
    await userEvent.click(submitOf(dialog, 'Salvar'))
    await waitFor(() => expect(args.onSaveClientMoney).toHaveBeenCalledTimes(1))
    await expect(args.onSaveClientMoney).toHaveBeenCalledWith(
      expect.objectContaining({
        dueOn: '2026-12-20',
        kind: 'client_money_out',
      }),
      { mode: 'edit', type: 'transfer' },
    )
  },
)

export const ClientMoneyEditFillsTheFieldsAndKeepsTheKind = clientMoney(
  { editing: true, kind: 'received' },
  async ({ args }) => {
    const dialog = await dialogNamed('Editar valor de cliente recebido')

    await expect(textOf(dialog, 'Descrição')).toHaveValue(
      'Valor recebido do alvará',
    )
    await expect(selectOf(dialog, 'Cliente')).toHaveAccessibleName(
      'Cliente: Helena Prado',
    )
    await expect(textOf(dialog, 'Valor').value).toMatch(/^R\$\s15\.000,00$/)
    await expect(dateOf(dialog, 'Recebido em')).toHaveAccessibleName(
      'Recebido em: 20 de nov.',
    )
    await userEvent.click(submitOf(dialog, 'Salvar'))
    await waitFor(() => expect(args.onSaveClientMoney).toHaveBeenCalledTimes(1))
    await expect(args.onSaveClientMoney).toHaveBeenCalledWith(
      expect.objectContaining({
        amountCents: 1500000,
        dueOn: '2026-11-20',
        kind: 'client_money_in',
      }),
      { mode: 'edit', type: 'received' },
    )
  },
)

type CaseExpenseField = 'account' | 'amount' | 'description'

const caseExpenseSteps: Record<
  CaseExpenseField,
  (dialog: HTMLElement) => Promise<void>
> = {
  account: (dialog) => choose(dialog, 'Conta', bank),
  amount: (dialog) => typeInto(dialog, 'Valor', '412,50'),
  description: (dialog) =>
    typeText(dialog, 'Descrição', 'Custas de distribuição'),
}

const caseExpenseNeeds = (missing: CaseExpenseField): Story =>
  caseExpenses(
    { accounts: withoutDefaultAccount(lawtechAccounts) },
    async () => {
      const dialog = await dialogNamed('Nova despesa')
      const submit = submitOf(dialog, 'Adicionar despesa')

      await expect(submit).toBeDisabled()
      for (const [field, step] of Object.entries(caseExpenseSteps)) {
        if (field !== missing) await step(dialog)
      }
      await expect(submit).toBeDisabled()
      await caseExpenseSteps[missing](dialog)
      await expect(submit).toBeEnabled()
    },
  )

export const CaseExpenseNeedsADescription = caseExpenseNeeds('description')
export const CaseExpenseNeedsAnAccount = caseExpenseNeeds('account')
export const CaseExpenseNeedsAnAmount = caseExpenseNeeds('amount')

export const CaseExpenseRefusesAZeroAmount = caseExpenses({}, async () => {
  const dialog = await dialogNamed('Nova despesa')
  const submit = submitOf(dialog, 'Adicionar despesa')

  await caseExpenseSteps.description(dialog)
  await typeInto(dialog, 'Valor', '0')
  await expect(amountOf(dialog)).toHaveAccessibleDescription(issues.notPositive)
  await expect(submit).toBeDisabled()

  await typeInto(dialog, 'Valor', '0,01')
  await expect(submit).toBeEnabled()
})

const receipt = (lastModified: number) =>
  new File(['comprovante'], 'custas.pdf', {
    lastModified,
    type: 'application/pdf',
  })

export const CaseExpenseSavesTheExactValues = caseExpenses(
  {},
  async ({ args }) => {
    const dialog = await dialogNamed('Nova despesa')

    await caseExpenseSteps.description(dialog)
    await caseExpenseSteps.amount(dialog)
    await choose(dialog, 'Categoria', 'Custas processuais')
    await userEvent.click(
      within(dialog).getByRole('switch', { name: 'Reembolsável pelo cliente' }),
    )
    await userEvent.upload(within(dialog).getByLabelText('Comprovantes'), [
      receipt(1),
    ])
    await userEvent.click(submitOf(dialog, 'Adicionar despesa'))

    await waitFor(() => expect(args.onSaveCaseExpense).toHaveBeenCalledTimes(1))
    const [values] = mocked(args.onSaveCaseExpense).mock.calls[0] ?? []
    await expect({
      ...values,
      receipts: values?.receipts.map(({ name, type }) => ({ name, type })),
    }).toEqual({
      accountId: 'itau',
      amountCents: 41250,
      caseId: 'trabalhista-motorista',
      categoryId: 'custas',
      costCenterId: null,
      dueOn: '2026-12-01',
      kind: 'expense',
      receipts: [{ name: 'custas.pdf', type: 'application/pdf' }],
      reimbursable: true,
      title: 'Custas de distribuição',
    })
  },
)

export const ReimbursableIsDisabledWithItsHintWhenTheCaseHasNoContract =
  caseExpenses({ canReimburse: false }, async ({ args }) => {
    const dialog = await dialogNamed('Nova despesa')
    const reimbursable = within(dialog).getByRole('switch', {
      name: 'Reembolsável pelo cliente',
    })

    await expect(reimbursable).toHaveAttribute('aria-disabled', 'true')
    await expect(reimbursable).toHaveAccessibleDescription(
      'Vincule um contrato ao caso para reembolsar.',
    )

    await caseExpenseSteps.description(dialog)
    await caseExpenseSteps.amount(dialog)
    await userEvent.click(submitOf(dialog, 'Adicionar despesa'))
    await waitFor(() => expect(args.onSaveCaseExpense).toHaveBeenCalledTimes(1))
    await expect(args.onSaveCaseExpense).toHaveBeenCalledWith(
      expect.objectContaining({ reimbursable: false }),
    )
  })

export const ReimbursableIsEnabledWithoutAHintWhenTheCaseHasAContract =
  caseExpenses({}, async () => {
    const dialog = await dialogNamed('Nova despesa')
    const reimbursable = within(dialog).getByRole('switch', {
      name: 'Reembolsável pelo cliente',
    })

    await expect(reimbursable).not.toHaveAttribute('aria-disabled', 'true')
    await expect(reimbursable).not.toHaveAccessibleDescription()
    await userEvent.click(reimbursable)
    await expect(reimbursable).toBeChecked()
  })

export const AttachingTheSameFileTwiceKeepsOne = caseExpenses({}, async () => {
  const dialog = await dialogNamed('Nova despesa')
  const input = within(dialog).getByLabelText('Comprovantes')

  await userEvent.upload(input, [receipt(1)])
  await expect(
    await within(dialog).findAllByRole('button', {
      name: 'Remover custas.pdf',
    }),
  ).toHaveLength(1)

  await userEvent.upload(input, [receipt(1)])
  await expect(
    within(dialog).getAllByRole('button', { name: 'Remover custas.pdf' }),
  ).toHaveLength(1)

  await userEvent.upload(input, [receipt(2)])
  await expect(
    await within(dialog).findAllByRole('button', {
      name: 'Remover custas.pdf',
    }),
  ).toHaveLength(2)
})

export const AFuturePaidDateShowsTheMessageAndBlocksTheSubmit = caseExpenses(
  { values: lawtechCaseExpenseFutureValues },
  async ({ args }) => {
    const dialog = await dialogNamed('Editar despesa')

    await expect(fieldOf(dialog, 'Pago em')).toHaveAccessibleDescription(
      issues.future,
    )
    await expect(submitOf(dialog, 'Salvar')).toBeDisabled()
    await pressModEnter(dialog, 'Valor')
    await expect(fieldOf(dialog, 'Pago em')).toHaveAccessibleDescription(
      issues.future,
    )
    await expect(dialog).toBeInTheDocument()
    await expect(args.onSaveCaseExpense).not.toHaveBeenCalled()

    await pickDayOfPreviousMonth(
      dateOf(dialog, 'Pago em'),
      /18 de novembro de 2026/,
    )
    await noIssue(dialog)
    await pressModEnter(dialog, 'Valor')
    await waitFor(() => expect(args.onSaveCaseExpense).toHaveBeenCalledTimes(1))
    await expect(args.onSaveCaseExpense).toHaveBeenCalledWith(
      expect.objectContaining({ dueOn: '2026-11-18' }),
    )
    await closed()
  },
)

export const PickingTodayInACaseExpenseIsAccepted = caseExpenses(
  {},
  async ({ args }) => {
    const dialog = await dialogNamed('Nova despesa')

    await caseExpenseSteps.description(dialog)
    await caseExpenseSteps.amount(dialog)
    await pickDayOfPreviousMonth(
      dateOf(dialog, 'Pago em'),
      /18 de novembro de 2026/,
    )
    await expect(dateOf(dialog, 'Pago em')).toHaveAccessibleName(
      'Pago em: 18 de nov.',
    )
    await userEvent.click(dateOf(dialog, 'Pago em'))
    await userEvent.click(
      await screen.findByRole('button', { name: /próximo mês/i }),
    )
    await userEvent.click(
      await screen.findByRole('button', { name: /\b1 de dezembro de 2026/ }),
    )
    await expect(dateOf(dialog, 'Pago em')).toHaveAccessibleName(
      'Pago em: 1 de dez.',
    )
    await noIssue(dialog)

    await userEvent.click(submitOf(dialog, 'Adicionar despesa'))
    await waitFor(() => expect(args.onSaveCaseExpense).toHaveBeenCalledTimes(1))
    await expect(args.onSaveCaseExpense).toHaveBeenCalledWith(
      expect.objectContaining({ dueOn: '2026-12-01' }),
    )
  },
)

export const TomorrowInACaseExpenseIsRefused = caseExpenses(
  { values: lawtechCaseExpenseTomorrowValues },
  async ({ args }) => {
    const dialog = await dialogNamed('Editar despesa')

    await expect(fieldOf(dialog, 'Pago em')).toHaveAccessibleDescription(
      issues.future,
    )
    await expect(submitOf(dialog, 'Salvar')).toBeDisabled()

    await userEvent.click(dateOf(dialog, 'Pago em'))
    const tomorrow = await screen.findAllByRole('button', {
      name: /2 de dezembro de 2026/,
    })
    for (const day of tomorrow) await expect(day).toBeDisabled()
    await expect(
      screen.getByRole('button', { name: /\b1 de dezembro de 2026/ }),
    ).toBeEnabled()
    await userEvent.keyboard('{Escape}')
    await expect(args.onSaveCaseExpense).not.toHaveBeenCalled()
  },
)

export const CaseExpenseEditUsesTheEditTitleAndFillsTheFields = caseExpenses(
  { editing: true },
  async ({ args }) => {
    const dialog = await dialogNamed('Editar despesa')

    await expect(textOf(dialog, 'Descrição')).toHaveValue(
      'Autenticação em cartório',
    )
    await expect(textOf(dialog, 'Valor').value).toMatch(/^R\$\s86,40$/)
    await expect(selectOf(dialog, 'Categoria')).toHaveAccessibleName(
      'Categoria: Custas processuais',
    )
    await expect(dateOf(dialog, 'Pago em')).toHaveAccessibleName(
      'Pago em: 18 de nov.',
    )
    await expect(
      within(dialog).queryByRole('button', { name: 'Adicionar despesa' }),
    ).toBeNull()

    await userEvent.click(submitOf(dialog, 'Salvar'))
    await waitFor(() => expect(args.onSaveCaseExpense).toHaveBeenCalledTimes(1))
    await expect(args.onSaveCaseExpense).toHaveBeenCalledWith({
      accountId: 'itau',
      amountCents: 8640,
      caseId: 'trabalhista-motorista',
      categoryId: 'custas',
      costCenterId: null,
      dueOn: '2026-11-18',
      kind: 'expense',
      receipts: [],
      reimbursable: false,
      title: 'Autenticação em cartório',
    })
  },
)

export const ModEnterSavesAValidCaseExpense = caseExpenses(
  {},
  async ({ args }) => {
    const dialog = await dialogNamed('Nova despesa')

    await caseExpenseSteps.description(dialog)
    await caseExpenseSteps.amount(dialog)
    await pressModEnter(dialog, 'Valor')

    await waitFor(() => expect(args.onSaveCaseExpense).toHaveBeenCalledTimes(1))
    await expect(args.onSaveCaseExpense).toHaveBeenCalledWith(
      expect.objectContaining({
        amountCents: 41250,
        title: 'Custas de distribuição',
      }),
    )
    await closed()
  },
)

export const CaseExpensesListNoIncomeCategory = caseExpenses({}, async () => {
  const dialog = await dialogNamed('Nova despesa')

  await expect(await optionsOf(dialog, 'Categoria')).toEqual([
    'Custas processuais',
    'Aluguel',
    'Software',
  ])
})

export const ACaseExpenseOffersTheCreditCard = caseExpenses({}, async () => {
  const dialog = await dialogNamed('Nova despesa')

  await expect(await optionsOf(dialog, 'Conta')).toEqual([
    bank,
    'Banco do Brasil · Banco',
    cash,
    card,
  ])
})

const alvaraPreview = {
  accountId: 'itau',
  amountCents: 10000000,
  receivedOn: '2026-12-01',
  sucumbenciaCents: null,
  sucumbenciaPayerId: null,
}

const alvaraTitle = 'Registrar alvará'
const confirmation = 'Confirmar divisão'
const reimbursementLine = 'Reembolso de despesa: Custas de preparo do recurso'
const savedDivision = {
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

export const NoPreviewIsRequestedForAnInvalidAmount = alvaras(
  {},
  async ({ args }) => {
    const dialog = await dialogNamed(alvaraTitle)

    await typeInto(dialog, 'Valor', '0')
    await typeInto(dialog, 'Valor', '-50')
    await elapsed(400)
    await expect(args.onPreview).toHaveBeenCalledTimes(0)
    await expect(submitOf(dialog, confirmation)).toBeDisabled()

    await typeInto(dialog, 'Valor', '100.000,00')
    await waitFor(() => expect(args.onPreview).toHaveBeenCalledTimes(1))
    await expect(args.onPreview).toHaveBeenCalledWith(alvaraPreview)
    await divisionOf(dialog)
    await elapsed(400)
    await expect(args.onPreview).toHaveBeenCalledTimes(1)
  },
)

export const OnePreviewIsRequestedWithTheExactInputAfterTheDebounce = alvaras(
  { previewDelayMs: 400 },
  async ({ args }) => {
    const dialog = await dialogNamed(alvaraTitle)

    await typeInto(dialog, 'Valor', '100.000,00')
    await expect(args.onPreview).not.toHaveBeenCalled()

    await waitFor(() => expect(args.onPreview).toHaveBeenCalledTimes(1), {
      timeout: 3000,
    })
    await expect(args.onPreview).toHaveBeenCalledWith(alvaraPreview)
    await divisionOf(dialog)
    await expect(args.onAnswered).toHaveBeenCalledTimes(1)
    await elapsed(800)
    await expect(args.onPreview).toHaveBeenCalledTimes(1)
  },
)

export const ThePreviewCarriesTheSucumbenciaWhenFilled = alvaras(
  { answerDelayMs: 10000 },
  async ({ args }) => {
    const dialog = await dialogNamed(alvaraTitle)

    await typeInto(dialog, 'Valor', '100.000,00')
    await typeInto(dialog, 'Sucumbência', '10.000,00')
    await choose(dialog, 'Pagador da sucumbência', 'Banco Meridional S.A.')

    await waitFor(() =>
      expect(args.onPreview).toHaveBeenLastCalledWith({
        ...alvaraPreview,
        sucumbenciaCents: 1000000,
        sucumbenciaPayerId: 'meridional',
      }),
    )
  },
)

export const TheDivisionShowsOnlyAfterTheConsumerAnswers = alvaras(
  { answerDelayMs: 400 },
  async () => {
    const dialog = await dialogNamed(alvaraTitle)
    const confirm = submitOf(dialog, confirmation)

    await expect(
      within(dialog).queryByRole('region', { name: 'Divisão do alvará' }),
    ).toBeNull()
    await expect(confirm).toBeDisabled()

    await typeInto(dialog, 'Valor', '100.000,00')
    await expect(
      await within(dialog).findByText('Calculando a divisão…'),
    ).toBeVisible()
    await expect(confirm).toBeDisabled()

    const division = await divisionOf(dialog)
    const amountOfLine = (name: string) =>
      division
        .getByRole<HTMLInputElement>('textbox', { name })
        .value.replace(/\s/g, ' ')
    await expect(amountOfLine('Honorário de êxito')).toBe('R$ 30.000,00')
    await expect(division.getByText('30%')).toBeVisible()
    await expect(division.getByText(reimbursementLine)).toBeVisible()
    await expect(amountOfLine('Sucumbência')).toBe('R$ 10.000,00')
    await expect(amountOfLine('Repasse ao cliente')).toBe('R$ 58.750,00')
    await expect(
      division.getByRole('button', { name: /^Vencimento do repasse/ }),
    ).toHaveAccessibleName('Vencimento do repasse: 15 de dez.')
    await expect(within(dialog).queryByText('Calculando a divisão…')).toBeNull()
    await expect(confirm).toBeEnabled()
  },
)

export const ConfirmingReportsTheDivisionAsAnswered = alvaras(
  {},
  async ({ args }) => {
    const dialog = await dialogNamed(alvaraTitle)

    await typeInto(dialog, 'Valor', '100.000,00')
    await divisionOf(dialog)
    await userEvent.click(submitOf(dialog, confirmation))

    await waitFor(() => expect(args.onSaveAlvara).toHaveBeenCalledTimes(1))
    await expect(args.onSaveAlvara).toHaveBeenCalledWith(
      {
        accountId: 'itau',
        alvaraNumber: null,
        amountCents: 10000000,
        caseId: 'inventario-prado',
        receivedOn: '2026-12-01',
        sucumbenciaCents: null,
        sucumbenciaPayerId: null,
      },
      { ...savedDivision, forInput: alvaraPreview },
    )
  },
)

export const EditingLinesReportsTheEditedDivision = alvaras(
  {},
  async ({ args }) => {
    const dialog = await dialogNamed(alvaraTitle)

    await typeInto(dialog, 'Valor', '100.000,00')
    const division = await divisionOf(dialog)
    await typeInto(dialog, 'Repasse ao cliente', '60.000,00')
    await userEvent.click(
      division.getByRole('button', {
        name: 'Remover Custas de preparo do recurso',
      }),
    )
    await expect(division.queryByText(reimbursementLine)).toBeNull()

    await userEvent.click(submitOf(dialog, confirmation))
    await waitFor(() => expect(args.onSaveAlvara).toHaveBeenCalledTimes(1))
    await expect(args.onSaveAlvara).toHaveBeenCalledWith(
      expect.objectContaining({ amountCents: 10000000 }),
      expect.objectContaining({
        reimbursements: [],
        remainder: { amountCents: 6000000, dueOn: '2026-12-15' },
      }),
    )
  },
)

export const EditingTheSuccessFeeAmountHidesItsPercent = alvaras(
  {},
  async ({ args }) => {
    const dialog = await dialogNamed(alvaraTitle)

    await typeInto(dialog, 'Valor', '100.000,00')
    const division = await divisionOf(dialog)
    await expect(division.getByText('30%')).toBeVisible()

    await typeInto(dialog, 'Honorário de êxito', '25.000,00')
    await waitFor(() => expect(division.queryByText('30%')).toBeNull())
    await expect(
      division.getByRole('textbox', { name: 'Honorário de êxito' }),
    ).toBeVisible()

    await userEvent.click(submitOf(dialog, confirmation))
    await waitFor(() => expect(args.onSaveAlvara).toHaveBeenCalledTimes(1))
    await expect(args.onSaveAlvara).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({
        successFee: { amountCents: 2500000, percent: null },
      }),
    )
  },
)

export const EditingTheTransferDueDateAndTheSucumbenciaLineIsReported = alvaras(
  {},
  async ({ args }) => {
    const dialog = await dialogNamed(alvaraTitle)

    await typeInto(dialog, 'Valor', '100.000,00')
    const region = await divisionRegion(dialog)
    await typeInto(region, 'Sucumbência', '8.000,00')
    await pickDay(
      within(region).getByRole('button', { name: /^Vencimento do repasse/ }),
      /20 de dezembro de 2026/,
    )
    await expect(
      within(region).getByRole('button', { name: /^Vencimento do repasse/ }),
    ).toHaveAccessibleName('Vencimento do repasse: 20 de dez.')
    await userEvent.click(submitOf(dialog, confirmation))

    await waitFor(() => expect(args.onSaveAlvara).toHaveBeenCalledTimes(1))
    await expect(args.onSaveAlvara).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({
        remainder: { amountCents: 5875000, dueOn: '2026-12-20' },
        sucumbencia: { amountCents: 800000, payer: 'Banco Meridional S.A.' },
      }),
    )
  },
)

export const ABlankDivisionAmountIsReportedAsZero = alvaras(
  {},
  async ({ args }) => {
    const dialog = await dialogNamed(alvaraTitle)

    await typeInto(dialog, 'Valor', '100.000,00')
    const region = await divisionRegion(dialog)
    await typeInto(region, 'Repasse ao cliente', '')
    await typeInto(region, 'Sucumbência', '')
    await userEvent.click(submitOf(dialog, confirmation))

    await waitFor(() => expect(args.onSaveAlvara).toHaveBeenCalledTimes(1))
    await expect(args.onSaveAlvara).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({
        remainder: { amountCents: 0, dueOn: '2026-12-15' },
        sucumbencia: { amountCents: 0, payer: 'Banco Meridional S.A.' },
      }),
    )
  },
)

export const ChangingTheAmountLocksConfirmUntilTheNewDivisionArrives = alvaras(
  { answerDelayMs: 500 },
  async ({ args }) => {
    const dialog = await dialogNamed(alvaraTitle)
    const confirm = submitOf(dialog, confirmation)

    await typeInto(dialog, 'Valor', '100.000,00')
    await waitFor(() => expect(confirm).toBeEnabled(), { timeout: 3000 })

    await typeInto(dialog, 'Valor', '120.000,00')
    await expect(confirm).toBeDisabled()
    await pressModEnter(dialog, 'Valor')
    await expect(dialog).toBeInTheDocument()
    await expect(confirm).toBeDisabled()
    await expect(args.onSaveAlvara).not.toHaveBeenCalled()

    await waitFor(() => expect(args.onPreview).toHaveBeenCalledTimes(2))
    await expect(args.onPreview).toHaveBeenLastCalledWith({
      ...alvaraPreview,
      amountCents: 12000000,
    })
    await expect(
      await within(dialog).findByText('Calculando a divisão…'),
    ).toBeVisible()
    await expect(confirm).toBeDisabled()
    await pressModEnter(dialog, 'Valor')
    await expect(
      within(dialog).getByText('Calculando a divisão…'),
    ).toBeVisible()
    await expect(args.onSaveAlvara).not.toHaveBeenCalled()

    await waitFor(() => expect(confirm).toBeEnabled(), { timeout: 3000 })
    await pressModEnter(dialog, 'Valor')
    await waitFor(() => expect(args.onSaveAlvara).toHaveBeenCalledTimes(1))
    await expect(args.onSaveAlvara).toHaveBeenCalledWith(
      expect.objectContaining({ amountCents: 12000000 }),
      expect.anything(),
    )
  },
)

export const ChangingTheAccountLocksConfirmUntilTheNewDivisionArrives = alvaras(
  { answerDelayMs: 500 },
  async ({ args }) => {
    const dialog = await dialogNamed(alvaraTitle)
    const confirm = submitOf(dialog, confirmation)

    await typeInto(dialog, 'Valor', '100.000,00')
    await waitFor(() => expect(confirm).toBeEnabled(), { timeout: 3000 })

    await choose(dialog, 'Conta', cash)
    await expect(confirm).toBeDisabled()
    await waitFor(() => expect(args.onPreview).toHaveBeenCalledTimes(2))
    await expect(args.onPreview).toHaveBeenLastCalledWith({
      ...alvaraPreview,
      accountId: 'caixa',
    })
    await expect(
      await within(dialog).findByText('Calculando a divisão…'),
    ).toBeVisible()
    await expect(confirm).toBeDisabled()

    await waitFor(() => expect(confirm).toBeEnabled(), { timeout: 3000 })
    await userEvent.click(confirm)
    await waitFor(() => expect(args.onSaveAlvara).toHaveBeenCalledTimes(1))
    await expect(args.onSaveAlvara).toHaveBeenCalledWith(
      expect.objectContaining({ accountId: 'caixa' }),
      expect.anything(),
    )
  },
)

export const AnAnswerForAnOlderInputStaysHidden = alvaras(
  { answer: 'stale' },
  async ({ args }) => {
    const dialog = await dialogNamed(alvaraTitle)
    const confirm = submitOf(dialog, confirmation)

    await typeInto(dialog, 'Valor', '100.000,00')
    await divisionOf(dialog)
    await expect(confirm).toBeEnabled()

    await typeInto(dialog, 'Valor', '120.000,00')
    await waitFor(() => expect(args.onPreview).toHaveBeenCalledTimes(2))
    await waitFor(() => expect(args.onAnswered).toHaveBeenCalledTimes(2))
    await expect(
      within(dialog).queryByRole('region', { name: 'Divisão do alvará' }),
    ).toBeNull()
    await expect(confirm).toBeDisabled()
    await pressModEnter(dialog, 'Valor')
    await expect(args.onSaveAlvara).not.toHaveBeenCalled()
  },
)

export const ADivisionErrorShowsAndKeepsConfirmLocked = alvaras(
  { answer: 'error-then-division' },
  async ({ args }) => {
    const dialog = await dialogNamed(alvaraTitle)

    await typeInto(dialog, 'Valor', '100.000,00')
    await expect(await within(dialog).findByRole('alert')).toHaveTextContent(
      'Não foi possível calcular a divisão do alvará.',
    )
    await expect(
      within(dialog).queryByRole('region', { name: 'Divisão do alvará' }),
    ).toBeNull()
    await expect(submitOf(dialog, confirmation)).toBeDisabled()
    await pressModEnter(dialog, 'Valor')
    await expect(await within(dialog).findByRole('alert')).toBeVisible()
    await expect(dialog).toBeInTheDocument()
    await expect(args.onSaveAlvara).not.toHaveBeenCalled()

    await typeInto(dialog, 'Valor', '120.000,00')
    await divisionOf(dialog)
    await expect(within(dialog).queryByRole('alert')).toBeNull()
    await pressModEnter(dialog, 'Valor')
    await waitFor(() => expect(args.onSaveAlvara).toHaveBeenCalledTimes(1))
    await expect(args.onSaveAlvara).toHaveBeenCalledWith(
      expect.objectContaining({ amountCents: 12000000 }),
      expect.anything(),
    )
    await closed()
  },
)

export const ReopeningShowsNoPreviousDivisionAndAsksAgain = alvaras(
  {},
  async ({ args, canvasElement }) => {
    const dialog = await dialogNamed(alvaraTitle)

    await typeInto(dialog, 'Valor', '100.000,00')
    await divisionOf(dialog)
    await expect(args.onPreview).toHaveBeenCalledTimes(1)

    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Cancelar' }),
    )
    await closed()
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Abrir' }),
    )

    const reopened = await dialogNamed(alvaraTitle)
    await expect(
      within(reopened).queryByRole('region', { name: 'Divisão do alvará' }),
    ).toBeNull()
    await expect(submitOf(reopened, confirmation)).toBeDisabled()
    await expect(args.onPreview).toHaveBeenCalledTimes(1)

    await typeInto(reopened, 'Valor', '100.000,00')
    await waitFor(() => expect(args.onPreview).toHaveBeenCalledTimes(2))
    await expect(args.onPreview).toHaveBeenLastCalledWith(alvaraPreview)
    await divisionOf(reopened)
    await expect(submitOf(reopened, confirmation)).toBeEnabled()
  },
)

function FlakyAlvaras({
  onPreview,
  onSaveAlvara,
}: Readonly<Pick<BehaviorArgs, 'onPreview' | 'onSaveAlvara'>>) {
  const [save] = useState(() => failOnce(onSaveAlvara))
  return (
    <ComposedAlvarasDialog
      onPreview={onPreview}
      onSave={save}
      previewDelayMs={60}
    />
  )
}

export const AFailingSaveKeepsTheAlvaraOpenWithTheFailureAndRetries: Story = {
  render: ({ onPreview, onSaveAlvara }) => (
    <FlakyAlvaras onPreview={onPreview} onSaveAlvara={onSaveAlvara} />
  ),
  play: async ({ args }) => {
    const dialog = await dialogNamed(alvaraTitle)

    await typeInto(dialog, 'Valor', '100.000,00')
    await divisionOf(dialog)
    await userEvent.click(submitOf(dialog, confirmation))

    await expect(await within(dialog).findByRole('alert')).toHaveTextContent(
      saveFailure,
    )
    await expect(dialog).toBeInTheDocument()
    await expect(args.onSaveAlvara).toHaveBeenCalledTimes(1)

    await userEvent.click(submitOf(dialog, confirmation))
    await waitFor(() => expect(args.onSaveAlvara).toHaveBeenCalledTimes(2))
    await closed()
  },
}

export const TheDateClearActionIsInPortugueseInTheDivision = alvaras(
  {},
  async () => {
    const dialog = await dialogNamed(alvaraTitle)

    await typeInto(dialog, 'Valor', '100.000,00')
    const region = await divisionRegion(dialog)
    await expect(submitOf(dialog, confirmation)).toBeEnabled()

    await userEvent.click(
      within(region).getByRole('button', { name: /^Vencimento do repasse/ }),
    )
    await userEvent.click(await clearDate())

    await expect(submitOf(dialog, confirmation)).toBeDisabled()
  },
)

export const AnAlvaraNeverOffersTheCreditCard = alvaras({}, async () => {
  const dialog = await dialogNamed(alvaraTitle)

  await expect(await optionsOf(dialog, 'Conta')).toEqual([
    bank,
    'Banco do Brasil · Banco',
    cash,
  ])
})

export const AnAlvaraCannotBeReceivedInTheFuture = alvaras({}, async () => {
  const dialog = await dialogNamed(alvaraTitle)

  await userEvent.click(dateOf(dialog, 'Recebido em'))
  const tomorrow = await screen.findAllByRole('button', {
    name: /2 de dezembro de 2026/,
  })
  for (const day of tomorrow) await expect(day).toBeDisabled()
  await userEvent.keyboard('{Escape}')
})

const paymentTitle = 'Novo pagamento'
const registerPayment = 'Registrar pagamento'

type PaymentField = 'amount' | 'client' | 'description'

const fintechPaymentSteps: Record<
  PaymentField,
  (dialog: HTMLElement) => Promise<void>
> = {
  amount: (dialog) => typeInto(dialog, 'Valor', '189,90'),
  client: (dialog) => typeInto(dialog, 'Cliente', 'Juliana Ferraz'),
  description: (dialog) =>
    typeText(dialog, 'Descrição', 'Pedido #58213 · Loja Vila Verde'),
}

const fillFintechPayment = async (dialog: HTMLElement) => {
  for (const step of Object.values(fintechPaymentSteps)) await step(dialog)
}

const fintechPaymentNeeds = (missing: PaymentField): Story =>
  payments({ category: 'fintech' }, async () => {
    const dialog = await dialogNamed(paymentTitle)
    const submit = submitOf(dialog, registerPayment)

    await expect(submit).toBeDisabled()
    for (const [field, step] of Object.entries(fintechPaymentSteps)) {
      if (field !== missing) await step(dialog)
    }
    await expect(submit).toBeDisabled()
    await fintechPaymentSteps[missing](dialog)
    await expect(submit).toBeEnabled()
  })

export const FintechPaymentNeedsADescription =
  fintechPaymentNeeds('description')
export const FintechPaymentNeedsAClient = fintechPaymentNeeds('client')
export const FintechPaymentNeedsAnAmount = fintechPaymentNeeds('amount')

export const FintechPaymentSavesTheExactValues = payments(
  { category: 'fintech' },
  async ({ args }) => {
    const dialog = await dialogNamed(paymentTitle)

    await fillFintechPayment(dialog)
    await userEvent.click(submitOf(dialog, registerPayment))

    await waitFor(() => expect(args.onSavePayment).toHaveBeenCalledTimes(1))
    await expect(args.onSavePayment).toHaveBeenCalledWith(
      {
        amountCents: 18990,
        client: 'Juliana Ferraz',
        lastFour: null,
        method: 'pix',
        occurredAt: '2026-12-01',
        status: 'settled',
        title: 'Pedido #58213 · Loja Vila Verde',
      },
      { mode: 'create' },
    )
    await closed()
  },
)

export const SaasPaymentPicksTheClientFromTheList = payments(
  { category: 'saas' },
  async ({ args }) => {
    const dialog = await dialogNamed(paymentTitle)
    const submit = submitOf(dialog, registerPayment)

    await typeText(dialog, 'Descrição', 'Fatura de dezembro · 25 licenças')
    await typeInto(dialog, 'Valor', '899,00')
    await expect(submit).toBeDisabled()
    await choose(dialog, 'Cliente', 'Atlas Logística Ltda.')
    await expect(submit).toBeEnabled()
    await userEvent.click(submit)

    await waitFor(() => expect(args.onSavePayment).toHaveBeenCalledTimes(1))
    await expect(args.onSavePayment).toHaveBeenCalledWith(
      expect.objectContaining({
        amountCents: 89900,
        client: 'Atlas Logística Ltda.',
      }),
      { mode: 'create' },
    )
  },
)

export const TheMethodOffersPixCardAndBoleto = payments(
  { category: 'fintech' },
  async () => {
    const dialog = await dialogNamed(paymentTitle)

    await expect(selectOf(dialog, 'Forma de pagamento')).toHaveAccessibleName(
      'Forma de pagamento: Pix',
    )
    await expect(await optionsOf(dialog, 'Forma de pagamento')).toEqual([
      'Pix',
      'Cartão',
      'Boleto',
    ])
  },
)

export const TheStatusOffersOnlyPendingAndPaid = payments(
  { category: 'fintech' },
  async () => {
    const dialog = await dialogNamed(paymentTitle)

    await expect(selectOf(dialog, 'Status')).toHaveAccessibleName(
      'Status: Pago',
    )
    await expect(await optionsOf(dialog, 'Status')).toEqual([
      'Pendente',
      'Pago',
    ])
  },
)

export const APendingStatusIsReportedAsPending = payments(
  { category: 'fintech' },
  async ({ args }) => {
    const dialog = await dialogNamed(paymentTitle)

    await fillFintechPayment(dialog)
    await choose(dialog, 'Status', 'Pendente')
    await userEvent.click(submitOf(dialog, registerPayment))

    await waitFor(() => expect(args.onSavePayment).toHaveBeenCalledTimes(1))
    await expect(args.onSavePayment).toHaveBeenCalledWith(
      expect.objectContaining({ status: 'pending' }),
      { mode: 'create' },
    )
  },
)

const lastFourOf = (dialog: HTMLElement) =>
  within(dialog).queryByRole('textbox', { name: 'Final do cartão' })

export const TheCardLastFourShowsOnlyForACard = payments(
  { category: 'fintech' },
  async () => {
    const dialog = await dialogNamed(paymentTitle)

    await expect(lastFourOf(dialog)).toBeNull()
    await choose(dialog, 'Forma de pagamento', 'Cartão')
    await expect(lastFourOf(dialog)).toBeVisible()
    await choose(dialog, 'Forma de pagamento', 'Boleto')
    await expect(lastFourOf(dialog)).toBeNull()
  },
)

export const ACardNeedsItsLastFour = payments(
  { category: 'fintech' },
  async () => {
    const dialog = await dialogNamed(paymentTitle)
    const submit = submitOf(dialog, registerPayment)

    await fillFintechPayment(dialog)
    await expect(submit).toBeEnabled()
    await choose(dialog, 'Forma de pagamento', 'Cartão')
    await expect(submit).toBeDisabled()
    await typeInto(dialog, 'Final do cartão', '4821')
    await expect(submit).toBeEnabled()
  },
)

const lastFourRefused = (typed: string): Story =>
  payments({ category: 'fintech' }, async ({ args }) => {
    const dialog = await dialogNamed(paymentTitle)

    await fillFintechPayment(dialog)
    await choose(dialog, 'Forma de pagamento', 'Cartão')
    await typeInto(dialog, 'Final do cartão', typed)
    await expect(
      fieldOf(dialog, 'Final do cartão'),
    ).toHaveAccessibleDescription(issues.digits)
    await expect(submitOf(dialog, registerPayment)).toBeDisabled()
    await expect(args.onSavePayment).not.toHaveBeenCalled()
  })

export const ALastFourWithThreeDigitsIsRefused = lastFourRefused('123')
export const ALastFourWithFiveDigitsIsRefused = lastFourRefused('12345')
export const ALastFourWithLettersIsRefused = lastFourRefused('48a1')

export const ACardPaymentReportsItsLastFour = payments(
  { category: 'fintech' },
  async ({ args }) => {
    const dialog = await dialogNamed(paymentTitle)

    await fillFintechPayment(dialog)
    await choose(dialog, 'Forma de pagamento', 'Cartão')
    await typeInto(dialog, 'Final do cartão', '4821')
    await userEvent.click(submitOf(dialog, registerPayment))

    await waitFor(() => expect(args.onSavePayment).toHaveBeenCalledTimes(1))
    await expect(args.onSavePayment).toHaveBeenCalledWith(
      expect.objectContaining({ lastFour: '4821', method: 'card' }),
      { mode: 'create' },
    )
  },
)

export const SwitchingAwayFromACardReportsNoLastFour = payments(
  { category: 'fintech' },
  async ({ args }) => {
    const dialog = await dialogNamed(paymentTitle)

    await fillFintechPayment(dialog)
    await choose(dialog, 'Forma de pagamento', 'Cartão')
    await typeInto(dialog, 'Final do cartão', '4821')
    await choose(dialog, 'Forma de pagamento', 'Pix')
    await userEvent.click(submitOf(dialog, registerPayment))

    await waitFor(() => expect(args.onSavePayment).toHaveBeenCalledTimes(1))
    await expect(args.onSavePayment).toHaveBeenCalledWith(
      expect.objectContaining({ lastFour: null, method: 'pix' }),
      { mode: 'create' },
    )
  },
)

export const APaymentDateCannotBeInTheFuture = payments(
  {
    category: 'fintech',
    values: {
      amountCents: 1000,
      client: 'Juliana Ferraz',
      occurredAt: '2026-12-20',
      title: 'Pedido',
    },
  },
  async ({ args }) => {
    const dialog = await dialogNamed('Editar pagamento')

    await expect(fieldOf(dialog, 'Data')).toHaveAccessibleDescription(
      issues.future,
    )
    await expect(submitOf(dialog, 'Salvar')).toBeDisabled()
    await expect(args.onSavePayment).not.toHaveBeenCalled()
  },
)

export const PaymentEditFillsTheFieldsFromTheInstant = payments(
  { category: 'fintech', editing: true },
  async ({ args }) => {
    const dialog = await dialogNamed('Editar pagamento')

    await expect(textOf(dialog, 'Descrição')).toHaveValue(
      'Pedido #58213 · Loja Vila Verde',
    )
    await expect(textOf(dialog, 'Cliente')).toHaveValue('Juliana Ferraz')
    await expect(textOf(dialog, 'Valor').value).toMatch(/^R\$\s189,90$/)
    await expect(dateOf(dialog, 'Data')).toHaveAccessibleName(
      'Data: 29 de nov.',
    )
    await expect(
      within(dialog).queryByRole('button', { name: registerPayment }),
    ).toBeNull()

    await userEvent.click(submitOf(dialog, 'Salvar'))
    await waitFor(() => expect(args.onSavePayment).toHaveBeenCalledTimes(1))
    await expect(args.onSavePayment).toHaveBeenCalledWith(
      {
        amountCents: 18990,
        client: 'Juliana Ferraz',
        lastFour: null,
        method: 'pix',
        occurredAt: '2026-11-29',
        status: 'settled',
        title: 'Pedido #58213 · Loja Vila Verde',
      },
      { mode: 'edit' },
    )
  },
)

export const SaasPaymentEditFindsTheClientByItsLabel = payments(
  { category: 'saas', editing: true },
  async ({ args }) => {
    const dialog = await dialogNamed('Editar pagamento')

    await expect(selectOf(dialog, 'Cliente')).toHaveAccessibleName(
      'Cliente: Atlas Logística Ltda.',
    )
    await expect(selectOf(dialog, 'Status')).toHaveAccessibleName(
      'Status: Pendente',
    )
    await userEvent.click(submitOf(dialog, 'Salvar'))
    await waitFor(() => expect(args.onSavePayment).toHaveBeenCalledTimes(1))
    await expect(args.onSavePayment).toHaveBeenCalledWith(
      expect.objectContaining({
        client: 'Atlas Logística Ltda.',
        method: 'boleto',
        status: 'pending',
      }),
      { mode: 'edit' },
    )
  },
)

const adjustmentTitle = 'Novo ajuste'
const addAdjustment = 'Adicionar ajuste'

export const AnAdjustmentNeedsAReasonAndAnAmount = adjustments(
  { category: 'fintech' },
  async () => {
    const dialog = await dialogNamed(adjustmentTitle)
    const submit = submitOf(dialog, addAdjustment)

    await expect(submit).toBeDisabled()
    await typeInto(dialog, 'Valor', '64,90')
    await expect(submit).toBeDisabled()
    await typeInto(dialog, 'Motivo', 'Devolução do pedido #58166')
    await expect(submit).toBeEnabled()
  },
)

export const AnAdjustmentNeedsAnAmount = adjustments(
  { category: 'fintech' },
  async () => {
    const dialog = await dialogNamed(adjustmentTitle)
    const submit = submitOf(dialog, addAdjustment)

    await typeInto(dialog, 'Motivo', 'Devolução do pedido #58166')
    await expect(submit).toBeDisabled()
    await typeInto(dialog, 'Valor', '64,90')
    await expect(submit).toBeEnabled()
  },
)

export const AMoneyOutAdjustmentIsReportedNegative = adjustments(
  { category: 'fintech' },
  async ({ args }) => {
    const dialog = await dialogNamed(adjustmentTitle)

    await expect(selectOf(dialog, 'Sentido')).toHaveAccessibleName(
      'Sentido: Saída',
    )
    await typeInto(dialog, 'Valor', '64,90')
    await typeInto(dialog, 'Motivo', 'Devolução do pedido #58166')
    await choose(dialog, 'Categoria', 'Recebimentos de cartão')
    await userEvent.click(submitOf(dialog, addAdjustment))

    await waitFor(() => expect(args.onSaveAdjustment).toHaveBeenCalledTimes(1))
    await expect(args.onSaveAdjustment).toHaveBeenCalledWith(
      {
        accountId: 'itau',
        amountCents: -6490,
        category: 'Recebimentos de cartão',
        day: '2026-12-01',
        entryId: null,
        kind: 'reversal',
        reason: 'Devolução do pedido #58166',
        title: 'Devolução do pedido #58166',
      },
      { mode: 'create' },
    )
    await closed()
  },
)

export const AMoneyInAdjustmentIsReportedPositive = adjustments(
  { category: 'fintech' },
  async ({ args }) => {
    const dialog = await dialogNamed(adjustmentTitle)

    await choose(dialog, 'Sentido', 'Entrada')
    await typeInto(dialog, 'Valor', '64,90')
    await typeInto(dialog, 'Motivo', 'Estorno de tarifa')
    await userEvent.click(submitOf(dialog, addAdjustment))

    await waitFor(() => expect(args.onSaveAdjustment).toHaveBeenCalledTimes(1))
    await expect(args.onSaveAdjustment).toHaveBeenCalledWith(
      expect.objectContaining({ amountCents: 6490, category: null }),
      { mode: 'create' },
    )
  },
)

export const AnAdjustmentCanLinkAnEntry = adjustments(
  { category: 'fintech' },
  async ({ args }) => {
    const dialog = await dialogNamed(adjustmentTitle)

    await expect(await optionsOf(dialog, 'Lançamento')).toEqual([
      'Infraestrutura de nuvem',
      'Pagamento da fatura',
    ])
    await choose(dialog, 'Lançamento', 'Pagamento da fatura')
    await typeInto(dialog, 'Valor', '6.000,00')
    await typeInto(dialog, 'Motivo', 'Fatura paga em duplicidade')
    await userEvent.click(submitOf(dialog, addAdjustment))

    await waitFor(() => expect(args.onSaveAdjustment).toHaveBeenCalledTimes(1))
    await expect(args.onSaveAdjustment).toHaveBeenCalledWith(
      expect.objectContaining({ amountCents: -600000, entryId: 'fin-lanc-2' }),
      { mode: 'create' },
    )
  },
)

export const AnAdjustmentNeverOffersTheCreditCard = adjustments(
  { category: 'fintech' },
  async () => {
    const dialog = await dialogNamed(adjustmentTitle)

    await expect(await optionsOf(dialog, 'Conta')).toEqual([
      bank,
      'Conta de pagamentos · Banco',
      'Reserva de chargeback · Outra',
    ])
  },
)

export const AnAdjustmentCannotBeDatedInTheFuture = adjustments(
  { category: 'fintech' },
  async () => {
    const dialog = await dialogNamed(adjustmentTitle)

    await userEvent.click(dateOf(dialog, 'Data'))
    const tomorrow = await screen.findAllByRole('button', {
      name: /2 de dezembro de 2026/,
    })
    for (const day of tomorrow) await expect(day).toBeDisabled()
    await userEvent.keyboard('{Escape}')
  },
)

export const AdjustmentEditReadsTheSignAsADirection = adjustments(
  { category: 'fintech', editing: true },
  async ({ args }) => {
    const dialog = await dialogNamed('Editar ajuste')

    await expect(selectOf(dialog, 'Sentido')).toHaveAccessibleName(
      'Sentido: Saída',
    )
    await expect(textOf(dialog, 'Valor').value).toMatch(/^R\$\s64,90$/)
    await expect(textOf(dialog, 'Motivo')).toHaveValue(
      'Devolução do pedido #58166',
    )
    await expect(selectOf(dialog, 'Categoria')).toHaveAccessibleName(
      'Categoria: Recebimentos de cartão',
    )

    await userEvent.click(submitOf(dialog, 'Salvar'))
    await waitFor(() => expect(args.onSaveAdjustment).toHaveBeenCalledTimes(1))
    await expect(args.onSaveAdjustment).toHaveBeenCalledWith(
      {
        accountId: 'itau',
        amountCents: -6490,
        category: 'Recebimentos de cartão',
        day: '2026-11-28',
        entryId: null,
        kind: 'reversal',
        reason: 'Devolução do pedido #58166',
        title: 'Devolução do pedido #58166',
      },
      { mode: 'edit' },
    )
  },
)

export const FlippingAnEditedAdjustmentToMoneyInFlipsItsSign = adjustments(
  { category: 'fintech', editing: true },
  async ({ args }) => {
    const dialog = await dialogNamed('Editar ajuste')

    await choose(dialog, 'Sentido', 'Entrada')
    await userEvent.click(submitOf(dialog, 'Salvar'))
    await waitFor(() => expect(args.onSaveAdjustment).toHaveBeenCalledTimes(1))
    await expect(args.onSaveAdjustment).toHaveBeenCalledWith(
      expect.objectContaining({ amountCents: 6490 }),
      { mode: 'edit' },
    )
  },
)

const saasIncomeSteps: Record<
  'amount' | 'category' | 'client' | 'description',
  (dialog: HTMLElement) => Promise<void>
> = {
  amount: (dialog) => typeInto(dialog, 'Valor', '899,00'),
  category: (dialog) => choose(dialog, 'Categoria', 'Assinaturas'),
  client: (dialog) => choose(dialog, 'Cliente', 'Atlas Logística Ltda.'),
  description: (dialog) =>
    typeText(dialog, 'Descrição', 'Assinatura Business · dezembro'),
}

const fillSaasIncome = async (dialog: HTMLElement) => {
  for (const step of Object.values(saasIncomeSteps)) await step(dialog)
}

const saasIncomeNeeds = (missing: keyof typeof saasIncomeSteps): Story =>
  entries({ category: 'saas', kind: 'income' }, async () => {
    const dialog = await dialogNamed(entriesTitle)
    const submit = submitOf(dialog, 'Criar receita')

    await expect(submit).toBeDisabled()
    for (const [field, step] of Object.entries(saasIncomeSteps)) {
      if (field !== missing) await step(dialog)
    }
    await expect(submit).toBeDisabled()
    await saasIncomeSteps[missing](dialog)
    await expect(submit).toBeEnabled()
  })

export const SaasIncomeNeedsADescription = saasIncomeNeeds('description')
export const SaasIncomeNeedsAnAmount = saasIncomeNeeds('amount')
export const SaasIncomeNeedsAClient = saasIncomeNeeds('client')
export const SaasIncomeNeedsACategory = saasIncomeNeeds('category')

export const SaasIncomeIsAlwaysOtherIncome = entries(
  { category: 'saas', kind: 'income' },
  async ({ args }) => {
    const dialog = await dialogNamed(entriesTitle)

    await fillSaasIncome(dialog)
    await userEvent.click(submitOf(dialog, 'Criar receita'))

    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      {
        accountId: 'itau',
        amountCents: 89900,
        caseId: null,
        categoryId: 'assinaturas',
        clientId: 'atlas',
        contractId: null,
        costCenterId: null,
        counterpartAccountId: null,
        dueOn: '2026-12-01',
        feeType: null,
        installments: 1,
        kind: 'other_income',
        ownerId: 'marina',
        title: 'Assinatura Business · dezembro',
      },
      { mode: 'create', type: 'income' },
    )
  },
)

export const SaasExpenseSavesTheExactValues = entries(
  { category: 'saas', kind: 'expense' },
  async ({ args }) => {
    const dialog = await dialogNamed(entriesTitle)

    await typeText(dialog, 'Descrição', 'Hospedagem em nuvem de dezembro')
    await typeInto(dialog, 'Valor', '12.450,00')
    await choose(dialog, 'Categoria', 'Hospedagem e nuvem')
    await choose(dialog, 'Conta', card)
    await userEvent.click(submitOf(dialog, 'Criar despesa'))

    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      {
        accountId: 'cartao',
        amountCents: 1245000,
        caseId: null,
        categoryId: 'hospedagem',
        clientId: null,
        contractId: null,
        costCenterId: null,
        counterpartAccountId: null,
        dueOn: '2026-12-01',
        feeType: null,
        installments: 1,
        kind: 'expense',
        ownerId: 'marina',
        title: 'Hospedagem em nuvem de dezembro',
      },
      { mode: 'create', type: 'expense' },
    )
  },
)

export const SaasTransferToTheCreditCardPaysTheBill = entries(
  { category: 'saas', kind: 'transfer' },
  async ({ args }) => {
    const dialog = await dialogNamed('Nova transferência')

    await choose(dialog, 'Conta de origem', bank)
    await expect(await optionsOf(dialog, 'Conta de origem')).toEqual([
      bank,
      'Conta de recebimentos · Banco',
      'Reserva operacional · Outra',
    ])
    await choose(dialog, 'Conta de destino', card)
    await typeInto(dialog, 'Valor', '12.450,00')
    await userEvent.click(submitOf(dialog, 'Transferir'))

    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({
        accountId: 'itau',
        counterpartAccountId: 'cartao',
        kind: 'transfer',
      }),
      { mode: 'create', type: 'transfer' },
    )
  },
)

export const SaasIncomeEditKeepsItsKind = entries(
  { category: 'saas', editing: true, kind: 'income' },
  async ({ args }) => {
    const dialog = await dialogNamed('Editar lançamento')

    await expect(selectOf(dialog, 'Cliente')).toHaveAccessibleName(
      'Cliente: Atlas Logística Ltda.',
    )
    await userEvent.click(submitOf(dialog, 'Salvar'))
    await waitFor(() => expect(args.onSaveEntry).toHaveBeenCalledTimes(1))
    await expect(args.onSaveEntry).toHaveBeenCalledWith(
      expect.objectContaining({ kind: 'other_income', amountCents: 89900 }),
      { mode: 'edit', type: 'income' },
    )
  },
)

export const LawtechShowsItsLegalFields = entries(
  { kind: 'income' },
  async () => {
    const dialog = await dialogNamed(entriesTitle)

    for (const label of ['Caso ou processo', 'Contrato', 'Centro de custo'])
      await expect(fieldOf(dialog, label)).toBeVisible()
  },
)

export const SaasIncomeHasNoLegalFields = entries(
  { category: 'saas', kind: 'income' },
  async () => expectNoLegalFields(await dialogNamed(entriesTitle)),
)

export const SaasExpenseHasNoLegalFields = entries(
  { category: 'saas', kind: 'expense' },
  async () => expectNoLegalFields(await dialogNamed(entriesTitle)),
)

export const SaasTransferHasNoLegalFields = entries(
  { category: 'saas', kind: 'transfer' },
  async () => expectNoLegalFields(await dialogNamed('Nova transferência')),
)

export const SaasPaymentHasNoLegalFields = payments(
  { category: 'saas' },
  async () => expectNoLegalFields(await dialogNamed(paymentTitle)),
)

export const SaasAdjustmentHasNoLegalFields = adjustments(
  { category: 'saas' },
  async () => expectNoLegalFields(await dialogNamed(adjustmentTitle)),
)

export const FintechPaymentHasNoLegalFields = payments(
  { category: 'fintech' },
  async () => expectNoLegalFields(await dialogNamed(paymentTitle)),
)

export const FintechAdjustmentHasNoLegalFields = adjustments(
  { category: 'fintech' },
  async () => expectNoLegalFields(await dialogNamed(adjustmentTitle)),
)

const midnightInstant = '2026-11-29T01:30:00.000Z'

export const AnEditedPaymentShowsTheDayOfItsInstantInTheTimeZone = payments(
  {
    category: 'fintech',
    values: { ...fintechPaymentEditValues, occurredAt: midnightInstant },
  },
  async ({ args }) => {
    const dialog = await dialogNamed('Editar pagamento')

    await expect(dateOf(dialog, 'Data')).toHaveAccessibleName(
      'Data: 28 de nov.',
    )
    await userEvent.click(submitOf(dialog, 'Salvar'))
    await waitFor(() => expect(args.onSavePayment).toHaveBeenCalledTimes(1))
    await expect(args.onSavePayment).toHaveBeenCalledWith(
      expect.objectContaining({ occurredAt: '2026-11-28' }),
      { mode: 'edit' },
    )
  },
)

export const AnEditedAdjustmentShowsTheDayOfItsInstantInTheTimeZone =
  adjustments(
    {
      category: 'fintech',
      values: { ...fintechAdjustmentEditValues, day: midnightInstant },
    },
    async ({ args }) => {
      const dialog = await dialogNamed('Editar ajuste')

      await expect(dateOf(dialog, 'Data')).toHaveAccessibleName(
        'Data: 28 de nov.',
      )
      await userEvent.click(submitOf(dialog, 'Salvar'))
      await waitFor(() =>
        expect(args.onSaveAdjustment).toHaveBeenCalledTimes(1),
      )
      await expect(args.onSaveAdjustment).toHaveBeenCalledWith(
        expect.objectContaining({ day: '2026-11-28' }),
        { mode: 'edit' },
      )
    },
  )

export const ASaasExpenseListsOnlyExpenseCategories = entries(
  { category: 'saas', kind: 'expense' },
  async () => {
    const dialog = await dialogNamed(entriesTitle)

    await expect(await optionsOf(dialog, 'Categoria')).toEqual([
      'Hospedagem e nuvem',
      'Folha de pagamento',
      'Marketing',
    ])
  },
)

export const ASaasIncomeListsOnlyIncomeCategories = entries(
  { category: 'saas', kind: 'income' },
  async () => {
    const dialog = await dialogNamed(entriesTitle)

    await expect(await optionsOf(dialog, 'Categoria')).toEqual([
      'Assinaturas',
      'Implantação',
    ])
  },
)

const cancelAndReopen = async (
  dialog: HTMLElement,
  canvasElement: HTMLElement,
) => {
  await userEvent.click(
    within(dialog).getByRole('button', { name: 'Cancelar' }),
  )
  await closed()
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: 'Abrir' }),
  )
}

export const ACaseExpenseReopensEmpty = caseExpenses(
  {},
  async ({ canvasElement }) => {
    const dialog = await dialogNamed('Nova despesa')

    await typeText(dialog, 'Descrição', 'Rascunho')
    await typeInto(dialog, 'Valor', '10,00')
    await cancelAndReopen(dialog, canvasElement)

    const reopened = await dialogNamed('Nova despesa')
    await expect(textOf(reopened, 'Descrição')).toHaveValue('')
    await expect(textOf(reopened, 'Valor')).toHaveValue('')
  },
)

export const APaymentReopensEmpty = payments(
  { category: 'fintech' },
  async ({ canvasElement }) => {
    const dialog = await dialogNamed(paymentTitle)

    await typeText(dialog, 'Descrição', 'Rascunho')
    await typeInto(dialog, 'Cliente', 'Juliana Ferraz')
    await choose(dialog, 'Forma de pagamento', 'Boleto')
    await cancelAndReopen(dialog, canvasElement)

    const reopened = await dialogNamed(paymentTitle)
    await expect(textOf(reopened, 'Descrição')).toHaveValue('')
    await expect(textOf(reopened, 'Cliente')).toHaveValue('')
    await expect(selectOf(reopened, 'Forma de pagamento')).toHaveAccessibleName(
      'Forma de pagamento: Pix',
    )
  },
)

export const AnAdjustmentReopensEmpty = adjustments(
  { category: 'fintech' },
  async ({ canvasElement }) => {
    const dialog = await dialogNamed(adjustmentTitle)

    await typeInto(dialog, 'Motivo', 'Rascunho')
    await typeInto(dialog, 'Valor', '10,00')
    await choose(dialog, 'Sentido', 'Entrada')
    await cancelAndReopen(dialog, canvasElement)

    const reopened = await dialogNamed(adjustmentTitle)
    await expect(textOf(reopened, 'Motivo')).toHaveValue('')
    await expect(textOf(reopened, 'Valor')).toHaveValue('')
    await expect(selectOf(reopened, 'Sentido')).toHaveAccessibleName(
      'Sentido: Saída',
    )
  },
)

const extensionTitle = 'Novo lançamento'
const allKinds = ['income', 'expense', 'transfer'] as const

export const TheKindSwitchesInsideTheDialog: Story = {
  play: async ({ args }) => {
    const dialog = await dialogNamed(extensionTitle)

    await expect(submitOf(dialog, 'Criar receita')).toBeDisabled()
    await expect(
      within(dialog).getByRole('combobox', { name: /^Cliente(: |$)/ }),
    ).toBeVisible()

    await choose(dialog, 'Tipo', 'Despesa')
    await expect(submitOf(dialog, 'Criar despesa')).toBeDisabled()
    await expect(
      within(dialog).queryByRole('combobox', { name: /^Cliente(: |$)/ }),
    ).toBeNull()
    await expect(args.onKindChange).toHaveBeenLastCalledWith('expense')

    await choose(dialog, 'Tipo', 'Transferência')
    await expect(submitOf(dialog, 'Transferir')).toBeDisabled()
    await expect(
      within(dialog).getByRole('combobox', { name: /^Conta de origem(: |$)/ }),
    ).toBeVisible()
    await expect(args.onKindChange).toHaveBeenCalledTimes(2)
    await expect(dialog).toBeInTheDocument()
  },
  render: ({ onKindChange, onOpenChange }) => (
    <ComposedEntriesDialog
      kind="income"
      kinds={allKinds}
      onKindChange={onKindChange}
      onOpenChange={onOpenChange}
    />
  ),
}

export const NoKindRowWithoutKinds: Story = {
  play: async () => {
    const dialog = await dialogNamed(extensionTitle)

    await expect(
      within(dialog).queryByRole('combobox', { name: /^Tipo(: |$)/ }),
    ).toBeNull()
  },
  render: ({ onOpenChange }) => (
    <ComposedEntriesDialog kind="income" onOpenChange={onOpenChange} />
  ),
}

export const TheConsumerDerivesFieldsFromAChange: Story = {
  play: async ({ args }) => {
    const dialog = await dialogNamed(extensionTitle)

    await choose(dialog, 'Contrato', 'Contrato de honorários 2025/014')
    await waitFor(() =>
      expect(
        within(dialog).getByRole('combobox', { name: /^Cliente(: |$)/ }),
      ).toHaveAccessibleName(/Moinho Santa Clara Ltda\./),
    )
    await expect(args.onChangeEntry).toHaveBeenCalledWith(
      expect.objectContaining({ contractId: 'contrato-moinho' }),
      'contractId',
    )
  },
  render: ({ onChangeEntry, onOpenChange }) => (
    <ComposedEntriesDialog
      kind="income"
      onChange={(values, field) => {
        onChangeEntry(values, field)
        if (field === 'contractId' && values.contractId === 'contrato-moinho')
          return { clientId: 'moinho' }
      }}
      onOpenChange={onOpenChange}
    />
  ),
}

export const AScheduleReplacesTheAmountDueDateAndInstallments: Story = {
  play: async () => {
    const dialog = await dialogNamed(extensionTitle)
    const schedule = within(
      await within(dialog).findByRole('region', { name: 'Parcelas' }),
    )

    await expect(
      within(dialog).queryByRole('textbox', { name: 'Valor' }),
    ).toBeNull()
    await expect(
      within(dialog).queryByRole('button', { name: /^Vencimento(: |$)/ }),
    ).toBeNull()
    await expect(
      schedule.getByRole('textbox', { name: 'Parcelas' }),
    ).toHaveValue('2')
    await expect(
      schedule.getByRole('textbox', { name: 'Valor da parcela 2' }),
    ).toBeVisible()
    await expect(
      schedule.getByText('Proposed from the contract.'),
    ).toBeVisible()
  },
  render: (args) => <ComposedScheduledEntriesDialog {...args} />,
}

export const EditingAScheduleRowReportsTheNewRows: Story = {
  play: async ({ args }) => {
    const dialog = await dialogNamed(extensionTitle)

    await typeInto(dialog, 'Valor da parcela 1', '2.000,00')
    await expect(args.onRowsChange).toHaveBeenLastCalledWith([
      { amountCents: 200_000, dueOn: '2026-12-10' },
      { amountCents: 150_000, dueOn: '2027-01-10' },
    ])
    await expect(dateOf(dialog, 'Vencimento da parcela 2')).toBeVisible()
  },
  render: (args) => <ComposedScheduledEntriesDialog {...args} />,
}

export const ChangingTheTermsReportsThem: Story = {
  play: async ({ args }) => {
    const dialog = await dialogNamed(extensionTitle)

    await typeInto(dialog, 'Parcelas', '3')
    await expect(args.onTermsChange).toHaveBeenLastCalledWith({
      installments: 3,
    })
  },
  render: (args) => <ComposedScheduledEntriesDialog {...args} />,
}

export const AnInvalidScheduleLocksTheSubmit: Story = {
  play: async () => {
    const dialog = await dialogNamed(extensionTitle)

    await expect(await within(dialog).findByRole('alert')).toHaveTextContent(
      'The rows differ from the contract.',
    )
    await expect(submitOf(dialog, 'Criar receita')).toBeDisabled()
    await expect(textOf(dialog, 'Valor da parcela 1')).toBeVisible()
  },
  render: (args) => (
    <ComposedScheduledEntriesDialog
      {...args}
      error="The rows differ from the contract."
      invalid
    />
  ),
}

export const AScheduleOnlyAppliesToIncome: Story = {
  play: async () => {
    const dialog = await dialogNamed(extensionTitle)

    await expect(
      within(dialog).queryByRole('region', { name: 'Parcelas' }),
    ).toBeNull()
    await expect(
      within(dialog).getByRole('textbox', { name: 'Valor' }),
    ).toBeVisible()
  },
  render: ({ onOpenChange }) => (
    <ComposedEntriesDialog
      kind="expense"
      onOpenChange={onOpenChange}
      schedule={{
        dueOn: '2026-12-10',
        installments: 2,
        onRowsChange: () => undefined,
        onTermsChange: () => undefined,
        rows: scheduledEntriesRows,
      }}
    />
  ),
}

export const TheScheduleMakesTheDescriptionOptional: Story = {
  play: async () => {
    const dialog = await dialogNamed(extensionTitle)

    await choose(dialog, 'Cliente', 'Moinho Santa Clara Ltda.')
    await choose(dialog, 'Contrato', 'Contrato de honorários 2025/014')
    await choose(dialog, 'Categoria', 'Honorários')
    await expect(submitOf(dialog, 'Criar receita')).toBeEnabled()
    await expect(
      within(dialog).getByPlaceholderText('Proposed title'),
    ).toBeVisible()
  },
  render: (args) => (
    <ComposedScheduledEntriesDialog
      {...args}
      titlePlaceholder="Proposed title"
    />
  ),
}

export const InitialValuesFillTheCreateForm: Story = {
  play: async () => {
    const dialog = await dialogNamed(extensionTitle)

    await expect(
      within(dialog).getByRole('combobox', { name: /^Contrato(: |$)/ }),
    ).toHaveAccessibleName(/Contrato de honorários 2025\/014/)
    await expect(
      within(dialog).getByRole('combobox', { name: /^Cliente(: |$)/ }),
    ).toHaveAccessibleName(/Moinho Santa Clara Ltda\./)
    await expect(
      within(dialog).getByRole('heading', { name: extensionTitle }),
    ).toBeVisible()
  },
  render: ({ onOpenChange }) => (
    <ComposedEntriesDialog
      initialValues={{ clientId: 'moinho', contractId: 'contrato-moinho' }}
      kind="income"
      onOpenChange={onOpenChange}
    />
  ),
}

export const SwitchingTheKindKeepsWhatStillApplies: Story = {
  play: async () => {
    const dialog = await dialogNamed(extensionTitle)

    await typeText(dialog, 'Descrição', 'Honorários de dezembro')
    await typeInto(dialog, 'Valor', '4.500,00')
    await choose(dialog, 'Caso ou processo', caseName)
    await choose(dialog, 'Contrato', contractName)
    await choose(dialog, 'Tipo', 'Despesa')

    await expect(textOf(dialog, 'Descrição')).toHaveValue(
      'Honorários de dezembro',
    )
    await expect(textOf(dialog, 'Valor').value.replace(/\s/g, ' ')).toBe(
      'R$ 4.500,00',
    )
    await expect(selectOf(dialog, 'Caso ou processo')).toHaveAccessibleName(
      `Caso ou processo: ${caseName}`,
    )
    await expect(
      within(dialog).queryByRole('combobox', { name: /^Contrato(: |$)/ }),
    ).toBeNull()
  },
  render: ({ onOpenChange }) => (
    <ComposedEntriesDialog
      kind="income"
      kinds={allKinds}
      onOpenChange={onOpenChange}
    />
  ),
}

export const SwitchingTheKindDropsTheInitialValues: Story = {
  play: async () => {
    const dialog = await dialogNamed(extensionTitle)

    await expect(
      within(dialog).getByRole('combobox', { name: /^Contrato(: |$)/ }),
    ).toHaveAccessibleName(/Contrato de honorários 2025\/014/)
    await choose(dialog, 'Tipo', 'Despesa')
    await choose(dialog, 'Tipo', 'Receita')

    await expect(
      within(dialog).getByRole('combobox', { name: /^Contrato(: |$)/ }),
    ).not.toHaveAccessibleName(/Contrato de honorários 2025\/014/)
  },
  render: ({ onOpenChange }) => (
    <ComposedEntriesDialog
      initialValues={{ clientId: 'moinho', contractId: 'contrato-moinho' }}
      kind="income"
      kinds={allKinds}
      onOpenChange={onOpenChange}
    />
  ),
}

export const AnEmptyCategoryCatalogShowsTheConsumersHint: Story = {
  play: async () => {
    const dialog = await dialogNamed(extensionTitle)

    await expect(
      within(dialog).getByText('No income category yet.'),
    ).toBeVisible()
    await expect(
      within(dialog).queryByRole('combobox', { name: /^Categoria(: |$)/ }),
    ).toBeNull()
    await expect(submitOf(dialog, 'Criar receita')).toBeDisabled()

    await choose(dialog, 'Tipo', 'Despesa')
    await expect(
      within(dialog).getByText('No expense category yet.'),
    ).toBeVisible()
  },
  render: ({ onOpenChange }) => (
    <ComposedEntriesDialog
      categories={[]}
      emptyCategory={(kind) => (
        <span>
          {kind === 'income'
            ? 'No income category yet.'
            : 'No expense category yet.'}
        </span>
      )}
      kind="income"
      kinds={allKinds}
      onOpenChange={onOpenChange}
    />
  ),
}
