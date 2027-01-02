'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { formatAmount } from '@tc96/core/helpers/format'
import { RecordDialogForm } from '@tc96/patterns/records/record-dialog/composition/record-dialog/record-dialog-form'
import {
  extendRecordDialog,
  type RecordDialogDefinition,
  type RecordDialogProperty,
} from '@tc96/patterns/records/record-dialog/core'
import { useMemo } from 'react'
import { DialogNote } from '../../shared/record-dialog/dialog-note'
import { DialogSection } from '../../shared/record-dialog/dialog-section'
import { splitByWeight } from '../../shared/record-dialog/finance-split'
import { defaultRecordDialogFinance9Labels } from './labels'
import { recordDialogFinance9Schema } from './record-dialog-finance-9-schema-ui'
import type {
  RecordDialogFinance9Mode,
  RecordDialogFinance9Person,
  RecordDialogFinance9Props,
} from './types'

type AgreementValues = Readonly<Record<string, number | string | null>>

const incomeId = (person: RecordDialogFinance9Person) => `income-${person.id}`
const partId = (person: RecordDialogFinance9Person) => `part-${person.id}`

const amountOf = (values: AgreementValues, id: string) => {
  const amount = values[id]
  return typeof amount === 'number' && amount > 0 ? amount : 0
}

const modeOf = (values: AgreementValues) =>
  (values.mode ?? 'equal') as RecordDialogFinance9Mode

const missingOf = (
  values: AgreementValues,
  people: readonly RecordDialogFinance9Person[],
) =>
  modeOf(values) === 'custom'
    ? 100 -
      people.reduce((sum, person) => sum + amountOf(values, partId(person)), 0)
    : 0

function percentsOf(
  values: AgreementValues,
  people: readonly RecordDialogFinance9Person[],
) {
  const mode = modeOf(values)
  if (missingOf(values, people) !== 0) return null
  if (
    mode === 'income' &&
    people.some((person) => amountOf(values, incomeId(person)) === 0)
  )
    return null
  return splitByWeight(
    100,
    people.map((person) => {
      if (mode === 'equal') return 1
      return amountOf(
        values,
        mode === 'income' ? incomeId(person) : partId(person),
      )
    }),
  )
}

/** The dialog where a house agrees on how to split its expenses: equally, by income or by parts the people set, with what each one pays of every hundred. It is drawn from `recordDialogFinance9Schema`, with an income row and a part row for each of the `people`. It never saves and never fetches: `onSave` receives the way and the percents, never the incomes. */
export function RecordDialogFinance9({
  currency = 'BRL',
  defaultMode = 'equal',
  labels: labelsProp,
  locale: localeProp,
  onSave,
  people,
  schema = recordDialogFinance9Schema,
  ...props
}: Readonly<RecordDialogFinance9Props>) {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultRecordDialogFinance9Labels, ...labelsProp }
  const { incomeOf, percentOf } = labels
  const shown = useMemo<RecordDialogDefinition>(
    () =>
      extendRecordDialog(schema, {
        add: {
          properties: [
            ...people.map((person): RecordDialogProperty => ({
              currency,
              id: incomeId(person),
              kind: 'money',
              label: incomeOf.replace('{name}', person.label),
              visibleWhen: { equals: 'income', property: 'mode' },
            })),
            ...people.map((person): RecordDialogProperty => ({
              id: partId(person),
              kind: 'number',
              label: percentOf.replace('{name}', person.label),
              max: 100,
              min: 0,
              visibleWhen: { equals: 'custom', property: 'mode' },
            })),
          ],
        },
      }),
    [currency, incomeOf, people, percentOf, schema],
  )
  const equal = splitByWeight(
    100,
    people.map(() => 1),
  )
  const written = (amount: number) =>
    formatAmount(amount, { currency, locale, maximumFractionDigits: 0 })
  const writtenPercent = (percent: number) =>
    formatAmount(percent / 100, {
      locale,
      maximumFractionDigits: 0,
      style: 'percent',
    })

  return (
    <RecordDialogForm
      variant="plain"
      {...props}
      defaultValues={{
        mode: defaultMode,
        ...Object.fromEntries(
          people.flatMap((person, index) => [
            [incomeId(person), person.incomeCents ?? null],
            [partId(person), person.percent ?? equal[index] ?? 0],
          ]),
        ),
      }}
      layout="row"
      locale={locale}
      onCreate={(submitted) => {
        const values = submitted as AgreementValues
        const percents = percentsOf(values, people) ?? []
        return onSave({
          mode: modeOf(values),
          percents: Object.fromEntries(
            people.map(({ id }, index) => [id, percents[index] ?? 0]),
          ),
        })
      }}
      schema={shown}
      submitDisabled={(values) =>
        percentsOf(values as AgreementValues, people) === null
      }
    >
      {(current) => {
        const values = current as AgreementValues
        const missing = missingOf(values, people)
        if (missing !== 0)
          return (
            <DialogNote tone="warning">
              {(missing > 0 ? labels.missing : labels.over).replace(
                '{percent}',
                writtenPercent(Math.abs(missing)),
              )}
            </DialogNote>
          )
        const percents = percentsOf(values, people)
        return percents ? (
          <DialogSection
            title={labels.result.replace('{amount}', written(100))}
          >
            <ul
              className="flex min-h-40 flex-col gap-1"
              data-slot="house-parts"
            >
              {people.map(({ id, label }, index) => (
                <li
                  className="flex min-h-11 basis-0 items-center justify-between gap-4 rounded-lg bg-secondary px-4 text-secondary-foreground text-sm"
                  key={id}
                  style={{ flexGrow: percents[index] ?? 0 }}
                >
                  <span className="min-w-0 truncate font-medium">{label}</span>
                  <span className="shrink-0 tabular-nums">
                    {written(percents[index] ?? 0)}
                  </span>
                </li>
              ))}
            </ul>
          </DialogSection>
        ) : null
      }}
    </RecordDialogForm>
  )
}
