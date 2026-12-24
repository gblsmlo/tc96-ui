import { ChartLegend } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { chartLegendArgs } from './chart-legend-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/ChartLegend/Variants',
  component: ChartLegend,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: chartLegendArgs,
})

/** For a series drawn as a line. */
export const LineMarker = meta.story({
  args: {
    items: [
      { color: 'var(--chart-1)', id: 'plan', label: 'Plan', marker: 'line' },
    ],
  },
})

/** For values that are a projection. */
export const DashedMarker = meta.story({
  args: {
    items: [
      {
        color: 'var(--chart-1)',
        id: 'projected',
        label: 'Projected',
        marker: 'dashed',
      },
    ],
  },
})
