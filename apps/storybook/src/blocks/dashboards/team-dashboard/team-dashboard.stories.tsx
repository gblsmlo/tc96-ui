import type { Meta, StoryObj } from '@storybook/react-vite'
import { TeamDashboard1 as TeamDashboard1Block } from '@tc96/blocks/dashboards/team-dashboard/team-dashboard-1'
import { fn } from 'storybook/test'
import { teamDashboard1PtBr } from '../../../vocabulary/pt-br/blocks/dashboards/team-dashboard/team-dashboard-1.ts'
import { periodOptions } from '../fixtures/shared.ts'
import {
  crew,
  forecast,
  queue,
  teamDashboard1Kpis,
} from './fixtures/team-dashboard-1.ts'

const meta = {
  component: TeamDashboard1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Dashboards/Team',
} satisfies Meta<typeof TeamDashboard1Block>

export default meta

export const TeamDashboard1: StoryObj<typeof TeamDashboard1Block> = {
  args: {
    ...teamDashboard1PtBr,
    locale: 'pt-BR',
    crew,
    forecast,
    kpis: teamDashboard1Kpis,
    onAction: fn(),
    onExport: fn(),
    onPeriodChange: fn(),
    onRetry: fn(),
    period: '7d',
    periodOptions,
    queue,
  },
  name: 'TeamDashboard1',
}
