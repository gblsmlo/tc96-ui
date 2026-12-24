import { ScatterChart, type ScatterChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import type { Account } from '../fixtures/accounts'
import { accountsArgs } from './scatter-chart-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/ScatterChart/Variants',
  component: ScatterChart as ComponentType<ScatterChartProps<Account>>,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: accountsArgs,
})

/** Without `formatTooltip`, the tooltip lists each measure. */
export const DefaultTooltip = meta.story({
  args: { formatTooltip: undefined },
})
