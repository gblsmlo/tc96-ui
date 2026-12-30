import type { ScatterChartProps } from '@tc96/patterns'
import { type Account, accounts } from '../fixtures/accounts'

const currency = new Intl.NumberFormat('en-US', {
  currency: 'USD',
  maximumFractionDigits: 0,
  style: 'currency',
})

const percent = new Intl.NumberFormat('en-US', { style: 'percent' })

export const formatAccount = (account: Account) =>
  `${account.name} (${account.segment}): ${currency.format(account.monthlyRevenue)}, ${percent.format(account.retention)} retention, ${account.seats} seats`

export const accountsArgs = {
  ariaLabel: 'Account retention by monthly revenue',
  color: (account: Account) => account.segment,
  colorLabel: 'Segment',
  data: accounts,
  formatTooltip: formatAccount,
  getKey: (account: Account) => account.id,
  height: 360,
  size: (account: Account) => account.seats,
  x: (account: Account) => account.monthlyRevenue,
  xLabel: 'Monthly revenue',
  y: (account: Account) => account.retention,
  yLabel: 'Retention',
}

export const scatterChartControls = {
  include: [
    'height',
    'xLabel',
    'yLabel',
    'colorLabel',
    'ariaLabel',
  ] satisfies (keyof ScatterChartProps<Account>)[],
}
