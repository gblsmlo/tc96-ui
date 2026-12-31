import { inventory1Texts } from '@tc96/locales/pt-BR/blocks/data/inventory'
import { collectionType, defineCollection } from '@tc96/patterns'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import type { CollectionRules } from '../../shared/collection-records.ts'

const productStatuses = ['active', 'draft', 'archived'] as const

export interface ProductRecord {
  category: string
  id: string
  lowStock: boolean
  name: string
  openable?: boolean
  price: number
  /** The values already saved, which an edit of the row leaves alone. */
  saved: { price: number; stock: number }
  sku: string
  status: (typeof productStatuses)[number]
  stock: number
  visible: boolean
}

export const inventoryCollection = defineCollection({
  key: 'inventory',
  record: {
    type: collectionType<ProductRecord>(),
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
  filters: { status: { options: productStatuses, icon: 'status' } },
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
  labels: inventory1Texts.labels,
  texts: inventory1Texts.texts,
})

export const inventoryRules: CollectionRules<ProductRecord> = {
  definition: inventoryCollection,
}

const productAppearance = defineStatusAppearance({
  active: 'in-progress',
  archived: 'canceled',
  draft: 'backlog',
})

export const productStatusOptions = productStatuses.map((value) => ({
  ...productAppearance[value],
  label: inventory1Texts.labels.options.status[value],
  value,
}))

export const productMatches = ({ name, sku }: ProductRecord, search: string) =>
  `${name} ${sku}`
    .toLocaleLowerCase('pt-BR')
    .includes(search.trim().toLocaleLowerCase('pt-BR'))

const minimumStock = 10

/** The product after its stock changed: the app says when it is low. */
export const withStockLevel = (product: ProductRecord): ProductRecord => ({
  ...product,
  lowStock: product.stock < minimumStock,
})

export const products: readonly ProductRecord[] = [
  {
    category: 'Vestuário',
    id: 'prd-1042',
    lowStock: false,
    name: 'Camiseta de algodão',
    price: 89.9,
    saved: { price: 89.9, stock: 320 },
    sku: 'VES-1042',
    status: 'active',
    stock: 320,
    visible: true,
  },
  {
    category: 'Calçados',
    id: 'prd-3502',
    lowStock: false,
    name: 'Bota Chelsea de camurça',
    price: 489,
    saved: { price: 489, stock: 14 },
    sku: 'CAL-3502',
    status: 'draft',
    stock: 14,
    visible: false,
  },
  {
    category: 'Acessórios',
    id: 'prd-5260',
    lowStock: false,
    name: 'Óculos aviador',
    price: 320,
    saved: { price: 320, stock: 64 },
    sku: 'ACE-5260',
    status: 'active',
    stock: 64,
    visible: true,
  },
  {
    category: 'Calçados',
    id: 'prd-3381',
    lowStock: true,
    name: 'Tênis de trilha',
    price: 599.9,
    saved: { price: 599.9, stock: 7 },
    sku: 'CAL-3381',
    status: 'active',
    stock: 7,
    visible: true,
  },
  {
    category: 'Vestuário',
    id: 'prd-2380',
    lowStock: true,
    name: 'Camisa de linho',
    price: 219,
    saved: { price: 219, stock: 0 },
    sku: 'VES-2380',
    status: 'archived',
    stock: 0,
    visible: false,
  },
  {
    category: 'Acessórios',
    id: 'prd-5311',
    lowStock: false,
    name: 'Mochila de lona',
    price: 279.5,
    saved: { price: 279.5, stock: 41 },
    sku: 'ACE-5311',
    status: 'active',
    stock: 41,
    visible: true,
  },
]
