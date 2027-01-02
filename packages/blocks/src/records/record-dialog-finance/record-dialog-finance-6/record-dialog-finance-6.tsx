'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { RecordDialogForm } from '@tc96/patterns/records/record-dialog/composition/record-dialog/record-dialog-form'
import type {
  RecordDialogDefinition,
  RecordDialogFormProps,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import {
  accountOptions,
  defaultAccountId,
} from '../../shared/record-dialog/finance-accounts'
import {
  resolveFinanceRecordDialogDisplayLabels,
  resolveFinanceRecordDialogLabels,
} from '../../shared/record-dialog/finance-labels'
import {
  type FinanceStatementAdjustmentRecordDialogSchema,
  financeStatementAdjustmentRecordDialogSchema,
} from '../../shared/record-dialog/finance-statement-adjustments-schema-ui'
import {
  financeRecordDayOf,
  financeRecordDialogSeed,
} from '../../shared/record-dialog/finance-values'
import type { RecordDialogFinance6Props } from './types'

/** The create and edit dialog of a statement adjustment with one labeled row per property: `RecordDialogForm` in its row layout, drawn from `financeStatementAdjustmentRecordDialogSchema` (`shared/finance-statement-adjustments-schema-ui.ts`, the file to edit) in two steps, Ajuste (Amount, Conta, Data, Tipo, Reason) and Links (Entry, Category). Every Ajuste row is required, Data is no later than `today` and Amount is above zero; Tipo is Inflow or Outflow and Reason is picked from `financeRecordDialogAdjustmentReasonLabels` (Bank fee, Interest and earnings, Estorno, Entry correction, Outro), or from `options.reason` when the app passes its own; it starts as a Outflow on `today`. Passing `values` edits that record. It never saves and never fetches: `onCreate` receives the values of the schema, Amount without a sign beside Tipo (`direction`) and Reason as its value (`reason`); `signedStatementAmount` and `splitStatementAmount` convert to and from a signed statement line. An app adds, changes or removes properties with `extendRecordDialog` on the schema and passes the result to `schema`. */
export function RecordDialogFinance6<
  S extends RecordDialogDefinition =
    FinanceStatementAdjustmentRecordDialogSchema,
>({
  accounts,
  defaultValues,
  displayLabels,
  labels,
  locale: localeProp,
  options,
  schema,
  texts,
  timeZone,
  titleAncestor,
  today,
  values,
  ...props
}: Readonly<RecordDialogFinance6Props<S>>) {
  const locale = useLocaleTag(localeProp)
  const resolved = resolveFinanceRecordDialogLabels(labels)
  const editing = values !== undefined
  const shown: RecordDialogDefinition =
    schema ?? financeStatementAdjustmentRecordDialogSchema
  const day = financeRecordDayOf(today, timeZone) ?? today
  const seed = financeRecordDialogSeed(
    shown,
    {
      accountId: defaultAccountId(accounts, 'income'),
      day,
      direction: 'out',
      ...defaultValues,
      ...values,
    },
    timeZone,
  )

  return (
    <RecordDialogForm
      variant="plain"
      {...props}
      defaultValues={seed as Partial<RecordDialogValue<S>>}
      displayLabels={resolveFinanceRecordDialogDisplayLabels(displayLabels)}
      key={`${shown.key}-${editing ? 'edit' : 'create'}`}
      layout="row"
      locale={locale}
      options={
        {
          ...options,
          accountId: accountOptions(accounts, 'income', resolved.accountTypes),
        } as RecordDialogFormProps<S>['options']
      }
      schema={shown as unknown as S}
      texts={{
        ...(editing ? resolved.edit.adjustment : {}),
        ...texts,
      }}
      timeZone={timeZone}
      titleAncestor={titleAncestor}
      today={day}
    />
  )
}
