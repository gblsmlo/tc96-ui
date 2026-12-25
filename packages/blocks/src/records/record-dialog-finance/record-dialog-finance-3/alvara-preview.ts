import type { FinanceRecordDialogAlvaraPreviewInput } from '../../shared/record-dialog/finance-types'

const centsOf = (value: unknown) =>
  typeof value === 'number' && Number.isSafeInteger(value) ? value : null

const textOf = (value: unknown) =>
  typeof value === 'string' && value.trim() !== '' ? value.trim() : null

export function alvaraPreviewInputOf(
  values: Readonly<Record<string, unknown>>,
  reimbursementEntryId: string | null = null,
): FinanceRecordDialogAlvaraPreviewInput | null {
  const amountCents = centsOf(values.amountCents)
  const receivedOn = textOf(values.receivedOn)
  if (amountCents === null || amountCents <= 0 || receivedOn === null)
    return null
  return {
    accountId: textOf(values.accountId),
    amountCents,
    receivedOn,
    reimbursementEntryId,
    sucumbenciaCents: centsOf(values.sucumbenciaCents),
    sucumbenciaPayerId: textOf(values.sucumbenciaPayerId),
  }
}

export const alvaraPreviewKey = (
  input: FinanceRecordDialogAlvaraPreviewInput | null,
) =>
  input
    ? JSON.stringify([
        input.accountId,
        input.amountCents,
        input.receivedOn,
        input.reimbursementEntryId,
        input.sucumbenciaCents,
        input.sucumbenciaPayerId,
      ])
    : null
