import { PushPinIcon, PushPinSlashIcon, StarIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { isAllowedBy } from '../lib/is-allowed-by'
import { hasMark } from '../lib/record-marks'
import { CollectionFavoriteMark } from '../shared/components/collection-favorite-mark'
import { CollectionPinMark } from '../shared/components/collection-pin-mark'
import type {
  CollectionLayoutsInput,
  CollectionMarkTexts,
  CollectionRecordInput,
} from '../types/definition'
import type { CollectionIcon } from '../types/parts'

/** The icons of the mark actions and of the favorite filter; the `icons` of the parts replace them by the same keys. */
export const collectionMarkIcons: Readonly<Record<string, CollectionIcon>> = {
  favorite: StarIcon,
  pin: PushPinIcon,
  unfavorite: StarIcon,
  unpin: PushPinSlashIcon,
}

/** The marks after the title of a record: the favorite, then the pin. The star is a button with `onFavoriteChange`, on the records the `when` of the favorite accepts. A kanban card shows no favorite and a calendar entry shows no mark. `null` without one. */
export function collectionMarksOf(
  { favorite, pin }: CollectionRecordInput,
  record: object,
  layout: keyof CollectionLayoutsInput,
  texts: CollectionMarkTexts,
  onFavoriteChange?: (favorite: boolean) => void,
): ReactNode {
  if (layout === 'calendar') return null
  const starred = layout === 'kanban' ? undefined : favorite
  const favorited = hasMark(starred, record)
  const pinned = hasMark(pin, record)
  const changeable =
    onFavoriteChange !== undefined &&
    starred !== undefined &&
    isAllowedBy(starred.when, record)
  if (!favorited && !pinned && !changeable) return null
  return (
    <span className="inline-flex shrink-0 items-center gap-1">
      <CollectionFavoriteMark
        favorite={favorited}
        label={texts.favorited}
        onFavoriteChange={changeable ? onFavoriteChange : undefined}
      />
      <CollectionPinMark label={texts.pinned} pinned={pinned} />
    </span>
  )
}
