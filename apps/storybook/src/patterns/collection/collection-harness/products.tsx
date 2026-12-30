import {
  Collection,
  type CollectionCellProps,
  type CollectionProps,
  collectionType,
  defineCollection,
  defineCollectionParts,
} from '@tc96/patterns'
import { EditableInputCell } from '@tc96/patterns/layout-shared/components/editable-input-cell'
import { useMemo, useState } from 'react'

interface Product {
  readonly category: string
  readonly id: string
  readonly name: string
  readonly price: number
  readonly sku: string
  readonly stock: number
}

type ProductEditableField = 'stock'

interface ProductRow extends Product {
  readonly errors?: { readonly [F in ProductEditableField]?: string }
  readonly saved: Pick<Product, ProductEditableField>
}

export const productsView = defineCollection({
  columns: [
    { grow: true, id: 'name', loading: 'title', size: 260 },
    { hideable: true, id: 'category', size: 160 },
    { align: 'end', hideable: true, id: 'price', size: 140 },
    { align: 'end', id: 'stock', loading: 'control', size: 160 },
  ],
  density: true,
  edits: ['stock'],
  key: 'products',
  labels: {
    columns: {
      category: 'Categoria',
      name: 'Produto',
      price: 'Preço',
      stock: 'Estoque',
    },
  },
  layouts: { datagrid: true, datatable: true },
  record: {
    key: 'id',
    label: 'name',
    type: collectionType<ProductRow>(),
  },
  selection: true,
  texts: { title: 'Estoque' },
})

type ProductCellProps = CollectionCellProps<typeof productsView>

function NameCell({ record }: ProductCellProps) {
  return (
    <span className="grid min-w-0 gap-0.5">
      <span className="truncate font-medium">{record.name}</span>
      <span className="truncate font-mono text-muted-foreground">
        {record.sku}
      </span>
    </span>
  )
}

function CategoryCell({ record }: ProductCellProps) {
  return <span className="truncate">{record.category}</span>
}

function PriceCell({ locale, record }: ProductCellProps) {
  return (
    <span className="tabular-nums">
      {new Intl.NumberFormat(locale, {
        currency: 'BRL',
        style: 'currency',
      }).format(record.price)}
    </span>
  )
}

function StockCell({ labels, record, report }: ProductCellProps) {
  return (
    <div
      className="w-full"
      data-changed={record.stock === record.saved.stock ? undefined : ''}
    >
      <EditableInputCell
        cellSelector='[data-slot="table-cell"], [data-slot="data-grid-cell"]'
        columnId="stock"
        meta={{
          getCellError: () => record.errors?.stock,
          label: labels.columns.stock,
          validate: (text) =>
            /^-?\d+$/.test(text.trim()) ? undefined : 'Use um número inteiro.',
        }}
        numeric
        onValueChange={({ value }) =>
          report({
            field: 'stock',
            id: record.id,
            type: 'edit',
            value: Number(value),
          })
        }
        row={{ id: record.id, index: 0, original: record }}
        slot="product-stock-cell"
        triggerAttribute="data-product-stock-trigger"
        value={String(record.stock)}
      />
    </div>
  )
}

const productsParts = defineCollectionParts(productsView, {
  cells: {
    category: CategoryCell,
    name: NameCell,
    price: PriceCell,
    stock: StockCell,
  },
})

export const productRows: readonly Product[] = [
  {
    category: 'Vestuário',
    id: 'p1',
    name: 'Camiseta básica',
    price: 59.9,
    sku: 'VES-001',
    stock: 42,
  },
  {
    category: 'Casa',
    id: 'p2',
    name: 'Caneca de cerâmica',
    price: 39.5,
    sku: 'CAS-014',
    stock: 8,
  },
  {
    category: 'Escritório',
    id: 'p3',
    name: 'Caderno pautado',
    price: 24,
    sku: 'ESC-102',
    stock: 120,
  },
  {
    category: 'Casa',
    id: 'p4',
    name: 'Vela aromática',
    price: 72.9,
    sku: 'CAS-031',
    stock: 0,
  },
  {
    category: 'Vestuário',
    id: 'p5',
    name: 'Meia de algodão',
    price: 19.9,
    sku: 'VES-044',
    stock: 3,
  },
]

export const negativeStock = 'O estoque não pode ser negativo.'

type ProductsProps = CollectionProps<typeof productsView>

export function Products(
  props: Omit<ProductsProps, 'definition' | 'parts' | 'records'>,
) {
  const [drafts, setDrafts] = useState<Readonly<Record<string, number>>>({})
  const [errors, setErrors] = useState<Readonly<Record<string, string>>>({})
  const records = useMemo(
    () =>
      productRows.map((product): ProductRow => ({
        ...product,
        errors:
          errors[product.id] === undefined
            ? undefined
            : { stock: errors[product.id] },
        saved: { stock: product.stock },
        stock: drafts[product.id] ?? product.stock,
      })),
    [drafts, errors],
  )
  return (
    <Collection
      locale="pt-BR"
      defaultState={{ layout: 'datagrid' }}
      {...props}
      definition={productsView}
      onAction={(action) => {
        props.onAction?.(action)
        if (action.type !== 'edit') return
        const { [action.id]: _cleared, ...otherErrors } = errors
        if (action.value < 0) {
          setErrors({ ...otherErrors, [action.id]: negativeStock })
          return
        }
        setErrors(otherErrors)
        setDrafts({ ...drafts, [action.id]: action.value })
      }}
      parts={productsParts}
      records={records}
    />
  )
}
