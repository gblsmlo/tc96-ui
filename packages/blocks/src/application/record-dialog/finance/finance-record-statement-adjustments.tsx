import { useMemo } from 'react'
import { accountOptions, accountsForRole, defaultAccountId } from './accounts'
import { financeStatementAdjustmentRecordDialog } from './contexts/statement-adjustments'
import { FinanceRecordForm } from './finance-record-form'
import { resolveFinanceRecordDialogLabels } from './labels'
import { toPropertyOptions } from './options'
import type { FinanceRecordDialogStatementAdjustmentsProps } from './types'
import { useGeneration } from './use-generation'
import {
  statementAdjustmentDraftOf,
  toStatementAdjustmentValues,
} from './values'

/** The `statementAdjustments` context of `FinanceRecordDialog`: records an adjustment of an account statement, with its direction and reason. Internal to `FinanceRecordDialog`. */
export function FinanceRecordStatementAdjustments({
  accounts,
  categories,
  className,
  currency = 'BRL',
  entries,
  labels: labelsProp,
  locale = 'pt-BR',
  onOpenChange,
  onSave,
  open,
  timeZone,
  today,
  values,
}: Readonly<FinanceRecordDialogStatementAdjustmentsProps>) {
  const labels = useMemo(
    () => resolveFinanceRecordDialogLabels(labelsProp),
    [labelsProp],
  )
  const generation = useGeneration(open, values)
  const mode = values ? 'edit' : 'create'
  const catalogs = useMemo(
    () => ({
      accounts: accountOptions(accountsForRole(accounts, 'income'), labels),
      categories: toPropertyOptions(categories),
      directions: (['in', 'out'] as const).map((value) => ({
        label: labels.directions[value],
        value,
      })),
      entries: toPropertyOptions(entries),
    }),
    [accounts, categories, entries, labels],
  )
  const initial = useMemo(
    () =>
      statementAdjustmentDraftOf(
        defaultAccountId(accountsForRole(accounts, 'income')),
        categories,
        today,
        values,
        timeZone,
      ),
    [accounts, categories, timeZone, today, values],
  )

  return (
    <FinanceRecordForm
      catalogs={catalogs}
      className={className}
      definition={financeStatementAdjustmentRecordDialog}
      format={{ currency, locale, timeZone, today }}
      formId="adjustment"
      initial={initial}
      key={generation}
      labels={labels}
      mode={mode}
      onOpenChange={onOpenChange}
      onSubmit={(draft) =>
        onSave(toStatementAdjustmentValues(draft, categories), { mode })
      }
      open={open}
    />
  )
}
