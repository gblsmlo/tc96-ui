'use client'

import { RecordDialogForm } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-form'
import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/record-dialog/core'
import {
  financeRecordDialogEditTexts,
  resolveFinanceRecordDialogDisplayLabels,
} from '../../shared/record-dialog/finance-labels'
import {
  type FinancePaymentRecordDialogSchema,
  financePaymentRecordDialogSchemas,
} from '../../shared/record-dialog/finance-payments-schema-ui'
import {
  financeRecordDayOf,
  financeRecordDialogSeed,
} from '../../shared/record-dialog/finance-values'
import type { RecordDialogFinance5Props } from './types'

/** The create and edit dialog of a payment with one labeled row per property: `RecordDialogForm` in its row layout, drawn from the schema of `category` (`shared/finance-payments-schema-ui.ts`, the file to edit) in two steps, Valores (Amount, Data, Status) and Client and payment method (Client, Payment method, Card ending). Every row is required; Data is no later than `today`, and Card ending shows only for a card and takes exactly four digits. It starts as Pix and Pago on `today`. Passing `values` edits that record. It never saves and never fetches: `onCreate` receives the values of the schema. An app adds, changes or removes properties with `extendRecordDialog` on the schema and passes the result to `schema`. */
export function RecordDialogFinance5<
  S extends RecordDialogDefinition = FinancePaymentRecordDialogSchema,
>({
  category,
  defaultValues,
  displayLabels,
  locale = 'en-US',
  schema,
  texts,
  timeZone,
  titleAncestor = 'Payments',
  today,
  values,
  ...props
}: Readonly<RecordDialogFinance5Props<S>>) {
  const editing = values !== undefined
  const shown: RecordDialogDefinition =
    schema ?? financePaymentRecordDialogSchemas[category]
  const day = financeRecordDayOf(today, timeZone) ?? today
  const seed = financeRecordDialogSeed(
    shown,
    {
      method: 'pix',
      occurredAt: day,
      status: 'settled',
      ...defaultValues,
      ...values,
    },
    timeZone,
  )

  return (
    <RecordDialogForm
      {...props}
      defaultValues={seed as Partial<RecordDialogValue<S>>}
      displayLabels={resolveFinanceRecordDialogDisplayLabels(displayLabels)}
      key={`${shown.key}-${editing ? 'edit' : 'create'}`}
      layout="row"
      locale={locale}
      schema={shown as unknown as S}
      texts={{
        ...(editing ? financeRecordDialogEditTexts.payment : {}),
        ...texts,
      }}
      timeZone={timeZone}
      titleAncestor={titleAncestor}
      today={day}
    />
  )
}
