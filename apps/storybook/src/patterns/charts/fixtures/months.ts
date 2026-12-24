import { chartColor, type ChartSeries } from '@tc96/patterns'

export interface Month {
  closed: boolean
  label: string
  online: number | null
  plan: number
  store: number
}

export const months: readonly Month[] = [
  { closed: true, label: 'Jan', online: 18_200, plan: 42_000, store: 24_100 },
  { closed: true, label: 'Feb', online: 19_400, plan: 43_500, store: 22_800 },
  { closed: true, label: 'Mar', online: 23_900, plan: 45_000, store: 23_500 },
  { closed: true, label: 'Apr', online: 22_100, plan: 46_500, store: 21_200 },
  { closed: true, label: 'May', online: 27_600, plan: 48_000, store: 22_400 },
  { closed: true, label: 'Jun', online: 31_300, plan: 49_500, store: 20_900 },
  { closed: false, label: 'Jul', online: 33_800, plan: 51_000, store: 21_700 },
  { closed: false, label: 'Aug', online: 36_200, plan: 52_500, store: 20_300 },
]

export const monthsWithGap: readonly Month[] = months.map((month) =>
  month.label === 'Apr' ? { ...month, online: null } : month,
)

export const monthLabel = (month: Month) => month.label
export const isOpenMonth = (month: Month) => !month.closed

const currency = new Intl.NumberFormat('en-US', {
  currency: 'USD',
  maximumFractionDigits: 0,
  style: 'currency',
})

const compactCurrency = new Intl.NumberFormat('en-US', {
  currency: 'USD',
  notation: 'compact',
  style: 'currency',
})

export const formatRevenue = (value: number) => currency.format(value)
export const formatRevenueAxis = (value: number) =>
  compactCurrency.format(value)

export const onlineSeries: ChartSeries<Month> = {
  id: 'online',
  label: 'Online',
  value: (month) => month.online,
}

export const storeSeries: ChartSeries<Month> = {
  id: 'store',
  label: 'Store',
  value: (month) => month.store,
}

export const planSeries: ChartSeries<Month> = {
  color: 'var(--muted-foreground)',
  id: 'plan',
  label: 'Plan',
  value: (month) => month.plan,
}

export const revenueArgs = {
  ariaLabel: 'Revenue by month and channel',
  data: months,
  formatAxisValue: formatRevenueAxis,
  formatValue: formatRevenue,
  series: [onlineSeries, storeSeries],
  x: monthLabel,
}

export const singleSeries = [onlineSeries]

export const revenueLegend = [onlineSeries, storeSeries].map(
  ({ id, label }, index) => ({ color: chartColor(index), id, label }),
)

export const planLegend = [
  { color: chartColor(0), id: 'online', label: 'Online' },
  {
    color: 'var(--muted-foreground)',
    id: 'plan',
    label: 'Plan',
    marker: 'line' as const,
  },
]
