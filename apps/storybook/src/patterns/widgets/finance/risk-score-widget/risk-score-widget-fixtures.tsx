import type { RiskScoreWidgetProps } from '@tc96/patterns'

export const riskScoreWidgetArgs = {
  score: 72,
  stats: [
    { id: 'score', label: 'Risk score', value: '72/100' },
    { id: 'suggestion', label: 'Suggestion', value: '15% BTC → ETH' },
  ],
  title: 'Risk analysis',
} satisfies RiskScoreWidgetProps
