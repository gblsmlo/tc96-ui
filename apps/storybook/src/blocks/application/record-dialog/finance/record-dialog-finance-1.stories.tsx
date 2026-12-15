import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogFinance1 } from '@tc96/blocks/application/record-dialog/record-dialog-finance-1'
import { fn } from 'storybook/test'
import {
  lawtechAccounts,
  lawtechCases,
  lawtechCategories,
  lawtechClients,
  lawtechContracts,
  lawtechCostCenters,
  lawtechCurrentUserId,
  lawtechOwners,
} from './fixtures/lawtech.ts'
import {
  saasAccounts,
  saasCategories,
  saasClients,
  saasCurrentUserId,
  saasOwners,
} from './fixtures/saas.ts'
import {
  financeRecordDialogTimeZone,
  financeRecordDialogToday,
} from './fixtures/shared.ts'

const meta = {
  args: {
    accounts: lawtechAccounts,
    categories: lawtechCategories,
    category: 'lawtech',
    defaultValues: { ownerId: lawtechCurrentUserId },
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    options: {
      caseId: lawtechCases,
      clientId: lawtechClients,
      contractId: lawtechContracts,
      costCenterId: lawtechCostCenters,
      ownerId: lawtechOwners,
    },
    timeZone: financeRecordDialogTimeZone,
    today: financeRecordDialogToday,
    type: 'income',
  },
  component: RecordDialogFinance1,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Finance/RecordDialogFinance1',
} satisfies Meta<typeof RecordDialogFinance1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialogFinance1',
}

export const LawtechExpense: Story = {
  args: { type: 'expense' },
  name: 'Lawtech expense',
}

export const SaasIncome: Story = {
  args: {
    accounts: saasAccounts,
    categories: saasCategories,
    category: 'saas',
    defaultValues: { ownerId: saasCurrentUserId },
    options: { clientId: saasClients, ownerId: saasOwners },
  },
  name: 'SaaS income',
}

export const Transfer: Story = {
  args: { type: 'transfer' },
  name: 'Transfer',
}
