import {
  ArchiveIcon,
  BoxArrowUpIcon,
  GaugeIcon,
  PencilSimpleIcon,
} from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import {
  financeDefaultOptions,
  financeIcons,
} from '../shared/finance-appearance'
import {
  FinanceAmountField,
  FinanceDateField,
  FinanceDueField,
  FinanceOwnerField,
} from '../shared/finance-fields'
import type { FinancePartsOptions } from '../shared/types'
import { Finance8Card } from './finance-8-card'
import { finance8Definition } from './finance-8-definition'
import {
  CreditCardArchivedMark,
  type CreditCardCell,
  CreditCardInvoiceState,
  CreditCardLimitCell,
  creditCardCaption,
} from './finance-8-fields'
import { creditCardUsageOf } from './finance-8-usage'

/** The name of the card over its brand and last digits, with the badge of an archived one. */
function CreditCardTitleCell(cell: CreditCardCell) {
  return (
    <div className="grid min-w-0 gap-0.5">
      <span className="flex min-w-0 items-center gap-2">
        <span className="min-w-0 truncate font-medium leading-5">
          {cell.record.title}
        </span>
        <CreditCardArchivedMark {...cell} />
      </span>
      <span className="truncate text-muted-foreground text-xs tabular-nums">
        {creditCardCaption(cell)}
      </span>
    </div>
  )
}

export const finance8Parts = defineCollectionParts<
  typeof finance8Definition,
  FinancePartsOptions
>(finance8Definition, {
  cells: {
    title: CreditCardTitleCell,
    holder: ({ catalogs, labels, record, texts }) => (
      <FinanceOwnerField
        label={labels.columns.holder}
        owners={catalogs.holders ?? []}
        placeholder={texts.noHolder}
        value={record.holderId}
      />
    ),
    usage: CreditCardLimitCell,
    available: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={creditCardUsageOf(cell.record).availableCents}
        label={cell.labels.columns.available}
      />
    ),
    invoice: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.invoiceCents}
        label={cell.labels.columns.invoice}
      />
    ),
    invoiceState: CreditCardInvoiceState,
    closes: (cell) => (
      <FinanceDateField
        cell={cell}
        label={cell.labels.columns.closes}
        value={cell.record.closesOn}
      />
    ),
    due: (cell) => (
      <FinanceDueField
        cell={cell}
        label={cell.labels.columns.due}
        overdue={cell.record.invoiceState === 'overdue'}
        value={cell.record.dueOn}
      />
    ),
  },
  records: { gallery: Finance8Card },
  icons: {
    ...financeIcons,
    archive: ArchiveIcon,
    archived: ArchiveIcon,
    edit: PencilSimpleIcon,
    limit: GaugeIcon,
    unarchive: BoxArrowUpIcon,
  },
  options: financeDefaultOptions,
})
