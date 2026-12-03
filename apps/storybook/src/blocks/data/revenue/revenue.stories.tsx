import type { Meta, StoryObj } from '@storybook/react-vite'
import { Revenue } from '@tc96/ui/blocks/data/revenue'
import { fn } from 'storybook/test'
import { accounts, regions, renewals } from './fixtures/revenue.ts'

const meta = {
  args: {
    context: 'renewals',
    onRetry: fn(),
    pageSize: 8,
    renewals,
  },
  component: Revenue,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Revenue',
} satisfies Meta<typeof Revenue>

export default meta

type Story = StoryObj<typeof Revenue>

export const Default: Story = {
  name: 'Revenue',
}

export const Regions: Story = {
  args: {
    accounts,
    context: 'regions',
    regions,
  },
}
