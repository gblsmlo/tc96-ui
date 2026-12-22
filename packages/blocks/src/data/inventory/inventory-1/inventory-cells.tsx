import { WarningIcon } from '@phosphor-icons/react'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import type { CollectionCellProps } from '@tc96/patterns/collection/parts'
import { EditableInputCell } from '@tc96/patterns/layout-shared/components/editable-input-cell'
import { Switch } from '@tc96/primitives/switch'
import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'
import {
  DataSelect,
  dataSelectOptions,
} from '../../shared/properties/data-properties'
import { parseStock } from './edit-values'
import type { inventory1Definition } from './inventory-1-definition'
import { inventoryStatuses } from './inventory-options'
import type {
  InventoryEditableField,
  InventoryPartsOptions,
  InventoryStatus,
} from './types'

/** The props every cell of `inventory1Parts` receives. */
export type InventoryCellProps = CollectionCellProps<
  typeof inventory1Definition,
  InventoryPartsOptions
>

export const inventoryStatusAppearance =
  defineStatusAppearance<InventoryStatus>({
    active: 'in-progress',
    archived: 'canceled',
    draft: 'backlog',
  })

/** The name and SKU of the product. */
export function InventoryProductCell({ record }: InventoryCellProps) {
  return (
    <span className="grid min-w-0 gap-0.5">
      <span className="truncate font-medium">{record.name}</span>
      <span className="truncate font-mono text-muted-foreground">
        {record.sku}
      </span>
    </span>
  )
}

/** The category of the product. */
export function InventoryCategoryCell({ record }: InventoryCellProps) {
  return <span className="truncate">{record.category}</span>
}

function EditableNumberCell({
  adornment,
  cell: { labels, record, report, texts },
  field,
  formatValue,
  parse,
  validate,
  value,
}: Readonly<{
  adornment?: ReactNode
  cell: InventoryCellProps
  field: InventoryEditableField
  formatValue: (text: string) => string
  parse: (text: string) => number | null
  validate: (text: string) => string | undefined
  value: string
}>) {
  const changed = record[field] !== record.saved[field]
  return (
    <div
      className={cn(
        'flex w-full min-w-0 items-start justify-end gap-1.5 rounded-sm',
        changed && 'bg-warning/8',
      )}
      data-changed={changed || undefined}
    >
      {adornment}
      <span className="min-w-0 flex-1">
        <EditableInputCell
          alignClassName="text-end"
          cellSelector='[data-slot="table-cell"]'
          columnId={field}
          meta={{
            formatValue,
            getCellError: () => record.errors?.[field],
            label: labels.columns[field],
            validate,
          }}
          numeric
          onValueChange={({ value: text }) => {
            const next = parse(text)
            if (next !== null)
              report({ field, id: record.id, type: 'edit', value: next })
          }}
          row={{ id: record.id, index: 0, original: record }}
          slot="data-table-input-cell"
          triggerAttribute="data-table-input-trigger"
          value={value}
        />
      </span>
      {changed ? <span className="sr-only">{texts.changed}</span> : null}
    </div>
  )
}

/** The price, edited in place: a confirmed value reports `edit` on `price`. */
export function InventoryPriceCell(cell: InventoryCellProps) {
  const { format } = cell.options
  const { texts } = cell
  return (
    <EditableNumberCell
      cell={cell}
      field="price"
      formatValue={(text) => {
        const price = format.price.parse(text)
        return price === null ? text : format.money(price)
      }}
      parse={format.price.parse}
      validate={(text) => {
        const price = format.price.parse(text)
        if (price === null) return texts.priceInvalid
        if (price < 0) return texts.priceNegative
        return undefined
      }}
      value={format.price.format(cell.record.price)}
    />
  )
}

/** The stock, edited in place, with the low stock warning below `options.lowStockThreshold`: a confirmed value reports `edit` on `stock`. */
export function InventoryStockCell(cell: InventoryCellProps) {
  const { format, lowStockThreshold } = cell.options
  const { record, texts } = cell
  return (
    <EditableNumberCell
      adornment={
        record.stock < lowStockThreshold ? (
          <span className="inline-flex shrink-0 items-center" data-low-stock="">
            <WarningIcon
              aria-hidden="true"
              className="size-4 text-warning-foreground"
            />
            <span className="sr-only">{texts.lowStock}</span>
          </span>
        ) : undefined
      }
      cell={cell}
      field="stock"
      formatValue={(text) => {
        const stock = parseStock(text)
        return stock === null ? text : format.number(stock)
      }}
      parse={parseStock}
      validate={(text) => {
        const stock = parseStock(text)
        if (stock === null) return texts.stockNotInteger
        if (stock < 0) return texts.stockNegative
        return undefined
      }}
      value={String(record.stock)}
    />
  )
}

/** The status of the product, read-only. */
export function InventoryStatusCell({ labels, record }: InventoryCellProps) {
  return (
    <DataSelect
      ariaLabel={labels.columns.status}
      options={dataSelectOptions(
        inventoryStatuses,
        labels.options.status,
        inventoryStatusAppearance,
      )}
      value={record.status}
    />
  )
}

/** The storefront visibility switch: a toggle reports `edit` on `visible`. */
export function InventoryVisibleCell({
  record,
  report,
  texts,
}: InventoryCellProps) {
  return (
    <Switch
      aria-label={texts.visibleFor.replace('{label}', record.name)}
      checked={record.visible}
      onCheckedChange={(visible) =>
        report({
          field: 'visible',
          id: record.id,
          type: 'edit',
          value: visible,
        })
      }
    />
  )
}
