import { useMemo } from 'react'
import { accountOptions, accountsForRole, defaultAccountId } from './accounts'
import { normalizeFinanceRecordDays } from './calendar-day'
import { financeEntriesRecordDialog } from './contexts/entries'
import { FinanceRecordForm } from './finance-record-form'
import { resolveFinanceRecordDialogLabels } from './labels'
import { type FinanceRecordDraft, toPropertyOptions } from './options'
import type { FinanceRecordDialogEntriesProps } from './types'
import { useGeneration } from './use-generation'
import { toEntryValues } from './values'

/** The `entries` context of `FinanceRecordDialog`: income, expense and transfer entries, with the lawtech fields (case, contract, cost center) only for that category. Internal to `FinanceRecordDialog`. */
export function FinanceRecordEntries(
  props: Readonly<FinanceRecordDialogEntriesProps>,
) {
  const {
    accounts,
    categories,
    category,
    className,
    clients,
    currency = 'BRL',
    currentUserId,
    kind,
    labels: labelsProp,
    locale = 'pt-BR',
    onOpenChange,
    onSave,
    open,
    owners,
    timeZone,
    today,
    values,
  } = props
  const lawtech = props.category === 'lawtech' ? props : null
  const cases = lawtech?.cases
  const contracts = lawtech?.contracts
  const costCenters = lawtech?.costCenters
  const labels = useMemo(
    () => resolveFinanceRecordDialogLabels(labelsProp),
    [labelsProp],
  )
  const generation = useGeneration(open, values)
  const mode = values ? 'edit' : 'create'
  const catalogs = useMemo(
    () => ({
      accounts: accountOptions(
        accountsForRole(accounts, kind === 'income' ? 'income' : 'expense'),
        labels,
      ),
      destinationAccounts: accountOptions(
        accountsForRole(accounts, 'destination'),
        labels,
      ),
      originAccounts: accountOptions(
        accountsForRole(accounts, 'origin'),
        labels,
      ),
      cases: toPropertyOptions(cases),
      categories: toPropertyOptions(
        categories.filter(
          ({ direction }) =>
            kind === 'transfer' || !direction || direction === kind,
        ),
      ),
      clients: toPropertyOptions(clients),
      contracts: toPropertyOptions(contracts),
      costCenters: toPropertyOptions(costCenters),
      feeTypes: (values?.feeType === 'success'
        ? (['contractual', 'success', 'sucumbencia'] as const)
        : (['contractual', 'sucumbencia'] as const)
      ).map((value) => ({
        label: labels.feeTypes[value],
        value,
      })),
      owners,
    }),
    [
      accounts,
      cases,
      categories,
      clients,
      contracts,
      costCenters,
      kind,
      labels,
      owners,
      values?.feeType,
    ],
  )
  const initial = useMemo<FinanceRecordDraft>(
    () =>
      normalizeFinanceRecordDays(
        {
          accountId:
            kind === 'transfer'
              ? null
              : defaultAccountId(
                  accountsForRole(
                    accounts,
                    kind === 'income' ? 'income' : 'expense',
                  ),
                ),
          amountCents: null,
          caseId: null,
          categoryId:
            catalogs.categories.length === 1
              ? (catalogs.categories[0]?.value ?? null)
              : null,
          clientId: null,
          contractId: null,
          costCenterId: null,
          counterpartAccountId: null,
          dueOn: today,
          feeType: 'contractual',
          installments: 1,
          ownerId: currentUserId ?? null,
          title: '',
          ...values,
        },
        ['dueOn'],
        timeZone,
      ),
    [
      accounts,
      catalogs.categories,
      currentUserId,
      kind,
      timeZone,
      today,
      values,
    ],
  )
  const baseDefinition = financeEntriesRecordDialog[category][kind]
  const definition = useMemo(
    () =>
      mode === 'edit'
        ? {
            ...baseDefinition,
            rows: baseDefinition.rows.filter(({ id }) => id !== 'installments'),
          }
        : baseDefinition,
    [baseDefinition, mode],
  )

  return (
    <FinanceRecordForm
      catalogs={catalogs}
      className={className}
      definition={definition}
      format={{ currency, locale, timeZone, today }}
      formId={kind}
      initial={initial}
      key={`${category}-${kind}-${generation}`}
      labels={labels}
      mode={mode}
      onOpenChange={onOpenChange}
      onSubmit={(draft) =>
        onSave(toEntryValues(definition, kind, draft, values), {
          mode,
          type: kind,
        })
      }
      open={open}
    />
  )
}
