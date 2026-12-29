'use client'

import { PlusIcon } from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetTextClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import { Button } from '@tc96/primitives/button'
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@tc96/primitives/table'
import type { KeyboardEvent, ReactElement } from 'react'
import { formatDuration } from '../shared/duration'
import { DurationInput } from '../shared/duration-input'
import { ProjectDot } from '../shared/project-dot'
import { daysOfWeek, projectsById } from '../shared/week'
import { WeekNav } from '../shared/week-nav'
import { defaultTimesheetWidget2Labels } from './labels'
import { TimesheetWidget2Skeleton } from './timesheet-widget-2-skeleton'
import type { TimesheetWidget2Props } from './types'

const rowSteps: Partial<Record<string, number>> = {
  ArrowDown: 1,
  ArrowUp: -1,
  Enter: 1,
}

/** Enter and the vertical arrows go to the same day of another row. */
function moveBetweenRows(
  event: KeyboardEvent<HTMLInputElement>,
  row: number,
  column: number,
) {
  const step = rowSteps[event.key]
  if (!step) return
  event.preventDefault()
  event.currentTarget
    .closest('table')
    ?.querySelector<HTMLInputElement>(`[data-cell="${row + step}-${column}"]`)
    ?.focus()
}

const written = (minutes: number) => (minutes ? formatDuration(minutes) : '–')

/** Card with the whole week as a grid, one row per activity and one column per day, to fill or review the hours at once and send them. */
export function TimesheetWidget2({
  activities,
  activityOptions = [],
  error,
  labels: labelsProp,
  locale,
  onActivityAdd,
  onFill,
  onMinutesChange,
  onWeekReopen,
  onRetry,
  onWeekSubmit,
  onWeekChange,
  pending,
  projects,
  submitted = false,
  title,
  weekStart,
  ...props
}: Readonly<TimesheetWidget2Props>): ReactElement {
  const labels = { ...defaultTimesheetWidget2Labels, ...labelsProp }
  const dateOptions = locale ? { locale } : {}
  const days = daysOfWeek(weekStart)
  const byId = projectsById(projects)
  const ofDay = (key: string) =>
    activities.reduce((sum, { minutes }) => sum + (minutes[key] ?? 0), 0)
  const total = days.reduce((sum, { key }) => sum + ofDay(key), 0)
  const unavailable = Boolean(pending || error)
  const canAdd = Boolean(onActivityAdd && activityOptions.length)
  const hasMenu = canAdd || Boolean(onFill)

  return (
    <Widget
      action={
        submitted ? (
          <div className="flex items-center justify-between gap-2">
            <StatusBadge status="success">{labels.submitted}</StatusBadge>
            {onWeekReopen ? (
              <Button onClick={onWeekReopen} variant="ghost">
                {labels.reopen}
              </Button>
            ) : null}
          </div>
        ) : hasMenu || onWeekSubmit ? (
          <>
            {hasMenu ? (
              <Menu>
                <MenuTrigger
                  disabled={unavailable}
                  render={<Button variant="outline" />}
                >
                  <PlusIcon aria-hidden="true" />
                  {labels.addActivity}
                </MenuTrigger>
                <MenuPopup align="end">
                  {canAdd
                    ? activityOptions.map(({ id, label }) => (
                        <MenuItem key={id} onClick={() => onActivityAdd?.(id)}>
                          {label}
                        </MenuItem>
                      ))
                    : null}
                  {canAdd && onFill ? <MenuSeparator /> : null}
                  {onFill ? (
                    <MenuItem onClick={onFill}>{labels.fill}</MenuItem>
                  ) : null}
                </MenuPopup>
              </Menu>
            ) : null}
            {onWeekSubmit ? (
              <Button disabled={!total || unavailable} onClick={onWeekSubmit}>
                {labels.submit}
              </Button>
            ) : null}
          </>
        ) : undefined
      }
      center={
        <WeekNav
          days={days}
          labels={labels}
          locale={locale}
          onWeekChange={onWeekChange}
        />
      }
      data-widget="timesheet-week"
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<TimesheetWidget2Skeleton />}
      title={title}
      {...props}
    >
      {activities.length ? (
        <Table className="min-w-168 table-fixed" tone="muted" variant="card">
          <TableCaption className="sr-only">{title}</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[28%]" scope="col">
                {labels.activity}
              </TableHead>
              {days.map(({ date, key }) => (
                <TableHead className="text-end" key={key} scope="col">
                  {formatDate(date, 'weekday', dateOptions)} {date.day}
                </TableHead>
              ))}
              <TableHead className="text-end" scope="col">
                {labels.total}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activities.map((activity, row) => {
              const project = byId.get(activity.projectId)
              return (
                <TableRow key={activity.id}>
                  <TableCell role="rowheader">
                    <div className="flex gap-2.5 text-sm">
                      <span className="flex h-lh items-center">
                        <ProjectDot color={project?.color} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-medium">{activity.label}</p>
                        <p className="truncate text-muted-foreground text-xs">
                          {project?.label}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  {days.map(({ date, key }, column) => {
                    const minutes = activity.minutes[key] ?? 0
                    return submitted ? (
                      <TableCell className="text-end tabular-nums" key={key}>
                        {written(minutes)}
                      </TableCell>
                    ) : (
                      <TableCell key={key}>
                        <div className="-mx-2.5">
                          <DurationInput
                            aria-label={labels.cell
                              .replace('{activity}', activity.label)
                              .replace(
                                '{day}',
                                formatDate(date, 'dayFull', dateOptions),
                              )}
                            data-cell={`${row}-${column}`}
                            minutes={minutes}
                            onCommit={(next) =>
                              onMinutesChange({
                                activityId: activity.id,
                                day: key,
                                minutes: next,
                              })
                            }
                            onKeyDown={(event) =>
                              moveBetweenRows(event, row, column)
                            }
                          />
                        </div>
                      </TableCell>
                    )
                  })}
                  <TableCell className="text-end tabular-nums">
                    <span className="font-medium">
                      {written(
                        days.reduce(
                          (sum, { key }) => sum + (activity.minutes[key] ?? 0),
                          0,
                        ),
                      )}
                    </span>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableHead scope="row">
                <span className="text-foreground">{labels.dayTotal}</span>
              </TableHead>
              {days.map(({ key }) => (
                <TableCell className="text-end tabular-nums" key={key}>
                  {written(ofDay(key))}
                </TableCell>
              ))}
              <TableCell className="text-end tabular-nums">
                {written(total)}
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      ) : (
        <p className={widgetTextClassName.label}>{labels.emptyWeek}</p>
      )}
    </Widget>
  )
}
