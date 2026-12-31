'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { CircleIcon, WarningCircleIcon } from '@phosphor-icons/react'
import { propertyToneClassName } from '@tc96/core/property-tone'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetTextClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import { Button } from '@tc96/primitives/button'
import { statusAppearance } from '@tc96/primitives/lib/vocabulary'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { CardBadge } from '../../shared/card-badge'
import { PeopleAvatars } from '../../shared/people-avatars'
import { defaultProjectWidget2Labels } from './labels'
import { ProjectWidget2Skeleton } from './project-widget-2-skeleton'
import type { ProjectWidget2Props } from './types'

const stateAppearance = {
  'at-risk': { badge: 'warning', icon: WarningCircleIcon, tone: 'warning' },
  blocked: { badge: 'error', ...statusAppearance.blocked },
  done: { badge: null, ...statusAppearance.done },
  'on-track': { badge: null, icon: CircleIcon, tone: 'neutral' },
} as const

/** Card with the next dates a project has to meet: the state of each one and, when it is blocked, what is missing, who can clear it and for how long it waits. */
export function ProjectWidget2({
  action,
  error,
  labels: labelsProp,
  locale: localeProp,
  milestones,
  onMilestoneOpen,
  onRetry,
  pending,
  title,
  ...props
}: Readonly<ProjectWidget2Props>): ReactElement {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultProjectWidget2Labels, ...labelsProp }
  const plural = new Intl.PluralRules(locale)

  return (
    <Widget
      action={action}
      data-widget="project-milestones"
      empty={milestones.length ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<ProjectWidget2Skeleton />}
      title={title}
      {...props}
    >
      <ol className="grid">
        {milestones.map((milestone, index) => {
          const { badge, icon: Icon, tone } = stateAppearance[milestone.state]
          const { blocker } = milestone
          return (
            <li
              className="relative grid grid-cols-[1.25rem_1fr] gap-x-3 pb-5 last:pb-0"
              data-state={milestone.state}
              key={milestone.id}
            >
              {index < milestones.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute start-2.5 top-6 bottom-1 w-px bg-border"
                />
              ) : null}
              <Icon
                aria-hidden="true"
                className={cn('mt-0.5 size-5', propertyToneClassName[tone])}
                weight={milestone.state === 'done' ? 'fill' : 'regular'}
              />
              <div className="grid min-w-0 gap-1.5">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  {onMilestoneOpen ? (
                    <Button
                      className="-mx-px h-auto whitespace-normal text-start text-sm sm:h-auto"
                      onClick={() => onMilestoneOpen(milestone.id)}
                      size="sm"
                      variant="link"
                    >
                      {milestone.label}
                    </Button>
                  ) : (
                    <span className="font-medium text-sm">
                      {milestone.label}
                    </span>
                  )}
                  {badge ? (
                    <CardBadge
                      label={labels.state[milestone.state]}
                      tone={badge}
                    />
                  ) : (
                    <span className="sr-only">
                      {labels.state[milestone.state]}
                    </span>
                  )}
                </div>
                <p className={widgetTextClassName.caption}>
                  {milestone.detail
                    ? `${milestone.date} · ${milestone.detail}`
                    : milestone.date}
                </p>
                {blocker ? (
                  <div
                    className="grid gap-2 rounded-lg border bg-muted/40 p-3 text-sm"
                    data-slot="milestone-blocker"
                  >
                    <p>{blocker.reason}</p>
                    <div className="flex flex-wrap items-center gap-2 text-muted-foreground">
                      <PeopleAvatars
                        aria-label={blocker.owner.label}
                        people={[blocker.owner]}
                        size="sm"
                      />
                      <span>
                        {labels.waiting.replace('{owner}', blocker.owner.label)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {labels.days[
                          plural.select(blocker.days) === 'one'
                            ? 'one'
                            : 'other'
                        ].replace('{count}', String(blocker.days))}
                      </span>
                    </div>
                  </div>
                ) : null}
              </div>
            </li>
          )
        })}
      </ol>
    </Widget>
  )
}
