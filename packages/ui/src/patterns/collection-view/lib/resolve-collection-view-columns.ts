import type { CollectionViewInput } from '../types/definition'

export const collectionViewRenderedLayouts = ['datatable'] as const

export type CollectionViewSkeleton =
  | 'avatar'
  | 'badge'
  | 'control'
  | 'none'
  | 'text'
  | 'title'

export interface CollectionViewColumnDescription {
  readonly id: string
  readonly label: string
  readonly size: number | undefined
  readonly grow: boolean
  readonly align: 'end' | 'start' | undefined
  readonly sort: string | undefined
  readonly headerHidden: boolean
  readonly hideable: boolean
  readonly skeleton: CollectionViewSkeleton
  readonly icon: string | undefined
}

export function resolveCollectionViewColumns<
  const D extends CollectionViewInput,
>(definition: D): readonly CollectionViewColumnDescription[] {
  const input: CollectionViewInput = definition
  return input.columns.map((column) => ({
    id: column.id,
    label: input.labels.columns[column.id] ?? column.id,
    size: column.size,
    grow: column.grow === true,
    align: column.align,
    sort: column.sort,
    headerHidden: column.headerHidden === true,
    hideable: column.hideable === true,
    skeleton: column.loading ?? 'text',
    icon: column.icon,
  }))
}
