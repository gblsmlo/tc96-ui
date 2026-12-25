'use client'

import { Badge } from '@tc96/primitives/badge'
import { Checkbox } from '@tc96/primitives/checkbox'
import { Gauge } from '@tc96/primitives/gauge'
import { formatAmount } from '@tc96/core/helpers/format'
import { cn } from '@tc96/utils'
import { type ReactElement, useId } from 'react'
import { AvatarStack } from '@tc96/patterns/widgets/shared/avatar-stack'
import { ExpandableList } from '@tc96/patterns/widgets/shared/expandable-list'
import { WidgetFrame } from '@tc96/patterns/widgets/shared/widget-frame'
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
  locale,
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
  const labels = { ...defaultProductivityWidget2Labels, ...labelsProp }
  const titleId = useId()
  const done = subtasks?.filter((subtask) => subtask.done).length ?? 0
  const total = subtasks?.length ?? 0
  const ratio = progress ?? (total ? done / total : 0)
  const value = Math.round(Math.min(1, Math.max(0, ratio)) * 100)

  return (
    <WidgetFrame
      action={action}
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
      {tags?.length || description ? (
        <div className="grid gap-3">
          {tags?.length ? (
            <ul
              className="flex flex-wrap gap-1.5"
              data-slot="project-card-tags"
            >
              {tags.map((tag) => (
                <li key={tag.id}>
                  <Badge variant="outline">{tag.label}</Badge>
                </li>
              ))}
            </ul>
          ) : null}
          {description ? (
            <p className="text-muted-foreground text-sm">{description}</p>
          ) : null}
        </div>
      ) : null}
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
        <div className="flex items-center justify-between gap-3">
          <span
            className="text-muted-foreground text-sm"
            id={`${titleId}-progress`}
          >
            {labels.progress}
          </span>
          <span className="font-medium text-foreground text-sm tabular-nums">
            {formatAmount(value / 100, {
              maximumFractionDigits: 0,
              style: 'percent',
              ...(locale ? { locale } : {}),
            })}
          </span>
        </div>
        <Gauge
          aria-labelledby={`${titleId}-progress`}
          data-slot="project-card-progress"
          value={value}
        />
        {startLabel || endLabel ? (
          <div className="flex justify-between gap-3 text-muted-foreground text-xs">
            <span>{startLabel}</span>
            <span>{endLabel}</span>
          </div>
        ) : null}
      </div>
      {people?.length || meta || footer ? (
        <div className="flex items-center justify-between gap-3">
          {people?.length ? (
            <AvatarStack
              people={people}
              {...(labels.people ? { 'aria-label': labels.people } : {})}
            />
          ) : (
            <span />
          )}
          {meta ? (
            <div
              className="flex items-center gap-3 text-muted-foreground text-sm tabular-nums"
              data-slot="project-card-meta"
            >
              {meta}
            </div>
          ) : null}
        </div>
      ) : null}
      {footer}
    </WidgetFrame>
  )
}
