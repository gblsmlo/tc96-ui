import {
  defaultFinanceRecordDialogLabels,
  FinanceRecordDialog,
  type FinanceRecordDialogAccount,
  type FinanceRecordDialogAlvaraDivision,
  type FinanceRecordDialogAlvaraPreviewInput,
  type FinanceRecordDialogAlvarasProps,
  type FinanceRecordDialogCaseExpensesProps,
  type FinanceRecordDialogCategoryOption,
  type FinanceRecordDialogClientMoneyKind,
  type FinanceRecordDialogClientMoneyProps,
  type FinanceRecordDialogEntriesProps,
  type FinanceRecordDialogEntryType,
  type FinanceRecordDialogLabels,
  type FinanceRecordDialogPaymentsProps,
  type FinanceRecordDialogScheduleRow,
  type FinanceRecordDialogScheduleTerms,
  type FinanceRecordDialogStatementAdjustmentsProps,
  financeRecordDialogLabelsPtBr,
} from '@tc96/ui/blocks/application/record-dialog/finance'
import { Button } from '@tc96/ui/button'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import {
  type FinanceRecordDialogControls,
  financeRecordDialogContextsOf,
} from './finance-record-dialog-controls.ts'
import {
  fintechAccounts,
  fintechAdjustmentCategories,
  fintechAdjustmentEditValues,
  fintechAdjustmentEntries,
  fintechPaymentEditValues,
} from './fixtures/fintech.ts'
import {
  lawtechAccounts,
  lawtechAlvaraDivision,
  lawtechAlvaraError,
  lawtechCaseExpenseEditValues,
  lawtechCases,
  lawtechCaseTarget,
  lawtechCategories,
  lawtechClientReceivedEditValues,
  lawtechClients,
  lawtechClientTransferEditValues,
  lawtechContracts,
  lawtechCostCenters,
  lawtechCurrentUserId,
  lawtechExpenseEditValues,
  lawtechIncomeEditValues,
  lawtechLawsuit,
  lawtechOwners,
  lawtechSucumbenciaPayers,
  lawtechTransferEditValues,
} from './fixtures/lawtech.ts'
import {
  saasAccounts,
  saasAdjustmentCategories,
  saasAdjustmentEditValues,
  saasAdjustmentEntries,
  saasCategories,
  saasClients,
  saasCurrentUserId,
  saasExpenseEditValues,
  saasIncomeEditValues,
  saasOwners,
  saasPaymentEditValues,
} from './fixtures/saas.ts'
import {
  financeRecordDialogTimeZone,
  financeRecordDialogToday,
} from './fixtures/shared.ts'

const format = {
  timeZone: financeRecordDialogTimeZone,
  today: financeRecordDialogToday,
}

const noop = () => undefined

interface DialogFrameProps {
  children: (state: {
    onOpenChange: (open: boolean) => void
    open: boolean
  }) => ReactNode
  onOpenChange?: (open: boolean) => void
  open: boolean
}

function DialogFrame({
  children,
  onOpenChange,
  open: initial,
}: Readonly<DialogFrameProps>) {
  const [open, setOpenState] = useState(initial)
  const setOpen = (next: boolean) => {
    setOpenState(next)
    onOpenChange?.(next)
  }

  return (
    <div className="flex min-h-80 items-center justify-center">
      <Button onClick={() => setOpen(true)} variant="outline">
        Abrir
      </Button>
      {children({ onOpenChange: setOpen, open })}
    </div>
  )
}

interface ComposedBaseProps<TValues> {
  editing?: boolean
  labels?: Partial<FinanceRecordDialogLabels>
  onOpenChange?: (open: boolean) => void
  open?: boolean
  values?: TValues
}

