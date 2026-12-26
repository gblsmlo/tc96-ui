'use client'

import { formatAmount } from '@tc96/core/helpers/format'
import { RecordDialog } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog'
import { Label } from '@tc96/primitives/label'
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@tc96/primitives/number-field'
import { cn } from '@tc96/utils'
import { useId, useState } from 'react'
import { ChoiceGroup } from '../../shared/record-dialog/choice-group'
import { splitByWeight } from '../../shared/record-dialog/finance-split'
import { defaultRecordDialogFinance8Labels } from './labels'
import type { RecordDialogFinance8Props } from './types'

type FormProps = Omit<RecordDialogFinance8Props, 'categories' | 'labels'> &
  Required<Pick<RecordDialogFinance8Props, 'categories'>> & {
    labels: typeof defaultRecordDialogFinance8Labels
  }

function ExpenseForm({
  categories,
  currency = 'BRL',
  defaultValues,
  freeCents,
  house,
  labels,
  locale = 'en-US',
  onCreate,
  onOpenChange,
  open,
}: Readonly<FormProps>) {
  const amountId = useId()
  const [amountCents, setAmountCents] = useState(
    defaultValues?.amountCents ?? null,
  )
  const [categoryId, setCategoryId] = useState(
    defaultValues?.categoryId ?? null,
  )
  const [shared, setShared] = useState(
    house !== undefined && (defaultValues?.shared ?? false),
  )
  const [failed, setFailed] = useState(false)
  const written = (cents: number) =>
    formatAmount(cents / 100, { currency, locale })
  const parts =
    house && shared && amountCents
      ? splitByWeight(
          amountCents,
          house.people.map((person) => person.percent),
        )
      : null
  const own = parts
    ? (parts[
        house?.people.findIndex((person) => person.id === house.selfId) ?? -1
      ] ?? 0)
    : amountCents
  const left = freeCents === undefined || !own ? null : freeCents - own
  const ready = Boolean(amountCents) && categoryId !== null

  async function save() {
    if (!amountCents || categoryId === null) return false
    setFailed(false)
    const saved = await Promise.resolve()
      .then(() => onCreate({ amountCents, categoryId, shared }))
      .catch(() => false)
    setFailed(!saved)
    return saved
  }

  return (
    <RecordDialog
      cancelLabel={labels.cancel}
      closeLabel={labels.close}
      errorMessage={failed ? labels.error : undefined}
      onOpenChange={onOpenChange}
      onSubmit={save}
      open={open}
      size="small"
      submitDisabled={!ready}
      submitLabel={labels.submit}
      submittingLabel={labels.submitting}
      title={labels.title}
    >
      <div className="grid gap-6 py-4">
        <div className="grid gap-2">
          <Label htmlFor={amountId}>{labels.amount}</Label>
          <NumberField
            format={{ currency, style: 'currency' }}
            id={amountId}
            locale={locale}
            min={0}
            onValueChange={(value) =>
              setAmountCents(value === null ? null : Math.round(value * 100))
            }
            value={amountCents === null ? null : amountCents / 100}
          >
            <NumberFieldGroup>
              <NumberFieldInput
                autoFocus
                inputMode="decimal"
                className="h-14 text-start font-medium text-3xl leading-none sm:h-14 sm:leading-none"
              />
            </NumberFieldGroup>
          </NumberField>
          <output
            className={cn(
              'min-h-5 text-sm',
              left !== null && left < 0
                ? 'text-warning-foreground'
                : 'text-muted-foreground',
            )}
            htmlFor={amountId}
          >
            {left === null
              ? null
              : (left < 0 ? labels.over : labels.left).replace(
                  '{amount}',
                  written(Math.abs(left)),
                )}
          </output>
        </div>
        <ChoiceGroup
          label={labels.category}
          onValueChange={setCategoryId}
          options={categories}
          value={categoryId}
        />
        {house ? (
          <div className="grid gap-2">
            <ChoiceGroup
              label={labels.owner}
              onValueChange={(owner) => setShared(owner === 'house')}
              options={[
                { id: 'mine', label: labels.mine },
                { id: 'house', label: labels.house },
              ]}
              value={shared ? 'house' : 'mine'}
            />
            <p className="min-h-5 text-muted-foreground text-sm" role="status">
              {parts
                ? house.people
                    .map((person, index) =>
                      labels.part
                        .replace('{name}', person.label)
                        .replace('{amount}', written(parts[index] ?? 0)),
                    )
                    .join(' · ')
                : null}
            </p>
          </div>
        ) : null}
      </div>
    </RecordDialog>
  )
}

/** The dialog that notes an expense with two answers: how much it was and what it was for. With `house` it also asks whose expense it is and shows the part of each person. Under the amount it says what is still free after it. It never saves and never fetches: `onCreate` receives `amountCents` in integer cents, `categoryId` and `shared`. */
export function RecordDialogFinance8({
  labels,
  open,
  ...props
}: Readonly<RecordDialogFinance8Props>) {
  return (
    <ExpenseForm
      {...props}
      key={open ? 'open' : 'closed'}
      labels={{ ...defaultRecordDialogFinance8Labels, ...labels }}
      open={open}
    />
  )
}
