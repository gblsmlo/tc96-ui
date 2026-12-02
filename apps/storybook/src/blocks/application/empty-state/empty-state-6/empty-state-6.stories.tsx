import type { Meta, StoryObj } from '@storybook/react-vite'
import { EmptyState6 } from '@tc96/ui/blocks/application/empty-state/empty-state-6'
import { fn } from 'storybook/test'
import { tabs } from '../fixtures/empty-state-6.ts'

const meta = {
  args: {
    onSetup: fn(),
    onTabChange: fn(),
    tab: 'notifications',
    tabs,
  },
  component: EmptyState6,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Empty State/EmptyState6',
} satisfies Meta<typeof EmptyState6>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'EmptyState6',
}
