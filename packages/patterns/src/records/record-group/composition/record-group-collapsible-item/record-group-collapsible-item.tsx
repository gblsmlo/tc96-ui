'use client'

import { CaretDownIcon } from '@phosphor-icons/react'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import type { RecordGroupCollapsibleItemProps } from '../../core'
import {
  recordGroupRowGapClassName,
  recordGroupSubgroupPanelClassName,
} from '../../lib/variants'
import { RecordGroupItem } from '../record-group-item/record-group-item'

/** A `RecordGroupItem` that folds its sub-items: a chevron takes the place of the icon and the title opens and closes them, aligned under it. It starts closed. */
export function RecordGroupCollapsibleItem({
  children,
  className,
  defaultOpen = false,
  meta,
  onOpenChange,
  open,
  title,
  trailing,
}: Readonly<RecordGroupCollapsibleItemProps>): ReactElement {
  return (
    <Collapsible
      className={cn('flex flex-col', className)}
      data-slot="record-group-collapsible-item"
      defaultOpen={defaultOpen}
      onOpenChange={(next) => onOpenChange?.(next)}
      open={open}
    >
      <RecordGroupItem
        leading={
          <CaretDownIcon
            aria-hidden="true"
            className="-rotate-90 transition-transform group-has-data-panel-open/record-group-item:rotate-0"
          />
        }
        meta={meta}
        render={<CollapsibleTrigger />}
        title={title}
        trailing={trailing}
      />
      <CollapsiblePanel className={recordGroupSubgroupPanelClassName}>
        <div className={cn('flex flex-col ps-6', recordGroupRowGapClassName)}>
          {children}
        </div>
      </CollapsiblePanel>
    </Collapsible>
  )
}
