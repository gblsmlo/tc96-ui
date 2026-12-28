import type { AgentTeams1Labels } from '@tc96/blocks/ai-agents/agent-teams/agent-teams-1'
import { stateLabels } from '../../../../config/vocabulary.ts'

const labels: AgentTeams1Labels = {
  activeRuns: (state, count) => `${state}: ${count}`,
  agentCount: (count) => (count === 1 ? '1 agente' : `${count} agentes`),
  agentsOf: (team) => `Agentes de ${team}`,
  create: 'Criar time',
  delete: 'Excluir',
  edit: 'Editar',
  emptyDescription: 'Crie um time para vários agentes trabalharem juntos.',
  emptyTitle: 'Nenhum time de agentes',
  errorDescription: 'Verifique sua conexão e tente novamente.',
  errorTitle: 'Não foi possível carregar os times',
  lead: 'Líder',
  loading: 'Carregando times',
  menu: (team) => `Ações de ${team}`,
  moreAgents: (count) => `mais ${count} agentes`,
  open: 'Abrir',
  retry: 'Tentar novamente',
  states: { idle: stateLabels.idle, running: stateLabels.running },
  title: 'Times de agentes',
}

export const agentTeams1PtBr = { labels }
