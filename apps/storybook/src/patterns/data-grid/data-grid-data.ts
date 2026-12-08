import type { DataGridSelectOption } from '@tc96/ui/patterns'
import {
  type CollectionItem,
  collectionItems,
  itemPriorityOptions,
  itemStatusOptions,
} from '../collection/fixtures/default-collection'

export interface GridItem extends CollectionItem {
  due: string
}

const toSelectOptions = (
  options: readonly DataGridSelectOption[],
): DataGridSelectOption[] =>
  options.map(({ label, value }) => ({ label, value }))

export const itemStatusSelectOptions = toSelectOptions(itemStatusOptions)

export const itemPrioritySelectOptions = toSelectOptions(itemPriorityOptions)

export const gridItems: readonly GridItem[] = collectionItems.map((item) => ({
  ...item,
  due: item.day,
}))

export const GRID_PAGE_SIZE = 5
