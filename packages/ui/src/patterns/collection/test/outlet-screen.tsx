import type { ReactElement } from 'react'
import { CollectionPagination } from '../../collection-pagination/components/collection-pagination'
import { CollectionLayoutOutlet } from '../composition/collection-layout-outlet'
import { CollectionProvider } from '../store/collection-provider'

export interface Item {
  id: string
  title: string
}

export const records: Item[] = [{ id: 'a', title: 'Primeiro item' }]

const makeCollection = (items: Item[], loadingLabel?: string) => ({
  getKey: (record: Item) => record.id,
  getLabel: (record: Item) => record.title,
  groupings: [
    {
      getGroupId: (record: Item) => record.id,
      id: 'status',
      label: 'Status',
      options: [{ id: 'a', label: 'A' }],
    },
  ],
  ...(loadingLabel ? { loadingLabel } : {}),
  records: items,
})

export function Screen({
  items,
  layout = 'list',
  loading,
  loadingLabel,
}: Readonly<{
  items: Item[]
  layout?: 'kanban' | 'list'
  loading?: boolean
  loadingLabel?: string
}>): ReactElement {
  const collection = makeCollection(items, loadingLabel)
  return (
    <CollectionProvider
      collection={collection}
      defaultPreferences={{
        groupBy: layout === 'kanban' ? 'status' : null,
        layout,
      }}
    >
      <CollectionLayoutOutlet
        collection={collection}
        loading={loading}
        renderKanbanRecord={(record: Item) => record.title}
        renderListRecord={(record: Item) => record.title}
      />
      <CollectionPagination
        label="Paginação"
        onPageChange={() => undefined}
        page={1}
        pageCount={3}
      />
    </CollectionProvider>
  )
}

export const nextButton = (container: HTMLElement) =>
  container.querySelector<HTMLButtonElement>(
    'button[aria-label="Próxima página"]',
  )