export interface ComposedEntriesDialogProps
  extends ComposedBaseProps<
    NonNullable<FinanceRecordDialogEntriesProps['values']>
  > {
  accounts?: readonly FinanceRecordDialogAccount[]
  categories?: readonly FinanceRecordDialogCategoryOption[]
  category?: 'lawtech' | 'saas'
  currentUserId?: string | null
  emptyCategory?: FinanceRecordDialogEntriesProps['emptyCategory']
  initialValues?: FinanceRecordDialogEntriesProps['initialValues']
  kind?: FinanceRecordDialogEntryType
  kinds?: FinanceRecordDialogEntriesProps['kinds']
  onChange?: FinanceRecordDialogEntriesProps['onChange']
  onKindChange?: FinanceRecordDialogEntriesProps['onKindChange']
  onSave?: FinanceRecordDialogEntriesProps['onSave']
  schedule?: FinanceRecordDialogEntriesProps['schedule']
}

export function ComposedEntriesDialog({
  accounts,
  categories,
  category = 'lawtech',
  currentUserId,
  editing = false,
  emptyCategory,
  initialValues,
  kind = 'income',
  kinds,
  labels = financeRecordDialogLabelsPtBr,
  onChange,
  onKindChange,
  onOpenChange,
  onSave,
  open = true,
  schedule,
  values: valuesProp,
}: Readonly<ComposedEntriesDialogProps>) {
  const lawtech = category === 'lawtech'
  const edit = lawtech
    ? {
        expense: lawtechExpenseEditValues,
        income: lawtechIncomeEditValues,
        transfer: lawtechTransferEditValues,
      }
    : {
        expense: saasExpenseEditValues,
        income: saasIncomeEditValues,
        transfer: undefined,
      }
  const editValues = edit[kind]
  const shared = {
    accounts: accounts ?? (lawtech ? lawtechAccounts : saasAccounts),
    categories: categories ?? (lawtech ? lawtechCategories : saasCategories),
    clients: lawtech ? lawtechClients : saasClients,
    context: 'entries',
    currentUserId:
      currentUserId === null
        ? undefined
        : (currentUserId ??
          (lawtech ? lawtechCurrentUserId : saasCurrentUserId)),
    emptyCategory,
    initialValues,
    kind,
    kinds,
    labels,
    onChange,
    onKindChange,
    onSave: onSave ?? noop,
    owners: lawtech ? lawtechOwners : saasOwners,
    schedule,
    values: valuesProp ?? (editing ? editValues : undefined),
    ...format,
  } as const

  return (
    <DialogFrame onOpenChange={onOpenChange} open={open}>
      {(frame) =>
        lawtech ? (
          <FinanceRecordDialog
            {...shared}
            cases={lawtechCases}
            category="lawtech"
            contracts={lawtechContracts}
            costCenters={lawtechCostCenters}
            onOpenChange={frame.onOpenChange}
            open={frame.open}
          />
        ) : (
          <FinanceRecordDialog
            {...shared}
            category="saas"
            onOpenChange={frame.onOpenChange}
            open={frame.open}
          />
        )
      }
    </DialogFrame>
  )
}

export interface ComposedClientMoneyDialogProps
  extends ComposedBaseProps<
    NonNullable<FinanceRecordDialogClientMoneyProps['values']>
  > {
  accounts?: readonly FinanceRecordDialogAccount[]
  kind?: FinanceRecordDialogClientMoneyKind
  onSave?: FinanceRecordDialogClientMoneyProps['onSave']
}

export function ComposedClientMoneyDialog({
  accounts = lawtechAccounts,
  editing = false,
  kind = 'received',
  labels = financeRecordDialogLabelsPtBr,
  onOpenChange,
  onSave,
  open = true,
  values,
}: Readonly<ComposedClientMoneyDialogProps>) {
  const editValues =
    kind === 'received'
      ? lawtechClientReceivedEditValues
      : lawtechClientTransferEditValues

  return (
    <DialogFrame onOpenChange={onOpenChange} open={open}>
      {(frame) => (
        <FinanceRecordDialog
          accounts={accounts}
          cases={lawtechCases}
          category="lawtech"
          clients={lawtechClients}
          context="clientMoney"
          currentUserId={lawtechCurrentUserId}
          kind={kind}
          labels={labels}
          onOpenChange={frame.onOpenChange}
          onSave={onSave ?? noop}
          open={frame.open}
          owners={lawtechOwners}
          values={values ?? (editing ? editValues : undefined)}
          {...format}
        />
      )}
    </DialogFrame>
  )
}

