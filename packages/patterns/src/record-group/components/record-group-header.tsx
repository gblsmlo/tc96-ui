'use client'

import { CaretDownIcon } from '@phosphor-icons/react'
import { CollapsibleTrigger } from '@tc96/primitives/collapsible'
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
  'actions' | 'actionsOnHover' | 'count' | 'title'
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
    <>
      <span className="min-w-0 break-words text-start">{title}</span>
      {isShown(count) ? (
        <span
          className="shrink-0 font-normal text-muted-foreground tabular-nums"
          data-slot="record-group-count"
        >
          {count}
        </span>
      ) : null}
    </>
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
            collapsible
              ? 'min-w-0 font-medium text-sm'
              : cn('font-medium text-sm', recordGroupTitleVariants({ variant }))
          }
          id={titleId}
        >
          {collapsible ? (
            <CollapsibleTrigger
              className={recordGroupTriggerVariants({ variant })}
            >
              {name}
              <CaretDownIcon
                aria-hidden="true"
                className="size-4 shrink-0 -rotate-90 transition-transform group-data-panel-open/trigger:rotate-0"
              />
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
