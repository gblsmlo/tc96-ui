import type { InvoiceStatusWidgetProps } from '@tc96/patterns'

export const invoiceStatusWidgetArgs = {
  countLabel: (count) => `${count} invoices`,
  statuses: [
    { count: 18, id: 'paid', label: 'Paid', tone: 'success', value: 64200 },
    { count: 7, id: 'due', label: 'Due', tone: 'warning', value: 23850 },
    {
      count: 3,
      id: 'overdue',
      label: 'Overdue',
      tone: 'destructive',
      value: 9400,
    },
    { count: 4, id: 'draft', label: 'Draft', tone: 'info', value: 6100 },
  ],
  title: 'Invoices',
  totalLabel: 'Billed this quarter',
} satisfies InvoiceStatusWidgetProps
