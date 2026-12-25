import type { Meta, StoryObj } from '@storybook/react-vite'
import { CrmDashboard1 as CrmDashboard1Block } from '@tc96/blocks/dashboards/crm-dashboard/crm-dashboard-1'
import { fn } from 'storybook/test'
import { crmDashboard1PtBr } from '../../../vocabulary/pt-br/blocks/dashboards/crm-dashboard/crm-dashboard-1.ts'
import {
  crmPeriodOptions,
  lossReasons,
  stages,
  summary,
} from './fixtures/crm-dashboard-1.ts'

const meta = {
  component: CrmDashboard1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Dashboards/CRM',
} satisfies Meta<typeof CrmDashboard1Block>

export default meta

export const CrmDashboard1: StoryObj<typeof CrmDashboard1Block> = {
  args: {
    ...crmDashboard1PtBr,
    locale: 'pt-BR',
    lossReasons,
    onPeriodChange: fn(),
    onRetry: fn(),
    period: 'month',
    periodOptions: crmPeriodOptions,
    stages,
    summary,
  },
  name: 'CrmDashboard1',
}
