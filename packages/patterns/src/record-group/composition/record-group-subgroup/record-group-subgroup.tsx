'use client'

import { CaretDownIcon } from '@phosphor-icons/react'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import type { RecordGroupSubgroupProps } from '../../core'
import {
  recordGroupRowGapClassName,
  recordGroupRowHeightClassName,
  recordGroupRowPaddingClassName,
  recordGroupSubgroupPanelClassName,
} from '../../lib/variants'

const titleRowClassName = cn(
  'flex w-full min-w-0 items-center gap-1 py-1 text-start',
  recordGroupRowHeightClassName,
  recordGroupRowPaddingClassName,
)

/** A named part of a `RecordGroup`, collapsible unless `collapsible` is `false`. It starts closed and is not a landmark, so many subgroups do not flood the page. */
export function RecordGroupSubgroup({
  children,
  className,
  collapsible = true,
  count,
  defaultOpen = false,
  meta,
  onOpenChange,
  open,
  title,
}: Readonly<RecordGroupSubgroupProps>): ReactElement {
  const heading = (
    <>
      <span className="min-w-0 break-words">{title}</span>
      {count !== undefined ? (
        <span
          className="shrink-0 text-muted-foreground tabular-nums"
          data-slot="record-group-subgroup-count"
        >
          {count}
        </span>
      ) : null}
    </>
  )
  const metaContent = meta ? (
    <span
      className="flex items-center gap-2 text-muted-foreground"
      data-slot="record-group-subgroup-meta"
    >
      {meta}
    </span>
  ) : null
  const content = (
    <div
      className={cn('flex flex-col', recordGroupRowGapClassName)}
      data-slot="record-group-subgroup-content"
    >
      {children}
    </div>
  )

  if (!collapsible)
    return (
      <div
        className={cn('flex flex-col', className)}
        data-slot="record-group-subgroup"
      >
        <h3 className={cn('font-normal text-sm', titleRowClassName)}>
          {heading}
          {metaContent ? (
            <span className="ms-auto flex shrink-0 ps-2">{metaContent}</span>
          ) : null}
        </h3>
        {content}
      </div>
    )

  return (
    <Collapsible
      className={cn('flex flex-col', className)}
      data-slot="record-group-subgroup"
      defaultOpen={defaultOpen}
      onOpenChange={(next) => onOpenChange?.(next)}
      open={open}
    >
      <h3 className="min-w-0 font-normal text-sm">
        <CollapsibleTrigger
          className={cn(
            'group/trigger rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring',
            titleRowClassName,
          )}
        >
          {heading}
          <span className="ms-auto flex shrink-0 items-center gap-2 ps-2">
            {metaContent}
            <CaretDownIcon
              aria-hidden="true"
              className="size-4 shrink-0 -rotate-90 transition-transform group-data-panel-open/trigger:rotate-0"
            />
          </span>
        </CollapsibleTrigger>
      </h3>
      <CollapsiblePanel className={recordGroupSubgroupPanelClassName}>
        {content}
      </CollapsiblePanel>
    </Collapsible>
  )
}
