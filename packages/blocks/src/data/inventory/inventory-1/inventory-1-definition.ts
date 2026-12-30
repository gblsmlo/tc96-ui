import { propertyLabels, stateLabels } from '@tc96/core/vocabulary'
import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import { inventoryStatuses } from './inventory-options'
import type { InventoryRow } from './types'

export const inventory1Definition = defineCollection({
  key: 'inventory',
  record: {
    type: collectionType<InventoryRow>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'product', size: 260, loading: 'title' },
    { id: 'category', size: 160, loading: 'text' },
    { id: 'price', size: 150, align: 'end', loading: 'text' },
    { id: 'stock', size: 130, align: 'end', loading: 'text' },
    { id: 'status', size: 130, loading: 'badge' },
    { id: 'visible', size: 110, loading: 'control' },
  ],
  filters: { status: { options: inventoryStatuses, icon: 'status' } },
  actions: {
    edit: { on: 'row' },
    duplicate: { on: 'row' },
    archive: { on: 'row', tone: 'destructive' },
  },
  edits: ['price', 'stock', 'visible'],
  events: {
    discard: collectionType<null>(),
    save: collectionType<null>(),
    search: collectionType<string>(),
  },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: { pageSize: 20 },
  labels: {
    columns: {
      product: 'Product',
      category: propertyLabels.category,
      price: 'Price',
      stock: 'Stock',
      status: propertyLabels.status,
      visible: 'Visible',
    },
    filters: { status: propertyLabels.status },
    options: {
      status: {
        active: stateLabels.active,
        draft: stateLabels.draft,
        archived: 'Archived',
      },
    },
    anyValue: { status: 'All' },
    actions: {
      edit: 'Edit details',
      duplicate: 'Duplicate',
      archive: 'Archive',
    },
  },
  texts: {
    allSaved: 'All changes saved',
    changed: 'Changed',
    create: 'Add product',
    discard: 'Discard',
    empty: 'No products to show.',
    emptyFiltered: 'No products match these filters.',
    errorDescription: 'Check your connection and try again.',
    errorTitle: 'Could not load the products',
    loading: 'Loading products',
    lowStock: 'Low stock',
    pagination: 'Table pagination',
    priceInvalid: 'Enter a valid price.',
    priceNegative: 'The price cannot be negative.',
    retry: 'Try again',
    save: 'Save changes',
    search: 'Search products',
    stockNegative: 'The stock cannot be negative.',
    stockNotInteger: 'Use a whole number.',
    title: 'Product inventory',
    toolbar: 'Inventory controls',
    unsavedChanges: {
      one: '{count} unsaved change',
      other: '{count} unsaved changes',
    },
    visibleFor: 'Show {label} in the store',
  },
})
