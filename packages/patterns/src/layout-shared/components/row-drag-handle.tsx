'use client'

import { DotsSixVerticalIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { useOnDemand } from '../hooks/use-on-demand'
import { useRowReorder } from '../hooks/use-row-reorder'
import { rowDrag } from './row-drag-part'

export interface RowDragHandleProps {
  dragType: string
  label: string
  rowId: string
  rowSelector: string
  slot: string
}

function InertRowDragHandle({
  label,
  slot,
}: Pick<RowDragHandleProps, 'label' | 'slot'>) {
  return (
    <Button
      aria-label={label}
      className="touch-none"
      data-slot={slot}
      disabled
      size="icon-sm"
      type="button"
      variant="ghost"
    >
      <DotsSixVerticalIcon aria-hidden="true" />
    </Button>
  )
}

export function RowDragHandle(props: RowDragHandleProps) {
  const drag = useOnDemand(rowDrag)
  const reorder = useRowReorder()
  const index = reorder?.indexByRowId.get(props.rowId)
  if (drag === null || index === undefined)
    return <InertRowDragHandle label={props.label} slot={props.slot} />
  return <drag.SortableRowDragHandle index={index} {...props} />
}
