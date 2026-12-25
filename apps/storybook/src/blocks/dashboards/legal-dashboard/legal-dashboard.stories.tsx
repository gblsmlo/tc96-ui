import type { Meta, StoryObj } from '@storybook/react-vite'
import { LegalDashboard1 as LegalDashboard1Block } from '@tc96/blocks/dashboards/legal-dashboard/legal-dashboard-1'
import { fn } from 'storybook/test'
import { legalDashboard1PtBr } from '../../../vocabulary/pt-br/blocks/dashboards/legal-dashboard/legal-dashboard-1.ts'
import {
  appointments,
  deadlines,
  dueDays,
  legalDashboard1Metrics,
  legalDashboard1TimeZone,
  links,
  publications,
  queues,
} from './fixtures/legal-dashboard-1.ts'

const meta = {
  component: LegalDashboard1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Dashboards/Legal',
} satisfies Meta<typeof LegalDashboard1Block>

export default meta

export const LegalDashboard1: StoryObj<typeof LegalDashboard1Block> = {
  args: {
    ...legalDashboard1PtBr,
    locale: 'pt-BR',
    appointments,
    deadlines,
    dueDays,
    links,
    metrics: legalDashboard1Metrics,
    onRetry: fn(),
    publications,
    queues,
    timeZone: legalDashboard1TimeZone,
  },
  name: 'LegalDashboard1',
}
