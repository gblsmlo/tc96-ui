import type { PropertyIcon } from '@tc96/ui/patterns/properties/core'
import type { ReactNode } from 'react'

export type RecordProperties1DefaultKey =
  | 'createdAt'
  | 'dueDate'
  | 'owner'
  | 'priority'
  | 'status'
  | 'tags'
  | 'type'

export interface RecordProperties1CatalogEntry {
  /** Phosphor icon shown as the label leading. */
  icon?: PropertyIcon
  /** Label of the row. */
  label: string
}

export type RecordProperties1Catalog<TKey extends string = string> = Readonly<
  Record<TKey, RecordProperties1CatalogEntry>
>

export type RecordProperties1CatalogLabels = Record<
  RecordProperties1DefaultKey,
  string
>

interface RecordProperties1ItemBase {
  /** Overrides the catalog icon; null drops the label icon. */
  icon?: PropertyIcon | null
  /** Stable id of the row. */
  id: string
  /** Shows a loading skeleton instead of the value. */
  pending?: boolean
  /** Renders the value, usually a property display. */
  render: () => ReactNode
}

export interface RecordProperties1Labels {
  loadingValue: (label: string) => string
}

export interface RecordProperties1CatalogItem<TKey extends string>
  extends RecordProperties1ItemBase {
  /** Key of the catalog entry that gives the label and the icon. */
  catalogKey: TKey
  /** Overrides the catalog label. */
  label?: string
}

export interface RecordProperties1CustomItem extends RecordProperties1ItemBase {
  catalogKey?: undefined
  /** Label of a row that has no catalog entry. */
  label: string
}

export type RecordProperties1Item<
  TKey extends string = RecordProperties1DefaultKey,
> = RecordProperties1CatalogItem<TKey> | RecordProperties1CustomItem

export interface RecordProperties1Props<
  TKey extends string = RecordProperties1DefaultKey,
> {
  /** Accessible name of the properties group. */
  ariaLabel?: string
  /** Icons and labels of the rows; built with `createRecordProperties1Catalog`. */
  catalog?: RecordProperties1Catalog<TKey>
  /** Extra classes for the root. */
  className?: string
  /** Rows to list, in order. */
  items: readonly RecordProperties1Item<TKey>[]
  /** Overrides for the default English labels. */
  labels?: Partial<RecordProperties1Labels>
}
