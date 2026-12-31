import type { Meta, StoryObj } from '@storybook/react-vite'
import { AgentsSummary1 } from '@tc96/blocks/summary'
import { agentsSummary1Value } from './fixtures/agents-summary-1'
import { agentsSummary1Schema } from '@tc96/blocks/summary/agents-summary/agents-summary-1'
import { withTexts } from '@tc96/core/texts'
import { agentsSummary1Texts } from '@tc96/locales/pt-BR/blocks/summary/agents-summary'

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
    schema: withTexts(agentsSummary1Schema, agentsSummary1Texts),
    timeZone: 'America/Sao_Paulo',
    value: agentsSummary1Value,
  },
  name: 'AgentsSummary1',
}
