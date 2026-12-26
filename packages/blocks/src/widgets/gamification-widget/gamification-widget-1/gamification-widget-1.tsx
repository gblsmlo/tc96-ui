import { LockKeyIcon } from '@phosphor-icons/react'
import { IconFrame } from '@tc96/primitives/icon-frame'
import type { ReactElement } from 'react'
import { ExpandableList } from '../../shared/expandable-list'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { GamificationWidget1Skeleton } from './gamification-widget-1-skeleton'
import { defaultGamificationWidget1Labels } from './labels'
import type { GamificationWidget1Props } from './types'

/** Card with a grid of achievements and how many are unlocked. */
export function GamificationWidget1({
  achievements,
  action,
  className,
  color = 'var(--warning-foreground)',
  error,
  expand,
  labels: labelsProp,
  onRetry,
  pending,
  title,
  ...props
}: Readonly<GamificationWidget1Props>): ReactElement {
  const labels = { ...defaultGamificationWidget1Labels, ...labelsProp }
  const unlocked = achievements.filter((item) => item.unlocked).length
  const headerAction = action ?? (
    <span className="text-muted-foreground text-sm tabular-nums">
      {labels.count(unlocked, achievements.length)}
    </span>
  )

  return (
    <Widget
      action={headerAction}
      empty={achievements.length ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<GamificationWidget1Skeleton />}
      title={title}
      className={className}
      data-widget="achievements"
      {...props}
    >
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
                  <IconFrame color={color} shape="rounded" size="xl">
                    {achievement.icon}
                  </IconFrame>
                ) : (
                  <IconFrame
                    className="border border-input border-dashed text-muted-foreground"
                    shape="rounded"
                    size="xl"
                    variant="plain"
                  >
                    <LockKeyIcon aria-hidden="true" />
                  </IconFrame>
                )}
                <span className="font-medium text-sm">{achievement.label}</span>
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
                  {achievement.unlocked ? labels.unlocked : labels.locked}
                </span>
              </li>
            ))}
          </ul>
        )}
      </ExpandableList>
    </Widget>
  )
}
