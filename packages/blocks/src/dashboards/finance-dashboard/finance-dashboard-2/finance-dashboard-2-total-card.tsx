import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import { Amount } from '@tc96/patterns/widgets/shared/amount'
import {
  TrendIndicator,
  type TrendIndicatorLabels,
} from '@tc96/patterns/widgets/shared/trend-indicator'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import {
  widgetTextClassName,
  widgetValueClassName,
} from '@tc96/patterns/widgets/shared/widget-scale'
import { cn } from '@tc96/utils'
import { useId } from 'react'
import type { FinanceDashboard2ChangeTone } from './types'

function changeTone(
  change: number,
  lowerIsBetter: boolean,
): FinanceDashboard2ChangeTone {
  if (change === 0) return 'same'
  return change > 0 === lowerIsBetter ? 'worse' : 'better'
}

/**
 * One total of FinanceDashboard2 on `Widget`: the value and its change against
 * the period before, with the words that say whether the change is good.
 */
export function FinanceDashboard2TotalCard({
  change,
  changeFormat,
  format,
  id,
  label,
  lowerIsBetter = false,
  noComparison,
  noData,
  toneLabels,
  trendLabels,
  value,
}: Readonly<{
  /** Signed change against the period before, as a ratio. */
  change?: number
  /** Intl options of the change. */
  changeFormat: AmountFormatOptions
  /** Intl options of the value. */
  format: AmountFormatOptions
  /** Stable identifier, used as the data attribute of the card. */
  id: string
  /** Name of the total. */
  label: string
  /** Reads a rise as bad and a fall as good, for the expenses. */
  lowerIsBetter?: boolean
  /** Text shown in place of the change when there is none. */
  noComparison: string
  /** Text shown in place of the value when there is none. */
  noData: string
  /** Words beside the change, by whether it is good. */
  toneLabels: Record<FinanceDashboard2ChangeTone, string>
  /** Words screen readers hear before the change. */
  trendLabels: TrendIndicatorLabels
  /** Number to show; `null` shows `noData`. */
  value: number | null
}>) {
  const labelId = useId()
  const tone =
    change === undefined ? undefined : changeTone(change, lowerIsBetter)

  return (
    <Widget
      aria-labelledby={labelId}
      className="h-full"
      data-total={id}
      density="compact"
    >
      <p className={cn('truncate', widgetTextClassName.label)} id={labelId}>
        {label}
      </p>
      <div className="grid grid-cols-1 gap-2">
        {value === null ? (
          <span className={widgetValueClassName.compact}>{noData}</span>
        ) : (
          <Amount
            className={widgetValueClassName.compact}
            dimFraction
            format={format}
            value={value}
          />
        )}
        {change === undefined || tone === undefined ? (
          <p className={widgetTextClassName.caption}>{noComparison}</p>
        ) : (
          <div
            className="flex flex-wrap items-center gap-x-2 gap-y-1"
            data-tone={tone}
          >
            <TrendIndicator
              format={changeFormat}
              labels={trendLabels}
              lowerIsBetter={lowerIsBetter}
              value={change}
            />
            <span className={widgetTextClassName.caption}>
              {toneLabels[tone]}
            </span>
          </div>
        )}
      </div>
    </Widget>
  )
}
