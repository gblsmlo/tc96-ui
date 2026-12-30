import { CategoryBarChart, type CategoryBarChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import { type Channel, channels } from '../fixtures/channels'
import { formatRevenue } from '../fixtures/months'

const categoryBarChartControls = {
  include: [
    'height',
    'ariaLabel',
  ] satisfies (keyof CategoryBarChartProps<Channel>)[],
}

const meta = preview.meta({
  title: 'Patterns/Charts/CategoryBarChart',
  component: CategoryBarChart as ComponentType<CategoryBarChartProps<Channel>>,
  parameters: { controls: categoryBarChartControls, layout: 'padded' },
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
