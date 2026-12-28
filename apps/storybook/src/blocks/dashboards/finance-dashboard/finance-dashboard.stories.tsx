import type { Meta, StoryObj } from '@storybook/react-vite'
import { FinanceDashboard1 as FinanceDashboard1Block } from '@tc96/blocks/dashboards/finance-dashboard/finance-dashboard-1'
import { FinanceDashboard2 as FinanceDashboard2Block } from '@tc96/blocks/dashboards/finance-dashboard/finance-dashboard-2'
import { fn } from 'storybook/test'
import { financeDashboard1PtBr } from './fixtures/finance-dashboard-1-texts.ts'
import {
  accountBalances,
  balances,
  cashFlow,
  cashFlowGrid,
  cashFlowTotals,
  clientMoney,
  dueSoon,
  expenseByCategory,
  financePeriodOptions,
  incomeByCategory,
  indicators,
  receivables,
} from './fixtures/finance-dashboard-1.ts'
import { financeDashboard2PtBr } from './fixtures/finance-dashboard-2-texts.ts'
import { financeDashboard2Args } from './fixtures/finance-dashboard-2.ts'

const meta = {
  component: FinanceDashboard1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Dashboards/Finance',
} satisfies Meta<typeof FinanceDashboard1Block>

export default meta

export const FinanceDashboard1: StoryObj<typeof FinanceDashboard1Block> = {
  args: {
    ...financeDashboard1PtBr,
    locale: 'pt-BR',
    accountBalances,
    balances,
    cashFlow,
    cashFlowGrid,
    cashFlowTotals,
    clientMoney,
    clientMoneyPagination: { page: 1, pageCount: 3 },
    dueSoon,
    expenseByCategory,
    incomeByCategory,
    indicators,
    onClientMoneyPageChange: fn(),
    onPeriodChange: fn(),
    onRetry: fn(),
    period: 'year',
    periodOptions: financePeriodOptions,
    receivables,
    timeZone: 'America/Sao_Paulo',
  },
  name: 'FinanceDashboard1',
}

export const FinanceDashboard2: StoryObj<typeof FinanceDashboard2Block> = {
  args: {
    ...financeDashboard2Args,
    onCategoryOpen: fn(),
    onExpenseOpen: fn(),
    onExport: fn(),
    onPeriodChange: fn(),
    onRetry: fn(),
  },
  name: 'FinanceDashboard2',
  render: (args) => (
    <FinanceDashboard2Block {...financeDashboard2PtBr} {...args} />
  ),
}
