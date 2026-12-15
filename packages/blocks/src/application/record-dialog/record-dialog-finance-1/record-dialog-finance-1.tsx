'use client'

import { RecordDialogForm } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-form'
import {
  extendRecordDialog,
  type RecordDialogDefinition,
  type RecordDialogFormProps,
  type RecordDialogValue,
} from '@tc96/patterns/record-dialog/core'
import { useMemo } from 'react'
import {
  accountOptions,
  categoryOptions,
  defaultAccountId,
} from '../shared/finance-accounts'
import {
  type FinanceEntryRecordDialogSchema,
  financeEntryRecordDialogSchemas,
} from '../shared/finance-entries-schema-ui'
import {
  financeRecordDialogEditTexts,
  financeRecordDialogFeeTypeLabels,
  resolveFinanceRecordDialogDisplayLabels,
} from '../shared/finance-labels'
import {
  validateFinanceIncomeAnchor,
  validateFinanceTransfer,
} from '../shared/finance-rules'
import {
  financeRecordDayOf,
  financeRecordDialogSeed,
  hasFinanceRecordProperty,
} from '../shared/finance-values'
import type { RecordDialogFinance1Props } from './types'

const savedFeeTypes = ['contractual', 'success', 'sucumbencia'] as const

/** The create and edit dialog of a finance entry with one labeled row per property: `RecordDialogForm` in its row layout, drawn from the entry schema of `category` and `type` (`shared/finance-entries-schema-ui.ts`, the file to edit), in steps (Valores, Vínculos, Classificação) when it has more than five rows. A receita and a despesa ask for a Descrição; a transferência asks for two different accounts, Data no later than `today` and Valor. Valor is in cents and above zero, Parcelas goes from 1 to 120 and renames Vencimento to 1º vencimento above one, Tipo de honorário shows once a Contrato is chosen, and a lawtech receita needs a Contrato or a Caso ou processo. Passing `values` edits that record: Parcelas leaves the form and the title and submit change. It never saves and never fetches: `onCreate` receives the values of the schema, named like a `FinanceEntry`. An app adds, changes or removes properties with `extendRecordDialog` on the schema and passes the result to `schema`. */
export function RecordDialogFinance1<
  S extends RecordDialogDefinition = FinanceEntryRecordDialogSchema,
>({
  accounts,
  categories,
  category,
  defaultValues,
  displayLabels,
  locale = 'pt-BR',
  options,
  schema,
  texts,
  timeZone,
  titleAncestor = 'Lançamentos',
  today,
  type,
  values,
  ...props
}: Readonly<RecordDialogFinance1Props<S>>) {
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
  const categoryChoices = categoryOptions(
    categories,
    type === 'transfer' ? null : type,
  )
  const saved = values as Readonly<Record<string, unknown>> | undefined
  const seed = financeRecordDialogSeed(
    shown,
    {
      accountId: type === 'transfer' ? null : defaultAccountId(accounts, type),
      categoryId:
        categoryChoices.length === 1 ? categoryChoices[0]?.value : null,
      dueOn: day,
      feeType: 'contractual',
      installments: 1,
      ...defaultValues,
      ...values,
    },
    timeZone,
  )
  const editTexts =
    type === 'transfer'
      ? financeRecordDialogEditTexts.transfer
      : financeRecordDialogEditTexts.entry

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
          accountId: accountOptions(
            accounts,
            type === 'transfer' ? 'origin' : type,
          ),
          categoryId: categoryChoices,
          counterpartAccountId: accountOptions(accounts, 'destination'),
          ...(saved?.feeType === 'success'
            ? {
                feeType: savedFeeTypes.map((value) => ({
                  label: financeRecordDialogFeeTypeLabels[value],
                  value,
                })),
              }
            : {}),
        } as RecordDialogFormProps<S>['options']
      }
      schema={shown as unknown as S}
      texts={{ ...(editing ? editTexts : {}), ...texts }}
      timeZone={timeZone}
      titleAncestor={titleAncestor}
      today={day}
      validate={
        (type === 'transfer'
          ? validateFinanceTransfer
          : category === 'lawtech' && type === 'income'
            ? validateFinanceIncomeAnchor
            : undefined) as RecordDialogFormProps<S>['validate']
      }
    />
  )
}
