import type { Meta, StoryObj } from '@storybook/react-vite'
import { AgentDashboard1 as AgentDashboard1Block } from '@tc96/blocks/dashboards/agent-dashboard/agent-dashboard-1'
import { fn } from 'storybook/test'
import {
  agentActions,
  agentDashboard1InitialSort,
  agentDashboard1Kpis,
  agentPeriodOptions,
  agents,
  days,
  models,
} from './fixtures/agent-dashboard-1.ts'
import { agentDashboard1Labels } from '@tc96/locales/pt-BR/blocks/dashboards/agent-dashboard'

const meta = {
  component: AgentDashboard1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Dashboards/Agent',
} satisfies Meta<typeof AgentDashboard1Block>

export default meta

export const AgentDashboard1: StoryObj<typeof AgentDashboard1Block> = {
  args: {
    labels: agentDashboard1Labels,
    agents,
    currency: 'USD',
    days,
    kpis: agentDashboard1Kpis,
    locale: 'pt-BR',
    models,
    onExport: fn(),
    onPeriodChange: fn(),
    onRetry: fn(),
    onRowAction: fn(),
    onSortChange: fn(),
    period: '30d',
    periodOptions: agentPeriodOptions,
    rowActions: agentActions,
    sort: agentDashboard1InitialSort,
  },
  name: 'AgentDashboard1',
}
