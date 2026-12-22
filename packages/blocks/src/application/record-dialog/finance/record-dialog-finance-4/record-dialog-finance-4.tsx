'use client'

import { RecordDialogForm } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-form'
import type {
  RecordDialogDefinition,
  RecordDialogFormProps,
  RecordDialogValue,
} from '@tc96/patterns/record-dialog/core'
import { accountOptions, defaultAccountId } from '../../shared/finance-accounts'
import {
  type FinanceClientMoneyRecordDialogSchema,
  financeClientMoneyRecordDialogSchemas,
} from '../../shared/finance-client-money-schema-ui'
import {
  financeRecordDialogEditTexts,
  resolveFinanceRecordDialogDisplayLabels,
} from '../../shared/finance-labels'
import {
  financeRecordDayOf,
  financeRecordDialogSeed,
} from '../../shared/finance-values'
import type { RecordDialogFinance4Props } from './types'

/** The create and edit dialog of client money, received from or transferred to a client, with one labeled row per property: `RecordDialogForm` in its row layout, drawn from the schema of `kind` (`shared/finance-client-money-schema-ui.ts`, the file to edit) in two steps, Valores (Valor, Recebido em or Repasse em, Conta) and Vínculos (Cliente, Caso ou processo, Responsável). The Descrição, Valor above zero, the date and Cliente are required. Passing `values` edits that record. It never saves and never fetches: `onCreate` receives the values of the schema; `clientMoneyKindOf(kind)` names the entry kind. An app adds, changes or removes properties with `extendRecordDialog` on the schema and passes the result to `schema`. */
export function RecordDialogFinance4<
  S extends RecordDialogDefinition = FinanceClientMoneyRecordDialogSchema,
>({
  accounts,
  defaultValues,
  displayLabels,
  kind,
  locale = 'pt-BR',
  options,
  schema,
  texts,
  timeZone,
  titleAncestor = 'Dinheiro do cliente',
  today,
  values,
  ...props
}: Readonly<RecordDialogFinance4Props<S>>) {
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
      ? financeRecordDialogEditTexts.clientReceived
      : financeRecordDialogEditTexts.clientTransfer

  return (
    <RecordDialogForm
      {...props}
      defaultValues={seed as Partial<RecordDialogValue<S>>}
      displayLabels={resolveFinanceRecordDialogDisplayLabels(displayLabels)}
      key={`${shown.key}-${editing ? 'edit' : 'create'}`}
      layout="row"
      locale={locale}
      options={
        {
          ...options,
          accountId: accountOptions(accounts, 'income'),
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
