import { FireIcon, SparkleIcon, TargetIcon } from '@phosphor-icons/react'
import type { QuestsWidgetProps } from '@tc96/patterns'

export const questsWidgetArgs = {
  description: '1 of 3',
  quests: [
    {
      done: false,
      icon: <SparkleIcon aria-hidden="true" />,
      id: 'level',
      label: 'Reach level 5',
      progress: { current: 180, target: 250 },
    },
    {
      detail: 'Finish your first session',
      done: true,
      icon: <TargetIcon aria-hidden="true" />,
      id: 'first-session',
      label: 'First step',
    },
    {
      done: false,
      icon: <FireIcon aria-hidden="true" />,
      id: 'streak',
      label: 'Study 5 days in a row',
      progress: { current: 2, target: 5 },
    },
  ],
  title: 'Quests',
} satisfies QuestsWidgetProps
