import { financeRecordDialogMessages } from './finance-labels'

type FinanceRecordValues = Readonly<Record<string, unknown>>

type FinanceRecordRule<V> = (
  values: V,
) => Readonly<Partial<Record<string, string>>> | null | undefined

export function withFinanceRule<V>(
  rule: FinanceRecordRule<V> | undefined,
  consumer: FinanceRecordRule<V> | undefined,
): FinanceRecordRule<V> | undefined {
  if (!rule || !consumer) return rule ?? consumer
  return (values) => {
    const messages = { ...rule(values), ...consumer(values) }
    return Object.keys(messages).length > 0 ? messages : null
  }
}

const isFilled = (value: unknown) =>
  value !== null &&
  value !== undefined &&
  !(typeof value === 'string' && value.trim() === '')

export function validateFinanceTransfer(
  values: FinanceRecordValues,
  message: string = financeRecordDialogMessages.sameAccount,
): { counterpartAccountId: string } | null {
  const { accountId, counterpartAccountId } = values
  return isFilled(counterpartAccountId) && accountId === counterpartAccountId
    ? { counterpartAccountId: message }
    : null
}

export function validateFinanceIncomeAnchor(
  values: FinanceRecordValues,
  message: string = financeRecordDialogMessages.anchor,
): { caseId: string } | null {
  return isFilled(values.contractId) || isFilled(values.caseId)
    ? null
    : { caseId: message }
}
