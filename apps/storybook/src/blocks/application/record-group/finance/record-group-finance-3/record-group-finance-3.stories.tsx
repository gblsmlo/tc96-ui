import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupFinance3 } from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-3'
import {
  financeTotals,
  financeTotalsLabels,
} from '../../fixtures/finance-totals.ts'
import { shellDecorators } from '../../fixtures/shell.tsx'

const meta = {
  args: {
    labels: financeTotalsLabels,
    rows: financeTotals,
  },
  component: RecordGroupFinance3,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Group/Finance/RecordGroupFinance3',
} satisfies Meta<typeof RecordGroupFinance3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordGroupFinance3',
}
