import type { Meta, StoryObj } from '@storybook/react-vite'
import { MetricWidget } from '@tc96/patterns'
import { StatsCanvas, statsArgs } from './stats-fixtures.tsx'

const meta = {
  title: 'Patterns/Stats/States',
  component: MetricWidget,
  decorators: [StatsCanvas],
  tags: ['!autodocs'],
  args: statsArgs,
} satisfies Meta<typeof MetricWidget>

export default meta

type Story = StoryObj<typeof meta>

/** The number fell; the reader still sees by how much. */
export const TrendDown: Story = { args: { change: -0.043 } }

/** A rise of a number that should go down, such as a cost. */
export const UnfavorableRise: Story = { args: { lowerIsBetter: true } }

/** The number did not move since the period it is compared with. */
export const TrendFlat: Story = { args: { change: 0 } }
