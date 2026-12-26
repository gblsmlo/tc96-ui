import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import { Meter } from '@tc96/primitives/meter'
import {
  financeDefaultOptions,
  financeIcons,
} from '../shared/finance-appearance'
import { FinanceAmountField } from '../shared/finance-fields'
import { finance6Definition } from './finance-6-definition'
import { InstallmentMonths } from './finance-6-months'
import type { Finance6PartsOptions } from './types'

export const finance6Parts = defineCollectionParts<
  typeof finance6Definition,
  Finance6PartsOptions
>(finance6Definition, {
  cells: {
    title: ({ record }) => (
      <div className="grid min-w-0 gap-0.5">
        <span className="truncate font-medium leading-5">{record.title}</span>
        <span className="truncate text-muted-foreground text-xs">
          {record.card}
        </span>
      </div>
    ),
    progress: ({ labels, record, texts }) => {
      const text = texts.installment
        .replace('{paid}', String(record.paid))
        .replace('{count}', String(record.count))
      return (
        <div className="grid w-full max-w-32 gap-1.5">
          <Meter
            aria-label={labels.columns.progress}
            getAriaValueText={() => text}
            max={Math.max(record.count, 1)}
            value={record.paid}
          />
          <span
            aria-hidden="true"
            className="text-muted-foreground text-xs tabular-nums"
          >
            {text}
          </span>
        </div>
      )
    },
    amount: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.amountCents}
        label={cell.labels.columns.amount}
      />
    ),
    remaining: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.remainingCents}
        label={cell.labels.columns.remaining}
      />
    ),
    ends: ({ locale, record }) => {
      const month = parseDayOrInstant(record.endsOn)
      return month ? (
        <span className="tabular-nums">
          {formatDate(month, 'month', { locale })}
        </span>
      ) : null
    },
  },
  icons: financeIcons,
  slots: { beforeRecords: InstallmentMonths },
  options: { ...financeDefaultOptions, currency: 'BRL', months: [] },
})
