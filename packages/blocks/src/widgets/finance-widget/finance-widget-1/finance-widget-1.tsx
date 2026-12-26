import { Gauge } from '@tc96/primitives/gauge'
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

function categoryColor(category: BudgetCategory, index: number) {
  return category.color ?? `var(--chart-${(index % 5) + 1})`
}

/** Card with the total spent against the limit and one meter per category. */
export function FinanceWidget1({
  action,
  categories,
  className,
  error,
  expand,
  format,
  labels: labelsProp,
  onRetry,
  pending,
  title,
  ...props
}: Readonly<FinanceWidget1Props>): ReactElement {
  const labels = { ...defaultFinanceWidget1Labels, ...labelsProp }
  const totalSpent = categories.reduce((sum, item) => sum + item.spent, 0)
  const totalLimit = categories.reduce((sum, item) => sum + item.limit, 0)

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
      <div className="grid gap-1">
        <p className="text-muted-foreground text-sm">{labels.spent}</p>
        <Amount
          className={widgetValueClassName.comfortable}
          dimFraction
          value={totalSpent}
          {...(format ? { format } : {})}
        />
        <p className="text-muted-foreground text-sm">
          {labels.limit}{' '}
          <span className="tabular-nums">
            {formatAmount(totalLimit, format)}
          </span>
        </p>
      </div>
      <ExpandableList items={categories} {...expand}>
        {(shown) => (
          <ul className="grid gap-4" data-slot="budget-list">
            {shown.map((category, index) => {
              const over = category.spent > category.limit
              const share = category.limit ? category.spent / category.limit : 0
              const color = categoryColor(category, index)
              return (
                <li
                  className="grid gap-2"
                  data-over={over ? 'true' : undefined}
                  data-slot="budget-category"
                  key={category.id}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    {category.icon ? (
                      <IconFrame color={color} shape="rounded">
                        {category.icon}
                      </IconFrame>
                    ) : null}
                    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3">
                      <span className="min-w-24 flex-1 truncate text-sm">
                        {category.label}
                      </span>
                      <span className="shrink-0 text-sm tabular-nums">
                        <span
                          className={cn(
                            'font-medium',
                            over && 'text-destructive-foreground',
                          )}
                        >
                          {formatAmount(category.spent, format)}
                        </span>
                        <span className="text-muted-foreground">
                          {' / '}
                          {formatAmount(category.limit, format)}
                        </span>
                      </span>
                    </div>
                  </div>
                  <Gauge
                    aria-label={category.label}
                    data-slot="budget-meter"
                    max={category.limit}
                    size="sm"
                    value={Math.min(category.spent, category.limit)}
                    {...(over ? { tone: 'destructive' as const } : { color })}
                  />
                  <span className="sr-only">
                    {formatAmount(share, {
                      style: 'percent',
                      ...(format?.locale ? { locale: format.locale } : {}),
                    })}
                  </span>
                </li>
              )
            })}
          </ul>
        )}
      </ExpandableList>
    </Widget>
  )
}
