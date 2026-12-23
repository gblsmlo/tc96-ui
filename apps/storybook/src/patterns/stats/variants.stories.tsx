import type { Meta, StoryObj } from '@storybook/react-vite'
import { MetricWidget } from '@tc96/patterns'
import { StatsCanvas, statsArgs } from './stats-fixtures.tsx'

const meta = {
  title: 'Patterns/Stats/Variants',
  component: MetricWidget,
  decorators: [StatsCanvas],
  tags: ['!autodocs'],
  args: statsArgs,
} satisfies Meta<typeof MetricWidget>

export default meta

type Story = StoryObj<typeof meta>

/** For the one card of a row that has to stand out. */
export const Inverted: Story = { args: { tone: 'inverted' } }
