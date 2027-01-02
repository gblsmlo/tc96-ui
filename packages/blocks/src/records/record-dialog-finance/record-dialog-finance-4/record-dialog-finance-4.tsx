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
  type FinanceClientMoneyRecordDialogSchema,
  financeClientMoneyRecordDialogSchemas,
} from '../../shared/record-dialog/finance-client-money-schema-ui'
import {
  resolveFinanceRecordDialogDisplayLabels,
  resolveFinanceRecordDialogLabels,
} from '../../shared/record-dialog/finance-labels'
import {
  financeRecordDayOf,
  financeRecordDialogSeed,
} from '../../shared/record-dialog/finance-values'
import type { RecordDialogFinance4Props } from './types'

/** The create and edit dialog of client money, received from or transferred to a client, with one labeled row per property: `RecordDialogForm` in its row layout, drawn from the schema of `kind` (`shared/finance-client-money-schema-ui.ts`, the file to edit) in two steps, Valores (Amount, Received on or Payout on, Conta) and Links (Client, Case or lawsuit, Owner). The Description, Amount above zero, the date and Client are required. Passing `values` edits that record. It never saves and never fetches: `onCreate` receives the values of the schema; `clientMoneyKindOf(kind)` names the entry kind. An app adds, changes or removes properties with `extendRecordDialog` on the schema and passes the result to `schema`. */
export function RecordDialogFinance4<
  S extends RecordDialogDefinition = FinanceClientMoneyRecordDialogSchema,
>({
  accounts,
  defaultValues,
  displayLabels,
  kind,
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
}: Readonly<RecordDialogFinance4Props<S>>) {
  const locale = useLocaleTag(localeProp)
  const resolved = resolveFinanceRecordDialogLabels(labels)
  const editing = values !== undefined
  const shown: RecordDialogDefinition =
    schema ?? financeClientMoneyRecordDialogSchemas[kind]
  const day = financeRecordDayOf(today, timeZone) ?? today
  const seed = financeRecordDialogSeed(
    shown,
    {
      accountId: defaultAccountId(accounts, 'income'),
      dueOn: day,
      ...defaultValues,
      ...values,
    },
    timeZone,
  )
  const editTexts =
    kind === 'received'
      ? resolved.edit.clientReceived
      : resolved.edit.clientTransfer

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
      texts={{ ...(editing ? editTexts : {}), ...texts }}
      timeZone={timeZone}
      titleAncestor={titleAncestor}
      today={day}
    />
  )
}
