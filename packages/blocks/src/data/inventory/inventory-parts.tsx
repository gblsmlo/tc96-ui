import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { createInventoryFormat } from './edit-values'
import {
  InventoryCategoryCell,
  InventoryPriceCell,
  InventoryProductCell,
  InventoryStatusCell,
  InventoryStockCell,
  InventoryVisibleCell,
} from './inventory-cells'
import { inventoryDefinition } from './inventory-definition'
import { InventorySaveBar, InventorySearch } from './inventory-slots'
import type { InventoryPartsOptions } from './types'

export const inventoryParts = defineCollectionParts<
  typeof inventoryDefinition,
  InventoryPartsOptions
>(inventoryDefinition, {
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
