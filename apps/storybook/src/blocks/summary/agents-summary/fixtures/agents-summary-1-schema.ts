import { defineSummary } from '@tc96/blocks/summary'

export const agentsSummary1PtBr = defineSummary({
  title: 'Resumo dos agentes',
  labels: {
    empty: 'Nenhuma atividade de agentes ainda',
    errorDescription: 'Verifique a conexão e tente de novo.',
    errorTitle: 'Não foi possível carregar o resumo dos agentes',
    loading: 'Carregando o resumo dos agentes',
    retry: 'Tentar de novo',
  },
  stats: [
    {
      id: 'attention',
      kind: 'list',
      label: 'Aguardando você',
      icon: 'approval',
      caption: { format: 'relativeTime', label: 'mais antigo {value}' },
      parts: [
        { id: 'approvals', label: 'Aprovações' },
        { id: 'questions', label: 'Perguntas' },
      ],
    },
    {
      id: 'runs',
      kind: 'trend',
      label: 'Execuções hoje',
      icon: 'run',
      caption: { label: 'em andamento' },
    },
    {
      id: 'success',
      kind: 'days',
      label: 'Taxa de sucesso',
      icon: 'completed',
      format: 'percent',
      noValue: 'Sem execuções',
      caption: {
        label: { one: 'falha hoje', other: 'falhas hoje' },
        alert: true,
      },
    },
    {
      id: 'cost',
      kind: 'progress',
      label: 'Custo no mês',
      icon: 'cost',
      format: 'amount',
      caption: { format: 'amount', label: 'de {value} do orçamento' },
      progressLabel: 'Orçamento usado',
    },
  ],
})
