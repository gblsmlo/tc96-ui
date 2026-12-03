import { DataCollectionRowsSkeleton } from '../shared/collection/data-collection-load-state'
import type { CrmContactsVariant } from './types'

/** Loading placeholder of `CrmContacts`, shown while `pending`; renders the shape of its content with no data. */
export function CrmContactsSkeleton({
  label,
  variant,
}: Readonly<{
  /** Accessible name of the element. */
  label: string
  /** Which collection the block shows. */
  variant: CrmContactsVariant
}>) {
  return variant === 'people' ? (
    <DataCollectionRowsSkeleton
      cells={[
        ['name', 'title'],
        ['email', 'text'],
        ['phone', 'text'],
        ['document', 'text'],
        ['tags', 'badge'],
      ]}
      grid="grid-cols-[2.5fr_2.5fr_2fr_2fr_2fr]"
      label={label}
    />
  ) : (
    <DataCollectionRowsSkeleton
      cells={[
        ['name', 'title'],
        ['phone', 'text'],
        ['document', 'text'],
        ['sector', 'badge'],
        ['tags', 'badge'],
      ]}
      grid="grid-cols-[2.5fr_2fr_2fr_1.5fr_2fr]"
      label={label}
    />
  )
}
