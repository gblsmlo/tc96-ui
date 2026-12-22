'use client'

import { Badge } from '@tc96/primitives/badge'
import { CardPanel } from '@tc96/primitives/card'
import { Checkbox } from '@tc96/primitives/checkbox'
import { Gauge } from '@tc96/primitives/gauge'
import { formatAmount } from '@tc96/core/helpers/format'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import { AvatarStack, type AvatarStackPerson } from '../shared/avatar-stack'
import {
  ExpandableList,
  type WidgetExpandProps,
} from '../shared/expandable-list'
import { WidgetHeader } from '../shared/widget-header'
import { WidgetShell } from '../shared/widget-shell'

/** A subtask listed in `ProjectCardWidget`. */
export interface ProjectSubtask {
  /** Whether the subtask is checked. */
  done: boolean
  /** Stable key of the subtask. */
  id: string
  /** Subtask name. */
  label: string
}

/** A tag shown on a project card. */
export interface ProjectTag {
  /** Stable key of the tag. */
  id: string
  /** Tag text. */
  label: ReactNode
}

/** Props of `ProjectCardWidget`. */
export interface ProjectCardWidgetProps extends Omit<
  ComponentProps<'div'>,
  'children' | 'title'
> {
  /** Control shown at the end of the header, such as a link or a menu. */
  action?: ReactNode
  /** Text under the title. */
  description?: ReactNode
  /** Caption under the end of the progress meter, such as the due date. */
  endLabel?: ReactNode
  /** Collapse settings of the subtask list. */
  expand?: WidgetExpandProps
  /** Content at the bottom of the card. */
  footer?: ReactNode
  /** Locale used for the progress percentage. */
  locale?: string
  /** Information shown beside the people, such as a comment count. */
  meta?: ReactNode
  /**
   * Called with the subtask id and its new state when the user toggles it; the
   * subtasks are read-only when omitted.
   */
  onSubtaskToggle?: (id: string, done: boolean) => void
  /** People working on the project. */
  people?: readonly AvatarStackPerson[]
  /** Accessible name of the people list. */
  peopleLabel?: string
  /**
   * Progress as a ratio from 0 to 1. Defaults to the share of done subtasks.
   */
  progress?: number
  /** Caption of the progress meter. Defaults to `Progresso`. */
  progressLabel?: ReactNode
  /** Caption under the start of the progress meter, such as the start date. */
  startLabel?: ReactNode
  /** Subtasks in display order. */
  subtasks?: readonly ProjectSubtask[]
  /** Accessible name of the subtask list. Defaults to `Subtarefas`. */
  subtasksLabel?: string
  /** Tags shown on the card. */
  tags?: readonly ProjectTag[]
  /** Card heading; also names the card region. */
  title: ReactNode
}

/** Card with a project summary, subtasks, progress and people. */
export function ProjectCardWidget({
  action,
  className,
  description,
  endLabel,
  expand,
  footer,
  locale,
  meta,
  onSubtaskToggle,
  people,
  peopleLabel,
  progress,
  progressLabel = 'Progresso',
  startLabel,
  subtasks,
  subtasksLabel = 'Subtarefas',
  tags,
  title,
  ...props
}: Readonly<ProjectCardWidgetProps>): ReactElement {
  const titleId = useId()
  const done = subtasks?.filter((subtask) => subtask.done).length ?? 0
  const total = subtasks?.length ?? 0
  const ratio = progress ?? (total ? done / total : 0)
  const value = Math.round(Math.min(1, Math.max(0, ratio)) * 100)

  return (
    <WidgetShell
      density="medium"
      aria-labelledby={titleId}
      className={className}
      data-widget="project-card"
      {...props}
    >
      <WidgetHeader action={action} title={title} titleId={titleId} />
      <CardPanel className="grid gap-5">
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
                aria-label={subtasksLabel}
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
              {progressLabel}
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
                {...(peopleLabel ? { 'aria-label': peopleLabel } : {})}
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
      </CardPanel>
    </WidgetShell>
  )
}
