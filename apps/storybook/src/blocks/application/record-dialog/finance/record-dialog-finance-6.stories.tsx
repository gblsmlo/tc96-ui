import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogFinance6 } from '@tc96/blocks/application/record-dialog/record-dialog-finance-6'
import { fn } from 'storybook/test'
import {
  fintechAccounts,
  fintechAdjustmentCategories,
  fintechAdjustmentEntries,
} from './fixtures/fintech.ts'
import {
  financeRecordDialogTimeZone,
  financeRecordDialogToday,
} from './fixtures/shared.ts'

const meta = {
  args: {
    accounts: fintechAccounts,
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    options: {
      categoryId: fintechAdjustmentCategories,
      entryId: fintechAdjustmentEntries,
    },
    timeZone: financeRecordDialogTimeZone,
    today: financeRecordDialogToday,
  },
  component: RecordDialogFinance6,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Finance/RecordDialogFinance6',
} satisfies Meta<typeof RecordDialogFinance6>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialogFinance6',
}
