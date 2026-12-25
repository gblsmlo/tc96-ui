import type { FinanceWidget5Props } from '@tc96/blocks/application/finance/widget/finance-widget-5'

export const financeWidget5Args = {
  score: 72,
  stats: [
    { id: 'score', label: 'Pontuação de risco', value: '72/100' },
    { id: 'suggestion', label: 'Sugestão', value: '15% BTC → ETH' },
  ],
  title: 'Análise de risco',
} satisfies FinanceWidget5Props
