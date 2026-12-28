import { stateLabels } from '@tc96/core/vocabulary'
import type { AgentTeams1Labels } from './types'

export const defaultAgentTeams1Labels: AgentTeams1Labels = {
  activeRuns: (state, count) => `${state}: ${count}`,
  agentCount: (count) => (count === 1 ? '1 agent' : `${count} agents`),
  agentsOf: (team) => `Agents of ${team}`,
  create: 'Create team',
  delete: 'Delete',
  edit: 'Edit',
  emptyDescription: 'Create a team to have several agents work together.',
  emptyTitle: 'No agent teams',
  errorDescription: 'Check your connection and try again.',
  errorTitle: 'Could not load the teams',
  lead: 'Lead',
  loading: 'Loading teams',
  menu: (team) => `Actions of ${team}`,
  moreAgents: (count) => `${count} more agents`,
  open: 'Open',
  retry: 'Try again',
  states: { idle: stateLabels.idle, running: stateLabels.running },
  title: 'Agent teams',
}
