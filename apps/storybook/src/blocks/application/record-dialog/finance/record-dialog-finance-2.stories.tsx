import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogFinance2 } from '@tc96/blocks/application/record-dialog/record-dialog-finance-2'
import { fn } from 'storybook/test'
import {
  lawtechAccounts,
  lawtechCaseTarget,
  lawtechCategories,
  lawtechCostCenters,
} from './fixtures/lawtech.ts'
import {
  financeRecordDialogTimeZone,
  financeRecordDialogToday,
} from './fixtures/shared.ts'

const meta = {
  args: {
    accounts: lawtechAccounts,
    categories: lawtechCategories,
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    options: { costCenterId: lawtechCostCenters },
    target: lawtechCaseTarget,
    timeZone: financeRecordDialogTimeZone,
    today: financeRecordDialogToday,
  },
  component: RecordDialogFinance2,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Finance/RecordDialogFinance2',
} satisfies Meta<typeof RecordDialogFinance2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialogFinance2',
}

export const WithoutReimbursement: Story = {
  args: { canReimburse: false },
  name: 'Without reimbursement',
}
