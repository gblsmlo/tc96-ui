import { formatAmount } from '@tc96/core/helpers/format'
import type { ReactElement } from 'react'
import { Amount } from '@tc96/patterns/widgets/shared/amount'
import { ExpandableList } from '../../shared/expandable-list'
import type { WidgetTone } from '@tc96/patterns'
import { ShareBar } from '../shared/share-bar'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetValueClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import { FinanceWidget3Skeleton } from './finance-widget-3-skeleton'
import { defaultFinanceWidget3Labels } from './labels'
import type { FinanceWidget3Props } from './types'

const toneColors: Record<WidgetTone, string> = {
  destructive: 'var(--destructive)',
  info: 'var(--info)',
  success: 'var(--success)',
  warning: 'var(--warning)',
}

/** Card with the open invoice total split by status. */
export function FinanceWidget3({
  action,
  className,
  error,
  expand,
  format,
  labels: labelsProp,
  onRetry,
  pending,
  statuses,
  title,
  ...props
}: Readonly<FinanceWidget3Props>): ReactElement {
  const labels = { ...defaultFinanceWidget3Labels, ...labelsProp }
  const total = statuses.reduce((sum, status) => sum + status.value, 0)

  return (
    <Widget
      action={action}
      empty={statuses.length ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<FinanceWidget3Skeleton />}
      title={title}
      className={className}
      data-widget="invoice-status"
      {...props}
    >
      <div className="grid gap-1">
        <p className="text-muted-foreground text-sm">{labels.total}</p>
        <Amount
          className={widgetValueClassName.comfortable}
          dimFraction
          value={total}
          {...(format ? { format } : {})}
        />
      </div>
      <ShareBar
        segments={statuses.map((status) => ({
          color: toneColors[status.tone],
          id: status.id,
          label: status.label,
          value: status.value,
        }))}
        {...(format?.locale ? { locale: format.locale } : {})}
      />
      <ExpandableList items={statuses} {...expand}>
        {(shown) => (
          <ul className="grid gap-3" data-slot="invoice-status-list">
            {shown.map((status) => (
              <li
                className="flex min-w-0 items-center gap-3"
                data-slot="invoice-status-item"
                data-tone={status.tone}
                key={status.id}
              >
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: toneColors[status.tone] }}
                />
                <span className="min-w-0 flex-1 truncate text-sm">
                  {status.label}
                  {status.count === undefined ? null : (
                    <span className="ms-2 text-muted-foreground text-xs tabular-nums">
                      {labels.count ? labels.count(status.count) : status.count}
                    </span>
                  )}
                </span>
                <span className="shrink-0 font-medium tabular-nums">
                  {formatAmount(status.value, format)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </ExpandableList>
    </Widget>
  )
}