export interface ComposedCaseExpensesDialogProps
  extends ComposedBaseProps<
    NonNullable<FinanceRecordDialogCaseExpensesProps['values']>
  > {
  accounts?: readonly FinanceRecordDialogAccount[]
  canReimburse?: boolean
  onSave?: FinanceRecordDialogCaseExpensesProps['onSave']
}

export function ComposedCaseExpensesDialog({
  accounts = lawtechAccounts,
  canReimburse,
  editing = false,
  labels = financeRecordDialogLabelsPtBr,
  onOpenChange,
  onSave,
  open = true,
  values,
}: Readonly<ComposedCaseExpensesDialogProps>) {
  return (
    <DialogFrame onOpenChange={onOpenChange} open={open}>
      {(frame) => (
        <FinanceRecordDialog
          accounts={accounts}
          canReimburse={canReimburse}
          categories={lawtechCategories}
          category="lawtech"
          context="caseExpenses"
          costCenters={lawtechCostCenters}
          labels={labels}
          onOpenChange={frame.onOpenChange}
          onSave={onSave ?? noop}
          open={frame.open}
          target={lawtechCaseTarget}
          values={
            values ?? (editing ? lawtechCaseExpenseEditValues : undefined)
          }
          {...format}
        />
      )}
    </DialogFrame>
  )
}

export type ComposedAlvarasAnswer =
  | 'division'
  | 'error'
  | 'error-then-division'
  | 'stale'

export interface ComposedAlvarasDialogProps
  extends Partial<
    Pick<
      FinanceRecordDialogAlvarasProps,
      'accounts' | 'onSave' | 'previewDelayMs'
    >
  > {
  answer?: ComposedAlvarasAnswer
  answerDelayMs?: number
  labels?: Partial<FinanceRecordDialogLabels>
  onAnswered?: () => void
  onOpenChange?: (open: boolean) => void
  onPreview?: (input: FinanceRecordDialogAlvaraPreviewInput) => void
  open?: boolean
}

interface ConsumerState {
  division?: FinanceRecordDialogAlvaraDivision
  error?: string
  loading: boolean
}

interface AlvaraConsumerOptions {
  answer?: ComposedAlvarasAnswer
  answerDelayMs?: number
  onAnswered?: () => void
  onPreview?: (input: FinanceRecordDialogAlvaraPreviewInput) => void
}

export function useAlvaraConsumer({
  answer = 'division',
  answerDelayMs = 80,
  onAnswered,
  onPreview,
}: AlvaraConsumerOptions = {}) {
  const [state, setState] = useState<ConsumerState>({ loading: false })
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const requests = useRef(0)
  const first = useRef<FinanceRecordDialogAlvaraPreviewInput | undefined>(
    undefined,
  )

  useEffect(() => () => clearTimeout(timer.current), [])

  const preview = (input: FinanceRecordDialogAlvaraPreviewInput) => {
    onPreview?.(input)
    clearTimeout(timer.current)
    requests.current += 1
    first.current ??= input
    const fails =
      answer === 'error' ||
      (answer === 'error-then-division' && requests.current === 1)
    const answered = answer === 'stale' ? first.current : input
    setState((current) => ({ division: current.division, loading: true }))
    timer.current = setTimeout(() => {
      setState(
        fails
          ? { error: lawtechAlvaraError, loading: false }
          : {
              division: {
                ...lawtechAlvaraDivision,
                forInput: answered,
                reimbursements: [...lawtechAlvaraDivision.reimbursements],
              },
              loading: false,
            },
      )
      onAnswered?.()
    }, answerDelayMs)
  }

  return {
    division: state.division,
    divisionError: state.error,
    divisionLoading: state.loading,
    onPreview: preview,
  }
}

