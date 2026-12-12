import type { CollectionLayout } from '@tc96/ui/patterns'
import type { CollectionFrameHeight } from '@tc96/ui/patterns/collection/composition/collection-frame'

export const collectionLayouts = [
  'datatable',
  'list',
  'datagrid',
  'gallery',
  'kanban',
  'calendar',
] as const satisfies readonly CollectionLayout[]

export const collectionFrameHeights = [
  'fill',
  'content',
] as const satisfies readonly CollectionFrameHeight[]
