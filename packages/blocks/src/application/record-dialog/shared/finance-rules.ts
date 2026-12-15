import { financeRecordDialogMessages } from './finance-labels'

type FinanceRecordValues = Readonly<Record<string, unknown>>

const isFilled = (value: unknown) =>
  value !== null &&
  value !== undefined &&
  !(typeof value === 'string' && value.trim() === '')

export function validateFinanceTransfer(
  values: FinanceRecordValues,
): { counterpartAccountId: string } | null {
  const { accountId, counterpartAccountId } = values
  return isFilled(counterpartAccountId) && accountId === counterpartAccountId
    ? { counterpartAccountId: financeRecordDialogMessages.sameAccount }
    : null
}

export function validateFinanceIncomeAnchor(
  values: FinanceRecordValues,
): { caseId: string } | null {
  return isFilled(values.contractId) || isFilled(values.caseId)
    ? null
    : { caseId: financeRecordDialogMessages.anchor }
}
