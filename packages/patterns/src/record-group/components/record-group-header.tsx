'use client'

import { CaretDownIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { CollapsibleTrigger } from '@tc96/primitives/collapsible'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import type {
  RecordGroupActionsAlign,
  RecordGroupProps,
  RecordGroupVariant,
} from '../core'
import { isShown } from '../lib/is-shown'
import {
  recordGroupActionsOnHoverClassName,
  recordGroupHeaderClassName,
  recordGroupTitleVariants,
  recordGroupTriggerVariants,
} from '../lib/variants'

export interface RecordGroupHeaderProps
  extends
    Omit<ComponentProps<'div'>, 'children' | 'title'>,
    Pick<
      RecordGroupProps,
      'actions' | 'actionsOnHover' | 'chevron' | 'count' | 'title'
    > {
  actionsAlign?: RecordGroupActionsAlign
  collapsible: boolean
  /** Renders content after the title and its count, outside the heading, so it is not part of the name of the group. */
  meta?: ReactNode
  titleId?: string
  variant: RecordGroupVariant
  /** Gives `actions` a line of their own when they do not fit beside the title. */
  wrap?: boolean
}

export function RecordGroupHeader({
  actions,
  actionsAlign = 'between',
  actionsOnHover,
  chevron = 'end',
  className,
  collapsible,
  count,
  meta,
  title,
  titleId,
  variant,
  wrap = false,
  ...props
}: Readonly<RecordGroupHeaderProps>): ReactElement | null {
  const hasTitle = isShown(title)
  const hasActions = isShown(actions)
  if (!hasTitle && !hasActions) return null

  const name = (
    <span className="flex min-w-0 items-center gap-2">
      <Text
        align="start"
        className="min-w-0 break-words text-[0.9375rem]/5 tracking-[-0.005em]"
        foreground="inherit"
        size="sm"
        weight="semibold"
      >
        {title}
      </Text>
      {isShown(count) ? (
        <Badge
          className="tabular-nums"
          data-slot="record-group-count"
          variant="secondary"
        >
          {count}
        </Badge>
      ) : null}
    </span>
  )

  const caret = (
    <CaretDownIcon
      aria-hidden="true"
      className="size-4 shrink-0 -rotate-90 transition-transform group-data-panel-open/trigger:rotate-0"
    />
  )

  const heading = hasTitle ? (
    <h2
      className={
        collapsible ? 'min-w-0' : recordGroupTitleVariants({ variant })
      }
      id={titleId}
    >
      {collapsible ? (
        <CollapsibleTrigger className={recordGroupTriggerVariants({ variant })}>
          {chevron === 'start' ? caret : null}
          {name}
          {chevron === 'end' ? caret : null}
        </CollapsibleTrigger>
      ) : (
        name
      )}
    </h2>
  ) : null

  return (
    <div
      className={cn(
        recordGroupHeaderClassName(variant, actionsAlign),
        wrap && 'flex-wrap gap-y-1',
        className,
      )}
      data-actions-align={actionsAlign}
      data-slot="record-group-header"
      {...props}
    >
      {isShown(meta) ? (
        <div className="flex min-w-0 items-center gap-2">
          {heading}
          {meta}
        </div>
      ) : (
        heading
      )}
      {hasActions ? (
        <div
          className={cn(
            'flex shrink-0 items-center gap-1',
            wrap && 'ms-auto',
            actionsOnHover && recordGroupActionsOnHoverClassName,
          )}
          data-slot="record-group-actions"
        >
          {actions}
        </div>
      ) : null}
    </div>
  )
}
