import type {
  InventoryDraft,
  InventoryProduct,
} from '@tc96/blocks/data/inventory/inventory-1'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { products } from './inventory.ts'
import { inventory1Definition } from '@tc96/blocks/data/inventory/inventory-1'
import { withTexts } from '@tc96/core/texts'
import { inventory1Texts } from '@tc96/locales/pt-BR/blocks/data/inventory'

export type InventoryDrafts = Readonly<Record<string, InventoryDraft>>

export const inventoryResource: CollectionResource<InventoryProduct> = {
  definition: withTexts(inventory1Definition, inventory1Texts),
  events: ['save'],
  path: '/api/inventory',
  records: products,
  reduce: (records, { action, event, ids, payload }) => {
    if (event === 'save')
      return records.map((product) => ({
        ...product,
        ...(payload as InventoryDrafts)[product.id],
      }))
    if (action === 'archive')
      return records.map((product) =>
        ids?.includes(product.id)
          ? { ...product, status: 'archived' }
          : product,
      )
    return undefined
  },
  searchText: ({ name, sku }) => `${name} ${sku}`,
}
