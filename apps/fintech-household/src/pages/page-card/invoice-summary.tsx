import {
  Badge,
  Button,
  Card,
  CardHeader,
  CardPanel,
  CardTitle,
  Text,
} from '@tc96/ui/web'
import { type ReactNode, useId } from 'react'
import { addDays, dayNumberOf } from '../../domain/days.ts'
import {
  formatCents,
  formatDay,
  formatMonth,
  formatRange,
} from '../../domain/format.ts'
import type { Invoice, InvoiceStatus } from '../../domain/types.ts'
import { invoiceStatusLabels } from '../../vocabulary.ts'

const statusVariants = {
  closed: 'warning',
  future: 'outline',
  open: 'info',
  overdue: 'error',
  paid: 'success',
  partial: 'warning',
} as const satisfies Record<InvoiceStatus, string>

function Row({
  children,
  label,
}: Readonly<{ children: ReactNode; label: string }>) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <Text foreground="muted" render={<dt />} size="sm">
        {label}
      </Text>
      <Text className="text-end tabular-nums" render={<dd />} size="sm">
        {children}
      </Text>
    </div>
  )
}

interface InvoiceSummaryProps {
  invoice: Invoice
  /** Absent when there is nothing to pay or the person only reads. */
  onPay?: () => void
}

export function InvoiceSummary({
  invoice,
  onPay,
}: Readonly<InvoiceSummaryProps>) {
  const titleId = useId()
  const { closesOn, dueOn, month, periodStart, status } = invoice

  return (
    <Card render={<section aria-labelledby={titleId} />}>
      <CardHeader>
        <CardTitle className="text-base" render={<h2 id={titleId} />}>
          Fatura de {formatMonth(month).toLowerCase()}
        </CardTitle>
        <Badge className="justify-self-start" variant={statusVariants[status]}>
          {invoiceStatusLabels[status]}
        </Badge>
      </CardHeader>
      <CardPanel className="grid gap-4">
        <dl className="grid gap-2">
          <Row label="Total">{formatCents(invoice.totalCents)}</Row>
          <Row label="Pago">{formatCents(invoice.paidCents)}</Row>
          <Row label="Falta pagar">
            <strong>{formatCents(invoice.remainingCents)}</strong>
          </Row>
          <Row label="Compras de">
            {formatRange({ end: addDays(closesOn, -1), start: periodStart })}
          </Row>
          <Row label="Fechamento">{formatDay(closesOn)}</Row>
          <Row label="Vencimento">{formatDay(dueOn)}</Row>
        </dl>
        <Text foreground="muted" render={<p />} size="xs">
          Uma compra feita no dia {dayNumberOf(closesOn)}, o do fechamento, já
          entra na fatura seguinte.
        </Text>
        {onPay ? <Button onClick={onPay}>Pagar fatura</Button> : null}
      </CardPanel>
    </Card>
  )
}
