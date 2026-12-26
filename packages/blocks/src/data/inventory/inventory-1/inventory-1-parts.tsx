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
import { inventory1Definition } from './inventory-1-definition'
import { DataCollectionSearch } from '../../shared/collection/data-collection-search'
import { InventorySaveBar } from './inventory-slots'
import type { InventoryPartsOptions } from './types'

export const inventory1Parts = defineCollectionParts<
  typeof inventory1Definition,
  InventoryPartsOptions
>(inventory1Definition, {
  cells: {
    product: InventoryProductCell,
    category: InventoryCategoryCell,
    price: InventoryPriceCell,
    stock: InventoryStockCell,
    status: InventoryStatusCell,
    visible: InventoryVisibleCell,
  },
  icons: { status: propertyIcons.status },
  slots: { footer: InventorySaveBar, toolbarStart: DataCollectionSearch },
  options: {
    format: createInventoryFormat('BRL', 'en-US'),
    lowStockThreshold: 10,
    saving: false,
  },
})
