import { useLocaleFormat } from '@tc96/primitives/lib/locale'
import { formatAmount } from '@tc96/core/helpers/format'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetValueClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { FinanceWidget12Skeleton } from './finance-widget-12-skeleton'
import { defaultFinanceWidget12Labels } from './labels'
import type { FinanceWidget12Props } from './types'

/** Card with the total of a month and one stack of rows, each as tall as its part of that total. */
export function FinanceWidget12({
  action,
  error,
  format: formatProp,
  labels: labelsProp,
  onRetry,
  parts,
  pending,
  title,
  ...props
}: Readonly<FinanceWidget12Props>): ReactElement {
  const format = useLocaleFormat(formatProp)
  const labels = { ...defaultFinanceWidget12Labels, ...labelsProp }
  const written = (amount: number) =>
    formatAmount(amount, { maximumFractionDigits: 0, ...format })
  const total = parts.reduce((sum, part) => sum + part.amount, 0)

  return (
    <Widget
      action={action}
      data-widget="month-split"
      empty={parts.length ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<FinanceWidget12Skeleton />}
      title={title}
      {...props}
    >
      <p className={widgetValueClassName.comfortable} data-slot="month-total">
        {written(total)}
      </p>
      <ul className="flex min-h-96 flex-col gap-1" data-slot="month-parts">
        {parts.map((part) => (
          <li
            className={cn(
              'flex min-h-11 basis-0 items-center justify-between gap-4 rounded-lg px-4 text-sm',
              part.highlighted
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground',
            )}
            data-highlighted={part.highlighted ? 'true' : undefined}
            data-slot="month-part"
            key={part.id}
            style={{ flexGrow: Math.max(0, part.amount) }}
          >
            <span className="min-w-0 truncate font-medium">{part.label}</span>
            <span className="shrink-0 tabular-nums">
              {written(part.amount)}
            </span>
          </li>
        ))}
      </ul>
    </Widget>
  )
}
