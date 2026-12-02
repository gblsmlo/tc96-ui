import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatsFinance } from '@tc96/ui/blocks/application/stats/finance'
import { fn } from 'storybook/test'
import { oneAccountSummary } from './stats-finance-data.ts'

const meta = {
  args: { onRetry: fn(), summary: oneAccountSummary },
  component: StatsFinance,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Stats/Finance',
} satisfies Meta<typeof StatsFinance>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Finance',
}
