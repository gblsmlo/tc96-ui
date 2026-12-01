import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatsFinance } from '@tc96/ui/blocks/application/stats/finance'
import { oneAccountSummary } from './stats-finance-data.ts'

const meta = {
  args: { summary: oneAccountSummary },
  component: StatsFinance,
  parameters: { layout: 'padded' },
  tags: ['!autodocs', '!dev'],
  title: 'Blocks/Application/Stats/Finance/API Reference',
} satisfies Meta<typeof StatsFinance>

export default meta

type Story = StoryObj<typeof meta>

export const Anatomy: Story = {}
