import { useMemo } from 'react'
import { accountOptions, accountsForRole, defaultAccountId } from './accounts'
import { normalizeFinanceRecordDays } from './calendar-day'
import { financeCaseExpenseRecordDialog } from './contexts/case-expenses'
import { FinanceRecordForm } from './finance-record-form'
import { resolveFinanceRecordDialogLabels } from './labels'
import { type FinanceRecordDraft, toPropertyOptions } from './options'
import type { FinanceRecordDialogCaseExpensesProps } from './types'
import { useGeneration } from './use-generation'
import { toCaseExpenseValues } from './values'

/** The `caseExpenses` context of `FinanceRecordDialog`: records an expense of one case, with receipts and an optional reimbursement. Internal to `FinanceRecordDialog`. */
export function FinanceRecordCaseExpenses({
  accounts,
  canReimburse = true,
  categories,
  className,
  costCenters,
  currency = 'BRL',
  labels: labelsProp,
  locale = 'pt-BR',
  onOpenChange,
  onSave,
  open,
  target,
  timeZone,
  today,
  values,
}: Readonly<FinanceRecordDialogCaseExpensesProps>) {
  const labels = useMemo(
    () => resolveFinanceRecordDialogLabels(labelsProp),
    [labelsProp],
  )
  const generation = useGeneration(open, values)
  const catalogs = useMemo(
    () => ({
      accounts: accountOptions(accountsForRole(accounts, 'expense'), labels),
      categories: toPropertyOptions(
        categories.filter(({ direction }) => direction !== 'income'),
      ),
      costCenters: toPropertyOptions(costCenters),
    }),
    [accounts, categories, costCenters, labels],
  )
  const initial = useMemo<FinanceRecordDraft>(
    () =>
      normalizeFinanceRecordDays(
        {
          accountId: defaultAccountId(accountsForRole(accounts, 'expense')),
          amountCents: null,
          categoryId: null,
          costCenterId: null,
          dueOn: today,
          receipts: [],
          reimbursable: false,
          title: '',
          ...values,
        },
        ['dueOn'],
        timeZone,
      ),
    [accounts, timeZone, today, values],
  )
  const locks = useMemo(
    () =>
      canReimburse ? undefined : { reimbursable: labels.reimbursableHint },
    [canReimburse, labels],
  )

  return (
    <FinanceRecordForm
      catalogs={catalogs}
      className={className}
      definition={financeCaseExpenseRecordDialog}
      format={{ currency, locale, timeZone, today }}
      formId="caseExpense"
      initial={initial}
      key={generation}
      labels={labels}
      locks={locks}
      mode={values ? 'edit' : 'create'}
      onOpenChange={onOpenChange}
      onSubmit={(draft) =>
        onSave(toCaseExpenseValues(draft, target.id, canReimburse))
      }
      open={open}
      titleAncestor={target.label}
    />
  )
}
