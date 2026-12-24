import { ChartLegend, DonutChart, type DonutChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import { type Channel, channelLegend, channelsArgs } from '../fixtures/channels'

const meta = preview.meta({
  title: 'Patterns/Charts/DonutChart/Layouts',
  component: DonutChart as ComponentType<DonutChartProps<Channel>>,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: channelsArgs,
})

/** To name the slices without hovering each one. */
export const WithLegend = meta.story({
  render: (args) => (
    <div className="grid gap-3">
      <DonutChart {...args} />
      <ChartLegend className="justify-center" items={channelLegend} />
    </div>
  ),
})
