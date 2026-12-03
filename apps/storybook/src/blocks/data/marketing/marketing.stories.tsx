import type { Meta, StoryObj } from '@storybook/react-vite'
import { Marketing } from '@tc96/ui/blocks/data/marketing'
import { fn } from 'storybook/test'
import { campaigns, pageSizeOptions, period } from './fixtures/marketing.ts'

const meta = {
  args: {
    campaigns,
    onRetry: fn(),
    pageSize: 8,
    pageSizeOptions,
    period,
  },
  component: Marketing,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Marketing',
} satisfies Meta<typeof Marketing>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Marketing',
}
