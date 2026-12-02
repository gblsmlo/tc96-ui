import type { Meta, StoryObj } from '@storybook/react-vite'
import { Support4 } from '@tc96/ui/blocks/data/support/support-4'
import { fn } from 'storybook/test'
import { rules } from '../fixtures/support-4.ts'

const meta = {
  args: {
    onRetry: fn(),
    rules,
  },
  component: Support4,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Support/Support4',
} satisfies Meta<typeof Support4>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Support4',
}
