'use client'

import { PlayIcon, StopIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { usePatternTexts } from '@tc96/patterns/locale/use-pattern-texts'
import { defaultWidgetTexts } from '@tc96/patterns/widgets/lib/texts'
import { Skeleton } from '@tc96/primitives/skeleton'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { Elapsed, minutesSince } from '../shared/elapsed'
import { ProjectDot } from '../shared/project-dot'
import { defaultTimesheetWidget4Labels } from './labels'
import type { TimesheetWidget4Props } from './types'

/** Timer in one short line for the bar of an app: the task, the running time and the button that stops or resumes it. A long task name is cut, sooner in a narrow window. */
export function TimesheetWidget4({
  className,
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
  const texts = usePatternTexts('widgets', defaultWidgetTexts).load
  const labels = { ...defaultTimesheetWidget4Labels, ...labelsProp }

  function content(): ReactElement {
    if (pending)
      return (
        <output aria-busy="true" aria-label={labels.loading} className="pe-2">
          <Skeleton className="h-4 w-32" />
        </output>
      )
    if (error)
      return (
        <>
          <span className="truncate pe-2 text-muted-foreground">
            {labels.errorTitle}
          </span>
          {onRetry ? (
            <Button onClick={onRetry} size="sm" variant="ghost">
              {labels.retry ?? texts.retry}
            </Button>
          ) : null}
        </>
      )
    if (!task)
      return <span className="pe-2 text-muted-foreground">{labels.noTask}</span>

    const Icon = startedAt ? StopIcon : PlayIcon
    const action = startedAt ? labels.stop : labels.start
    return (
      <>
        <ProjectDot color={task.color ?? 'var(--chart-1)'} />
        <span
          className="min-w-0 max-w-24 truncate sm:max-w-48"
          title={task.label}
        >
          {task.label}
        </span>
        {startedAt ? (
          <Elapsed
            className="font-medium"
            label={labels.elapsed}
            startedAt={startedAt}
          />
        ) : null}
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
    )
  }

  return (
    <div
      aria-label={labels.title}
      className={cn(
        'inline-flex h-10 min-w-0 max-w-full items-center gap-2 rounded-lg border ps-3 pe-1 text-sm sm:h-9',
        className,
      )}
      data-running={startedAt ? '' : undefined}
      data-widget="timesheet-bar"
      role="group"
      {...props}
    >
      {content()}
    </div>
  )
}
