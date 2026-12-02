import type { PropertyIcon } from '@tc96/ui/patterns/properties/core'
import type { ReactNode } from 'react'

export type RecordProperties3DefaultKey =
  | 'createdAt'
  | 'dueDate'
  | 'owner'
  | 'priority'
  | 'status'
  | 'tags'
  | 'type'

export interface RecordProperties3CatalogEntry {
  /** Phosphor icon shown as the label leading. */
  icon?: PropertyIcon
  /** Label of the row. */
  label: string
}

export type RecordProperties3Catalog<TKey extends string = string> = Readonly<
  Record<TKey, RecordProperties3CatalogEntry>
>

export type RecordProperties3CatalogLabels = Record<
  RecordProperties3DefaultKey,
  string
>

interface RecordProperties3ItemBase {
  /** Overrides the catalog icon; null drops the label icon. */
  icon?: PropertyIcon | null
  /** Stable id of the row. */
  id: string
  /** Shows a loading skeleton instead of the value. */
  pending?: boolean
  /** Renders the value, usually a property display. */
  render: () => ReactNode
}

export interface RecordProperties3Labels {
  loadingValue: (label: string) => string
}

export interface RecordProperties3CatalogItem<TKey extends string>
  extends RecordProperties3ItemBase {
  /** Key of the catalog entry that gives the label and the icon. */
  catalogKey: TKey
  /** Overrides the catalog label. */
  label?: string
}

export interface RecordProperties3CustomItem extends RecordProperties3ItemBase {
  catalogKey?: undefined
  /** Label of a row that has no catalog entry. */
  label: string
}

export type RecordProperties3Item<
  TKey extends string = RecordProperties3DefaultKey,
> = RecordProperties3CatalogItem<TKey> | RecordProperties3CustomItem

export interface RecordProperties3Props<
  TKey extends string = RecordProperties3DefaultKey,
> {
  /** Accessible name of the properties group. */
  ariaLabel?: string
  /** Icons and labels of the rows; built with `createRecordProperties3Catalog`. */
  catalog?: RecordProperties3Catalog<TKey>
  /** Extra classes for the root. */
  className?: string
  /** Rows to list, in order. */
  items: readonly RecordProperties3Item<TKey>[]
  /** Overrides for the default English labels. */
  labels?: Partial<RecordProperties3Labels>
}
