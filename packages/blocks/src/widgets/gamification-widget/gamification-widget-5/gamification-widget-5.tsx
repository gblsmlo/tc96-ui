import { CheckIcon } from '@phosphor-icons/react'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { Gauge } from '@tc96/primitives/gauge'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { ExpandableList } from '../../shared/expandable-list'
import type { Quest } from '../shared/types'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { GamificationWidget5Skeleton } from './gamification-widget-5-skeleton'
import { defaultGamificationWidget5Labels } from './labels'
import type { GamificationWidget5Props } from './types'

/**
 * Returns the quests with the pending ones first, keeping the order inside
 * each group.
 */
function orderQuests(quests: readonly Quest[]): Quest[] {
  return [
    ...quests.filter((quest) => !quest.done),
    ...quests.filter((quest) => quest.done),
  ]
}

/** Card with a list of quests and their progress. */
export function GamificationWidget5({
  action,
  className,
  description,
  doneColor = 'var(--success-foreground)',
  error,
  expand,
  labels: labelsProp,
  onRetry,
  pending,
  quests,
  title,
  ...props
}: Readonly<GamificationWidget5Props>): ReactElement {
  const labels = { ...defaultGamificationWidget5Labels, ...labelsProp }
  const ordered = orderQuests(quests)
  const headerAction =
    action ??
    (description ? (
      <span className="text-muted-foreground text-sm tabular-nums">
        {description}
      </span>
    ) : null)

  return (
    <Widget
      action={headerAction}
      empty={quests.length ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<GamificationWidget5Skeleton />}
      title={title}
      className={className}
      data-widget="quests"
      {...props}
    >
      <ExpandableList items={ordered} {...expand}>
        {(shown) => (
          <ul className="grid gap-4" data-slot="quest-list">
            {shown.map((quest) => (
              <li
                className="flex items-center gap-3"
                data-done={quest.done ? 'true' : undefined}
                data-slot="quest"
                key={quest.id}
              >
                {quest.done ? (
                  <IconFrame color={doneColor} shape="rounded">
                    <CheckIcon aria-hidden="true" />
                  </IconFrame>
                ) : (
                  <IconFrame shape="rounded">{quest.icon}</IconFrame>
                )}
                <div className="grid min-w-0 flex-1 gap-1.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <p
                      className={cn(
                        'truncate font-medium text-sm',
                        quest.done && 'text-muted-foreground line-through',
                      )}
                    >
                      {quest.label}
                    </p>
                    {quest.done ? (
                      <StatusBadge status="success">{labels.done}</StatusBadge>
                    ) : quest.progress ? (
                      <span className="shrink-0 text-muted-foreground text-xs tabular-nums">
                        {quest.progress.current}/{quest.progress.target}
                      </span>
                    ) : null}
                  </div>
                  {!quest.done && quest.progress ? (
                    <Gauge
                      aria-label={quest.label}
                      data-slot="quest-meter"
                      max={Math.max(quest.progress.target, 1)}
                      size="sm"
                      value={Math.min(
                        quest.progress.current,
                        quest.progress.target,
                      )}
                    />
                  ) : quest.detail ? (
                    <p className="text-muted-foreground text-xs">
                      {quest.detail}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        )}
      </ExpandableList>
    </Widget>
  )
}
