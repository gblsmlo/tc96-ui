import type { Meta, StoryObj } from '@storybook/react-vite'
import { AgentsSummary1 } from '@tc96/blocks/summary'
import { agentsSummary1Value } from './fixtures/agents-summary-1'
import { agentsSummary1PtBr } from './fixtures/agents-summary-1-schema'

const meta = {
  component: AgentsSummary1,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-7xl">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Summary/Agents',
} satisfies Meta<typeof AgentsSummary1>

export default meta

export const Default: StoryObj<typeof AgentsSummary1> = {
  args: {
    format: { currency: 'BRL', locale: 'pt-BR' },
    now: new Date('2026-12-10T17:30:00.000Z'),
    schema: agentsSummary1PtBr,
    timeZone: 'America/Sao_Paulo',
    value: agentsSummary1Value,
  },
  name: 'AgentsSummary1',
}
