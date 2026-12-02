import type { ReactNode } from 'react'

export type RecordProperties2DefaultKey =
  | 'createdAt'
  | 'dueDate'
  | 'owner'
  | 'priority'
  | 'status'
  | 'tags'
  | 'type'

export interface RecordProperties2CatalogEntry {
  /** Label of the row. */
  label: string
}

export type RecordProperties2Catalog<TKey extends string = string> = Readonly<
  Record<TKey, RecordProperties2CatalogEntry>
>

export type RecordProperties2CatalogLabels = Record<
  RecordProperties2DefaultKey,
  string
>

interface RecordProperties2ItemBase {
  /** Stable id of the row. */
  id: string
  /** Shows a loading skeleton instead of the value. */
  pending?: boolean
  /** Renders the value, usually a property display. */
  render: () => ReactNode
}

export interface RecordProperties2Labels {
  loadingValue: (label: string) => string
}

export interface RecordProperties2CatalogItem<TKey extends string>
  extends RecordProperties2ItemBase {
  /** Key of the catalog entry that gives the label and the icon. */
  catalogKey: TKey
  /** Overrides the catalog label. */
  label?: string
}

export interface RecordProperties2CustomItem extends RecordProperties2ItemBase {
  catalogKey?: undefined
  /** Label of a row that has no catalog entry. */
  label: string
}

export type RecordProperties2Item<
  TKey extends string = RecordProperties2DefaultKey,
> = RecordProperties2CatalogItem<TKey> | RecordProperties2CustomItem

export interface RecordProperties2Props<
  TKey extends string = RecordProperties2DefaultKey,
> {
  /** Accessible name of the properties group. */
  ariaLabel?: string
  /** Icons and labels of the rows; built with `createRecordProperties2Catalog`. */
  catalog?: RecordProperties2Catalog<TKey>
  /** Extra classes for the root. */
  className?: string
  /** Rows to list, in order. */
  items: readonly RecordProperties2Item<TKey>[]
  /** Overrides for the default English labels. */
  labels?: Partial<RecordProperties2Labels>
}
