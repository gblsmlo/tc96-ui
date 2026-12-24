import type { ChartLegendItem } from '@tc96/patterns'

export const chartLegendArgs = {
  'aria-label': 'Series',
  items: [
    { color: 'var(--chart-1)', id: 'online', label: 'Online' },
    { color: 'var(--chart-2)', id: 'store', label: 'Store' },
  ],
} satisfies { 'aria-label': string; items: ChartLegendItem[] }
