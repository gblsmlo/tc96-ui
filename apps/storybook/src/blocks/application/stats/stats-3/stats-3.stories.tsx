import type { Meta, StoryObj } from '@storybook/react-vite'
import { Stats3 } from '@tc96/ui/blocks/application/stats/stats-3'
import { fn } from 'storybook/test'
import { capacity } from '../fixtures/stats-3.ts'

const meta = {
  args: { items: capacity, onRetry: fn() },
  component: Stats3,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Stats/Stats3',
} satisfies Meta<typeof Stats3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Stats3',
}
