import type { Meta, StoryObj } from '@storybook/react-vite'
import { FulfillmentDashboard1 as FulfillmentDashboard1Block } from '@tc96/blocks/dashboards/fulfillment-dashboard/fulfillment-dashboard-1'
import { fn } from 'storybook/test'
import { periodOptions } from '../fixtures/shared.ts'
import {
  capacity,
  exceptions,
  filterOptions,
  fulfillmentDashboard1Kpis,
  reasons,
} from './fixtures/fulfillment-dashboard-1.ts'
import { fulfillmentDashboard1Labels } from '@tc96/locales/pt-BR/blocks/dashboards/fulfillment-dashboard'

const meta = {
  component: FulfillmentDashboard1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Dashboards/Fulfillment',
} satisfies Meta<typeof FulfillmentDashboard1Block>

export default meta

export const FulfillmentDashboard1: StoryObj<
  typeof FulfillmentDashboard1Block
> = {
  args: {
    labels: fulfillmentDashboard1Labels,
    locale: 'pt-BR',
    capacity,
    exceptions,
    filter: 'all',
    filterOptions,
    kpis: fulfillmentDashboard1Kpis,
    onExport: fn(),
    onFilterChange: fn(),
    onPageChange: fn(),
    onPeriodChange: fn(),
    onRetry: fn(),
    pagination: { page: 1, pageCount: 3 },
    period: '7d',
    periodOptions,
    reasons,
  },
  name: 'FulfillmentDashboard1',
}
