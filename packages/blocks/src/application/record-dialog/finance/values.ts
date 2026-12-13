import { financeRecordDayOf } from './calendar-day'
import { financeAlvaraRecordDialog } from './contexts/alvaras'
import { financeCaseExpenseRecordDialog } from './contexts/case-expenses'
import { financeClientMoneyRecordDialog } from './contexts/client-money'
import type { FinanceRecordDialogFormDefinition } from './contexts/definition'
import { financePaymentRecordDialog } from './contexts/payments'
import { financeStatementAdjustmentRecordDialog } from './contexts/statement-adjustments'
import type { FinanceRecordDraft } from './options'
import { financeRecordReader } from './rules'
import type {
  FinanceRecordDialogAlvaraValues,
  FinanceRecordDialogCaseExpenseValues,
  FinanceRecordDialogClientMoneyKind,
  FinanceRecordDialogClientMoneyValues,
  FinanceRecordDialogEntryKind,
  FinanceRecordDialogEntryType,
  FinanceRecordDialogEntryValues,
  FinanceRecordDialogFeeType,
  FinanceRecordDialogOption,
  FinanceRecordDialogPaymentMethod,
  FinanceRecordDialogPaymentStatusChoice,
  FinanceRecordDialogPaymentValues,
  FinanceRecordDialogStatementAdjustmentValues,
  FinanceRecordDialogStatementDirection,
} from './types'

const feeTypeOf = (value: string | null): FinanceRecordDialogFeeType | null =>
  value === 'contractual' || value === 'success' || value === 'sucumbencia'
    ? value
    : null

const titleOf = (draft: FinanceRecordDraft) =>
  typeof draft.title === 'string' ? draft.title.trim() : ''

const dayOf = (value: string | null) => financeRecordDayOf(value) ?? ''

const labelOf = (
  options: readonly FinanceRecordDialogOption[] | undefined,
  id: string | null,
) =>
  id === null
    ? null
    : (options?.find((option) => option.id === id)?.label ?? null)

export function entryKindOf(
  type: FinanceRecordDialogEntryType,
  hasContract: boolean,
): FinanceRecordDialogEntryKind {
  if (type === 'income') return hasContract ? 'fee' : 'other_income'
  return type
}

export function resolveEntryKind(
  type: FinanceRecordDialogEntryType,
  hasContract: boolean,
  saved?: Partial<FinanceRecordDialogEntryValues>,
): FinanceRecordDialogEntryKind {
  const derived = entryKindOf(type, hasContract)
  const kind = saved?.kind
  if (!kind) return derived
  if (type === 'income' && (kind === 'fee' || kind === 'other_income')) {
    const hadContract =
      saved.contractId === undefined
        ? kind === 'fee'
        : saved.contractId !== null
    return hadContract === hasContract ? kind : derived
  }
  return kind === 'expense' || kind === 'transfer' ? derived : kind
}

export function clientMoneyKindOf(
  kind: FinanceRecordDialogClientMoneyKind,
): FinanceRecordDialogClientMoneyValues['kind'] {
  return kind === 'received' ? 'client_money_in' : 'client_money_out'
}

export function signedStatementAmount(
  direction: FinanceRecordDialogStatementDirection,
  amountCents: number,
) {
  const magnitude = Math.abs(amountCents)
  return direction === 'in' ? magnitude : -magnitude
}

export function splitStatementAmount(amountCents: number): {
  amountCents: number
  direction: FinanceRecordDialogStatementDirection
} {
  return {
    amountCents: Math.abs(amountCents),
    direction: amountCents < 0 ? 'out' : 'in',
  }
}

export function toEntryValues(
  definition: FinanceRecordDialogFormDefinition,
  type: FinanceRecordDialogEntryType,
  draft: FinanceRecordDraft,
  saved?: Partial<FinanceRecordDialogEntryValues>,
): FinanceRecordDialogEntryValues {
  const read = financeRecordReader(definition, draft)
  const contractId = read.text('contractId')
  return {
    accountId: read.text('accountId'),
    amountCents: read.number('amountCents') ?? 0,
    caseId: read.text('caseId'),
    categoryId: read.text('categoryId'),
    clientId: read.text('clientId'),
    contractId,
    costCenterId: read.text('costCenterId'),
    counterpartAccountId: read.text('counterpartAccountId'),
    dueOn: dayOf(read.text('dueOn')),
    feeType: feeTypeOf(read.text('feeType')),
    installments: read.number('installments'),
    kind: resolveEntryKind(type, contractId !== null, saved),
    ownerId: read.text('ownerId'),
    title: type === 'transfer' ? '' : titleOf(draft),
  }
}

