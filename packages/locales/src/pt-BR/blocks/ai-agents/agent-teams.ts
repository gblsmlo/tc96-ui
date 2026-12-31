import { vocabulary } from '../../vocabulary'

export const agentTeams1Labels = {
  activeRuns: (state: string, count: number) => `${state}: ${count}`,
  agentCount: (count: number) =>
    count === 1 ? '1 agente' : `${count} agentes`,
  agentsOf: (team: string) => `Agentes de ${team}`,
  create: 'Criar time',
  delete: 'Excluir',
  edit: 'Editar',
  emptyDescription: 'Crie um time para vários agentes trabalharem juntos.',
  emptyTitle: 'Nenhum time de agentes',
  errorDescription: 'Verifique sua conexão e tente novamente.',
  errorTitle: 'Não foi possível carregar os times',
  lead: 'Líder',
  loading: 'Carregando times',
  menu: (team: string) => `Ações de ${team}`,
  moreAgents: (count: number) => `mais ${count} agentes`,
  open: 'Abrir',
  retry: 'Tentar novamente',
  states: { idle: vocabulary.state.idle, running: vocabulary.state.running },
  title: 'Times de agentes',
}
