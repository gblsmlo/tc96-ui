'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import { createInventoryFormat } from './edit-values'
import { inventory1Definition } from './inventory-1-definition'
import { inventory1Parts } from './inventory-1-parts'
import type { InventoryPartsOptions } from './types'

export type Inventory1Props<
  D extends CollectionDefinition = typeof inventory1Definition,
> = Omit<CollectionProps<D, InventoryPartsOptions>, 'definition' | 'parts'> & {
  /** Overrides the default `inventory1Definition` definition, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the default `inventory1Parts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, InventoryPartsOptions>
  /** ISO currency code of the prices; `BRL` by default. */
  currency?: string
  /** Stock below this number shows the low stock warning; 10 by default. */
  lowStockThreshold?: number
  /** A save is in flight: Save changes shows its pending state and Discard is disabled. */
  saving?: boolean
  /** The search text; when set, the toolbar shows the search field, which reports the `search` event on submit and when emptied. */
  search?: string
  /** Unsaved edits across every page; when set, the save bar shows below the table and reports the `save` and `discard` events. */
  unsavedCount?: number
}

/** The product inventory as a Table built on `Collection` with `inventory1Definition` and `inventory1Parts` by default: price and stock edited in place with validation per cell, the low stock warning, status, the visibility switch, the row menu and the save bar. Controlled: it never fetches, filters, sorts, pages or saves; each confirmed cell reports `edit`, and the draft and the error come back as `price`, `stock`, `saved` and `errors` of the records. A row opens only when its record sets `openable`. */
export function Inventory1<
  const D extends CollectionDefinition = typeof inventory1Definition,
>(props: Inventory1Props<D>): ReactNode {
  const {
    currency = 'BRL',
    definition,
    locale: localeProp,
    lowStockThreshold,
    parts,
    records,
    saving = false,
    search,
    unsavedCount,
    ...rest
  } = props as unknown as Inventory1Props<typeof inventory1Definition>
  const locale = useLocaleTag(localeProp)
  const base = parts ?? inventory1Parts
  const format = useMemo(
    () => createInventoryFormat(currency, locale),
    [currency, locale],
  )
  const mountedParts = useMemo(
    () => ({
      ...base,
      options: {
        ...base.options,
        format,
        lowStockThreshold: lowStockThreshold ?? base.options.lowStockThreshold,
        saving,
        search,
        unsavedCount,
      },
    }),
    [base, format, lowStockThreshold, saving, search, unsavedCount],
  )
  const rows = useMemo(
    () =>
      records.map((record) => ({
        ...record,
        openable: record.openable === true,
      })),
    [records],
  )
  return (
    <Collection
      {...rest}
      definition={definition ?? inventory1Definition}
      locale={locale}
      parts={mountedParts}
      records={rows}
    />
  )
}
