import {
  Inventory1,
  type Inventory1Props,
  type InventoryRow,
  inventoryRowOf,
} from '@tc96/blocks/data/inventory/inventory-1'
import { ToastProvider } from '@tc96/primitives/toast'
import { useState } from 'react'
import type { CollectionScreenAction } from '../../shared/collection-resource.ts'
import { useCollectionScreen } from '../../shared/collection-screen.tsx'
import { type InventoryDrafts, inventoryResource } from './inventory-api.ts'

const fieldCount = (drafts: InventoryDrafts) =>
  Object.values(drafts).flatMap(Object.keys).length

/** Keeps the edited prices and stocks on the screen until the person saves them. */
export function InventoryScreen({
  onAction,
  onStateChange,
}: Pick<Inventory1Props, 'onAction' | 'onStateChange'>) {
  const { blockProps, dialogs, send } = useCollectionScreen(inventoryResource)
  const [drafts, setDrafts] = useState<InventoryDrafts>({})
  const [saving, setSaving] = useState(false)
  const products = blockProps.records

  const draftEdit = (id: string, field: 'price' | 'stock', value: number) => {
    const product = products.find((item) => item.id === id)
    const { [field]: _previous, ...rest } = drafts[id] ?? {}
    setDrafts({
      ...drafts,
      [id]: value === product?.[field] ? rest : { ...rest, [field]: value },
    })
  }

  const save = async () => {
    setSaving(true)
    if (await send({ event: 'save', payload: drafts, type: 'event' }))
      setDrafts({})
    setSaving(false)
  }

  return (
    <ToastProvider>
      <Inventory1
        {...(blockProps as unknown as Inventory1Props)}
        locale="pt-BR"
        onAction={(action) => {
          onAction?.(action)
          if (action.type === 'edit' && action.field !== 'visible')
            draftEdit(action.id, action.field, action.value)
          else if (action.type === 'event' && action.event === 'discard')
            setDrafts({})
          else if (action.type === 'event' && action.event === 'save')
            void save()
          else blockProps.onAction(action as CollectionScreenAction)
        }}
        onStateChange={(next, change) => {
          blockProps.onStateChange(next, change)
          onStateChange?.(next, change)
        }}
        records={products.map((product): InventoryRow =>
          inventoryRowOf(product, drafts[product.id]),
        )}
        saving={saving}
        unsavedCount={fieldCount(drafts)}
      />
      {dialogs}
    </ToastProvider>
  )
}
