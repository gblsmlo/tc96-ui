import { FireIcon, SparkleIcon, TargetIcon } from '@phosphor-icons/react'
import type { AchievementsWidgetProps } from '@tc96/patterns'

export const achievementsWidgetArgs = {
  achievements: [
    {
      detail: 'Finish your first session',
      icon: <SparkleIcon aria-hidden="true" />,
      id: 'first-session',
      label: 'First step',
      unlocked: true,
    },
    {
      detail: 'Study 5 days in a row',
      icon: <FireIcon aria-hidden="true" />,
      id: 'streak',
      label: 'On fire',
      progress: { current: 2, target: 5 },
      unlocked: false,
    },
    {
      detail: '90% on 10 cards or more',
      icon: <TargetIcon aria-hidden="true" />,
      id: 'accuracy',
      label: 'Sharp eye',
      unlocked: false,
    },
  ],
  title: 'Achievements',
} satisfies AchievementsWidgetProps
