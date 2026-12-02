import { PushPinIcon } from '@phosphor-icons/react'
import { formatDate, parseIsoDate } from '@tc96/ui/helpers/date'
import { IconFrame, type IconFrameSize } from '@tc96/ui/icon-frame'
import { DataOwner } from '../../shared/properties/data-properties'
import { documents4TypeIcons } from './documents-4-options'
import type {
  Documents4Labels,
  Documents4Person,
  Documents4Record,
  Documents4TypeColors,
} from './types'

export interface Documents4FieldContext {
  labels: Documents4Labels
  locale: string
  onDelete?: (recordId: string) => void
  onDownload?: (recordId: string) => void
  onOpen?: (recordId: string) => void
  onPinnedChange?: (recordId: string, pinned: boolean) => void
  onSelectedChange?: (recordId: string, selected: boolean) => void
  people: readonly Documents4Person[]
  pinnedOrder: ReadonlyMap<string, number>
  selectedIds: ReadonlySet<string>
  timeZone: string
  typeColors?: Documents4TypeColors
}

interface FieldProps {
  context: Documents4FieldContext
  item: Documents4Record
}

export function formatDocuments4Updated(
  value: string,
  locale: string,
  timeZone: string,
): string {
  const date = parseIsoDate(value)
  if (!date) return value
  return formatDate(date, 'date', { locale, timeZone })
}

/** Renders the type icon of a `Documents4` record. Takes prepared values and never fetches. */
export function Documents4TypeIcon({
  context,
  item,
  size = 'xs',
}: FieldProps & {
  /** Size of the element. */
  size?: IconFrameSize
}) {
  const TypeIcon = documents4TypeIcons[item.type]
  return (
    <IconFrame
      color={context.typeColors?.[item.type]}
      data-type={item.type}
      shape="rounded"
      size={size}
    >
      <TypeIcon aria-hidden="true" />
    </IconFrame>
  )
}

/** Renders the pinned mark of a `Documents4` record. Takes prepared values and never fetches. */
export function Documents4PinnedMark({ context, item }: FieldProps) {
  if (!item.pinned) return null
  return (
    <span
      aria-label={context.labels.pinnedMark}
      className="inline-flex shrink-0 text-muted-foreground"
      data-slot="documents-4-pinned-mark"
      role="img"
    >
      <PushPinIcon aria-hidden="true" className="size-3.5" />
    </span>
  )
}

/** Renders the owner value of a `Documents4` record as a property display. Takes prepared values; it never fetches or edits them. */
export function Documents4OwnerField({
  avatarOnly,
  context,
  item,
}: FieldProps & {
  /** Shows only the avatar, without the name. */
  avatarOnly?: boolean
}) {
  const { labels, people } = context
  return (
    <DataOwner
      ariaLabel={labels.columns.owner}
      avatarOnly={avatarOnly}
      owners={people}
      placeholder={labels.noOwner}
      value={item.ownerId}
    />
  )
}

/** Renders the updated value of a `Documents4` record as a property display. Takes prepared values; it never fetches or edits them. */
export function Documents4UpdatedField({ context, item }: FieldProps) {
  const { locale, timeZone } = context
  return (
    <time
      className="whitespace-nowrap text-muted-foreground text-sm tabular-nums"
      dateTime={item.updatedAt}
    >
      {formatDocuments4Updated(item.updatedAt, locale, timeZone)}
    </time>
  )
}

/** Renders the size value of a `Documents4` record as a property display. Takes prepared values; it never fetches or edits them. */
export function Documents4SizeField({ context, item }: FieldProps) {
  return (
    <span
      className={
        item.size
          ? 'whitespace-nowrap tabular-nums'
          : 'whitespace-nowrap text-muted-foreground'
      }
    >
      {item.size ?? context.labels.noSize}
    </span>
  )
}

/** Renders the type value of a `Documents4` record as a property display. Takes prepared values; it never fetches or edits them. */
export function Documents4TypeField({ context, item }: FieldProps) {
  const TypeIcon = documents4TypeIcons[item.type]
  return (
    <span className="flex items-center gap-1.5 whitespace-nowrap">
      <TypeIcon aria-hidden="true" className="size-4 text-muted-foreground" />
      {context.labels.types[item.type]}
    </span>
  )
}
