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
  readonly headerHidden: boolean
  readonly hideable: boolean
  readonly skeleton: CollectionViewSkeleton
  readonly icon: string | undefined
}

export function resolveCollectionViewColumns<
  const D extends CollectionViewInput,
>(definition: D): readonly CollectionViewColumnDescription[] {
  throw new Error('not implemented')
}
