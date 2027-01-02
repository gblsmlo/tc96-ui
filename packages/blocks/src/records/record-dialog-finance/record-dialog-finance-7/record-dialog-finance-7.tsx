'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { RecordDialogForm } from '@tc96/patterns/records/record-dialog/composition/record-dialog/record-dialog-form'
import type {
  RecordDialogDefinition,
  RecordDialogFormProps,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import {
  accountMarkOptions,
  categoryOptions,
  defaultAccountId,
} from '../../shared/record-dialog/finance-accounts'
import {
  resolveFinanceRecordDialogDisplayLabels,
  resolveFinanceRecordDialogLabels,
} from '../../shared/record-dialog/finance-labels'
import {
  validateFinanceTransfer,
  withFinanceRule,
} from '../../shared/record-dialog/finance-rules'
import {
  type FinanceTransferRecordDialogSchema,
  financeTransferRecordDialogSchema,
} from '../../shared/record-dialog/finance-transfers-schema-ui'
import {
  financeRecordDayOf,
  financeRecordDialogSeed,
} from '../../shared/record-dialog/finance-values'
import type { RecordDialogFinance7Props } from './types'

/** The create and edit dialog of a transfer between two accounts: `RecordDialogForm` in its row layout, drawn from `financeTransferRecordDialogSchema` (`shared/finance-transfers-schema-ui.ts`, the file to edit). Amount is the title, typed as an amount, `R$ 0,00` while empty and shown in reais once it loses focus; under it, Data (no later than `today`), Source account, Destination account (each account with its type icon or its logo, `imageUrl`) and an optional Category from `categories`. Amount is above zero and the two accounts differ. Passing `values` edits that record. It never saves and never fetches: `onCreate` receives `amountCents` in integer cents (there is no `title`), Data as `dueOn` (`YYYY-MM-DD`), `accountId`, `counterpartAccountId` and `categoryId`. An app adds, changes or removes properties and steps with `extendRecordDialog` on the schema and passes the result to `schema`; its own `validate` runs beside the two-accounts rule. */
export function RecordDialogFinance7<
  S extends RecordDialogDefinition = FinanceTransferRecordDialogSchema,
>({
  accounts,
  categories,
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
  validate,
  values,
  ...props
}: Readonly<RecordDialogFinance7Props<S>>) {
  const locale = useLocaleTag(localeProp)
  const resolved = resolveFinanceRecordDialogLabels(labels)
  const editing = values !== undefined
  const shown: RecordDialogDefinition =
    schema ?? financeTransferRecordDialogSchema
  const day = financeRecordDayOf(today, timeZone) ?? today
  const categoryChoices = categoryOptions(categories ?? [], null)
  const seed = financeRecordDialogSeed(
    shown,
    {
      accountId: defaultAccountId(accounts, 'origin'),
      categoryId:
        categoryChoices.length === 1 ? categoryChoices[0]?.value : null,
      dueOn: day,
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
          accountId: accountMarkOptions(accounts, 'origin'),
          categoryId: categoryChoices,
          counterpartAccountId: accountMarkOptions(accounts, 'destination'),
        } as RecordDialogFormProps<S>['options']
      }
      schema={shown as unknown as S}
      texts={{
        ...(editing ? resolved.edit.transfer : {}),
        ...texts,
      }}
      timeZone={timeZone}
      titleAncestor={titleAncestor}
      today={day}
      validate={
        withFinanceRule(
          (current: Readonly<Record<string, unknown>>) =>
            validateFinanceTransfer(current, resolved.sameAccount),
          validate as Parameters<typeof withFinanceRule>[1],
        ) as RecordDialogFormProps<S>['validate']
      }
    />
  )
}
