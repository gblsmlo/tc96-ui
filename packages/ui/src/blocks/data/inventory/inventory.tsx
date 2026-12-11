'use client'

import { CollectionView } from '@tc96/ui/patterns/collection-view/composition/collection-view/collection-view'
import type { CollectionViewInput } from '@tc96/ui/patterns/collection-view/core'
import type {
  CollectionViewParts,
  CollectionViewProps,
} from '@tc96/ui/patterns/collection-view/parts'
import { type ReactNode, useMemo } from 'react'
import { createInventoryFormat } from './edit-values'
import { inventoryParts } from './inventory-parts'
import { inventoryView } from './inventory-view'
import type { InventoryPartsOptions } from './types'

export type InventoryProps<
  D extends CollectionViewInput = typeof inventoryView,
> = Omit<
  CollectionViewProps<D, InventoryPartsOptions>,
  'definition' | 'parts'
> & {
  /** Overrides the default `inventoryView` definition, typically produced with `extendCollectionView`. */
  definition?: D
  /** Overrides the default `inventoryParts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionViewParts<NoInfer<D>, InventoryPartsOptions>
  /** ISO currency code of the prices; `BRL` by default. */
  currency?: string
  /** Stock below this number shows the low stock warning; 10 by default. */
  lowStockThreshold?: number
  /** A save is in flight: Salvar alterações shows its pending state and Descartar is disabled. */
  saving?: boolean
  /** The search text; when set, the toolbar shows the search field, which reports the `search` event on every keystroke. */
  search?: string
  /** Unsaved edits across every page; when set, the save bar shows below the table and reports the `save` and `discard` events. */
  unsavedCount?: number
}

/** The product inventory as a Tabela built on `CollectionView` with `inventoryView` and `inventoryParts` by default: price and stock edited in place with validation per cell, the low stock warning, status, the visibility switch, the row menu and the save bar. Controlled: it never fetches, filters, sorts, pages or saves; each confirmed cell reports `edit`, and the draft and the error come back as `price`, `stock`, `saved` and `errors` of the records. A row opens only when its record sets `openable`. */
export function Inventory<
  const D extends CollectionViewInput = typeof inventoryView,
>(props: InventoryProps<D>): ReactNode {
  const {
    currency = 'BRL',
    definition,
    locale = 'pt-BR',
    lowStockThreshold,
    parts,
    records,
    saving = false,
    search,
    unsavedCount,
    ...rest
  } = props as unknown as InventoryProps<typeof inventoryView>
  const base = parts ?? inventoryParts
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
    <CollectionView
      {...rest}
      definition={definition ?? inventoryView}
      locale={locale}
      parts={mountedParts}
      records={rows}
    />
  )
}
