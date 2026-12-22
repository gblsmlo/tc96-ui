import type { Meta, StoryObj } from '@storybook/react-vite'
import { Dashboard4 } from '@tc96/blocks/application/dashboard/dashboard-4'
import { fn } from 'storybook/test'
import { initialSort, metrics, modules } from '../fixtures/dashboard-4.ts'

const meta = {
  args: {
    metrics,
    modules: modules.slice(0, 10),
    onAddModule: fn(),
    onRetry: fn(),
    onSortChange: fn(),
    sort: initialSort,
  },
  component: Dashboard4,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Dashboard/Dashboard4',
} satisfies Meta<typeof Dashboard4>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Dashboard4',
}
