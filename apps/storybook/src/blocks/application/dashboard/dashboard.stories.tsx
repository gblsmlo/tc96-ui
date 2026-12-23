import type { Meta, StoryObj } from '@storybook/react-vite'
import { Dashboard1 as Dashboard1Block } from '@tc96/blocks/application/dashboard/dashboard-1'
import { fn } from 'storybook/test'
import {
  capacity,
  exceptions,
  filterOptions,
  dashboard1Kpis,
  reasons,
} from './fixtures/dashboard-1.ts'
import { periodOptions } from './fixtures/shared.ts'
import { Dashboard2 as Dashboard2Block } from '@tc96/blocks/application/dashboard/dashboard-2'
import {
  channels,
  dashboard2InitialSort,
  dashboard2Kpis,
  orders,
  sales,
} from './fixtures/dashboard-2.ts'
import { Dashboard3 as Dashboard3Block } from '@tc96/blocks/application/dashboard/dashboard-3'
import {
  crew,
  forecast,
  dashboard3Kpis,
  queue,
} from './fixtures/dashboard-3.ts'
import { Dashboard4 as Dashboard4Block } from '@tc96/blocks/application/dashboard/dashboard-4'
import {
  dashboard4InitialSort,
  dashboard4Metrics,
  modules,
} from './fixtures/dashboard-4.ts'
import { Dashboard5 as Dashboard5Block } from '@tc96/blocks/application/dashboard/dashboard-5'
import {
  appointments,
  dashboard5TimeZone,
  deadlines,
  dueDays,
  links,
  dashboard5Metrics,
  publications,
  queues,
} from './fixtures/dashboard-5.ts'
import { Dashboard6 as Dashboard6Block } from '@tc96/blocks/application/dashboard/dashboard-6'
import {
  crmPeriodOptions,
  lossReasons,
  stages,
  summary,
} from './fixtures/dashboard-6.ts'
import { Dashboard7 as Dashboard7Block } from '@tc96/blocks/application/dashboard/dashboard-7'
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
} from './fixtures/dashboard-7.ts'
import { dashboard1PtBr } from '../../../vocabulary/pt-br/blocks/application/dashboard/dashboard-1.ts'
import { dashboard2PtBr } from '../../../vocabulary/pt-br/blocks/application/dashboard/dashboard-2.ts'
import { dashboard3PtBr } from '../../../vocabulary/pt-br/blocks/application/dashboard/dashboard-3.ts'
import { dashboard4PtBr } from '../../../vocabulary/pt-br/blocks/application/dashboard/dashboard-4.ts'
import { dashboard5PtBr } from '../../../vocabulary/pt-br/blocks/application/dashboard/dashboard-5.ts'
import { dashboard6PtBr } from '../../../vocabulary/pt-br/blocks/application/dashboard/dashboard-6.ts'
import { dashboard7PtBr } from '../../../vocabulary/pt-br/blocks/application/dashboard/dashboard-7.ts'

const meta = {
  component: Dashboard1Block,
  parameters: { layout: 'padded' },
  subcomponents: {
    Dashboard2: Dashboard2Block,
    Dashboard3: Dashboard3Block,
    Dashboard4: Dashboard4Block,
    Dashboard5: Dashboard5Block,
    Dashboard6: Dashboard6Block,
    Dashboard7: Dashboard7Block,
  },
  title: 'Blocks/Application/Dashboard',
} satisfies Meta<typeof Dashboard1Block>

export default meta

export const Dashboard1: StoryObj<typeof Dashboard1Block> = {
  args: {
    ...dashboard1PtBr,
    capacity,
    exceptions,
    filter: 'all',
    filterOptions,
    kpis: dashboard1Kpis,
    onExport: fn(),
    onFilterChange: fn(),
    onPeriodChange: fn(),
    onRetry: fn(),
    period: '7d',
    periodOptions,
    reasons,
  },
  name: 'Dashboard1',
}

export const Dashboard2: StoryObj<typeof Dashboard2Block> = {
  args: {
    channels,
    kpis: dashboard2Kpis,
    onExport: fn(),
    onPeriodChange: fn(),
    onRetry: fn(),
    onSortChange: fn(),
    orders,
    period: '7d',
    periodOptions,
    sales,
    sort: dashboard2InitialSort,
  },
  name: 'Dashboard2',
  render: (args) => (
    <Dashboard2Block {...dashboard2PtBr} locale="pt-BR" {...args} />
  ),
}

export const Dashboard3: StoryObj<typeof Dashboard3Block> = {
  args: {
    crew,
    forecast,
    kpis: dashboard3Kpis,
    onAction: fn(),
    onExport: fn(),
    onPeriodChange: fn(),
    onRetry: fn(),
    period: '7d',
    periodOptions,
    queue,
  },
  name: 'Dashboard3',
  render: (args) => (
    <Dashboard3Block {...dashboard3PtBr} locale="pt-BR" {...args} />
  ),
}

export const Dashboard4: StoryObj<typeof Dashboard4Block> = {
  args: {
    metrics: dashboard4Metrics,
    modules: modules.slice(0, 10),
    onAddModule: fn(),
    onRetry: fn(),
    onSortChange: fn(),
    sort: dashboard4InitialSort,
  },
  name: 'Dashboard4',
  render: (args) => (
    <Dashboard4Block {...dashboard4PtBr} locale="pt-BR" {...args} />
  ),
}

export const Dashboard5: StoryObj<typeof Dashboard5Block> = {
  args: {
    appointments,
    deadlines,
    dueDays,
    links,
    metrics: dashboard5Metrics,
    onRetry: fn(),
    publications,
    queues,
    timeZone: dashboard5TimeZone,
  },
  name: 'Dashboard5',
  render: (args) => (
    <Dashboard5Block {...dashboard5PtBr} locale="pt-BR" {...args} />
  ),
}

export const Dashboard6: StoryObj<typeof Dashboard6Block> = {
  args: {
    lossReasons,
    onPeriodChange: fn(),
    onRetry: fn(),
    period: 'month',
    periodOptions: crmPeriodOptions,
    stages,
    summary,
  },
  name: 'Dashboard6',
  render: (args) => (
    <Dashboard6Block {...dashboard6PtBr} locale="pt-BR" {...args} />
  ),
}

export const Dashboard7: StoryObj<typeof Dashboard7Block> = {
  args: {
    accountBalances,
    balances,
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
  name: 'Dashboard7',
  render: (args) => (
    <Dashboard7Block {...dashboard7PtBr} locale="pt-BR" {...args} />
  ),
}
