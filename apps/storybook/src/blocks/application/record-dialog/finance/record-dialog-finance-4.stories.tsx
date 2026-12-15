import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogFinance4 } from '@tc96/blocks/application/record-dialog/record-dialog-finance-4'
import { fn } from 'storybook/test'
import {
  lawtechAccounts,
  lawtechCases,
  lawtechClients,
  lawtechCurrentUserId,
  lawtechOwners,
} from './fixtures/lawtech.ts'
import {
  financeRecordDialogTimeZone,
  financeRecordDialogToday,
} from './fixtures/shared.ts'

const meta = {
  args: {
    accounts: lawtechAccounts,
    defaultValues: { ownerId: lawtechCurrentUserId },
    kind: 'received',
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    options: {
      caseId: lawtechCases,
      clientId: lawtechClients,
      ownerId: lawtechOwners,
    },
    timeZone: financeRecordDialogTimeZone,
    today: financeRecordDialogToday,
  },
  component: RecordDialogFinance4,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Finance/RecordDialogFinance4',
} satisfies Meta<typeof RecordDialogFinance4>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialogFinance4',
}

export const Transfer: Story = {
  args: { kind: 'transfer' },
  name: 'Transfer to client',
}
