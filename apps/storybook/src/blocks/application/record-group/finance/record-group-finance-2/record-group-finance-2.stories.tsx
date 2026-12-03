import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupFinance2 } from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-2'
import { fn } from 'storybook/test'
import { expectAmountsShareOneEdge } from '../../fixtures/amount-columns.ts'
import {
  financeEntries,
  financeEntryFilters,
  financeEntryLabels,
  financeEntrySortOptions,
  financeEntryTotals,
} from '../../fixtures/finance-entries.tsx'
import { shellDecorators, shellFilter } from '../../fixtures/shell.tsx'

const meta = {
  args: {
    entries: financeEntries,
    filter: shellFilter(financeEntryFilters, financeEntrySortOptions),
    labels: financeEntryLabels,
    onAdd: fn(),
    onEntryAction: fn(),
    onOpen: fn(),
    onViewAll: fn(),
    totals: financeEntryTotals,
  },
  component: RecordGroupFinance2,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Group/Finance/RecordGroupFinance2',
} satisfies Meta<typeof RecordGroupFinance2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordGroupFinance2',
}

export const AmountsShareOneEdge: Story = {
  play: async ({ canvasElement }) => {
    await expectAmountsShareOneEdge(canvasElement)
  },
  tags: ['!dev', '!autodocs'],
}
