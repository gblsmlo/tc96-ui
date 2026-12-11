import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import { defineCollectionParts } from '@tc96/ui/patterns/collection-view/parts'
import { createInventoryFormat } from './edit-values'
import {
  InventoryCategoryCell,
  InventoryPriceCell,
  InventoryProductCell,
  InventoryStatusCell,
  InventoryStockCell,
  InventoryVisibleCell,
} from './inventory-cells'
import { InventorySaveBar, InventorySearch } from './inventory-slots'
import { inventoryView } from './inventory-view'
import type { InventoryPartsOptions } from './types'

export const inventoryParts = defineCollectionParts<
  typeof inventoryView,
  InventoryPartsOptions
>(inventoryView, {
  cells: {
    product: InventoryProductCell,
    category: InventoryCategoryCell,
    price: InventoryPriceCell,
    stock: InventoryStockCell,
    status: InventoryStatusCell,
    visible: InventoryVisibleCell,
  },
  icons: { status: propertyIcons.status },
  slots: { footer: InventorySaveBar, toolbarStart: InventorySearch },
  options: {
    format: createInventoryFormat('BRL', 'pt-BR'),
    lowStockThreshold: 10,
    saving: false,
  },
})
