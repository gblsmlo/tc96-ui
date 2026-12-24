import type { CashFlowWidgetProps } from '@tc96/patterns'

export const cashFlowWidgetArgs = {
  chartLabel: 'Inflow and outflow by month',
  data: [
    { expenses: 38200, income: 52400, label: 'Mar' },
    { expenses: 41650, income: 48900, label: 'Apr' },
    { expenses: 36980, income: 57300, label: 'May' },
  ],
  title: 'Cash flow',
} satisfies CashFlowWidgetProps
