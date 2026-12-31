'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { PlayIcon } from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetTextClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import { Button } from '@tc96/primitives/button'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@tc96/primitives/input-group'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import { type ReactElement, useId, useState } from 'react'
import { formatDuration, sumMinutes } from '../shared/duration'
import { DurationInput } from '../shared/duration-input'
import { ProjectDot } from '../shared/project-dot'
import {
  TimeControl,
  TimeControlError,
  useTimeControl,
} from '../shared/time-control'
import { daysOfWeek, projectsById } from '../shared/week'
import { WeekNav, WeekSubmit } from '../shared/week-controls'
import { defaultTimesheetWidget1Labels } from './labels'
import { TimesheetWidget1Skeleton } from './timesheet-widget-1-skeleton'
import type {
  TimesheetWidget1Entry,
  TimesheetWidget1Log,
  TimesheetWidget1Props,
} from './types'

/** Card where a person logs hours through the day: a timer or a typed duration, the week as one bar per day, and the entries of the selected day. */
export function TimesheetWidget1({
  dayTarget = 480,
  entries,
  error,
  labels: labelsProp,
  locale: localeProp,
  onEntryAdd,
  onEntryChange,
  onEntryRemove,
  onWeekReopen,
  onRetry,
  onWeekSubmit,
  onTimerStart,
  onTimerStop,
  onWeekChange,
  pending,
  projects,
  submitted = false,
  timer = null,
  title,
  today,
  weekStart,
  weekTarget,
  ...props
}: Readonly<TimesheetWidget1Props>): ReactElement {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultTimesheetWidget1Labels, ...labelsProp }
  const dateOptions = locale ? { locale } : {}
  const errorId = useId()
  const [draft, setDraft] = useState<Partial<TimesheetWidget1Log>>({})
  const [picked, setPicked] = useState<string | null>(null)
  const [removed, setRemoved] = useState<TimesheetWidget1Entry | null>(null)

  const days = daysOfWeek(weekStart)
  const day =
    days.find(({ key }) => key === picked) ??
    days.find(({ key }) => key === today) ??
    days[0]
  const isToday = day?.key === today
  const byId = projectsById(projects)
  const dayEntries = entries.filter((entry) => entry.day === day?.key)
  const undoable = removed && removed.day === day?.key ? removed : null
  const total = sumMinutes(entries)
  const log: TimesheetWidget1Log = {
    description: draft.description ?? timer?.description ?? '',
    projectId: draft.projectId ?? timer?.projectId ?? projects[0]?.id ?? '',
  }

  const finished = () => {
    const { description, projectId } = log
    setDraft({ projectId })
    setRemoved(null)
    return { description: description.trim(), projectId }
  }
  const control = useTimeControl({
    onLog: (minutes) => {
      if (day) onEntryAdd({ ...finished(), day: day.key, minutes })
    },
    onStart:
      onTimerStart && isToday ? () => onTimerStart(finished()) : undefined,
    onStop: (minutes) => onTimerStop?.({ ...finished(), day: today, minutes }),
    startedAt: timer?.startedAt ?? null,
  })

  return (
    <Widget
      action={
        <WeekNav
          days={days}
          labels={labels}
          locale={locale}
          onWeekChange={onWeekChange}
        />
      }
      data-widget="timesheet-day"
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<TimesheetWidget1Skeleton />}
      title={title}
      {...props}
    >
      {submitted && !timer ? null : (
        <form
          className="grid gap-1.5"
          onSubmit={(event) => {
            event.preventDefault()
            control.submit()
          }}
        >
          <InputGroup>
            <InputGroupInput
              aria-label={labels.description}
              autoComplete="off"
              onChange={(event) =>
                setDraft({ ...draft, description: event.target.value })
              }
              placeholder={labels.description}
              value={log.description}
            />
            <InputGroupAddon
              align="block-end"
              className="flex-wrap justify-end"
            >
              <Select
                items={projects.map(({ id, label }) => ({ label, value: id }))}
                onValueChange={(projectId) => {
                  if (projectId) setDraft({ ...draft, projectId })
                }}
                value={log.projectId}
              >
                <SelectTrigger
                  aria-label={labels.project}
                  className="w-auto min-w-28 flex-1 border-transparent bg-transparent shadow-none before:hidden dark:bg-transparent"
                  size="sm"
                >
                  <ProjectDot color={byId.get(log.projectId)?.color} />
                  <SelectValue />
                </SelectTrigger>
                <SelectPopup>
                  {projects.map((project) => (
                    <SelectItem key={project.id} value={project.id}>
                      {project.label}
                    </SelectItem>
                  ))}
                </SelectPopup>
              </Select>
              <TimeControl
                className="w-18"
                control={control}
                errorId={errorId}
                labels={labels}
              />
            </InputGroupAddon>
          </InputGroup>
          <TimeControlError control={control} id={errorId} labels={labels} />
        </form>
      )}
      <ToggleGroup
        aria-label={labels.days}
        className="grid w-full grid-cols-7 gap-1"
        onValueChange={([key]) => {
          if (key) setPicked(key)
        }}
        value={day ? [day.key] : []}
      >
        {days.map(({ date, key }) => {
          const ofDay = entries.filter((entry) => entry.day === key)
          const minutes = sumMinutes(ofDay)
          const scale = Math.max(dayTarget, minutes, 1)
          return (
            <ToggleGroupItem
              aria-label={`${formatDate(date, 'dayFull', dateOptions)}: ${formatDuration(minutes)}`}
              className="h-auto min-w-0 flex-col gap-1.5 px-0.5 py-1.5 sm:h-auto sm:min-w-0"
              key={key}
              value={key}
            >
              <span className="flex h-14 w-full max-w-8 flex-col-reverse overflow-hidden rounded-md bg-muted">
                {projects.map(({ id }) => {
                  const ofProject = sumMinutes(
                    ofDay.filter((entry) => entry.projectId === id),
                  )
                  return ofProject ? (
                    <span
                      className="shrink-0"
                      data-slot="timesheet-day-segment"
                      key={id}
                      style={{
                        backgroundColor: byId.get(id)?.color,
                        height: `${(ofProject / scale) * 100}%`,
                      }}
                    />
                  ) : null
                })}
              </span>
              <span className="font-normal text-muted-foreground text-xs">
                {formatDate(date, 'weekday', dateOptions)}
              </span>
              <span className="text-xs tabular-nums">
                {minutes ? formatDuration(minutes) : '–'}
              </span>
            </ToggleGroupItem>
          )
        })}
      </ToggleGroup>
      <div className="grid grid-cols-1 gap-1">
        {day ? (
          <h3 className="font-medium text-sm">
            {formatDate(day.date, 'dayFull', dateOptions)}
          </h3>
        ) : null}
        {dayEntries.length ? (
          <ul>
            {dayEntries.map((entry) => {
              const project = byId.get(entry.projectId)
              const name = entry.description || labels.untitled
              return (
                <li
                  className="flex min-h-12 items-center gap-2.5"
                  data-slot="timesheet-entry"
                  key={entry.id}
                >
                  <ProjectDot color={project?.color} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm">{name}</p>
                    <p className="truncate text-muted-foreground text-xs">
                      {project?.label}
                    </p>
                  </div>
                  {submitted ? (
                    <span className="text-sm tabular-nums">
                      {formatDuration(entry.minutes)}
                    </span>
                  ) : (
                    <>
                      {onTimerStart && isToday && !timer ? (
                        <Button
                          aria-label={labels.resume.replace('{entry}', name)}
                          onClick={() => {
                            setDraft({})
                            setRemoved(null)
                            onTimerStart({
                              description: entry.description,
                              projectId: entry.projectId,
                            })
                          }}
                          size="icon-sm"
                          variant="ghost"
                        >
                          <PlayIcon aria-hidden="true" />
                        </Button>
                      ) : null}
                      <DurationInput
                        aria-label={labels.entryDuration.replace(
                          '{entry}',
                          name,
                        )}
                        className="-me-2.5 w-17"
                        minutes={entry.minutes}
                        onCommit={(minutes) => {
                          if (minutes) onEntryChange(entry.id, minutes)
                          else {
                            setRemoved(entry)
                            onEntryRemove(entry.id)
                          }
                        }}
                      />
                    </>
                  )}
                </li>
              )
            })}
          </ul>
        ) : (
          <p className={widgetTextClassName.label}>{labels.emptyDay}</p>
        )}
        {undoable && !submitted ? (
          <div
            className="flex items-center justify-between gap-2 text-muted-foreground text-sm"
            role="status"
          >
            {labels.removed}
            <Button
              onClick={() => {
                const { id: _, ...entry } = undoable
                setRemoved(null)
                onEntryAdd(entry)
              }}
              size="sm"
              variant="ghost"
            >
              {labels.undo}
            </Button>
          </div>
        ) : null}
      </div>
      <div className="flex min-h-8 flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t pt-4">
        <p className="text-sm tabular-nums" data-slot="timesheet-total">
          <span className="font-medium">{formatDuration(total)}</span>
          {weekTarget === undefined ? null : (
            <span className="text-muted-foreground">
              {' '}
              {labels.ofTarget.replace('{target}', formatDuration(weekTarget))}
            </span>
          )}
        </p>
        <WeekSubmit
          disabled={!total || timer !== null}
          labels={labels}
          onWeekReopen={onWeekReopen}
          onWeekSubmit={onWeekSubmit}
          submitted={submitted}
          variant="outline"
        />
      </div>
    </Widget>
  )
}
