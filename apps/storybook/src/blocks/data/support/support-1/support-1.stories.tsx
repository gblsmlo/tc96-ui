import type { Meta, StoryObj } from '@storybook/react-vite'
import { Support1 } from '@tc96/ui/blocks/data/support/support-1'
import { fn } from 'storybook/test'
import { tickets } from '../fixtures/support-1.ts'

const meta = {
  args: {
    onRetry: fn(),
    pageSize: 6,
    pageSizeOptions: [6, 12, 24],
    tickets,
  },
  component: Support1,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Support/Support1',
} satisfies Meta<typeof Support1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Support1',
}
