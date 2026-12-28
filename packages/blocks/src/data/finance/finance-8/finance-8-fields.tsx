import { WarningIcon, WarningOctagonIcon } from '@phosphor-icons/react'
import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import type { CollectionCellProps } from '@tc96/patterns/collection/parts'
import { Badge } from '@tc96/primitives/badge'
import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@tc96/primitives/meter'
import { financeStageOptions } from '../shared/finance-appearance'
import { FinanceStageField } from '../shared/finance-fields'
import { financeInvoiceStateAppearance } from '../shared/finance-invoice-appearance'
import { financeInvoiceStates } from '../shared/finance-invoices'
import type { FinancePartsOptions } from '../shared/types'
import type { finance8Definition } from './finance-8-definition'
import { type CreditCardLimitLevel, creditCardUsageOf } from './finance-8-usage'

/** The props of a cell of `finance8Definition`; the gallery card passes its own. */
export type CreditCardCell = CollectionCellProps<
  typeof finance8Definition,
  FinancePartsOptions
>

/** A day of the card written for the reader, without the year. */
export const creditCardDayText = (day: string, locale: string): string => {
  const parsed = parseDayOrInstant(day.slice(0, 10))
  return parsed ? formatDate(parsed, 'day', { locale }) : ''
}

/** The brand and the last four digits, the line under the name of a card. */
export const creditCardCaption = ({ record, texts }: CreditCardCell): string =>
  texts.cardEnding
    .replace('{brand}', record.brand)
    .replace('{digits}', record.lastFour)

const limitUseText = ({ options, record, texts }: CreditCardCell): string =>
  texts.limitUse
    .replace('{used}', options.formatAmount(record.usedCents))
    .replace('{limit}', options.formatAmount(record.limitCents))

const levelBadge = {
  near: { Icon: WarningIcon, variant: 'warning' },
  over: { Icon: WarningOctagonIcon, variant: 'error' },
} as const

/** The mark of a card near or over its limit: its own icon and words, so the color is not what tells them apart. A card far from the limit has none. */
function CreditCardLimitLevelMark({
  level,
  texts,
}: Readonly<{
  /** How close the use is to the limit. */
  level: CreditCardLimitLevel
  /** The definition texts: the words are `limitLevels`. */
  texts: CreditCardCell['texts']
}>) {
  if (level === 'ok') return null
  const { Icon, variant } = levelBadge[level]
  return (
    <Badge
      className="shrink-0"
      data-level={level}
      data-slot="credit-card-limit-level"
      variant={variant}
    >
      <Icon aria-hidden="true" />
      {texts.limitLevels[level]}
    </Badge>
  )
}

/** The archived badge beside the name of a card that left daily use. */
export function CreditCardArchivedMark({ record, texts }: CreditCardCell) {
  return record.archived ? (
    <Badge className="shrink-0" variant="secondary">
      {texts.archived}
    </Badge>
  ) : null
}

/** The limit in use as a table cell: the meter, its two numbers under it and the mark of a card near or over the limit. */
export function CreditCardLimitCell(cell: CreditCardCell) {
  const { labels, record } = cell
  const text = limitUseText(cell)
  return (
    <div className="grid w-full gap-1.5">
      <Meter
        aria-label={labels.columns.usage}
        getAriaValueText={() => text}
        max={Math.max(record.limitCents, 1)}
        value={record.usedCents}
      />
      <div className="flex min-w-0 items-center justify-between gap-2">
        <span
          aria-hidden="true"
          className="truncate text-muted-foreground text-xs tabular-nums"
        >
          {text}
        </span>
        <CreditCardLimitLevelMark
          level={creditCardUsageOf(record).level}
          texts={cell.texts}
        />
      </div>
    </div>
  )
}

/** The limit in use on the gallery card: the meter named and valued above its bar, then what is left and the mark of a card near or over the limit. */
export function CreditCardLimitMeter(cell: CreditCardCell) {
  const { labels, options, record, texts } = cell
  const text = limitUseText(cell)
  const { availableCents, level } = creditCardUsageOf(record)
  return (
    <div className="grid gap-2">
      <Meter
        getAriaValueText={() => text}
        max={Math.max(record.limitCents, 1)}
        value={record.usedCents}
      >
        <div className="flex items-baseline justify-between gap-3">
          <MeterLabel variant="caption">{labels.columns.usage}</MeterLabel>
          <MeterValue variant="caption">{() => text}</MeterValue>
        </div>
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
      </Meter>
      <div className="flex min-h-5 items-center justify-between gap-2">
        <span className="font-medium text-sm tabular-nums">
          {texts.available.replace(
            '{amount}',
            options.formatAmount(availableCents),
          )}
        </span>
        <CreditCardLimitLevelMark level={level} texts={texts} />
      </div>
    </div>
  )
}

/** Where the invoice of the card stands. The consumer derives it, so it is shown and never offered. */
export function CreditCardInvoiceState({ labels, record }: CreditCardCell) {
  return (
    <FinanceStageField
      label={labels.columns.invoiceState}
      options={financeStageOptions(
        financeInvoiceStates,
        labels.options.invoiceState,
        financeInvoiceStateAppearance,
      )}
      value={record.invoiceState}
    />
  )
}
