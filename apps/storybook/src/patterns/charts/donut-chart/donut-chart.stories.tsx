import { DonutChart, type DonutChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import { type Channel, channels } from '../fixtures/channels'
import { formatRevenue } from '../fixtures/months'

const donutChartControls = {
  include: ['height', 'ariaLabel'] satisfies (keyof DonutChartProps<Channel>)[],
}

const meta = preview.meta({
  title: 'Patterns/Charts/DonutChart',
  component: DonutChart as ComponentType<DonutChartProps<Channel>>,
  parameters: { controls: donutChartControls, layout: 'padded' },
  tags: ['autodocs'],
  args: {
    ariaLabel: 'Revenue by channel',
    data: channels,
    formatValue: formatRevenue,
    getKey: (channel) => channel.id,
    label: (channel) => channel.name,
    value: (channel) => channel.revenue,
  },
})

export const Default = meta.story()
