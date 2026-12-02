import type { Meta, StoryObj } from '@storybook/react-vite'
import { Revenue2 } from '@tc96/ui/blocks/data/revenue/revenue-2'
import { fn } from 'storybook/test'
import { renewals } from '../fixtures/revenue-2.ts'

const meta = {
  args: {
    onRetry: fn(),
    pageSize: 8,
    renewals,
  },
  component: Revenue2,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Revenue/Revenue2',
} satisfies Meta<typeof Revenue2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Revenue2',
}
