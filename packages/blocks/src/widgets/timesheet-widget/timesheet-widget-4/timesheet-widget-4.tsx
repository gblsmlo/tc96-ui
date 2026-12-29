'use client'

import { PauseIcon, PlayIcon } from '@phosphor-icons/react'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { Button } from '@tc96/primitives/button'
import { Skeleton } from '@tc96/primitives/skeleton'
import type { ReactElement } from 'react'
import { Elapsed, minutesSince } from '../shared/elapsed'
import { ProjectDot } from '../shared/project-dot'
import { defaultTimesheetWidget4Labels } from './labels'
import type { TimesheetWidget4Props } from './types'

/** Timer in one short line for the bar of an app: the task, the running time and the button that pauses or resumes it. A long task name is cut, sooner in a narrow window. */
export function TimesheetWidget4({
  elapsed = 0,
  error,
  labels: labelsProp,
  onRetry,
  onTimerStart,
  onTimerStop,
  pending,
  startedAt,
  task,
  ...props
}: Readonly<TimesheetWidget4Props>): ReactElement {
  const labels = { ...defaultTimesheetWidget4Labels, ...labelsProp }

  const Icon = startedAt ? PauseIcon : PlayIcon
  const action = startedAt ? labels.pause : labels.start

  return (
    <Widget
      aria-label={labels.title}
      data-running={startedAt ? '' : undefined}
      data-widget="timesheet-bar"
      empty={task ? undefined : labels.noTask}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<Skeleton className="h-4 w-32" />}
      variant="bar"
      {...props}
    >
      {task ? (
        <>
          <ProjectDot color={task.color ?? 'var(--chart-1)'} />
          <span
            className="min-w-0 max-w-24 truncate sm:max-w-48"
            title={task.label}
          >
            {task.label}
          </span>
          <Elapsed
            before={elapsed}
            className={startedAt ? 'font-medium' : 'text-muted-foreground'}
            label={labels.elapsed}
            startedAt={startedAt}
          />
          <Button
            aria-label={action.replace('{task}', task.label)}
            onClick={() =>
              startedAt ? onTimerStop(minutesSince(startedAt)) : onTimerStart()
            }
            size="icon-sm"
            variant={startedAt ? 'default' : 'ghost'}
          >
            <Icon aria-hidden="true" />
          </Button>
        </>
      ) : null}
    </Widget>
  )
}
