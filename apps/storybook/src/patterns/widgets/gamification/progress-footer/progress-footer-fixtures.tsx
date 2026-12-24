import { ClockIcon, StackIcon } from '@phosphor-icons/react'
import type { ProgressFooterProps } from '@tc96/patterns'

export const progressFooterArgs = {
  metrics: [
    { icon: <StackIcon aria-hidden="true" />, id: 'cards', value: '24 cards' },
    {
      icon: <ClockIcon aria-hidden="true" />,
      id: 'last-studied',
      value: '2 days ago',
    },
  ],
  score: { display: '86%', max: 100, srLabel: 'correct', value: 86 },
} satisfies ProgressFooterProps
