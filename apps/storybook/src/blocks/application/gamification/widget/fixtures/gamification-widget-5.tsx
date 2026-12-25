import { FireIcon, SparkleIcon, TargetIcon } from '@phosphor-icons/react'
import type { GamificationWidget5Props } from '@tc96/blocks/application/gamification/widget/gamification-widget-5'

export const gamificationWidget5Args = {
  description: '1 de 3',
  quests: [
    {
      done: false,
      icon: <SparkleIcon aria-hidden="true" />,
      id: 'level',
      label: 'Chegue ao nível 5',
      progress: { current: 180, target: 250 },
    },
    {
      detail: 'Termine sua primeira sessão',
      done: true,
      icon: <TargetIcon aria-hidden="true" />,
      id: 'first-session',
      label: 'Primeiro passo',
    },
    {
      done: false,
      icon: <FireIcon aria-hidden="true" />,
      id: 'streak',
      label: 'Estude 5 dias seguidos',
      progress: { current: 2, target: 5 },
    },
  ],
  title: 'Missões',
} satisfies GamificationWidget5Props
