'use client'

import { WarningIcon } from '@phosphor-icons/react'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetTextClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import type { ReactElement } from 'react'
import { CardBadge } from '../../shared/card-badge'
import { PeopleAvatars } from '../../shared/people-avatars'
import type { CardBadgeTone } from '../../shared/types'
import { defaultProjectWidget1Labels } from './labels'
import { ProjectWidget1Skeleton } from './project-widget-1-skeleton'
import type { ProjectHealth, ProjectWidget1Props } from './types'

const healthTone: Record<ProjectHealth, CardBadgeTone> = {
  'at-risk': 'warning',
  'off-track': 'error',
  'on-track': 'success',
}

/** Card with the last update a person wrote on a project: the health they chose, the text and the decision they ask for, with a notice when the tasks say otherwise. */
export function ProjectWidget1({
  action,
  error,
  labels: labelsProp,
  onRetry,
  pending,
  signal,
  title,
  update,
  ...props
}: Readonly<ProjectWidget1Props>): ReactElement {
  const labels = { ...defaultProjectWidget1Labels, ...labelsProp }
  const disagrees = signal && update && signal.health !== update.health

  return (
    <Widget
      action={action}
      data-widget="project-update"
      empty={update ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<ProjectWidget1Skeleton />}
      title={title}
      {...props}
    >
      {update ? (
        <>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <CardBadge
              label={labels.health[update.health]}
              tone={healthTone[update.health]}
            />
            <div className="flex min-w-0 items-center gap-2 text-sm">
              <PeopleAvatars
                aria-label={update.author.label}
                people={[update.author]}
                size="sm"
              />
              <span className="truncate">{update.author.label}</span>
              <span className="shrink-0 text-muted-foreground">
                {update.posted}
              </span>
            </div>
            {update.stale ? (
              <CardBadge label={labels.stale} tone="outline" />
            ) : null}
          </div>
          <p className="whitespace-pre-line text-sm leading-relaxed">
            {update.text}
          </p>
          {disagrees ? (
            <p
              className="flex items-start gap-2 text-sm"
              data-slot="health-signal"
            >
              <WarningIcon
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-warning-foreground"
              />
              {labels.signal
                .replace('{health}', labels.health[signal.health])
                .replace('{reason}', signal.reason)}
            </p>
          ) : null}
          {update.decision ? (
            <div
              className="grid gap-1 rounded-lg border bg-muted/40 p-3"
              data-slot="update-decision"
            >
              <p className={widgetTextClassName.caption}>{labels.decision}</p>
              <p className="font-medium text-sm">{update.decision}</p>
            </div>
          ) : null}
        </>
      ) : null}
    </Widget>
  )
}
