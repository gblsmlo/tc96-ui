import type { ReactElement } from 'react'
import { CollectionLayoutOutlet } from '../composition/collection-layout-outlet'
import { useCollectionBusy } from '../store/collection-busy'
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

function BusyFooter(): ReactElement {
  const busy = useCollectionBusy()
  return (
    <div aria-busy={busy || undefined} data-slot="collection-pagination">
      <button aria-label="Próxima página" disabled={busy} type="button" />
    </div>
  )
}

export function Screen({
  items,
  layout = 'list',
  loading,
  loadingLabel,
  Outlet = CollectionLayoutOutlet,
}: Readonly<{
  items: Item[]
  layout?: 'kanban' | 'list'
  loading?: boolean
  loadingLabel?: string
  Outlet?: typeof CollectionLayoutOutlet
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
      <Outlet
        collection={collection}
        loading={loading}
        renderKanbanRecord={(record: Item) => record.title}
        renderListRecord={(record: Item) => record.title}
      />
      <BusyFooter />
    </CollectionProvider>
  )
}

export const nextButton = (container: HTMLElement) =>
  container.querySelector<HTMLButtonElement>(
    'button[aria-label="Próxima página"]',
  )
