import { ChartLegend } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { chartLegendArgs } from './chart-legend-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/ChartLegend/Layouts',
  component: ChartLegend,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: chartLegendArgs,
})

/** To read the total of each series without the tooltip. */
export const WithValues = meta.story({
  args: {
    items: [
      { ...chartLegendArgs.items[0], value: '$212,500' },
      { ...chartLegendArgs.items[1], value: '$176,900' },
    ],
  },
})
