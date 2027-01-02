'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { RecordDialogForm } from '@tc96/patterns/records/record-dialog/composition/record-dialog/record-dialog-form'
import {
  extendRecordDialog,
  type RecordDialogDefinition,
  type RecordDialogFormProps,
  type RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import { useMemo } from 'react'
import {
  accountOptions,
  categoryOptions,
  defaultAccountId,
} from '../../shared/record-dialog/finance-accounts'
import {
  type FinanceEntryRecordDialogSchema,
  financeEntryRecordDialogSchemas,
} from '../../shared/record-dialog/finance-entries-schema-ui'
import {
  resolveFinanceRecordDialogDisplayLabels,
  resolveFinanceRecordDialogLabels,
} from '../../shared/record-dialog/finance-labels'
import {
  validateFinanceIncomeAnchor,
  withFinanceRule,
} from '../../shared/record-dialog/finance-rules'
import {
  financeRecordDayOf,
  financeRecordDialogSeed,
  hasFinanceRecordProperty,
} from '../../shared/record-dialog/finance-values'
import type { RecordDialogFinance1Props } from './types'

const savedFeeTypes = ['contractual', 'success', 'sucumbencia'] as const

/** The create and edit dialog of a finance entry with one labeled row per property: `RecordDialogForm` in its row layout, drawn from the entry schema of `category` and `type` (`shared/finance-entries-schema-ui.ts`, the file to edit), in steps (Amounts, Links, Classification) when it has more than five rows. Income and an expense ask for a Description; a transfer between two accounts is `RecordDialogFinance7`. Amount is in cents and above zero, Installments is picked from a list (In full, 2x to 12x, then 18x up to 120x), arrives as text (`'3'`) and renames Payment due to First due date above one, Fee type shows once a Contract is chosen, and a lawtech income needs a Contract or a Case or lawsuit. Passing `values` edits that record: Installments leaves the form and the title and submit change. It never saves and never fetches: `onCreate` receives the values of the schema, named like a `FinanceEntry`. An app adds, changes or removes properties and steps with `extendRecordDialog` on the schema and passes the result to `schema`; its own `validate` runs beside the block's rules. */
export function RecordDialogFinance1<
  S extends RecordDialogDefinition = FinanceEntryRecordDialogSchema,
>({
  accounts,
  categories,
  category,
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
  type,
  validate,
  values,
  ...props
}: Readonly<RecordDialogFinance1Props<S>>) {
  const locale = useLocaleTag(localeProp)
  const resolved = resolveFinanceRecordDialogLabels(labels)
  const editing = values !== undefined
  const base: RecordDialogDefinition =
    schema ?? financeEntryRecordDialogSchemas[category][type]
  const shown = useMemo(
    () =>
      editing && hasFinanceRecordProperty(base, 'installments')
        ? extendRecordDialog(base, { remove: { properties: ['installments'] } })
        : base,
    [base, editing],
  )
  const day = financeRecordDayOf(today, timeZone) ?? today
  const categoryChoices = categoryOptions(categories, type)
  const saved = values as Readonly<Record<string, unknown>> | undefined
  const seed = financeRecordDialogSeed(
    shown,
    {
      accountId: defaultAccountId(accounts, type),
      categoryId:
        categoryChoices.length === 1 ? categoryChoices[0]?.value : null,
      dueOn: day,
      feeType: 'contractual',
      installments: '1',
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
          accountId: accountOptions(accounts, type, resolved.accountTypes),
          categoryId: categoryChoices,
          ...(saved?.feeType === 'success'
            ? {
                feeType: savedFeeTypes.map((value) => ({
                  label: resolved.feeTypes[value],
                  value,
                })),
              }
            : {}),
        } as RecordDialogFormProps<S>['options']
      }
      schema={shown as unknown as S}
      texts={{
        ...(editing ? resolved.edit.entry : {}),
        ...texts,
      }}
      timeZone={timeZone}
      titleAncestor={titleAncestor}
      today={day}
      validate={
        withFinanceRule(
          category === 'lawtech' && type === 'income'
            ? (current: Readonly<Record<string, unknown>>) =>
                validateFinanceIncomeAnchor(current, resolved.anchor)
            : undefined,
          validate as Parameters<typeof withFinanceRule>[1],
        ) as RecordDialogFormProps<S>['validate']
      }
    />
  )
}
