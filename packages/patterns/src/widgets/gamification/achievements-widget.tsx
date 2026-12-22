import { LockKeyIcon } from '@phosphor-icons/react'
import { CardPanel } from '@tc96/primitives/card'
import { IconFrame } from '@tc96/primitives/icon-frame'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import {
  ExpandableList,
  type WidgetExpandProps,
} from '../shared/expandable-list'
import { WidgetHeader } from '../shared/widget-header'
import { WidgetShell } from '../shared/widget-shell'
import type { Achievement } from './types'

/** Props of `AchievementsWidget`. */
export interface AchievementsWidgetProps extends Omit<
  ComponentProps<'div'>,
  'children' | 'title'
> {
  /** Achievements in display order. */
  achievements: readonly Achievement[]
  /** Control shown at the end of the header; replaces the unlocked count. */
  action?: ReactNode
  /**
   * Color of the achievement icons. Defaults to `var(--warning-foreground)`.
   */
  color?: string
  /**
   * Formats the count shown in the header; receives the unlocked and total
   * counts. Defaults to `N de M`.
   */
  countLabel?: (unlocked: number, total: number) => ReactNode
  /** Collapse settings of the list. Shows 6 items before collapsing. */
  expand?: WidgetExpandProps
  /** Screen reader text of a locked achievement. Defaults to `bloqueada`. */
  lockedLabel?: string
  /** Card heading; also names the card region. */
  title: ReactNode
  /**
   * Screen reader text of an unlocked achievement. Defaults to `conquistada`.
   */
  unlockedLabel?: string
}

/** Card with a grid of achievements and how many are unlocked. */
export function AchievementsWidget({
  achievements,
  action,
  className,
  color = 'var(--warning-foreground)',
  countLabel = (unlocked, total) => `${unlocked} de ${total}`,
  expand,
  lockedLabel = 'bloqueada',
  title,
  unlockedLabel = 'conquistada',
  ...props
}: Readonly<AchievementsWidgetProps>): ReactElement {
  const titleId = useId()
  const unlocked = achievements.filter((item) => item.unlocked).length
  const headerAction = action ?? (
    <span className="text-muted-foreground text-sm tabular-nums">
      {countLabel(unlocked, achievements.length)}
    </span>
  )

  return (
    <WidgetShell
      density="medium"
      aria-labelledby={titleId}
      className={className}
      data-widget="achievements"
      {...props}
    >
      <WidgetHeader action={headerAction} title={title} titleId={titleId} />
      <CardPanel className="grid gap-5">
        <ExpandableList items={achievements} visibleCount={6} {...expand}>
          {(shown) => (
            <ul
              className="grid grid-cols-2 gap-4 sm:grid-cols-3"
              data-slot="achievement-list"
            >
              {shown.map((achievement) => (
                <li
                  className="flex flex-col items-center gap-2 text-center"
                  data-slot="achievement"
                  data-unlocked={achievement.unlocked ? 'true' : undefined}
                  key={achievement.id}
                >
                  {achievement.unlocked ? (
                    <IconFrame color={color} size="xl">
                      {achievement.icon}
                    </IconFrame>
                  ) : (
                    <IconFrame
                      className="border border-input border-dashed text-muted-foreground"
                      size="xl"
                      variant="plain"
                    >
                      <LockKeyIcon aria-hidden="true" />
                    </IconFrame>
                  )}
                  <span className="font-medium text-sm">
                    {achievement.label}
                  </span>
                  <span className="text-muted-foreground text-xs">
                    {achievement.detail}
                    {!achievement.unlocked && achievement.progress ? (
                      <span className="block tabular-nums">
                        {achievement.progress.current}/
                        {achievement.progress.target}
                      </span>
                    ) : null}
                  </span>
                  <span className="sr-only">
                    {achievement.unlocked ? unlockedLabel : lockedLabel}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </ExpandableList>
      </CardPanel>
    </WidgetShell>
  )
}
