'use client'

import { useLocaleFormat } from '@tc96/primitives/lib/locale'
import {
  type CalendarDate,
  calendarDateKey,
} from '@tc96/core/helpers/calendar-date'
import { formatDate } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import {
  widgetTextClassName,
  widgetValueClassName,
} from '@tc96/patterns/widgets/shared/widget-scale'
import { Button } from '@tc96/primitives/button'
import { Progress } from '@tc96/primitives/progress'
import { Slider } from '@tc96/primitives/slider'
import { cn } from '@tc96/utils'
import { type ReactElement, useState } from 'react'
import { FinanceWidget13Skeleton } from './finance-widget-13-skeleton'
import { defaultFinanceWidget13Labels } from './labels'
import type { FinanceWidget13Props } from './types'

/** First day of the month `months` after the one of `today`. */
function monthAfter(today: string, months: number): CalendarDate {
  const index =
    Number(today.slice(0, 4)) * 12 + Number(today.slice(5, 7)) - 1 + months
  return { day: 1, month: (index % 12) + 1, year: Math.floor(index / 12) }
}

/** Card of one goal where a slider sets when it ends and the amount of a month follows, compared with the money usually free. */
export function FinanceWidget13({
  action,
  defaultMonths = 12,
  error,
  format: formatProp,
  freeMonthly,
  labels: labelsProp,
  maxMonths = 24,
  onRetry,
  onSave,
  pending,
  saved,
  target,
  title,
  today,
  ...props
}: Readonly<FinanceWidget13Props>): ReactElement {
  const format = useLocaleFormat(formatProp)
  const labels = { ...defaultFinanceWidget13Labels, ...labelsProp }
  const [months, setMonths] = useState(defaultMonths)
  const locale = format.locale
  const written = (amount: number) =>
    formatAmount(amount, { maximumFractionDigits: 0, ...format })
  const monthly = Math.ceil(Math.max(0, target - saved) / months)
  const endsOn = monthAfter(today, months)
  const missing = freeMonthly === undefined ? 0 : monthly - freeMonthly
  const savedText = labels.saved
    .replace('{saved}', written(saved))
    .replace('{target}', written(target))

  return (
    <Widget
      action={action}
      data-widget="goal-plan"
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<FinanceWidget13Skeleton />}
      title={title}
      {...props}
    >
      <div className="grid gap-2">
        <p className={widgetTextClassName.label}>{savedText}</p>
        <Progress aria-label={savedText} max={target} value={saved} />
      </div>
      <div className="grid gap-1" role="status">
        <p className={widgetValueClassName.comfortable}>{written(monthly)}</p>
        <p className="text-sm">
          {labels.perMonth.replace(
            '{month}',
            formatDate(endsOn, 'monthLong', { locale }),
          )}
        </p>
        {freeMonthly === undefined ? null : (
          <p
            className={cn(
              'text-sm',
              missing > 0 ? 'text-warning-foreground' : 'text-muted-foreground',
            )}
            data-fits={missing > 0 ? 'false' : 'true'}
          >
            {(missing > 0 ? labels.over : labels.fits)
              .replace('{amount}', written(missing))
              .replace('{free}', written(freeMonthly))}
          </p>
        )}
      </div>
      <div className="grid gap-3 border-t pt-4">
        <p className="flex justify-between gap-4 font-medium text-sm">
          <span>{labels.months}</span>
          <span className="tabular-nums">{months}</span>
        </p>
        <Slider
          getAriaLabel={() => labels.months}
          max={maxMonths}
          min={1}
          onValueChange={(value) =>
            setMonths(typeof value === 'number' ? value : (value[0] ?? 1))
          }
          value={months}
        />
      </div>
      {onSave ? (
        <Button
          onClick={() =>
            onSave({ endsOn: calendarDateKey(endsOn), monthly, months })
          }
        >
          {labels.save}
        </Button>
      ) : null}
    </Widget>
  )
}
