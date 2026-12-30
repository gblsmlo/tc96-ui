import { defineSummary } from '@tc96/blocks/summary'

export const tasksSummary1PtBr = defineSummary({
  title: 'Resumo das tarefas',
  labels: {
    empty: 'Nenhuma tarefa ainda',
    errorDescription: 'Verifique a conexão e tente de novo.',
    errorTitle: 'Não foi possível carregar o resumo das tarefas',
    loading: 'Carregando o resumo das tarefas',
    retry: 'Tentar de novo',
  },
  stats: [
    {
      id: 'due',
      kind: 'days',
      label: { one: 'Vencem hoje', other: 'Vencem em {count} dias' },
      icon: 'due',
      caption: { label: { one: 'atrasada', other: 'atrasadas' }, alert: true },
    },
    {
      id: 'blocked',
      kind: 'split',
      label: 'Tarefas bloqueadas',
      icon: 'blocked',
      caption: {
        label: {
          one: 'parada há mais de 3 dias',
          other: 'paradas há mais de 3 dias',
        },
        alert: true,
      },
      parts: [
        { id: 'recent', tone: 'neutral' },
        { id: 'stuck', tone: 'danger' },
      ],
    },
    {
      id: 'open',
      kind: 'progress',
      label: 'Tarefas em aberto',
      icon: 'tasks',
      caption: { label: 'sem responsável', alert: true },
      progressLabel: 'Tarefas com responsável',
    },
    {
      id: 'completed',
      kind: 'trend',
      label: 'Concluídas na semana',
      icon: 'completed',
      caption: {
        format: 'trend',
        label: 'sobre a semana anterior',
        directions: { down: 'Queda de', flat: 'Sem mudança', up: 'Alta de' },
      },
    },
  ],
})
