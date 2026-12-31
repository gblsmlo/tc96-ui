import {
  CheckCircleIcon,
  PencilSimpleIcon,
  WarningIcon,
} from '@phosphor-icons/react'
import { formatAmount } from '@tc96/core/helpers/format'
import {
  Collection,
  type CollectionCellProps,
  CollectionSearchField,
  type CollectionSlotProps,
  type CollectionStateOf,
  defineCollectionParts,
  EditableInputCell,
  initialCollectionState,
  SelectProperty,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { Stack } from '@tc96/primitives/stack'
import { Switch } from '@tc96/primitives/switch'
import { Text } from '@tc96/primitives/text'
import { type ReactNode, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  applyRecordsAction,
  pageOfRecords,
} from '../shared/collection-records.ts'
import {
  inventoryCollection,
  inventoryRules,
  productMatches,
  type ProductRecord,
  products,
  productStatusOptions,
  withStockLevel,
} from './fixtures/inventory.ts'

interface InventoryOptions {
  readonly search: string
  readonly unsaved: number
}

type ProductCell = CollectionCellProps<
  typeof inventoryCollection,
  InventoryOptions
>
type InventorySlot = CollectionSlotProps<
  typeof inventoryCollection,
  InventoryOptions
>

const parsePrice = (text: string) => {
  const amount = text.trim().replace(',', '.')
  return /^-?\d+(\.\d+)?$/.test(amount) ? Number(amount) : null
}

const parseStock = (text: string) =>
  /^-?\d+$/.test(text.trim()) ? Number(text) : null

function NumberCell({
  adornment,
  cell: { labels, record, report, texts },
  field,
  formatValue,
  parse,
  validate,
  value,
}: {
  adornment?: ReactNode
  cell: ProductCell
  field: 'price' | 'stock'
  formatValue: (text: string) => string
  parse: (text: string) => number | null
  validate: (text: string) => string | undefined
  value: string
}) {
  const changed = record[field] !== record.saved[field]
  return (
    <Stack
      className={
        changed ? 'w-full gap-1.5 rounded-sm bg-warning/8' : 'w-full gap-1.5'
      }
      direction="row"
      gap="0"
    >
      {adornment}
      <div className="min-w-0 flex-1">
        <EditableInputCell
          alignClassName="text-end"
          cellSelector='[data-slot="table-cell"]'
          columnId={field}
          meta={{ formatValue, label: labels.columns[field], validate }}
          numeric
          onValueChange={(change) => {
            const next = parse(change.value)
            if (next !== null)
              report({ field, id: record.id, type: 'edit', value: next })
          }}
          row={{ id: record.id, index: 0, original: record }}
          slot="data-table-input-cell"
          triggerAttribute="data-table-input-trigger"
          value={value}
        />
      </div>
      {changed ? <span className="sr-only">{texts.changed}</span> : null}
    </Stack>
  )
}

function PriceCell(cell: ProductCell) {
  const { locale, record, texts } = cell
  return (
    <NumberCell
      cell={cell}
      field="price"
      formatValue={(text) => {
        const price = parsePrice(text)
        return price === null
          ? text
          : formatAmount(price, { currency: 'BRL', locale })
      }}
      parse={parsePrice}
      validate={(text) => {
        const price = parsePrice(text)
        if (price === null) return texts.priceInvalid
        return price < 0 ? texts.priceNegative : undefined
      }}
      value={record.price.toFixed(2).replace('.', ',')}
    />
  )
}

function StockCell(cell: ProductCell) {
  const { locale, record, texts } = cell
  return (
    <NumberCell
      adornment={
        record.lowStock ? (
          <>
            <WarningIcon
              aria-hidden="true"
              className="size-4 shrink-0 text-warning-foreground"
            />
            <span className="sr-only">{texts.lowStock}</span>
          </>
        ) : undefined
      }
      cell={cell}
      field="stock"
      formatValue={(text) => {
        const stock = parseStock(text)
        return stock === null
          ? text
          : formatAmount(stock, {
              locale,
              maximumFractionDigits: 0,
              style: 'decimal',
            })
      }}
      parse={parseStock}
      validate={(text) => {
        const stock = parseStock(text)
        if (stock === null) return texts.stockNotInteger
        return stock < 0 ? texts.stockNegative : undefined
      }}
      value={String(record.stock)}
    />
  )
}

function ProductNameCell({ record }: ProductCell) {
  return (
    <Stack className="min-w-0 gap-0.5" gap="0">
      <Text
        foreground="inherit"
        leading="none"
        size="sm"
        truncate
        weight="medium"
      >
        {record.name}
      </Text>
      <Text family="mono" foreground="muted" leading="none" size="sm" truncate>
        {record.sku}
      </Text>
    </Stack>
  )
}

function VisibleCell({ record, report, texts }: ProductCell) {
  return (
    <Switch
      aria-label={texts.visibleFor.replace('{label}', record.name)}
      checked={record.visible}
      onCheckedChange={(value) =>
        report({ field: 'visible', id: record.id, type: 'edit', value })
      }
    />
  )
}

function InventorySearch({ options, report, texts }: InventorySlot) {
  return (
    <CollectionSearchField
      label={texts.search}
      onCommit={(payload) =>
        report({ event: 'search', payload, type: 'event' })
      }
      placeholder={texts.search}
      value={options.search}
    />
  )
}

function SaveBar({ options, report, texts }: InventorySlot) {
  const { unsaved } = options
  const { one, other } = texts.unsavedChanges
  return (
    <Stack align="center" direction="row" gap="3" justify="between" wrap>
      <Stack
        align="center"
        className="gap-1.5"
        direction="row"
        gap="0"
        render={<output aria-live="polite" />}
      >
        {unsaved === 0 ? (
          <CheckCircleIcon
            aria-hidden="true"
            className="size-4 text-success-foreground"
          />
        ) : (
          <PencilSimpleIcon
            aria-hidden="true"
            className="size-4 text-warning-foreground"
          />
        )}
        <Text foreground="muted" size="sm">
          {unsaved === 0
            ? texts.allSaved
            : (unsaved === 1 ? one : other).replace('{count}', String(unsaved))}
        </Text>
      </Stack>
      <Stack align="center" direction="row">
        <Button
          disabled={unsaved === 0}
          onClick={() =>
            report({ event: 'discard', payload: null, type: 'event' })
          }
          size="sm"
          variant="outline"
        >
          {texts.discard}
        </Button>
        <Button
          disabled={unsaved === 0}
          onClick={() =>
            report({ event: 'save', payload: null, type: 'event' })
          }
          size="sm"
        >
          {texts.save}
        </Button>
      </Stack>
    </Stack>
  )
}

const inventoryParts = defineCollectionParts<
  typeof inventoryCollection,
  InventoryOptions
>(inventoryCollection, {
  cells: {
    category: ({ record }) => (
      <Text foreground="inherit" leading="none" size="sm" truncate>
        {record.category}
      </Text>
    ),
    price: PriceCell,
    product: ProductNameCell,
    status: ({ labels, record }) => (
      <SelectProperty
        ariaLabel={labels.columns.status}
        options={productStatusOptions}
        value={record.status}
        variant="plain"
      />
    ),
    stock: StockCell,
    visible: VisibleCell,
  },
  icons: { status: propertyIcons.status },
  options: { search: '', unsaved: 0 },
  slots: { footer: SaveBar, toolbarStart: InventorySearch },
})

const unsavedOf = (list: readonly ProductRecord[]) =>
  list.flatMap(({ price, saved, stock }) =>
    [price !== saved.price, stock !== saved.stock].filter(Boolean),
  ).length

/** The products of a store as a table whose price and stock are edited in place and saved together. */
const meta = preview.meta({
  args: {
    definition: inventoryCollection,
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    parts: inventoryParts,
    records: products,
  },
  component: Collection<typeof inventoryCollection, InventoryOptions>,
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Data/Inventory',
})

/** For prices and stocks corrected many at a time: each cell checks its value, the changed ones stand out, and a bar below saves or discards them all. */
export const Inventory1 = meta.story({
  name: 'Inventory1',
  parameters: { docs: { source: { inlineLimit: 800 } } },
  render: function Render({ onAction, onStateChange, ...args }) {
    const [state, setState] = useState<
      CollectionStateOf<typeof inventoryCollection>
    >(() => initialCollectionState(inventoryCollection))
    const [records, setRecords] = useState(args.records)
    const [search, setSearch] = useState('')
    const shown = pageOfRecords(
      records.filter((product) => productMatches(product, search)),
      state,
      inventoryRules,
    )
    return (
      <Collection
        {...args}
        onAction={(action) => {
          if (action.type === 'event' && action.event === 'search') {
            setSearch(action.payload)
            setState((current) => ({ ...current, page: 1 }))
          } else if (action.type === 'event')
            setRecords((current) =>
              current.map((product) =>
                action.event === 'discard'
                  ? withStockLevel({ ...product, ...product.saved })
                  : {
                      ...product,
                      saved: { price: product.price, stock: product.stock },
                    },
              ),
            )
          else if (action.type === 'run' && action.action === 'archive')
            setRecords((current) =>
              current.map((product) =>
                action.ids.includes(product.id)
                  ? { ...product, status: 'archived' }
                  : product,
              ),
            )
          else if (action.type === 'run' && action.action === 'duplicate')
            setRecords((current) =>
              current.flatMap((product) =>
                action.ids.includes(product.id)
                  ? [
                      product,
                      withStockLevel({
                        ...product,
                        ...product.saved,
                        id: `${product.id}-${current.length}`,
                        name: `${product.name} (cópia)`,
                      }),
                    ]
                  : product,
              ),
            )
          else if (action.type === 'edit')
            setRecords((current) =>
              applyRecordsAction(current, action, inventoryRules).map(
                withStockLevel,
              ),
            )
          onAction?.(action)
        }}
        onStateChange={(next, change) => {
          setState(next)
          onStateChange?.(next, change)
        }}
        pageCount={shown.pageCount}
        parts={{
          ...inventoryParts,
          options: { search, unsaved: unsavedOf(records) },
        }}
        records={shown.records}
        state={{ ...state, page: shown.page }}
        total={shown.total}
      />
    )
  },
})
