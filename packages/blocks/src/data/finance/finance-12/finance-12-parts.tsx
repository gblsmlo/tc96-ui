import { CoinsIcon } from '@phosphor-icons/react'
import { formatAmount } from '@tc96/core/helpers/format'
import {
  type CollectionCellProps,
  type CollectionTableGroupProps,
  defineCollectionParts,
} from '@tc96/patterns/collection/parts'
import { TrendIndicator } from '@tc96/patterns/widgets/shared/trend-indicator'
import { Meter } from '@tc96/primitives/meter'
import {
  financeDefaultOptions,
  financeIcons,
} from '../shared/finance-appearance'
import { FinanceAmountField } from '../shared/finance-fields'
import { financeSignDirection } from '../shared/finance-options'
import { FinanceExportButton } from '../shared/finance-slots'
import { finance12Definition } from './finance-12-definition'
import type { Finance12PartsOptions } from './types'

type HoldingCell = CollectionCellProps<
  typeof finance12Definition,
  Finance12PartsOptions
>

const shareOf = (share: number, locale: string) =>
  formatAmount(share, {
    locale,
    maximumFractionDigits: 1,
    minimumFractionDigits: 1,
    style: 'percent',
  })

/** The name of the asset over its trading code. */
function HoldingTitleCell({ record }: HoldingCell) {
  return (
    <div className="grid min-w-0 gap-0.5">
      <span className="truncate font-medium leading-5">{record.title}</span>
      {record.ticker ? (
        <span className="truncate text-muted-foreground text-xs">
          {record.ticker}
        </span>
      ) : null}
    </div>
  )
}

/** The gain or the loss as an amount with its sign, then as a percent with an arrow and a word for who cannot see it: the two differ by more than color. */
function HoldingReturnCell({ locale, options, record, texts }: HoldingCell) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <span className="font-medium tabular-nums">
        {options.formatAmount(
          record.returnCents,
          financeSignDirection(record.returnCents),
        )}
      </span>
      <TrendIndicator
        format={{ locale, style: 'percent' }}
        labels={{ down: texts.loss, flat: texts.noReturn, up: texts.gain }}
        value={record.returnRatio}
        variant="plain"
      />
    </span>
  )
}

/** The share of the portfolio as a bar and a percent. */
function HoldingShareCell({ labels, locale, record }: HoldingCell) {
  const text = shareOf(record.share, locale)
  return (
    <div className="grid w-full max-w-32 gap-1.5">
      <Meter
        aria-label={labels.columns.share}
        getAriaValueText={() => text}
        max={1}
        value={Math.min(Math.max(record.share, 0), 1)}
      />
      <span
        aria-hidden="true"
        className="text-muted-foreground text-xs tabular-nums"
      >
        {text}
      </span>
    </div>
  )
}

/** The cells of a class row (`slots.tableGroup`): the value of the class and its share of the portfolio, as `options.classes` brings them. */
function HoldingClassCell({
  column,
  group,
  locale,
  options,
}: CollectionTableGroupProps<
  typeof finance12Definition,
  Finance12PartsOptions
>) {
  const found = options.classes.find(({ id }) => id === group.value)
  if (column === 'value' && found?.valueCents !== undefined)
    return (
      <span className="font-semibold tabular-nums" data-subtotal="value">
        {options.formatAmount(found.valueCents)}
      </span>
    )
  if (column === 'share' && found?.share !== undefined)
    return (
      <span className="font-semibold tabular-nums" data-subtotal="share">
        {shareOf(found.share, locale)}
      </span>
    )
  return null
}

export const finance12Parts = defineCollectionParts<
  typeof finance12Definition,
  Finance12PartsOptions
>(finance12Definition, {
  cells: {
    title: HoldingTitleCell,
    quantity: ({ locale, record }) => (
      <span className="tabular-nums">
        {formatAmount(record.quantity, {
          locale,
          maximumFractionDigits: 8,
          style: 'decimal',
        })}
      </span>
    ),
    averagePrice: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.averagePriceCents}
        label={cell.labels.columns.averagePrice}
      />
    ),
    price: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.priceCents}
        label={cell.labels.columns.price}
      />
    ),
    value: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.valueCents}
        label={cell.labels.columns.value}
      />
    ),
    return: HoldingReturnCell,
    share: HoldingShareCell,
  },
  icons: { ...financeIcons, income: CoinsIcon },
  slots: { tableGroup: HoldingClassCell, toolbarEnd: FinanceExportButton },
  options: { ...financeDefaultOptions, classes: [] },
})
