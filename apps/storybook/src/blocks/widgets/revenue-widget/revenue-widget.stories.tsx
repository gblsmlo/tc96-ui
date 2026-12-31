import type { Meta, StoryObj } from '@storybook/react-vite'
import { RevenueWidget1 as RevenueWidget1Block } from '@tc96/blocks/widgets/revenue-widget/revenue-widget-1'
import { fn } from 'storybook/test'
import { entries } from './fixtures/revenue-widget-1.ts'
import { revenueWidget1Labels } from '@tc96/locales/pt-BR/blocks/widgets/revenue-widget'

const meta = {
  component: RevenueWidget1Block,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-md">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Widgets/Revenue',
} satisfies Meta<typeof RevenueWidget1Block>

export default meta

export const RevenueWidget1: StoryObj<typeof RevenueWidget1Block> = {
  args: {
    entries,
    onRangeChange: fn(),
    onRetry: fn(),
    range: '30d',
  },
  name: 'RevenueWidget1',
  render: (args) => (
    <RevenueWidget1Block
      labels={revenueWidget1Labels}
      locale="pt-BR"
      {...args}
    />
  ),
}
