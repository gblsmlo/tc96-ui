'use client'

import { PlayIcon } from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import {
  Editable,
  EditableField,
} from '@tc96/patterns/editable/composition/editable/editable'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetTextClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import { Button } from '@tc96/primitives/button'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { Text } from '@tc96/primitives/text'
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
import { WeekNav } from '../shared/week-nav'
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
  locale,
  onEntryAdd,
  onEntryChange,
  onEntryRemove,
  onRetry,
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
  ...props
}: Readonly<TimesheetWidget1Props>): ReactElement {
  const labels = { ...defaultTimesheetWidget1Labels, ...labelsProp }
  const dateOptions = locale ? { locale } : {}
  const errorId = useId()
  const timerKey = timer?.startedAt.getTime() ?? null
  const [edited, setEdited] = useState<{
    log: Partial<TimesheetWidget1Log>
    timerKey: number | null
  }>({ log: {}, timerKey: null })
  const draft = edited.timerKey === timerKey ? edited.log : {}
  const setDraft = (log: Partial<TimesheetWidget1Log>) =>
    setEdited({ log, timerKey })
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
  const log: TimesheetWidget1Log = {
    description: draft.description ?? timer?.description ?? '',
    projectId: draft.projectId ?? timer?.projectId ?? projects[0]?.id ?? '',
  }

  const finished = () => {
    const { description, projectId } = log
    setEdited({ log: { projectId }, timerKey: null })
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
          className="grid gap-2"
          onSubmit={(event) => {
            event.preventDefault()
            control.submit()
          }}
        >
          <Text render={<div />} size="lg" weight="semibold">
            <Editable
              onEnterKeyDown={({ isComposing }) => {
                if (!isComposing) control.submit()
              }}
              onValueChange={(description) =>
                setDraft({ ...draft, description })
              }
              placeholder={labels.description}
              value={log.description}
            >
              <EditableField
                aria-label={labels.description}
                autoComplete="off"
                className="h-8.5 truncate sm:h-7.5"
              />
            </Editable>
          </Text>
          <div className="flex flex-wrap gap-2">
            <div className="grow-999 basis-40">
              <Select
                items={projects.map(({ id, label }) => ({ label, value: id }))}
                onValueChange={(projectId) => {
                  if (projectId) setDraft({ ...draft, projectId })
                }}
                value={log.projectId}
              >
                <SelectTrigger aria-label={labels.project}>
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
            </div>
            <div className="flex grow items-center justify-between gap-2">
              <TimeControl
                className="w-18 grow"
                control={control}
                errorId={errorId}
                labels={labels}
              />
            </div>
          </div>
          <TimeControlError control={control} id={errorId} labels={labels} />
        </form>
      )}
      <ToggleGroup
        aria-label={labels.days}
        className="grid w-full grid-cols-7 gap-1"
        onValueChange={([key]) => {
          if (key) setPicked(key)
        }}
        size="auto"
        value={day ? [day.key] : []}
      >
        {days.map(({ date, key }) => {
          const ofDay = entries.filter((entry) => entry.day === key)
          const minutes = sumMinutes(ofDay)
          const scale = Math.max(dayTarget, minutes, 1)
          return (
            <ToggleGroupItem
              aria-label={`${formatDate(date, 'dayFull', dateOptions)}: ${formatDuration(minutes)}`}
              key={key}
              value={key}
            >
              <span className="flex w-full flex-col items-center gap-1.5">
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
                  <div className="flex min-w-0 flex-1 gap-2.5 text-sm">
                    <span className="flex h-lh items-center">
                      <ProjectDot color={project?.color} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate">{name}</p>
                      <p className="truncate text-muted-foreground text-xs">
                        {project?.label}
                      </p>
                    </div>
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
    </Widget>
  )
}
