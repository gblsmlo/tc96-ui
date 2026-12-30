import { ScatterChart, type ScatterChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import { type Account, accounts } from '../fixtures/accounts'
import { formatAccount, scatterChartControls } from './scatter-chart-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/ScatterChart/States',
  component: ScatterChart as ComponentType<ScatterChartProps<Account>>,
  parameters: { controls: scatterChartControls, layout: 'padded' },
  tags: ['!autodocs'],
  args: {
    ariaLabel: 'Account retention by monthly revenue',
    color: (account) => account.segment,
    colorLabel: 'Segment',
    data: accounts,
    formatTooltip: formatAccount,
    getKey: (account) => account.id,
    size: (account) => account.seats,
    x: (account) => account.monthlyRevenue,
    xLabel: 'Monthly revenue',
    y: (account) => account.retention,
    yLabel: 'Retention',
  },
})

/** The query returned no account. */
export const Empty = meta.story({ args: { data: [] } })
