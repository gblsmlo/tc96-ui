'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { formatAmount } from '@tc96/core/helpers/format'
import { RecordDialogForm } from '@tc96/patterns/records/record-dialog/composition/record-dialog/record-dialog-form'
import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import { DialogNote } from '../../shared/record-dialog/dialog-note'
import { splitByWeight } from '../../shared/record-dialog/finance-split'
import { defaultRecordDialogFinance8Labels } from './labels'
import {
  type RecordDialogFinance8Schema,
  recordDialogFinance8Schema,
} from './record-dialog-finance-8-schema-ui'
import type { RecordDialogFinance8Props } from './types'

type ExpenseValues = Readonly<{
  amountCents?: number | null
  categoryId?: string | null
  owner?: string | null
}>

const currencyOf = ({ headline }: RecordDialogDefinition) =>
  (headline?.title.kind === 'money' ? headline.title.currency : undefined) ??
  'BRL'

/** The dialog that notes an expense with two answers: how much it was and what it was for, drawn from `recordDialogFinance8Schema`. With `house` it also asks whose expense it is and shows the part of each person. Under the amount it says what is still free after it. The categories come in `options.categoryId`; a handful, the ones used the most first. It never saves and never fetches: `onCreate` receives the values, the amount in integer cents. */
export function RecordDialogFinance8<
  S extends RecordDialogDefinition = RecordDialogFinance8Schema,
>({
  defaultValues,
  defaultVisible,
  freeCents,
  house,
  labels: labelsProp,
  locale: localeProp,
  schema,
  submitDisabled,
  ...props
}: Readonly<RecordDialogFinance8Props<S>>) {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultRecordDialogFinance8Labels, ...labelsProp }
  const shown: RecordDialogDefinition = schema ?? recordDialogFinance8Schema
  const currency = currencyOf(shown)
  const written = (cents: number) =>
    formatAmount(cents / 100, { currency, locale })

  return (
    <RecordDialogForm
      variant="plain"
      {...props}
      defaultValues={
        { owner: 'mine', ...defaultValues } as unknown as Partial<
          RecordDialogValue<S>
        >
      }
      defaultVisible={
        defaultVisible ??
        (house ? undefined : shown.defaults.filter((id) => id !== 'owner'))
      }
      layout="row"
      locale={locale}
      schema={shown as unknown as S}
      submitDisabled={(values) => {
        const { amountCents, categoryId } = values as ExpenseValues
        return (
          !amountCents || !categoryId || (submitDisabled?.(values) ?? false)
        )
      }}
    >
      {(values) => {
        const { amountCents, owner } = values as ExpenseValues
        if (!amountCents) return null
        const parts =
          house && owner === 'house'
            ? splitByWeight(
                amountCents,
                house.people.map((person) => person.percent),
              )
            : null
        const self = house?.people.findIndex(({ id }) => id === house.selfId)
        const own = parts ? (parts[self ?? -1] ?? 0) : amountCents
        const left = freeCents === undefined ? null : freeCents - own
        return (
          <div className="grid gap-1">
            {left === null ? null : (
              <DialogNote tone={left < 0 ? 'warning' : 'neutral'}>
                {(left < 0 ? labels.over : labels.left).replace(
                  '{amount}',
                  written(Math.abs(left)),
                )}
              </DialogNote>
            )}
            {parts ? (
              <p className="text-muted-foreground text-sm" role="status">
                {house?.people
                  .map((person, index) =>
                    labels.part
                      .replace('{name}', person.label)
                      .replace('{amount}', written(parts[index] ?? 0)),
                  )
                  .join(' · ')}
              </p>
            ) : null}
          </div>
        )
      }}
    </RecordDialogForm>
  )
}
