import type { RecordDialogFinance1Values } from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-1'
import type { NewEntry } from '../../api/entries.ts'

export const entryFrom = (values: RecordDialogFinance1Values): NewEntry => {
  const chosen = values as Partial<NewEntry>
  return {
    accountId: chosen.accountId ?? null,
    amountCents: chosen.amountCents ?? 0,
    categoryId: chosen.categoryId ?? null,
    clientId: chosen.clientId ?? null,
    dueOn: chosen.dueOn ?? '',
    ownerId: chosen.ownerId ?? null,
    title: chosen.title ?? '',
  }
}
