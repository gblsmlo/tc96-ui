import type { Meta, StoryObj } from '@storybook/react-vite'
import { ptBRVocabularyLabels } from '@tc96/ui/lib/vocabulary'
import {
  CollectionView,
  type CollectionViewCellProps,
  type CollectionViewProps,
  collectionViewType,
  defineCollectionParts,
  defineCollectionView,
} from '@tc96/ui/patterns'
import { EditableInputCell } from '@tc96/ui/patterns/layout-shared/components/editable-input-cell'
import { useMemo, useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'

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

const productsView = defineCollectionView({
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
  record: { key: 'id', label: 'name', type: collectionViewType<ProductRow>() },
  selection: true,
  texts: { title: 'Estoque' },
})

type ProductCellProps = CollectionViewCellProps<typeof productsView>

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

const products: readonly Product[] = [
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

const negativeStock = 'O estoque não pode ser negativo.'

type ProductsProps = CollectionViewProps<typeof productsView>

function Products(
  props: Omit<ProductsProps, 'definition' | 'parts' | 'records'>,
) {
  const [drafts, setDrafts] = useState<Readonly<Record<string, number>>>({})
  const [errors, setErrors] = useState<Readonly<Record<string, string>>>({})
  const records = useMemo(
    () =>
      products.map(
        (product): ProductRow => ({
          ...product,
          errors:
            errors[product.id] === undefined
              ? undefined
              : { stock: errors[product.id] },
          saved: { stock: product.stock },
          stock: drafts[product.id] ?? product.stock,
        }),
      ),
    [drafts, errors],
  )
  return (
    <CollectionView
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

const meta = {
  component: Products,
  parameters: { layout: 'padded' },
  tags: ['!dev', '!autodocs'],
  title: 'Patterns/Collection/Tests/DataGrid',
} satisfies Meta<typeof Products>

export default meta

type Story = StoryObj<typeof meta>

const labels = ptBRVocabularyLabels
const onAction = fn()
const onStateChange = fn()

const clearReports = () => {
  onAction.mockClear()
  onStateChange.mockClear()
}

const startsWith = (text: string) =>
  new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)

const gridOf = (container: HTMLElement) =>
  waitFor(() =>
    within(container).getByRole('grid', { name: productsView.texts.title }),
  )

const openDisplay = async (container: HTMLElement) => {
  await userEvent.click(
    within(container).getByRole('button', {
      name: startsWith(labels.viewSettings.display),
    }),
  )
  return within(await screen.findByRole('menu'))
}

const closeMenus = async () => {
  await userEvent.keyboard('{Escape}')
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const stockCellOf = (grid: HTMLElement, id: string) => {
  const name = products.find((product) => product.id === id)?.name ?? id
  const cell = within(grid)
    .getAllByRole('row')
    .find((row) => within(row).queryByText(name) !== null)
    ?.querySelector<HTMLElement>('[data-column-id="stock"]')
  if (!cell) throw new globalThis.Error(`The grid has no stock cell for ${id}.`)
  return cell
}

const editStock = async (grid: HTMLElement, id: string, text: string) => {
  const cell = within(stockCellOf(grid, id))
  await userEvent.click(
    cell.getByRole('button', {
      name: startsWith(productsView.labels.columns.stock),
    }),
  )
  const input = cell.getByRole('textbox', {
    name: productsView.labels.columns.stock,
  })
  await userEvent.clear(input)
  await userEvent.type(input, text)
  return input
}

export const Default: Story = {
  name: 'Data grid',
}

export const DensityReportsOnce: Story = {
  args: { onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const grid = await gridOf(canvasElement)
    await expect(grid).toHaveAttribute('data-density', 'medium')
    const menu = await openDisplay(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', {
        name: startsWith(labels.viewSettings.density),
      }),
    )
    await userEvent.click(
      await screen.findByRole('menuitemradio', {
        name: startsWith(labels.viewDensity.compact),
      }),
    )
    await closeMenus()
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ density: 'compact', layout: 'datagrid' }),
      { density: 'compact', type: 'density' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await waitFor(() => expect(grid).toHaveAttribute('data-density', 'compact'))
  },
}

export const HiddenColumnReportsOnce: Story = {
  args: { onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const grid = within(await gridOf(canvasElement))
    await expect(
      grid.getByRole('columnheader', {
        name: productsView.labels.columns.category,
      }),
    ).toBeVisible()
    const menu = await openDisplay(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitemcheckbox', {
        name: productsView.labels.columns.category,
      }),
    )
    await closeMenus()
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        visibleColumns: ['name', 'price', 'stock'],
      }),
      { type: 'visibleColumns', visibleColumns: ['name', 'stock', 'price'] },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(
        grid.queryByRole('columnheader', {
          name: productsView.labels.columns.category,
        }),
      ).toBeNull(),
    )
  },
}

export const EditReportsTheDraft: Story = {
  args: { onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const grid = await gridOf(canvasElement)
    await editStock(grid, 'p2', '12')
    await userEvent.keyboard('{Enter}')
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({
      field: 'stock',
      id: 'p2',
      type: 'edit',
      value: 12,
    })
    await expect(onStateChange).not.toHaveBeenCalled()
    const cell = stockCellOf(grid, 'p2')
    await waitFor(() => expect(within(cell).getByText('12')).toBeVisible())
    await expect(cell.querySelector('[data-changed]')).not.toBeNull()
  },
}

export const FailedEditShowsTheError: Story = {
  args: { onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const grid = await gridOf(canvasElement)
    const input = await editStock(grid, 'p5', 'três')
    await userEvent.keyboard('{Enter}')
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(
      within(stockCellOf(grid, 'p5')).getByText('Use um número inteiro.'),
    ).toBeVisible()
    await expect(onAction).not.toHaveBeenCalled()

    await userEvent.clear(input)
    await userEvent.type(input, '-2')
    await userEvent.keyboard('{Enter}')
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({
      field: 'stock',
      id: 'p5',
      type: 'edit',
      value: -2,
    })
    await expect(onStateChange).not.toHaveBeenCalled()
    const cell = stockCellOf(grid, 'p5')
    await waitFor(() =>
      expect(within(cell).getByText(negativeStock)).toBeVisible(),
    )
    await expect(cell).toHaveAttribute('data-invalid')
    await expect(
      within(cell).getByRole('button', {
        name: startsWith(productsView.labels.columns.stock),
      }),
    ).toHaveAttribute('aria-invalid', 'true')
    await expect(within(cell).getByText('3')).toBeVisible()
    await expect(cell.querySelector('[data-changed]')).toBeNull()
  },
}
