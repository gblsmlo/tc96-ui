import { PushPinIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'

export interface CollectionPinMarkProps {
  /** Whether the record is pinned; without it the mark draws nothing. */
  pinned: boolean
  /** Accessible name of the pin. */
  label: string
}

/** The pin after the title of a pinned record. It is not a control: the actions of the collection pin and unpin. */
export function CollectionPinMark({
  label,
  pinned,
}: Readonly<CollectionPinMarkProps>): ReactElement | null {
  if (!pinned) return null
  return (
    <span
      aria-label={label}
      className="inline-flex shrink-0 text-muted-foreground"
      data-slot="collection-pin-mark"
      role="img"
    >
      <PushPinIcon aria-hidden className="size-3.5" weight="fill" />
    </span>
  )
}