export function toCaseExpenseValues(
  draft: FinanceRecordDraft,
  caseId: string,
  canReimburse: boolean,
): FinanceRecordDialogCaseExpenseValues {
  const read = financeRecordReader(financeCaseExpenseRecordDialog, draft)
  const dueOn = read.text('dueOn')
  return {
    accountId: read.text('accountId') ?? '',
    amountCents: read.number('amountCents') ?? 0,
    caseId,
    categoryId: read.text('categoryId'),
    costCenterId: read.text('costCenterId'),
    dueOn: dueOn === null ? null : dayOf(dueOn),
    kind: 'expense',
    receipts: read.files('receipts'),
    reimbursable: canReimburse && read.flag('reimbursable'),
    title: titleOf(draft),
  }
}

export function toAlvaraValues(
  draft: FinanceRecordDraft,
  caseId: string,
): FinanceRecordDialogAlvaraValues {
  const read = financeRecordReader(financeAlvaraRecordDialog, draft)
  return {
    accountId: read.text('accountId'),
    alvaraNumber: read.text('alvaraNumber'),
    amountCents: read.number('amountCents') ?? 0,
    caseId,
    receivedOn: dayOf(read.text('receivedOn')),
    sucumbenciaCents: read.number('sucumbenciaCents'),
    sucumbenciaPayerId: read.text('sucumbenciaPayerId'),
  }
}

export function toClientMoneyValues(
  kind: FinanceRecordDialogClientMoneyKind,
  draft: FinanceRecordDraft,
): FinanceRecordDialogClientMoneyValues {
  const read = financeRecordReader(financeClientMoneyRecordDialog[kind], draft)
  return {
    accountId: read.text('accountId'),
    amountCents: read.number('amountCents') ?? 0,
    caseId: read.text('caseId'),
    clientId: read.text('clientId') ?? '',
    dueOn: dayOf(read.text('dueOn')),
    kind: clientMoneyKindOf(kind),
    ownerId: read.text('ownerId'),
    title: titleOf(draft),
  }
}

export function toPaymentValues(
  category: 'fintech' | 'saas',
  draft: FinanceRecordDraft,
  clients: readonly FinanceRecordDialogOption[] | undefined,
): FinanceRecordDialogPaymentValues {
  const read = financeRecordReader(financePaymentRecordDialog[category], draft)
  const method = read.text('method') as FinanceRecordDialogPaymentMethod
  const status = read.text('status') as FinanceRecordDialogPaymentStatusChoice
  return {
    amountCents: read.number('amountCents') ?? 0,
    client:
      category === 'saas'
        ? (labelOf(clients, read.text('clientId')) ?? '')
        : (read.text('client') ?? ''),
    lastFour: method === 'card' ? read.text('lastFour') : null,
    method,
    occurredAt: dayOf(read.text('occurredAt')),
    status,
    title: titleOf(draft),
  }
}

export function toStatementAdjustmentValues(
  draft: FinanceRecordDraft,
  categories: readonly FinanceRecordDialogOption[] | undefined,
): FinanceRecordDialogStatementAdjustmentValues {
  const read = financeRecordReader(
    financeStatementAdjustmentRecordDialog,
    draft,
  )
  const direction = (read.text('direction') ??
    'in') as FinanceRecordDialogStatementDirection
  const reason = read.text('reason') ?? ''
  return {
    accountId: read.text('accountId') ?? '',
    amountCents: signedStatementAmount(
      direction,
      read.number('amountCents') ?? 0,
    ),
    category: labelOf(categories, read.text('categoryId')),
    day: dayOf(read.text('day')),
    entryId: read.text('entryId'),
    kind: 'reversal',
    reason,
    title: reason,
  }
}

export function paymentDraftOf(
  category: 'fintech' | 'saas',
  clients: readonly FinanceRecordDialogOption[] | undefined,
  today: string,
  values: Partial<FinanceRecordDialogPaymentValues> | undefined,
  timeZone?: string,
): FinanceRecordDraft {
  const client = values?.client ?? null
  return {
    amountCents: values?.amountCents ?? null,
    client: category === 'fintech' ? client : null,
    clientId:
      category === 'saas' && client !== null
        ? (clients?.find(({ label }) => label === client)?.id ?? null)
        : null,
    lastFour: values?.lastFour ?? null,
    method: values?.method ?? 'pix',
    occurredAt: financeRecordDayOf(values?.occurredAt, timeZone) ?? today,
    status: values?.status ?? 'settled',
    title: values?.title ?? '',
  }
}

export function statementAdjustmentDraftOf(
  accountId: string | null,
  categories: readonly FinanceRecordDialogOption[] | undefined,
  today: string,
  values: Partial<FinanceRecordDialogStatementAdjustmentValues> | undefined,
  timeZone?: string,
): FinanceRecordDraft {
  const split =
    values?.amountCents === undefined
      ? { amountCents: null, direction: 'out' as const }
      : splitStatementAmount(values.amountCents)
  return {
    accountId: values?.accountId ?? accountId,
    amountCents: split.amountCents,
    categoryId:
      values?.category === undefined
        ? null
        : (categories?.find(({ label }) => label === values.category)?.id ??
          null),
    day: financeRecordDayOf(values?.day, timeZone) ?? today,
    direction: split.direction,
    entryId: values?.entryId ?? null,
    reason: values?.reason ?? '',
  }
}