export function ComposedAlvarasDialog({
  accounts = lawtechAccounts,
  answer,
  answerDelayMs,
  labels = financeRecordDialogLabelsPtBr,
  onAnswered,
  onOpenChange,
  onPreview,
  onSave,
  open = true,
  previewDelayMs,
}: Readonly<ComposedAlvarasDialogProps>) {
  const consumer = useAlvaraConsumer({
    answer,
    answerDelayMs,
    onAnswered,
    onPreview,
  })

  return (
    <DialogFrame onOpenChange={onOpenChange} open={open}>
      {(frame) => (
        <FinanceRecordDialog
          accounts={accounts}
          category="lawtech"
          context="alvaras"
          labels={labels}
          lawsuit={lawtechLawsuit}
          onOpenChange={frame.onOpenChange}
          onSave={onSave ?? noop}
          open={frame.open}
          previewDelayMs={previewDelayMs}
          sucumbenciaPayers={lawtechSucumbenciaPayers}
          {...consumer}
          {...format}
        />
      )}
    </DialogFrame>
  )
}

export interface ComposedPaymentsDialogProps
  extends ComposedBaseProps<
    NonNullable<FinanceRecordDialogPaymentsProps['values']>
  > {
  category?: 'fintech' | 'saas'
  onSave?: FinanceRecordDialogPaymentsProps['onSave']
}

export function ComposedPaymentsDialog({
  category = 'fintech',
  editing = false,
  labels = financeRecordDialogLabelsPtBr,
  onOpenChange,
  onSave,
  open = true,
  values,
}: Readonly<ComposedPaymentsDialogProps>) {
  const editValues =
    category === 'fintech' ? fintechPaymentEditValues : saasPaymentEditValues

  return (
    <DialogFrame onOpenChange={onOpenChange} open={open}>
      {(frame) =>
        category === 'fintech' ? (
          <FinanceRecordDialog
            category="fintech"
            context="payments"
            labels={labels}
            onOpenChange={frame.onOpenChange}
            onSave={onSave ?? noop}
            open={frame.open}
            values={values ?? (editing ? editValues : undefined)}
            {...format}
          />
        ) : (
          <FinanceRecordDialog
            category="saas"
            clients={saasClients}
            context="payments"
            labels={labels}
            onOpenChange={frame.onOpenChange}
            onSave={onSave ?? noop}
            open={frame.open}
            values={values ?? (editing ? editValues : undefined)}
            {...format}
          />
        )
      }
    </DialogFrame>
  )
}

export interface ComposedStatementAdjustmentsDialogProps
  extends ComposedBaseProps<
    NonNullable<FinanceRecordDialogStatementAdjustmentsProps['values']>
  > {
  accounts?: readonly FinanceRecordDialogAccount[]
  category?: 'fintech' | 'saas'
  onSave?: FinanceRecordDialogStatementAdjustmentsProps['onSave']
}

export function ComposedStatementAdjustmentsDialog({
  accounts,
  category = 'fintech',
  editing = false,
  labels = financeRecordDialogLabelsPtBr,
  onOpenChange,
  onSave,
  open = true,
  values,
}: Readonly<ComposedStatementAdjustmentsDialogProps>) {
  const fintech = category === 'fintech'

  return (
    <DialogFrame onOpenChange={onOpenChange} open={open}>
      {(frame) => (
        <FinanceRecordDialog
          accounts={accounts ?? (fintech ? fintechAccounts : saasAccounts)}
          categories={
            fintech ? fintechAdjustmentCategories : saasAdjustmentCategories
          }
          category={category}
          context="statementAdjustments"
          entries={fintech ? fintechAdjustmentEntries : saasAdjustmentEntries}
          labels={labels}
          onOpenChange={frame.onOpenChange}
          onSave={onSave ?? noop}
          open={frame.open}
          values={
            values ??
            (editing
              ? fintech
                ? fintechAdjustmentEditValues
                : saasAdjustmentEditValues
              : undefined)
          }
          {...format}
        />
      )}
    </DialogFrame>
  )
}

