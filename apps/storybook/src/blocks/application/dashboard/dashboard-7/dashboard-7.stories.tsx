import type { Meta, StoryObj } from '@storybook/react-vite'
import { Dashboard7 } from '@tc96/ui/blocks/application/dashboard/dashboard-7'
import { fn } from 'storybook/test'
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
} from '../fixtures/dashboard-7.ts'
import { breadcrumbsFor } from '../fixtures/shared.ts'

const meta = {
  args: {
    accountBalances,
    balances,
    breadcrumbs: breadcrumbsFor('Analítico financeiro'),
    cashFlow,
    cashFlowGrid,
    cashFlowTotals,
    clientMoney,
    dueSoon,
    expenseByCategory,
    incomeByCategory,
    indicators,
    onPeriodChange: fn(),
    onRetry: fn(),
    period: 'year',
    periodOptions: financePeriodOptions,
    receivables,
    timeZone: 'America/Sao_Paulo',
  },
  component: Dashboard7,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Dashboard/Dashboard7',
} satisfies Meta<typeof Dashboard7>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Dashboard7',
}
