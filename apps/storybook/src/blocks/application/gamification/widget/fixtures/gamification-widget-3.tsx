import { ClockIcon, StackIcon } from '@phosphor-icons/react'
import type { GamificationWidget3Props } from '@tc96/blocks/application/gamification/widget/gamification-widget-3'

export const gamificationWidget3Args = {
  metrics: [
    {
      icon: <StackIcon aria-hidden="true" />,
      id: 'cards',
      value: '24 cartões',
    },
    {
      icon: <ClockIcon aria-hidden="true" />,
      id: 'last-studied',
      value: 'há 2 dias',
    },
  ],
  score: { display: '86%', max: 100, srLabel: 'de acerto', value: 86 },
} satisfies GamificationWidget3Props
