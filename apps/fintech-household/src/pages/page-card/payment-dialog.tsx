import {
  defineRecordDialog,
  ptBRPropertyLabels,
  RecordDialogForm,
  Text,
} from '@tc96/ui/web'
import type { InvoicePayment } from '../../api/cards.ts'
import { formatCents, formatMonth } from '../../domain/format.ts'
import type { Account, Card, Day, Invoice } from '../../domain/types.ts'

const paymentSchema = defineRecordDialog({
  defaults: ['accountId', 'date'],
  headline: {
    title: {
      id: 'amountCents',
      kind: 'money',
      label: 'Valor',
      min: 1,
      required: true,
    },
  },
  key: 'invoice-payment',
  properties: [
    { id: 'accountId', kind: 'select', label: 'Conta', required: true },
    {
      allowClear: false,
      calendarDay: true,
      id: 'date',
      kind: 'date',
      label: 'Data',
      notAfterToday: true,
      required: true,
    },
  ],
  texts: {
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      future: 'A data não pode ser no futuro.',
      invalid: 'Informe um valor válido.',
      range: 'Informe um valor maior que zero.',
      required: 'Preencha este campo.',
    },
    saveFailed: 'Não foi possível pagar a fatura. Tente de novo.',
    submit: 'Pagar',
    submitting: 'Pagando…',
    title: 'Pagar fatura',
    titleRequired: 'Informe o valor.',
  },
})

interface PaymentDialogProps {
  accounts: readonly Account[]
  card: Card
  invoice: Invoice
  onOpenChange: (open: boolean) => void
  onPay: (payment: InvoicePayment) => Promise<unknown>
  open: boolean
  today: Day
}

export function PaymentDialog({
  accounts,
  card,
  invoice,
  onOpenChange,
  onPay,
  open,
  today,
}: Readonly<PaymentDialogProps>) {
  const { month, remainingCents } = invoice
  const usable = accounts.filter(({ archived }) => !archived)

  return (
    <RecordDialogForm
      defaultValues={{
        accountId: usable.some(({ id }) => id === card.payingAccountId)
          ? card.payingAccountId
          : null,
        amountCents: remainingCents,
        date: today,
      }}
      displayLabels={ptBRPropertyLabels}
      layout="row"
      locale="pt-BR"
      onCreate={async (values) => {
        // The dialog only submits once every required value is filled.
        await onPay({
          accountId: values.accountId ?? '',
          amountCents: values.amountCents ?? 0,
          date: values.date ?? '',
        })
      }}
      onOpenChange={onOpenChange}
      open={open}
      options={{
        accountId: usable.map(({ id, name }) => ({ label: name, value: id })),
      }}
      schema={paymentSchema}
      texts={{
        description: `Fatura de ${formatMonth(month).toLowerCase()}. Falta pagar ${formatCents(remainingCents)}.`,
      }}
      timeZone="America/Sao_Paulo"
      titleAncestor={card.name}
      today={today}
    >
      {({ amountCents }) =>
        amountCents && amountCents > 0 && amountCents < remainingCents ? (
          <Text foreground="muted" render={<output />} size="sm">
            Pagamento parcial: ficam {formatCents(remainingCents - amountCents)}{' '}
            a pagar. Juros e multa não são calculados aqui.
          </Text>
        ) : null
      }
    </RecordDialogForm>
  )
}
