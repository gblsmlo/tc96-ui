import type { BalanceWidgetProps } from '@tc96/patterns'

export const balanceWidgetArgs = {
  change: 0.2631,
  changeLabel: 'in the last 6 months',
  chartLabel: 'Balance by month',
  data: [
    { label: 'Dec', value: 38200 },
    { label: 'Jan', value: 39950 },
    { label: 'Feb', value: 37810 },
    { label: 'Mar', value: 42400 },
    { label: 'Apr', value: 44890 },
    { label: 'May', value: 48250.75 },
  ],
  title: 'Total balance',
  value: 48250.75,
} satisfies BalanceWidgetProps
