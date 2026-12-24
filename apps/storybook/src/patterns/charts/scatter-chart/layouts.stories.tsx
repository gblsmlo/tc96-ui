import { ScatterChart, type ScatterChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import type { Account } from '../fixtures/accounts'
import {
  AccountScatterWithDetail,
  accountsArgs,
} from './scatter-chart-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/ScatterChart/Layouts',
  component: ScatterChart as ComponentType<ScatterChartProps<Account>>,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: accountsArgs,
})

/** To read one account in full beside the chart; click a point to open it. */
export const WithDetailPanel = meta.story({
  render: () => <AccountScatterWithDetail />,
})
