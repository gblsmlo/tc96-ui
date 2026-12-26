'use client'

import { CollectionSearchField } from '@tc96/patterns/collection/shared/components/collection-search-field'

export interface DataCollectionSearchProps {
  options: {
    /** The confirmed search text; without it nothing renders. */
    readonly search?: string
  }
  report: (action: { event: 'search'; payload: string; type: 'event' }) => void
  texts: { readonly search: string }
}

/** The search field of the toolbar (`slots.toolbarStart`), drawn only when `options.search` is set: it shows that text and reports the `search` event on submit and when emptied. */
export function DataCollectionSearch({
  options,
  report,
  texts,
}: Readonly<DataCollectionSearchProps>) {
  if (options.search === undefined) return null
  return (
    <CollectionSearchField
      label={texts.search}
      onCommit={(search) =>
        report({ event: 'search', payload: search, type: 'event' })
      }
      placeholder={texts.search}
      value={options.search}
    />
  )
}
