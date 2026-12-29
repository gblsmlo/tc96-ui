'use client'

import { StarIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import type { ReactElement } from 'react'

export interface CollectionFavoriteToggleProps {
  /** Whether the record is a favorite of the user. */
  favorite: boolean
  /** Accessible name of the button, the same in both states: `aria-pressed` says which one it is. */
  label: string
  /** Called with the new state when the user presses the button. */
  onFavoriteChange: (favorite: boolean) => void
}

/** The star before a record's title that adds it to the user's favorites, filled, or takes it out, outlined. On a Kanban card it goes inside a `KanbanCardControl`, so pressing it does not open the card. */
export function CollectionFavoriteToggle({
  favorite,
  label,
  onFavoriteChange,
}: Readonly<CollectionFavoriteToggleProps>): ReactElement {
  return (
    <Button
      aria-label={label}
      aria-pressed={favorite}
      data-slot="collection-favorite-toggle"
      onClick={() => onFavoriteChange(!favorite)}
      size="icon-sm"
      variant="ghost"
    >
      <StarIcon
        aria-hidden
        className={
          favorite ? 'text-warning-foreground' : 'text-muted-foreground'
        }
        weight={favorite ? 'fill' : 'regular'}
      />
    </Button>
  )
}
