import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupFinance4 } from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-4'
import { fn } from 'storybook/test'
import { expectAmountsShareOneEdge } from '../../fixtures/amount-columns.ts'
import {
  caseExpenseFilters,
  caseExpenseLabels,
  caseExpenseSortOptions,
  caseExpenses,
  caseExpenseTotals,
} from '../../fixtures/case-expenses.ts'
import { shellDecorators, shellFilter } from '../../fixtures/shell.tsx'

const meta = {
  args: {
    expenses: caseExpenses,
    filter: shellFilter(caseExpenseFilters, caseExpenseSortOptions),
    labels: caseExpenseLabels,
    onAdd: fn(),
    onExpenseAction: fn(),
    onOpen: fn(),
    onViewAll: fn(),
    totals: caseExpenseTotals,
  },
  component: RecordGroupFinance4,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Group/Finance/RecordGroupFinance4',
} satisfies Meta<typeof RecordGroupFinance4>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordGroupFinance4',
}

export const AmountsShareOneEdge: Story = {
  play: async ({ canvasElement }) => {
    await expectAmountsShareOneEdge(canvasElement)
  },
  tags: ['!dev', '!autodocs'],
}
