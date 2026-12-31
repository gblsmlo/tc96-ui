'use client'

import { useLocaleFormat } from '@tc96/primitives/lib/locale'
import { formatAmount } from '@tc96/core/helpers/format'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import {
  widgetTextClassName,
  widgetValueClassName,
} from '@tc96/patterns/widgets/shared/widget-scale'
import { Button } from '@tc96/primitives/button'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import { type ReactElement, useState } from 'react'
import { FinanceWidget16Skeleton } from './finance-widget-16-skeleton'
import { defaultFinanceWidget16Labels } from './labels'
import type { FinanceWidget16Props } from './types'

/** Card that asks about one expense at a time: its category and whether it is of the person or of the house, which moves on to the next. */
export function FinanceWidget16({
  action,
  categories,
  error,
  expenses,
  format: formatProp,
  labels: labelsProp,
  onAnswer,
  onRetry,
  pending,
  title,
  ...props
}: Readonly<FinanceWidget16Props>): ReactElement {
  const format = useLocaleFormat(formatProp)
  const labels = { ...defaultFinanceWidget16Labels, ...labelsProp }
  const [answered, setAnswered] = useState<readonly string[]>([])
  const [picked, setPicked] = useState<string | null>(null)
  const waiting = expenses.filter((expense) => !answered.includes(expense.id))
  const expense = waiting[0]
  const categoryId = picked ?? expense?.categoryId ?? null
  const after = waiting.length - 1
  const form =
    new Intl.PluralRules(format.locale).select(after) === 'one'
      ? 'one'
      : 'other'

  function answer(id: string, shared: boolean) {
    setAnswered((ids) => [...ids, id])
    setPicked(null)
    onAnswer({ categoryId, id, shared })
  }

  return (
    <Widget
      action={action}
      data-widget="expense-review"
      empty={expense ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<FinanceWidget16Skeleton />}
      title={title}
      {...props}
    >
      {expense ? (
        <>
          <div aria-live="polite" className="grid gap-1">
            <p className={widgetValueClassName.comfortable}>
              {formatAmount(expense.amount, format)}
            </p>
            <p className="font-medium text-sm">{expense.name}</p>
            {expense.note ? (
              <p className={widgetTextClassName.caption}>{expense.note}</p>
            ) : null}
          </div>
          <ToggleGroup
            aria-label={labels.category}
            className="flex-wrap gap-2"
            onValueChange={([value]) => {
              if (value) setPicked(value)
            }}
            value={categoryId === null ? [] : [categoryId]}
          >
            {categories.map((category) => (
              <ToggleGroupItem
                className="border-input data-pressed:border-primary [&_svg]:text-primary"
                key={category.id}
                value={category.id}
              >
                {category.icon}
                {category.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <div className="grid gap-3 border-t pt-4">
            <div className="grid grid-cols-2 gap-2">
              <Button
                onClick={() => answer(expense.id, false)}
                variant={expense.shared === false ? 'default' : 'outline'}
              >
                {labels.mine}
              </Button>
              <Button
                onClick={() => answer(expense.id, true)}
                variant={expense.shared ? 'default' : 'outline'}
              >
                {labels.shared}
              </Button>
            </div>
            {after > 0 ? (
              <p className={widgetTextClassName.caption}>
                {labels.next[form].replace('{count}', String(after))}
              </p>
            ) : null}
          </div>
        </>
      ) : null}
    </Widget>
  )
}
