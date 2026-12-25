import { FireIcon, SparkleIcon, TargetIcon } from '@phosphor-icons/react'
import type { GamificationWidget1Props } from '@tc96/blocks/application/gamification/widget/gamification-widget-1'

export const gamificationWidget1Args = {
  achievements: [
    {
      detail: 'Termine sua primeira sessão',
      icon: <SparkleIcon aria-hidden="true" />,
      id: 'first-session',
      label: 'Primeiro passo',
      unlocked: true,
    },
    {
      detail: 'Estude 5 dias seguidos',
      icon: <FireIcon aria-hidden="true" />,
      id: 'streak',
      label: 'Em chamas',
      progress: { current: 2, target: 5 },
      unlocked: false,
    },
    {
      detail: '90% em 10 cartões ou mais',
      icon: <TargetIcon aria-hidden="true" />,
      id: 'accuracy',
      label: 'Olho afiado',
      unlocked: false,
    },
  ],
  title: 'Conquistas',
} satisfies GamificationWidget1Props
