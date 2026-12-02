import { DotsThreeIcon, WarningIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/ui/button'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/ui/menu'
import { DataGridInputCell } from '@tc96/ui/patterns/data-grid/components/data-grid-input-cell'
import type { PropertyOption } from '@tc96/ui/patterns/properties/core'
import { Switch } from '@tc96/ui/switch'
import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'
import { DataSelect } from '../../shared/properties/data-properties'
import type {
  Inventory1Labels,
  Inventory1Product,
  Inventory1RowAction,
  Inventory1Status,
} from './types'

export interface Inventory1Row extends Inventory1Product {
  saved: Inventory1Product
}

type Inventory1CellContext = Parameters<
  typeof DataGridInputCell<Inventory1Row>
>[0]['context']

/** Renders the  part of `ProductCell`. Takes prepared data through props; it never fetches or persists. */
export function ProductCell({
  product,
}: Readonly<{
  /** The product of the row. */
  product: Inventory1Row
}>) {
  return (
    <span className="grid min-w-0 gap-0.5">
      <span className="truncate font-medium">{product.name}</span>
      <span className="truncate font-mono text-muted-foreground">
        {product.sku}
      </span>
    </span>
  )
}

/** Renders the  part of `StatusCell`. Takes prepared data through props; it never fetches or persists. */
export function StatusCell({
  labels,
  options,
  status,
}: Readonly<{
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: Inventory1Labels
  /** Options of the control as `{ id, label }` items. */
  options: readonly PropertyOption[]
  /** The status of the record. */
  status: Inventory1Status
}>) {
  return (
    <DataSelect
      ariaLabel={labels.columns.status}
      options={options}
      value={status}
    />
  )
}

/** Renders the  part of `EditableNumberCell`. Takes prepared data through props; it never fetches or persists. */
export function EditableNumberCell({
  adornment,
  changed,
  context,
  editable,
  labels,
  text,
}: Readonly<{
  /** Text shown beside the number, such as a unit. */
  adornment?: ReactNode
  /** Marks the cell as changed from its saved value. */
  changed: boolean
  /** What the block or part is showing: the context of the record. */
  context: Inventory1CellContext
  /** Lets the member change the value. */
  editable: boolean
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: Inventory1Labels
  /** The text to show. */
  text: string
}>) {
  return (
    <div
      className={cn(
        'flex w-full min-w-0 items-start justify-end gap-1.5 rounded-sm',
        changed && 'bg-warning/8',
      )}
      data-changed={changed || undefined}
    >
      {adornment}
      {editable ? (
        <span className="min-w-0 flex-1">
          <DataGridInputCell context={context} numeric />
        </span>
      ) : (
        <span className="px-1 tabular-nums">{text}</span>
      )}
      {changed ? <span className="sr-only">{labels.changed}</span> : null}
    </div>
  )
}

/** Renders the  part of `LowStockIcon`. Takes prepared data through props; it never fetches or persists. */
export function LowStockIcon({
  labels,
}: Readonly<{
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: Inventory1Labels
}>) {
  return (
    <span className="inline-flex shrink-0 items-center" data-low-stock="">
      <WarningIcon
        aria-hidden="true"
        className="size-4 text-warning-foreground"
      />
      <span className="sr-only">{labels.lowStock}</span>
    </span>
  )
}

/** Renders the  part of `VisibleCell`. Takes prepared data through props; it never fetches or persists. */
export function VisibleCell({
  labels,
  onVisibleChange,
  product,
}: Readonly<{
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: Inventory1Labels
  /** Called with the product id and the new storefront visibility when the user toggles the switch. */
  onVisibleChange?: (productId: string, visible: boolean) => void
  /** The product of the row. */
  product: Inventory1Row
}>) {
  return (
    <Switch
      aria-label={labels.visibleFor(product.name)}
      checked={product.visible}
      disabled={!onVisibleChange}
      onCheckedChange={(checked) => onVisibleChange?.(product.id, checked)}
    />
  )
}

/** Renders the  part of `RowActionsCell`. Takes prepared data through props; it never fetches or persists. */
export function RowActionsCell({
  actions,
  labels,
  onRowAction,
  product,
}: Readonly<{
  /** Actions rendered at the end of the row or toolbar. */
  actions: Inventory1RowAction[]
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: Inventory1Labels
  /** Called with the action and the product when the user picks a row action. */
  onRowAction: (actionId: string, productId: string) => void
  /** The product of the row. */
  product: Inventory1Row
}>) {
  return (
    <Menu>
      <MenuTrigger
        aria-label={labels.rowActionsFor(product.name)}
        render={<Button size="icon-sm" variant="ghost" />}
      >
        <DotsThreeIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        {actions.map((action) => (
          <MenuItem
            key={action.id}
            onClick={() => onRowAction(action.id, product.id)}
            variant={action.destructive ? 'destructive' : undefined}
          >
            {action.label}
          </MenuItem>
        ))}
      </MenuPopup>
    </Menu>
  )
}
