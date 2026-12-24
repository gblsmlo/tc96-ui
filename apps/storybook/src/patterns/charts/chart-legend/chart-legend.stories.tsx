import { ChartLegend } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { chartLegendArgs } from './chart-legend-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/ChartLegend',
  component: ChartLegend,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: chartLegendArgs,
})

export const Default = meta.story()
