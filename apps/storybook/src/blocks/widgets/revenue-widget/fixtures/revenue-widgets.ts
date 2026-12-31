import { revenueWidget1Labels } from '@tc96/locales/pt-BR/blocks/widgets/revenue-widget'

export type RankingPeriod = '7d' | '12m' | '30d'

export const rankingPeriods: { label: string; value: RankingPeriod }[] = [
  { label: revenueWidget1Labels.ranges['7d'], value: '7d' },
  { label: revenueWidget1Labels.ranges['30d'], value: '30d' },
  { label: revenueWidget1Labels.ranges['12m'], value: '12m' },
]

export const rankingByPeriod: Record<
  RankingPeriod,
  {
    amount: number
    id: string
    initials: string
    name: string
    share: string
  }[]
> = {
  '7d': [
    {
      amount: 42000,
      id: 'marina',
      initials: 'MS',
      name: 'Marina Souza',
      share: '42%',
    },
    {
      amount: 31000,
      id: 'rafael',
      initials: 'RL',
      name: 'Rafael Lima',
      share: '31%',
    },
    {
      amount: 19000,
      id: 'beatriz',
      initials: 'BA',
      name: 'Beatriz Alves',
      share: '19%',
    },
    {
      amount: 8000,
      id: 'tiago',
      initials: 'TN',
      name: 'Tiago Nunes',
      share: '8%',
    },
  ],
  '12m': [
    {
      amount: 1750000,
      id: 'beatriz',
      initials: 'BA',
      name: 'Beatriz Alves',
      share: '35%',
    },
    {
      amount: 1500000,
      id: 'marina',
      initials: 'MS',
      name: 'Marina Souza',
      share: '30%',
    },
    {
      amount: 1000000,
      id: 'rafael',
      initials: 'RL',
      name: 'Rafael Lima',
      share: '20%',
    },
    {
      amount: 750000,
      id: 'tiago',
      initials: 'TN',
      name: 'Tiago Nunes',
      share: '15%',
    },
  ],
  '30d': [
    {
      amount: 168000,
      id: 'rafael',
      initials: 'RL',
      name: 'Rafael Lima',
      share: '42%',
    },
    {
      amount: 124000,
      id: 'marina',
      initials: 'MS',
      name: 'Marina Souza',
      share: '31%',
    },
    {
      amount: 72000,
      id: 'beatriz',
      initials: 'BA',
      name: 'Beatriz Alves',
      share: '18%',
    },
    {
      amount: 36000,
      id: 'tiago',
      initials: 'TN',
      name: 'Tiago Nunes',
      share: '9%',
    },
  ],
}