export interface ComposedFinanceRecordDialogProps
  extends Partial<FinanceRecordDialogControls> {
  onOpenChange?: (open: boolean) => void
  onPreview?: (input: FinanceRecordDialogAlvaraPreviewInput) => void
  onSave?: (...args: unknown[]) => void
  open?: boolean
}

export function ComposedFinanceRecordDialog({
  category = 'lawtech',
  context = 'entries',
  kind = 'income',
  labels: labelsControl = 'pt-BR',
  mode = 'create',
  onOpenChange,
  onPreview,
  onSave,
  open,
}: Readonly<ComposedFinanceRecordDialogProps>) {
  const available = financeRecordDialogContextsOf[category]
  const current = available.includes(context) ? context : available[0]
  const editing = mode === 'edit'
  const labels =
    labelsControl === 'default'
      ? defaultFinanceRecordDialogLabels
      : financeRecordDialogLabelsPtBr
  const shared = { editing, labels, onOpenChange, onSave, open }

  if (current === 'payments')
    return (
      <ComposedPaymentsDialog
        {...shared}
        category={category === 'saas' ? 'saas' : 'fintech'}
        key={category}
      />
    )
  if (current === 'statementAdjustments')
    return (
      <ComposedStatementAdjustmentsDialog
        {...shared}
        category={category === 'saas' ? 'saas' : 'fintech'}
        key={category}
      />
    )
  if (current === 'caseExpenses')
    return <ComposedCaseExpensesDialog {...shared} />
  if (current === 'alvaras')
    return (
      <ComposedAlvarasDialog
        labels={labels}
        onOpenChange={onOpenChange}
        onPreview={onPreview}
        onSave={onSave}
        open={open}
      />
    )
  if (current === 'clientMoney')
    return (
      <ComposedClientMoneyDialog
        {...shared}
        key={kind}
        kind={kind === 'received' ? 'received' : 'transfer'}
      />
    )
  return (
    <ComposedEntriesDialog
      {...shared}
      category={category === 'saas' ? 'saas' : 'lawtech'}
      key={`${category}-${kind}`}
      kind={kind === 'received' ? 'income' : kind}
    />
  )
}

export const scheduledEntriesRows: readonly FinanceRecordDialogScheduleRow[] = [
  { amountCents: 150_000, dueOn: '2026-12-10' },
  { amountCents: 150_000, dueOn: '2027-01-10' },
]

export function ComposedScheduledEntriesDialog({
  error,
  invalid,
  onOpenChange,
  onRowsChange,
  onTermsChange,
  titlePlaceholder,
}: Readonly<{
  onOpenChange?: (open: boolean) => void
  onRowsChange: (rows: readonly FinanceRecordDialogScheduleRow[]) => void
  onTermsChange: (terms: FinanceRecordDialogScheduleTerms) => void
  error?: string
  invalid?: boolean
  titlePlaceholder?: string
}>) {
  const [rows, setRows] = useState(scheduledEntriesRows)
  const [terms, setTerms] = useState({ dueOn: '2026-12-10', installments: 2 })

  return (
    <ComposedEntriesDialog
      kind="income"
      onOpenChange={onOpenChange}
      schedule={{
        dueOn: terms.dueOn,
        error,
        installments: terms.installments,
        invalid,
        notice: 'Proposed from the contract.',
        onRowsChange: (next) => {
          setRows(next)
          onRowsChange(next)
        },
        onTermsChange: (next) => {
          setTerms((held) => ({
            dueOn: next.dueOn ?? held.dueOn,
            installments:
              next.installments === undefined
                ? held.installments
                : (next.installments ?? held.installments),
          }))
          onTermsChange(next)
        },
        rows,
        titlePlaceholder,
      }}
    />
  )
}
