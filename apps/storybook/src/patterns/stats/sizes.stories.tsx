import type { Meta, StoryObj } from '@storybook/react-vite'
import { MetricWidget } from '@tc96/patterns'
import { StatsCanvas, statsArgs } from './stats-fixtures.tsx'

const meta = {
  title: 'Patterns/Stats/Sizes',
  component: MetricWidget,
  decorators: [StatsCanvas],
  tags: ['!autodocs'],
  args: statsArgs,
} satisfies Meta<typeof MetricWidget>

export default meta

type Story = StoryObj<typeof meta>

export const Small: Story = { args: { size: 'sm' } }

export const DensityCompact: Story = { args: { density: 'compact' } }

export const DensityComfortable: Story = { args: { density: 'comfortable' } }
