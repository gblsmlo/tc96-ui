import type { ChartLegendItem, ChartLegendProps } from '@tc96/patterns'

export const seriesItems: ChartLegendItem[] = [
  { color: 'var(--chart-1)', id: 'online', label: 'Online' },
  { color: 'var(--chart-2)', id: 'store', label: 'Store' },
]

export const chartLegendControls = {
  include: ['layout', 'aria-label'] satisfies (keyof ChartLegendProps)[],
}
