import type { Meta, StoryObj } from '@storybook/react-vite'
import { RevenueDashboard1 as RevenueDashboard1Block } from '@tc96/blocks/dashboards/revenue-dashboard/revenue-dashboard-1'
import { fn } from 'storybook/test'
import { periodOptions } from '../fixtures/shared.ts'
import {
  channels,
  orders,
  revenueDashboard1InitialSort,
  revenueDashboard1Kpis,
  sales,
} from './fixtures/revenue-dashboard-1.ts'
import { revenueDashboard1Labels } from '@tc96/locales/pt-BR/blocks/dashboards/revenue-dashboard'

const meta = {
  component: RevenueDashboard1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Dashboards/Revenue',
} satisfies Meta<typeof RevenueDashboard1Block>

export default meta

export const RevenueDashboard1: StoryObj<typeof RevenueDashboard1Block> = {
  args: {
    labels: revenueDashboard1Labels,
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
