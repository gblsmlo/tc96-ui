import { CardPanel } from '@tc96/primitives/card'
import { Gauge } from '@tc96/primitives/gauge'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import { Amount } from '../shared/amount'
import {
  ExpandableList,
  type WidgetExpandProps,
} from '../shared/expandable-list'
import { WidgetHeader } from '../shared/widget-header'
import { WidgetPeriodToggle } from '../shared/widget-period-toggle'
import { WidgetShell } from '../shared/widget-shell'
import type { WidgetPeriodOption } from '../types'

/** A spending category with its limit. */
export interface BudgetCategory {
  /** Bar color. Defaults to a chart color picked by position. */
  color?: string
  /** Icon shown in a frame before the label. */
  icon?: ReactNode
  /** Stable key of the category. */
  id: string
  /** Category name; also the accessible name of its bar. */
  label: string
  /** Spending limit of the category. */
  limit: number
  /** Amount spent so far; the bar is marked as overspent above the limit. */
  spent: number
}

/** Props of `BudgetWidget`. */
export interface BudgetWidgetProps<
  TPeriod extends string = string,
> extends Omit<ComponentProps<'div'>, 'children' | 'title'> {
  /**
   * Control shown at the end of the header; replaced by the period toggle when
   * `periods` has items.
   */
  action?: ReactNode
  /** Categories in display order. */
  categories: readonly BudgetCategory[]
  /** Collapse settings of the category list. */
  expand?: WidgetExpandProps
  /** Intl formatting options for the amounts. */
  format?: AmountFormatOptions
  /** Caption before the total limit. Defaults to `Limite`. */
  limitLabel?: ReactNode
  /** Locale used for the share announced to screen readers. */
  locale?: string
  /** Called with the chosen period. */
  onPeriodChange?: (period: TPeriod) => void
  /** Active period. */
  period?: TPeriod
  /** Accessible name of the period toggle. */
  periodLabel?: string
  /** Periods offered in the header toggle; no toggle when omitted. */
  periods?: readonly WidgetPeriodOption<TPeriod>[]
  /** Caption above the total spent. Defaults to `Gasto`. */
  spentLabel?: ReactNode
  /** Card heading; also names the card region. */
  title: ReactNode
}

function categoryColor(category: BudgetCategory, index: number) {
  return category.color ?? `var(--chart-${(index % 5) + 1})`
}

/** Card with the total spent against the limit and one meter per category. */
export function BudgetWidget<TPeriod extends string = string>({
  action,
  categories,
  className,
  expand,
  format,
  limitLabel = 'Limite',
  locale,
  onPeriodChange,
  period,
  periodLabel,
  periods,
  spentLabel = 'Gasto',
  title,
  ...props
}: Readonly<BudgetWidgetProps<TPeriod>>): ReactElement {
  const titleId = useId()
  const totalSpent = categories.reduce((sum, item) => sum + item.spent, 0)
  const totalLimit = categories.reduce((sum, item) => sum + item.limit, 0)
  const headerAction = periods?.length ? (
    <WidgetPeriodToggle
      options={periods}
      {...(period === undefined ? {} : { value: period })}
      {...(onPeriodChange ? { onValueChange: onPeriodChange } : {})}
      {...(periodLabel ? { 'aria-label': periodLabel } : {})}
    />
  ) : (
    action
  )

  return (
    <WidgetShell
      density="medium"
      aria-labelledby={titleId}
      className={className}
      data-widget="budget"
      {...props}
    >
      <WidgetHeader action={headerAction} title={title} titleId={titleId} />
      <CardPanel className="grid gap-5">
        <div className="grid gap-1">
          <p className="text-muted-foreground text-sm">{spentLabel}</p>
          <Amount
            className="font-medium text-4xl leading-tight tracking-tight"
            dimFraction
            value={totalSpent}
            {...(format ? { format } : {})}
          />
          <p className="text-muted-foreground text-sm">
            {limitLabel}{' '}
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
                const share = category.limit
                  ? category.spent / category.limit
                  : 0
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
                        <IconFrame color={color}>{category.icon}</IconFrame>
                      ) : null}
                      <span className="min-w-0 flex-1 truncate text-sm">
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
                        ...(locale ? { locale } : {}),
                      })}
                    </span>
                  </li>
                )
              })}
            </ul>
          )}
        </ExpandableList>
      </CardPanel>
    </WidgetShell>
  )
}
