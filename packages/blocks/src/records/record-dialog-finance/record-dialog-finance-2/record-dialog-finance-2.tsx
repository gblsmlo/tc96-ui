'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { RecordDialogForm } from '@tc96/patterns/records/record-dialog/composition/record-dialog/record-dialog-form'
import {
  extendRecordDialog,
  type RecordDialogDefinition,
  type RecordDialogFormProps,
  type RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import { Text } from '@tc96/primitives/text'
import { useMemo } from 'react'
import {
  accountOptions,
  categoryOptions,
  defaultAccountId,
} from '../../shared/record-dialog/finance-accounts'
import {
  type FinanceCaseExpenseRecordDialogSchema,
  financeCaseExpenseRecordDialogSchema,
} from '../../shared/record-dialog/finance-case-expenses-schema-ui'
import {
  resolveFinanceRecordDialogDisplayLabels,
  resolveFinanceRecordDialogLabels,
} from '../../shared/record-dialog/finance-labels'
import {
  financeRecordDayOf,
  financeRecordDialogSeed,
  hasFinanceRecordProperty,
} from '../../shared/record-dialog/finance-values'
import type { RecordDialogFinance2Props } from './types'

/** The create and edit dialog of an expense of one case with one labeled row per property: `RecordDialogForm` in its row layout, drawn from `financeCaseExpenseRecordDialogSchema` (`shared/finance-case-expenses-schema-ui.ts`, the file to edit) in two steps, Payment (Amount, Paid on, Conta) and Classification (Category, Centro de custo, Reimbursable by the client, Comprovantes). The Description, Amount above zero and Conta are required, and Paid on is no later than `today`. Without `canReimburse` the reimbursement stays off and locked, with its hint under the last step. Passing `values` edits that record. It never saves and never fetches: `onCreate` receives the values of the schema, the receipts as `File` objects. An app adds, changes or removes properties with `extendRecordDialog` on the schema and passes the result to `schema`. */
export function RecordDialogFinance2<
  S extends RecordDialogDefinition = FinanceCaseExpenseRecordDialogSchema,
>({
  accounts,
  canReimburse = true,
  categories,
  children,
  defaultValues,
  displayLabels,
  labels,
  locale: localeProp,
  options,
  schema,
  target,
  texts,
  timeZone,
  titleAncestor = target.label,
  today,
  values,
  ...props
}: Readonly<RecordDialogFinance2Props<S>>) {
  const locale = useLocaleTag(localeProp)
  const resolved = resolveFinanceRecordDialogLabels(labels)
  const editing = values !== undefined
  const base: RecordDialogDefinition =
    schema ?? financeCaseExpenseRecordDialogSchema
  const locked = !canReimburse && hasFinanceRecordProperty(base, 'reimbursable')
  const shown = useMemo(
    () =>
      locked
        ? extendRecordDialog(base, {
            change: { properties: { reimbursable: { readOnly: true } } },
          })
        : base,
    [base, locked],
  )
  const day = financeRecordDayOf(today, timeZone) ?? today
  const seed = financeRecordDialogSeed(
    shown,
    {
      accountId: defaultAccountId(accounts, 'expense'),
      dueOn: day,
      ...defaultValues,
      ...values,
      ...(locked ? { reimbursable: false } : {}),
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
          accountId: accountOptions(accounts, 'expense', resolved.accountTypes),
          categoryId: categoryOptions(categories, 'expense'),
        } as RecordDialogFormProps<S>['options']
      }
      schema={shown as unknown as S}
      texts={{
        ...(editing ? resolved.edit.caseExpense : {}),
        ...texts,
      }}
      timeZone={timeZone}
      titleAncestor={titleAncestor}
      today={day}
    >
      {(current) => (
        <>
          {typeof children === 'function' ? children(current) : children}
          {locked ? (
            <Text foreground="muted" render={<p />} size="sm">
              {resolved.reimbursableLocked}
            </Text>
          ) : null}
        </>
      )}
    </RecordDialogForm>
  )
}
