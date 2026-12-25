import type { Meta, StoryObj } from '@storybook/react-vite'
import { RevenueDashboard1 as RevenueDashboard1Block } from '@tc96/blocks/dashboards/revenue-dashboard/revenue-dashboard-1'
import { fn } from 'storybook/test'
import { revenueDashboard1PtBr } from '../../../vocabulary/pt-br/blocks/dashboards/revenue-dashboard/revenue-dashboard-1.ts'
import { periodOptions } from '../fixtures/shared.ts'
import {
  channels,
  orders,
  revenueDashboard1InitialSort,
  revenueDashboard1Kpis,
  sales,
} from './fixtures/revenue-dashboard-1.ts'

const meta = {
  component: RevenueDashboard1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Dashboards/Revenue',
} satisfies Meta<typeof RevenueDashboard1Block>

export default meta

export const RevenueDashboard1: StoryObj<typeof RevenueDashboard1Block> = {
  args: {
    ...revenueDashboard1PtBr,
    locale: 'pt-BR',
    channels,
    kpis: revenueDashboard1Kpis,
    onExport: fn(),
    onPeriodChange: fn(),
    onRetry: fn(),
    onSortChange: fn(),
    orders,
    period: '7d',
    periodOptions,
    sales,
    sort: revenueDashboard1InitialSort,
  },
  name: 'RevenueDashboard1',
}
