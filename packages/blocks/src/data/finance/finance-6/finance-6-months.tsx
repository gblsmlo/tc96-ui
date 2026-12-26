'use client'

import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { Label } from '@tc96/primitives/label'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@tc96/primitives/number-field'
import { useId, useState } from 'react'
import type { Finance6PartsOptions } from './types'

const maxInstallments = 48

interface InstallmentMonthsProps {
  /** BCP 47 locale of the amounts. */
  locale: string
  options: Pick<Finance6PartsOptions, 'currency' | 'formatAmount' | 'months'>
  /** The definition texts the strip reads. */
  texts: {
    months: string
    monthsAdded: string
    tryAmount: string
    tryCount: string
  }
}

/** The strip above the installments (`slots.beforeRecords`): what they take in each of the next months, and what a new purchase would add before it is made. */
export function InstallmentMonths({
  locale,
  options,
  texts,
}: Readonly<InstallmentMonthsProps>) {
  const id = useId()
  const [price, setPrice] = useState<number | null>(null)
  const [count, setCount] = useState<number | null>(10)
  const { currency, formatAmount, months } = options
  if (months.length === 0) return null

  const installments = Math.max(1, count ?? 1)
  const addedCents = price ? Math.round((price * 100) / installments) : 0
  const addedAt = (index: number) => (index < installments ? addedCents : 0)
  const highest = Math.max(
    1,
    ...months.map((month, index) => month.amountCents + addedAt(index)),
  )

  const share = (cents: number) => `${(cents / highest) * 100}%`

  return (
    <Widget
      aria-label={texts.months}
      data-widget="installment-months"
      density="medium"
      title={texts.months}
    >
      <div className="@container">
        <ol className="grid @2xl:flex grid-cols-[auto_1fr_auto] gap-3">
          {months.map((month, index) => {
            const added = addedAt(index)
            return (
              <li
                className="col-span-3 grid @2xl:flex-1 @2xl:grid-cols-1 grid-cols-subgrid @2xl:content-end items-center gap-x-3 gap-y-1.5 text-xs tabular-nums"
                key={month.id}
              >
                <div
                  aria-hidden="true"
                  className="@2xl:order-first order-2 flex @2xl:h-18 h-3 @2xl:w-10 @2xl:flex-col flex-row-reverse justify-end gap-0.5"
                >
                  {added ? (
                    <span
                      className="rounded-sm border border-chart-2 border-dashed bg-chart-2/16"
                      data-slot="installment-added"
                      style={{ flexBasis: share(added) }}
                    />
                  ) : null}
                  <span
                    className="rounded-sm bg-chart-1"
                    style={{ flexBasis: share(month.amountCents) }}
                  />
                </div>
                <span className="order-1 text-muted-foreground">
                  {month.label}
                </span>
                <span className="order-3 font-medium text-sm">
                  {formatAmount(month.amountCents + added)}
                </span>
              </li>
            )
          })}
        </ol>
      </div>
      <div className="flex flex-wrap items-end gap-4 border-t pt-4">
        <div className="grid gap-2">
          <Label htmlFor={`${id}-price`}>{texts.tryAmount}</Label>
          <NumberField
            className="w-40"
            format={{ currency, style: 'currency' }}
            id={`${id}-price`}
            locale={locale}
            min={0}
            onValueChange={setPrice}
            value={price}
          >
            <NumberFieldGroup>
              <NumberFieldInput className="text-start" />
            </NumberFieldGroup>
          </NumberField>
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-count`}>{texts.tryCount}</Label>
          <NumberField
            className="w-36"
            id={`${id}-count`}
            locale={locale}
            max={maxInstallments}
            min={1}
            onValueChange={setCount}
            value={count}
          >
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
        </div>
        <output
          className="font-medium text-sm tabular-nums empty:hidden sm:leading-8"
          htmlFor={`${id}-price ${id}-count`}
        >
          {addedCents
            ? texts.monthsAdded.replace('{amount}', formatAmount(addedCents))
            : null}
        </output>
      </div>
    </Widget>
  )
}
