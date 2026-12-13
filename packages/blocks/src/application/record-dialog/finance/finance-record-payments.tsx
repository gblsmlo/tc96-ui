import { useMemo } from 'react'
import { financePaymentRecordDialog } from './contexts/payments'
import { FinanceRecordForm } from './finance-record-form'
import { resolveFinanceRecordDialogLabels } from './labels'
import { toPropertyOptions } from './options'
import type { FinanceRecordDialogPaymentsProps } from './types'
import { useGeneration } from './use-generation'
import { paymentDraftOf, toPaymentValues } from './values'

/** The `payments` context of `FinanceRecordDialog`: records a payment with its method, amount, date and status. Internal to `FinanceRecordDialog`. */
export function FinanceRecordPayments(
  props: Readonly<FinanceRecordDialogPaymentsProps>,
) {
  const {
    category,
    className,
    currency = 'BRL',
    labels: labelsProp,
    locale = 'pt-BR',
    onOpenChange,
    onSave,
    open,
    timeZone,
    today,
    values,
  } = props
  const clients = props.category === 'saas' ? props.clients : undefined
  const labels = useMemo(
    () => resolveFinanceRecordDialogLabels(labelsProp),
    [labelsProp],
  )
  const generation = useGeneration(open, values)
  const mode = values ? 'edit' : 'create'
  const catalogs = useMemo(
    () => ({
      clients: toPropertyOptions(clients),
      methods: (['pix', 'card', 'boleto'] as const).map((value) => ({
        label: labels.methods[value],
        value,
      })),
      statuses: (['pending', 'settled'] as const).map((value) => ({
        label: labels.statuses[value],
        value,
      })),
    }),
    [clients, labels],
  )
  const initial = useMemo(
    () => paymentDraftOf(category, clients, today, values, timeZone),
    [category, clients, timeZone, today, values],
  )

  return (
    <FinanceRecordForm
      catalogs={catalogs}
      className={className}
      definition={financePaymentRecordDialog[category]}
      format={{ currency, locale, timeZone, today }}
      formId="payment"
      initial={initial}
      key={`${category}-${generation}`}
      labels={labels}
      mode={mode}
      onOpenChange={onOpenChange}
      onSubmit={(draft) =>
        onSave(toPaymentValues(category, draft, clients), { mode })
      }
      open={open}
    />
  )
}
