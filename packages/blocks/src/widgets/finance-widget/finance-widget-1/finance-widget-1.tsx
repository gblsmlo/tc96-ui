import { useLocaleFormat } from '@tc96/primitives/lib/locale'
import { Meter, MeterIndicator, MeterTrack } from '@tc96/primitives/meter'
import { formatAmount } from '@tc96/core/helpers/format'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { Amount } from '@tc96/patterns/widgets/shared/amount'
import { ExpandableList } from '../../shared/expandable-list'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetValueClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import { FinanceWidget1Skeleton } from './finance-widget-1-skeleton'
import { defaultFinanceWidget1Labels } from './labels'
import type { BudgetCategory, FinanceWidget1Props } from './types'

/** Card with what is left of the budget and one meter per category; only a category past its limit has a color. */
export function FinanceWidget1({
  action,
  categories,
  className,
  error,
  expand,
  format: formatProp,
  labels: labelsProp,
  onRetry,
  pending,
  title,
  ...props
}: Readonly<FinanceWidget1Props>): ReactElement {
  const format = useLocaleFormat(formatProp)
  const labels = { ...defaultFinanceWidget1Labels, ...labelsProp }
  const written = (amount: number) =>
    formatAmount(amount, { maximumFractionDigits: 0, ...format })
  const limit = categories.reduce((sum, item) => sum + item.limit, 0)
  const left = categories.reduce((sum, item) => sum - item.spent, limit)

  return (
    <Widget
      action={action}
      empty={categories.length ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<FinanceWidget1Skeleton />}
      title={title}
      className={className}
      data-widget="budget"
      {...props}
    >
      <Amount
        className={cn(
          widgetValueClassName.comfortable,
          left < 0 && 'text-destructive-foreground',
        )}
        format={{ maximumFractionDigits: 0, ...format }}
        label={(left < 0 ? labels.totalOver : labels.totalLeft).replace(
          '{limit}',
          written(limit),
        )}
        value={Math.abs(left)}
      />
      <ExpandableList items={categories} {...expand}>
        {(shown) => (
          <ul className="grid gap-4" data-slot="budget-list">
            {shown.map((category) => {
              const rest = category.limit - category.spent
              const over = rest < 0
              return (
                <li
                  className="flex items-center gap-3"
                  data-over={over ? 'true' : undefined}
                  data-slot="budget-category"
                  key={category.id}
                >
                  {category.icon ? (
                    <IconFrame
                      color={category.color ?? 'var(--primary)'}
                      shape="rounded"
                    >
                      {category.icon}
                    </IconFrame>
                  ) : null}
                  <div className="grid min-w-0 flex-1 gap-2">
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="min-w-0 truncate font-medium">
                        {category.label}
                      </span>
                      <span
                        className={cn(
                          'shrink-0 tabular-nums',
                          over
                            ? 'text-destructive-foreground'
                            : 'text-muted-foreground',
                        )}
                      >
                        {(over ? labels.over : labels.left)
                          .replace('{amount}', written(Math.abs(rest)))
                          .replace('{limit}', written(category.limit))}
                      </span>
                    </div>
                    <Meter
                      aria-label={category.label}
                      max={category.limit}
                      value={category.spent}
                    >
                      <MeterTrack>
                        <MeterIndicator
                          className={over ? 'bg-destructive' : 'bg-primary'}
                        />
                      </MeterTrack>
                    </Meter>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </ExpandableList>
    </Widget>
  )
}
