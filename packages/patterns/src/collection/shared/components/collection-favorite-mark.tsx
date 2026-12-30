import { StarIcon } from '@phosphor-icons/react'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'

export interface CollectionFavoriteMarkProps {
  /** Whether the record is a favorite of the user. */
  favorite: boolean
  /** Accessible name of the star, the same in both states: `aria-pressed` says which one it is. */
  label: string
  /** Called with the new state when the user presses the star. Without it the star is not a control, and a record that is not a favorite draws nothing. */
  onFavoriteChange?: ((favorite: boolean) => void) | undefined
}

const starClassName =
  'col-start-1 row-start-1 size-3.5 transition-[opacity,scale] duration-normal ease-spring'

/** The star after the title of a record: filled and always visible on a favorite, outlined on the others while the row or the card is hovered or holds the keyboard focus. A touch screen always shows it. */
export function CollectionFavoriteMark({
  favorite,
  label,
  onFavoriteChange,
}: Readonly<CollectionFavoriteMarkProps>): ReactElement | null {
  if (onFavoriteChange === undefined) {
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

  return (
    <span
      className={cn(
        'inline-flex shrink-0 transition-[opacity,scale] duration-fast ease-out',
        !favorite &&
          'scale-75 opacity-0 in-[:is([data-slot=table-row],[data-slot=data-grid-row],[data-slot=data-list-row],[data-slot=gallery-view]>*):is(:hover,:has(:focus-visible))]:scale-100 in-[:is([data-slot=table-row],[data-slot=data-grid-row],[data-slot=data-list-row],[data-slot=gallery-view]>*):is(:hover,:has(:focus-visible))]:opacity-100 pointer-coarse:scale-100 pointer-coarse:opacity-100',
      )}
      data-slot="collection-favorite-mark"
    >
      <button
        aria-label={label}
        aria-pressed={favorite}
        className="relative grid cursor-pointer place-items-center rounded-sm opacity-80 outline-none transition-[opacity,scale] duration-fast ease-out after:absolute after:-inset-1.5 hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring active:scale-85 aria-pressed:opacity-100"
        onClick={() => onFavoriteChange(!favorite)}
        type="button"
      >
        <StarIcon
          aria-hidden
          className={cn(
            starClassName,
            'text-muted-foreground',
            favorite && 'scale-50 opacity-0',
          )}
        />
        <StarIcon
          aria-hidden
          className={cn(
            starClassName,
            'text-warning-foreground',
            !favorite && 'scale-50 opacity-0',
          )}
          weight="fill"
        />
      </button>
    </span>
  )
}
