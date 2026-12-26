import type { ReactElement } from 'react'
import { useId } from 'react'
import { Amount } from '@tc96/patterns/widgets/shared/amount'
import { TrendIndicator } from '@tc96/patterns/widgets/shared/trend-indicator'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import {
  widgetTextClassName,
  widgetValueClassName,
} from '@tc96/patterns/widgets/shared/widget-scale'
import { FinanceWidget8Skeleton } from './finance-widget-8-skeleton'
import { defaultFinanceWidget8Labels } from './labels'
import type { FinanceWidget8Props } from './types'

/** Card with the current value of one asset and its recent change. */
export function FinanceWidget8({
  change,
  changeFormat,
  density = 'comfortable',
  error,
  format,
  icon,
  label,
  labels: labelsProp,
  name,
  onRetry,
  pending,
  symbol,
  value,
  ...props
}: Readonly<FinanceWidget8Props>): ReactElement {
  const labels = { ...defaultFinanceWidget8Labels, ...labelsProp }
  const titleId = useId()

  return (
    <Widget
      aria-labelledby={titleId}
      data-widget="asset-stat"
      density={density}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<FinanceWidget8Skeleton />}
      {...props}
    >
      <div className="flex items-center justify-between gap-3">
        {icon}
        {change === undefined ? null : (
          <TrendIndicator
            className="ms-auto"
            value={change}
            {...(changeFormat ? { format: changeFormat } : {})}
            {...(labels.trend ? { labels: labels.trend } : {})}
          />
        )}
      </div>
      <div className="grid gap-3">
        <h3 className="truncate font-semibold text-sm" id={titleId}>
          {name}
          {symbol ? (
            <>
              {' '}
              <span className="ms-1.5 font-normal text-muted-foreground text-sm">
                {symbol}
              </span>
            </>
          ) : null}
        </h3>
        <div className="grid gap-1">
          <p className={widgetTextClassName.label}>{label}</p>
          <Amount
            className={widgetValueClassName[density]}
            dimFraction
            value={value}
            {...(format ? { format } : {})}
          />
        </div>
      </div>
    </Widget>
  )
}
