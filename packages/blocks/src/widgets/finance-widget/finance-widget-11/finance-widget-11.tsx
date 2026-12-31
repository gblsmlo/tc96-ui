import { useLocaleFormat } from '@tc96/primitives/lib/locale'
import { formatAmount } from '@tc96/core/helpers/format'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetValueClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { FinanceWidget11Skeleton } from './finance-widget-11-skeleton'
import { defaultFinanceWidget11Labels } from './labels'
import type { FinanceWidget11Props } from './types'

/** Card with what is free to spend, what that gives in a day and the one bill that asks for an action now. */
export function FinanceWidget11({
  action,
  daysLeft,
  due,
  error,
  format: formatProp,
  free,
  labels: labelsProp,
  onPay,
  onRetry,
  pending,
  title,
  ...props
}: Readonly<FinanceWidget11Props>): ReactElement {
  const format = useLocaleFormat(formatProp)
  const labels = { ...defaultFinanceWidget11Labels, ...labelsProp }
  const locale = format.locale
  const written = (amount: number) =>
    formatAmount(amount, { maximumFractionDigits: 0, ...format })
  const passed = free < 0
  const daysForm =
    new Intl.PluralRules(locale).select(daysLeft) === 'one' ? 'one' : 'other'

  return (
    <Widget
      action={action}
      data-widget="free-to-spend"
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<FinanceWidget11Skeleton />}
      title={title}
      {...props}
    >
      <div className="grid gap-1">
        <p
          className={cn(
            widgetValueClassName.comfortable,
            passed && 'text-destructive-foreground',
          )}
          data-slot="free-amount"
        >
          {passed
            ? labels.over.replace('{amount}', written(-free))
            : written(free)}
        </p>
        {passed || daysLeft < 1 ? null : (
          <p className="text-sm">
            {labels.perDay[daysForm]
              .replace('{amount}', written(Math.floor(free / daysLeft)))
              .replace('{count}', String(daysLeft))}
          </p>
        )}
      </div>
      {due ? (
        <div
          className="flex items-center gap-3 border-t pt-4"
          data-slot="due-bill"
        >
          {due.icon ? (
            <IconFrame color="var(--primary)" shape="rounded">
              {due.icon}
            </IconFrame>
          ) : null}
          <div className="grid min-w-0 flex-1 gap-0.5">
            <p className="font-medium text-sm">
              {due.name}{' '}
              <span className="whitespace-nowrap tabular-nums">
                {formatAmount(due.amount, format)}
              </span>
            </p>
            <p
              className={cn(
                'text-xs',
                due.overdue
                  ? 'text-warning-foreground'
                  : 'text-muted-foreground',
              )}
            >
              {due.note}
            </p>
          </div>
          {onPay ? (
            <Button
              aria-label={`${labels.pay} ${due.name}`}
              onClick={() => onPay(due.id)}
              variant="outline"
            >
              {labels.pay}
            </Button>
          ) : null}
        </div>
      ) : null}
    </Widget>
  )
}
