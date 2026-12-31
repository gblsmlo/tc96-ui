'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { formatDate } from '@tc96/core/helpers/date'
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
import {
  Table,
  TableBody,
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
import { WeekNav, WeekSubmit } from '../shared/week-controls'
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
  locale: localeProp,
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
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultTimesheetWidget2Labels, ...labelsProp }
  const dateOptions = locale ? { locale } : {}
  const days = daysOfWeek(weekStart)
  const byId = projectsById(projects)
  const ofDay = (key: string) =>
    activities.reduce((sum, { minutes }) => sum + (minutes[key] ?? 0), 0)
  const total = days.reduce((sum, { key }) => sum + ofDay(key), 0)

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
        <Table className="min-w-180 table-fixed" variant="card">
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
                  <TableCell className="py-1.5 leading-normal" role="rowheader">
                    <div className="flex items-center gap-2.5">
                      <ProjectDot color={project?.color} />
                      <div className="min-w-0">
                        <p className="truncate">{activity.label}</p>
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
                      <TableCell className="px-0" key={key}>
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
                      </TableCell>
                    )
                  })}
                  <TableCell className="text-end font-medium tabular-nums">
                    {written(
                      days.reduce(
                        (sum, { key }) => sum + (activity.minutes[key] ?? 0),
                        0,
                      ),
                    )}
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableHead className="text-foreground" scope="row">
                {labels.dayTotal}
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
      <div className="flex flex-wrap items-center gap-2">
        {onActivityAdd && activityOptions.length && !submitted ? (
          <Select
            items={activityOptions.map(({ id, label }) => ({
              label,
              value: id,
            }))}
            onValueChange={(id) => {
              if (id) onActivityAdd(id)
            }}
            value={null}
          >
            <SelectTrigger aria-label={labels.addActivity} className="w-auto">
              <SelectValue placeholder={labels.addActivity} />
            </SelectTrigger>
            <SelectPopup>
              {activityOptions.map((option) => (
                <SelectItem key={option.id} value={option.id}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
        ) : null}
        {onFill && !submitted ? (
          <Button onClick={onFill} variant="ghost">
            {labels.fill}
          </Button>
        ) : null}
        <div className="ms-auto">
          <WeekSubmit
            disabled={!total}
            labels={labels}
            onWeekReopen={onWeekReopen}
            onWeekSubmit={onWeekSubmit}
            submitted={submitted}
            variant="default"
          />
        </div>
      </div>
    </Widget>
  )
}
