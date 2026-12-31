'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { Badge } from '@tc96/primitives/badge'
import { Checkbox } from '@tc96/primitives/checkbox'
import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@tc96/primitives/meter'
import { cn } from '@tc96/utils'
import { type ReactElement, useId } from 'react'
import { ExpandableList } from '../../shared/expandable-list'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { PeopleAvatars } from '../../shared/people-avatars'
import { ProductivityWidget2Skeleton } from './productivity-widget-2-skeleton'
import { defaultProductivityWidget2Labels } from './labels'
import type { ProductivityWidget2Props } from './types'

/** Card with a project summary, subtasks, progress and people. */
export function ProductivityWidget2({
  action,
  className,
  description,
  endLabel,
  error,
  expand,
  footer,
  labels: labelsProp,
  locale: localeProp,
  meta,
  onRetry,
  onSubtaskToggle,
  pending,
  people,
  progress,
  startLabel,
  subtasks,
  tags,
  title,
  ...props
}: Readonly<ProductivityWidget2Props>): ReactElement {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultProductivityWidget2Labels, ...labelsProp }
  const titleId = useId()
  const done = subtasks?.filter((subtask) => subtask.done).length ?? 0
  const total = subtasks?.length ?? 0
  const ratio = progress ?? (total ? done / total : 0)
  const value = Math.round(Math.min(1, Math.max(0, ratio)) * 100)

  return (
    <Widget
      action={action}
      description={description}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<ProductivityWidget2Skeleton />}
      title={title}
      className={className}
      data-widget="project-card"
      {...props}
    >
      {subtasks?.length ? (
        <ExpandableList items={subtasks} {...expand}>
          {(shown) => (
            <ul
              aria-label={labels.subtasks}
              className="grid gap-2.5"
              data-slot="project-card-subtasks"
            >
              {shown.map((subtask) => {
                const subtaskId = `${titleId}-${subtask.id}`
                return (
                  <li className="flex items-center gap-2.5" key={subtask.id}>
                    <Checkbox
                      checked={subtask.done}
                      id={subtaskId}
                      {...(onSubtaskToggle
                        ? {
                            onCheckedChange: (checked: boolean) =>
                              onSubtaskToggle(subtask.id, checked),
                          }
                        : { readOnly: true })}
                    />
                    <label
                      className={cn(
                        'text-sm',
                        subtask.done && 'text-muted-foreground line-through',
                      )}
                      htmlFor={subtaskId}
                    >
                      {subtask.label}
                    </label>
                  </li>
                )
              })}
            </ul>
          )}
        </ExpandableList>
      ) : null}
      <div className="grid gap-2">
        <Meter data-slot="project-card-progress" locale={locale} value={value}>
          <div className="flex items-center justify-between gap-3">
            <MeterLabel className="font-normal text-muted-foreground">
              {labels.progress}
            </MeterLabel>
            <MeterValue className="font-medium" />
          </div>
          <MeterTrack>
            <MeterIndicator />
          </MeterTrack>
        </Meter>
        {startLabel || endLabel ? (
          <div className="flex justify-between gap-3 text-muted-foreground text-xs">
            <span>{startLabel}</span>
            <span>{endLabel}</span>
          </div>
        ) : null}
      </div>
      {people?.length || meta || tags?.length ? (
        <div className="flex items-center justify-between gap-3">
          {people?.length ? (
            <PeopleAvatars
              people={people}
              {...(labels.people ? { 'aria-label': labels.people } : {})}
            />
          ) : null}
          <div className="ms-auto flex min-w-0 items-center gap-3">
            {meta ? (
              <div
                className="flex items-center gap-3 text-muted-foreground text-sm tabular-nums"
                data-slot="project-card-meta"
              >
                {meta}
              </div>
            ) : null}
            {tags?.length ? (
              <ul
                className="flex flex-wrap justify-end gap-1.5"
                data-slot="project-card-tags"
              >
                {tags.map((tag) => (
                  <li key={tag.id}>
                    <Badge variant="secondary">{tag.label}</Badge>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      ) : null}
      {footer}
    </Widget>
  )
}
