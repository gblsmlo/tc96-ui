import { StarIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'

export interface CollectionFavoriteMarkProps {
  /** Whether the record is a favorite of the user; without it the mark draws nothing. */
  favorite: boolean
  /** Accessible name of the star. */
  label: string
}

/** The filled star after the title of a favorite. It is not a control: the actions of the collection add and remove a favorite. */
export function CollectionFavoriteMark({
  favorite,
  label,
}: Readonly<CollectionFavoriteMarkProps>): ReactElement | null {
  if (!favorite) return null
  return (
    <span
      aria-label={label}
      className="inline-flex shrink-0 text-warning-foreground"
      data-slot="collection-favorite-mark"
      role="img"
    >
      <StarIcon aria-hidden className="size-3.5" weight="fill" />
    </span>
  )
}
