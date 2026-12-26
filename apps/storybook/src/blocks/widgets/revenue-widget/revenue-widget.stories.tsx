import type { Meta, StoryObj } from '@storybook/react-vite'
import { RevenueWidget1 as RevenueWidget1Block } from '@tc96/blocks/widgets/revenue-widget/revenue-widget-1'
import { fn } from 'storybook/test'
import { revenueWidget1PtBr } from './fixtures/revenue-widget-1-texts.ts'
import { entries } from './fixtures/revenue-widget-1.ts'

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
  title: 'Blocks/Widgets/Revenue Widget',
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
    <RevenueWidget1Block {...revenueWidget1PtBr} locale="pt-BR" {...args} />
  ),
}
