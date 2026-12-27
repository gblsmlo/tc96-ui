'use client'

import { CaretDownIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { CollapsibleTrigger } from '@tc96/primitives/collapsible'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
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

interface RecordGroupHeaderProps extends Pick<
  RecordGroupProps,
  'actions' | 'actionsOnHover' | 'chevron' | 'count' | 'title'
> {
  actionsAlign: RecordGroupActionsAlign
  collapsible: boolean
  titleId: string
  variant: RecordGroupVariant
}

export function RecordGroupHeader({
  actions,
  actionsAlign,
  actionsOnHover,
  chevron = 'end',
  collapsible,
  count,
  title,
  titleId,
  variant,
}: Readonly<RecordGroupHeaderProps>): ReactElement | null {
  const hasTitle = isShown(title)
  const hasActions = isShown(actions)
  if (!hasTitle && !hasActions) return null

  const name = (
    <span className="flex min-w-0 items-center gap-2">
      <Text
        align="start"
        className="min-w-0 break-words"
        foreground="inherit"
        size="sm"
        weight="medium"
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

  return (
    <div
      className={recordGroupHeaderClassName(variant, actionsAlign)}
      data-actions-align={actionsAlign}
      data-slot="record-group-header"
    >
      {hasTitle ? (
        <h2
          className={
            collapsible ? 'min-w-0' : recordGroupTitleVariants({ variant })
          }
          id={titleId}
        >
          {collapsible ? (
            <CollapsibleTrigger
              className={recordGroupTriggerVariants({ variant })}
            >
              {chevron === 'start' ? caret : null}
              {name}
              {chevron === 'end' ? caret : null}
            </CollapsibleTrigger>
          ) : (
            name
          )}
        </h2>
      ) : null}
      {hasActions ? (
        <div
          className={cn(
            'flex shrink-0 items-center gap-1',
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
