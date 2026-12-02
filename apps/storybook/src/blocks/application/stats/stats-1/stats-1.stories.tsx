import type { Meta, StoryObj } from '@storybook/react-vite'
import { Stats1 } from '@tc96/ui/blocks/application/stats/stats-1'
import { fn } from 'storybook/test'
import { stats } from '../fixtures/stats-1.ts'

const meta = {
  args: { onRetry: fn(), onStatAction: fn(), stats },
  component: Stats1,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Stats/Stats1',
} satisfies Meta<typeof Stats1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Stats1',
}
