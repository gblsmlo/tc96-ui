import type { AgentsStats1Props } from '@tc96/blocks/stats/agents-stats/agents-stats-1'

export const agentsStats1PtBr: Pick<AgentsStats1Props, 'format' | 'labels'> = {
  format: { currency: 'BRL', locale: 'pt-BR' },
  labels: {
    approvals: 'Aprovações',
    attention: 'Aguardando você',
    budget: (amount) => `de ${amount} do orçamento`,
    budgetUsed: 'Orçamento usado',
    cost: 'Custo no mês',
    empty: 'Nenhuma atividade de agentes ainda',
    errorDescription: 'Verifique a conexão e tente de novo.',
    errorTitle: 'Não foi possível carregar o resumo dos agentes',
    failed: (count) => (count === 1 ? 'falha hoje' : 'falhas hoje'),
    loading: 'Carregando o resumo dos agentes',
    noRuns: 'Sem execuções',
    questions: 'Perguntas',
    retry: 'Tentar de novo',
    running: 'em andamento',
    runs: 'Execuções hoje',
    success: 'Taxa de sucesso',
    title: 'Resumo dos agentes',
    waitingSince: (time) => `mais antigo ${time}`,
  },
}
