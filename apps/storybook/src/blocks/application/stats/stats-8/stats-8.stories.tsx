import type { Meta, StoryObj } from '@storybook/react-vite'
import { Stats8 } from '@tc96/blocks/application/stats/stats-8'
import { fn } from 'storybook/test'
import { oneAccountSummary } from '../fixtures/stats-8.ts'

const meta = {
  args: { onRetry: fn(), summary: oneAccountSummary },
  component: Stats8,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Stats/Stats8',
} satisfies Meta<typeof Stats8>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Finance',
}
