import type { Meta, StoryObj } from '@storybook/react-vite'
import { Stats5 } from '@tc96/ui/blocks/application/stats/stats-5'
import { fn } from 'storybook/test'
import { salesAndChurn } from '../fixtures/stats-5.ts'

const meta = {
  args: { items: salesAndChurn, onRetry: fn() },
  component: Stats5,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Stats/Stats5',
} satisfies Meta<typeof Stats5>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Stats5',
}
