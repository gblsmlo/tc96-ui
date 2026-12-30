import { ChartLegend } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { chartLegendControls, seriesItems } from './chart-legend-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/ChartLegend/Variants',
  component: ChartLegend,
  parameters: { controls: chartLegendControls, layout: 'padded' },
  tags: ['!autodocs'],
  args: { 'aria-label': 'Series', items: seriesItems },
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
