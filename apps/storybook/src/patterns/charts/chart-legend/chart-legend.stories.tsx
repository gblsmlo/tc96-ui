import { ChartLegend } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { chartLegendControls, seriesItems } from './chart-legend-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/ChartLegend',
  component: ChartLegend,
  parameters: { controls: chartLegendControls, layout: 'padded' },
  tags: ['autodocs'],
  args: { 'aria-label': 'Series', items: seriesItems },
})

export const Default = meta.story()
