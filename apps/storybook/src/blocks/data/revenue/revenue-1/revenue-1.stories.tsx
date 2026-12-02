import type { Meta, StoryObj } from '@storybook/react-vite'
import { Revenue1 } from '@tc96/ui/blocks/data/revenue/revenue-1'
import { fn } from 'storybook/test'
import { renewals } from '../fixtures/revenue-1.ts'

const meta = {
  args: {
    onRetry: fn(),
    pageSize: 8,
    renewals,
  },
  component: Revenue1,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Revenue/Revenue1',
} satisfies Meta<typeof Revenue1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Revenue1',
}
