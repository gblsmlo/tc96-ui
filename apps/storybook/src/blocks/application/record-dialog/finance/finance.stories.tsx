import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  FinanceRecordDialog,
  financeRecordDialogLabelsPtBr,
} from '@tc96/ui/blocks/application/record-dialog/finance'
import { fn } from 'storybook/test'
import {
  fintechAccounts,
  fintechAdjustmentCategories,
  fintechAdjustmentEntries,
} from './fixtures/fintech.ts'
import {
  lawtechAccounts,
  lawtechAlvaraDivision,
  lawtechCases,
  lawtechCaseTarget,
  lawtechCategories,
  lawtechClients,
  lawtechContracts,
  lawtechCostCenters,
  lawtechCurrentUserId,
  lawtechLawsuit,
  lawtechOwners,
  lawtechSucumbenciaPayers,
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
    labels: financeRecordDialogLabelsPtBr,
    onOpenChange: fn(),
    onSave: fn(),
    open: true,
    timeZone: financeRecordDialogTimeZone,
    today: financeRecordDialogToday,
  },
  component: FinanceRecordDialog,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Record Dialog/Finance',
} satisfies Meta<typeof FinanceRecordDialog>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    accounts: lawtechAccounts,
    cases: lawtechCases,
    categories: lawtechCategories,
    category: 'lawtech',
    clients: lawtechClients,
    context: 'entries',
    contracts: lawtechContracts,
    costCenters: lawtechCostCenters,
    currentUserId: lawtechCurrentUserId,
    kind: 'income',
    owners: lawtechOwners,
  },
  name: 'Finance',
}

export const SaasEntries: Story = {
  args: {
    accounts: saasAccounts,
    categories: saasCategories,
    category: 'saas',
    clients: saasClients,
    context: 'entries',
    currentUserId: saasCurrentUserId,
    kind: 'income',
    owners: saasOwners,
  },
  name: 'Entries (SaaS)',
}

export const CaseExpenses: Story = {
  args: {
    accounts: lawtechAccounts,
    categories: lawtechCategories,
    category: 'lawtech',
    context: 'caseExpenses',
    costCenters: lawtechCostCenters,
    target: lawtechCaseTarget,
  },
  name: 'Case expenses',
}

export const Alvaras: Story = {
  args: {
    accounts: lawtechAccounts,
    category: 'lawtech',
    context: 'alvaras',
    division: lawtechAlvaraDivision,
    lawsuit: lawtechLawsuit,
    onPreview: fn(),
    sucumbenciaPayers: lawtechSucumbenciaPayers,
  },
  name: 'Alvarás',
}

export const ClientMoney: Story = {
  args: {
    accounts: lawtechAccounts,
    cases: lawtechCases,
    category: 'lawtech',
    clients: lawtechClients,
    context: 'clientMoney',
    currentUserId: lawtechCurrentUserId,
    kind: 'received',
    owners: lawtechOwners,
  },
  name: 'Client money',
}

export const Payments: Story = {
  args: {
    category: 'fintech',
    context: 'payments',
  },
  name: 'Payments',
}

export const StatementAdjustments: Story = {
  args: {
    accounts: fintechAccounts,
    categories: fintechAdjustmentCategories,
    category: 'fintech',
    context: 'statementAdjustments',
    entries: fintechAdjustmentEntries,
  },
  name: 'Statement adjustments',
}
