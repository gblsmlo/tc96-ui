import type { Meta, StoryObj } from '@storybook/react-vite'
import { AgentTeams1 as AgentTeams1Block } from '@tc96/blocks/ai-agents/agent-teams/agent-teams-1'
import { fn } from 'storybook/test'
import { agentTeams1PtBr } from './fixtures/agent-teams-1-texts.ts'
import { agentTeams } from './fixtures/agent-teams-1.ts'

const meta = {
  component: AgentTeams1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/AI & Agents/Agent Teams',
} satisfies Meta<typeof AgentTeams1Block>

export default meta

export const AgentTeams1: StoryObj<typeof AgentTeams1Block> = {
  args: {
    onCreateTeam: fn(),
    onDeleteTeam: fn(),
    onEditTeam: fn(),
    onOpenTeam: fn(),
    onRetry: fn(),
    teams: agentTeams,
  },
  name: 'AgentTeams1',
  render: (args) => <AgentTeams1Block {...agentTeams1PtBr} {...args} />,
}
