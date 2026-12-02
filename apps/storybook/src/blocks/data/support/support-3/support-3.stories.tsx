import type { Meta, StoryObj } from '@storybook/react-vite'
import { Support3 } from '@tc96/ui/blocks/data/support/support-3'
import { fn } from 'storybook/test'
import { rules } from '../fixtures/support-3.ts'

const meta = {
  args: {
    onRetry: fn(),
    rules,
  },
  component: Support3,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Support/Support3',
} satisfies Meta<typeof Support3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Support3',
}
