import type { RecordPreview1FinanceSchema } from '@tc96/blocks/application/record-preview/record-preview-1'
import type { FinanceEntry } from '@tc96/blocks/data/finance/finance-1'
import { type RecordPreviewValue } from '@tc96/ui/web'
import { stateLabels, statusLabels } from '../../texts/vocabulary.ts'

const badgeOfSituation = {
  canceled: { label: statusLabels.canceled },
  open: { label: 'A vencer', tone: 'warning' },
  overdue: { label: stateLabels.overdue, tone: 'danger' },
  renegotiated: { label: 'Renegociado', tone: 'info' },
  settled: { label: stateLabels.paid, tone: 'success' },
} as const

const money = new Intl.NumberFormat('pt-BR', {
  currency: 'BRL',
  style: 'currency',
})

export function previewValueOf(
  entry: FinanceEntry,
): RecordPreviewValue<RecordPreview1FinanceSchema> {
  const amount = money.format(entry.amountCents / 100)
  const badge = badgeOfSituation[entry.situation]
  const paid = entry.situation === 'settled'
  return {
    entries: [{ badge, id: entry.id, text: amount, title: entry.title }],
    fees: {
      contracted: amount,
      receivable: paid ? money.format(0) : amount,
      received: paid ? amount : money.format(0),
      standing: { ...badge, text: entry.dueOn },
    },
    info: { createdBy: entry.ownerId, id: entry.id },
  }
}
