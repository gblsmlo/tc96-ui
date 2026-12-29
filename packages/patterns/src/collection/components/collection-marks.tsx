import { PushPinIcon, PushPinSlashIcon, StarIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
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

/** The marks after the title of a record: the favorite, then the pin. A kanban card shows no favorite and a calendar entry shows no mark. `null` without one. */
export function collectionMarksOf(
  { favorite, pin }: CollectionRecordInput,
  record: object,
  layout: keyof CollectionLayoutsInput,
  texts: CollectionMarkTexts,
): ReactNode {
  if (layout === 'calendar') return null
  const favorited = layout !== 'kanban' && hasMark(favorite, record)
  const pinned = hasMark(pin, record)
  if (!favorited && !pinned) return null
  return (
    <span className="inline-flex shrink-0 items-center gap-1">
      <CollectionFavoriteMark favorite={favorited} label={texts.favorited} />
      <CollectionPinMark label={texts.pinned} pinned={pinned} />
    </span>
  )
}
