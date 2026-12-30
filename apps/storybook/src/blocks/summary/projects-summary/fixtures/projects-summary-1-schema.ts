import { defineSummary } from '@tc96/blocks/summary'

export const projectsSummary1PtBr = defineSummary({
  title: 'Resumo dos projetos',
  labels: {
    empty: 'Nenhum projeto ainda',
    errorDescription: 'Verifique a conexão e tente de novo.',
    errorTitle: 'Não foi possível carregar o resumo dos projetos',
    loading: 'Carregando o resumo dos projetos',
    retry: 'Tentar de novo',
  },
  stats: [
    {
      id: 'active',
      kind: 'split',
      label: 'Projetos ativos',
      icon: 'project',
      caption: { label: 'fora do plano', alert: true },
      parts: [
        { id: 'onTrack', label: 'no plano', tone: 'neutral' },
        { id: 'atRisk', label: 'em risco', tone: 'warning' },
        { id: 'offTrack', tone: 'danger' },
      ],
    },
    {
      id: 'milestones',
      kind: 'next',
      label: 'Marcos no mês',
      icon: 'milestone',
      caption: { label: { one: 'atrasado', other: 'atrasados' }, alert: true },
      nextLabel: 'Próximo',
    },
    {
      id: 'hours',
      kind: 'progress',
      label: 'Horas no mês',
      icon: 'hours',
      caption: { label: 'de {value} planejadas' },
      progressLabel: 'Horas registradas das planejadas',
    },
    {
      id: 'cost',
      kind: 'trend',
      label: 'Custo no mês',
      icon: 'cost',
      format: 'amount',
      caption: {
        label: {
          one: 'projeto acima do orçamento',
          other: 'projetos acima do orçamento',
        },
        alert: true,
      },
    },
  ],
})
