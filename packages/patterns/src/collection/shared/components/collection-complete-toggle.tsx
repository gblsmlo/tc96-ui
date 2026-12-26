'use client'

import { Button } from '@tc96/primitives/button'
import { statusAppearance, statusColor } from '@tc96/primitives/lib/vocabulary'
import { type ReactElement, useContext } from 'react'
import { KanbanCardContext } from '../../../kanban-card/components/kanban-card'

export interface CollectionCompleteToggleProps {
  /** Whether the record is done. */
  done: boolean
  /** Accessible name of the button. */
  label: string
  /** Called with the new state when the user presses the button. */
  onDoneChange: (done: boolean) => void
}

/** The circle before a record's title that marks it done, or not done again. It draws nothing on a Kanban card, whose status changes by moving the card to another column. */
export function CollectionCompleteToggle({
  done,
  label,
  onDoneChange,
}: Readonly<CollectionCompleteToggleProps>): ReactElement | null {
  const onKanbanCard = useContext(KanbanCardContext)
  if (onKanbanCard) return null

  const status = done ? 'done' : 'todo'
  const { icon: Icon } = statusAppearance[status]
  return (
    <Button
      aria-label={label}
      aria-pressed={done}
      data-slot="collection-complete-toggle"
      onClick={() => onDoneChange(!done)}
      size="icon-sm"
      variant="ghost"
    >
      <Icon
        aria-hidden
        style={{ color: statusColor(status) }}
        weight={done ? 'fill' : 'regular'}
      />
    </Button>
  )
}
