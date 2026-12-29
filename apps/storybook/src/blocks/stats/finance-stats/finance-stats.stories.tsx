import type { Meta, StoryObj } from '@storybook/react-vite'
import { FinanceStats1 as FinanceStats1Block } from '@tc96/blocks/stats/finance-stats/finance-stats-1'
import { financeStats1Summary } from './fixtures/finance-stats-1'
import { financeStats1PtBr } from './fixtures/finance-stats-1-texts'

const meta = {
  component: FinanceStats1Block,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-7xl">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Stats/Finance',
} satisfies Meta<typeof FinanceStats1Block>

export default meta

export const FinanceStats1: StoryObj<typeof FinanceStats1Block> = {
  args: { summary: financeStats1Summary },
  name: 'FinanceStats1',
  render: (args) => <FinanceStats1Block {...financeStats1PtBr} {...args} />,
}
