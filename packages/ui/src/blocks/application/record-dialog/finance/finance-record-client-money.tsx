import { useMemo } from 'react'
import { accountOptions, accountsForRole, defaultAccountId } from './accounts'
import { normalizeFinanceRecordDays } from './calendar-day'
import { financeClientMoneyRecordDialog } from './contexts/client-money'
import { FinanceRecordForm } from './finance-record-form'
import { resolveFinanceRecordDialogLabels } from './labels'
import { type FinanceRecordDraft, toPropertyOptions } from './options'
import type { FinanceRecordDialogClientMoneyProps } from './types'
import { useGeneration } from './use-generation'
import { toClientMoneyValues } from './values'

/** The `clientMoney` context of `FinanceRecordDialog`: records money received from or transferred to a client. Internal to `FinanceRecordDialog`. */
export function FinanceRecordClientMoney({
  accounts,
  cases,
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
}: Readonly<FinanceRecordDialogClientMoneyProps>) {
  const labels = useMemo(
    () => resolveFinanceRecordDialogLabels(labelsProp),
    [labelsProp],
  )
  const generation = useGeneration(open, values)
  const mode = values ? 'edit' : 'create'
  const catalogs = useMemo(
    () => ({
      accounts: accountOptions(accountsForRole(accounts, 'income'), labels),
      cases: toPropertyOptions(cases),
      clients: toPropertyOptions(clients),
      owners,
    }),
    [accounts, cases, clients, labels, owners],
  )
  const initial = useMemo<FinanceRecordDraft>(
    () =>
      normalizeFinanceRecordDays(
        {
          accountId: defaultAccountId(accountsForRole(accounts, 'income')),
          amountCents: null,
          caseId: null,
          clientId: null,
          dueOn: today,
          ownerId: currentUserId ?? null,
          title: '',
          ...values,
        },
        ['dueOn'],
        timeZone,
      ),
    [accounts, currentUserId, timeZone, today, values],
  )

  return (
    <FinanceRecordForm
      catalogs={catalogs}
      className={className}
      definition={financeClientMoneyRecordDialog[kind]}
      format={{ currency, locale, timeZone, today }}
      formId={kind === 'received' ? 'clientReceived' : 'clientTransfer'}
      initial={initial}
      key={`${kind}-${generation}`}
      labels={labels}
      mode={mode}
      onOpenChange={onOpenChange}
      onSubmit={(draft) =>
        onSave(toClientMoneyValues(kind, draft), { mode, type: kind })
      }
      open={open}
    />
  )
}
