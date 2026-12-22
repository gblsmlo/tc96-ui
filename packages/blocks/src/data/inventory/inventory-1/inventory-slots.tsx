import { CheckCircleIcon, PencilSimpleIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Input } from '@tc96/primitives/input'
import type { CollectionSlotProps } from '@tc96/patterns/collection/parts'
import type { inventory1Definition } from './inventory-1-definition'
import type { InventoryPartsOptions } from './types'

type InventorySlotProps = CollectionSlotProps<
  typeof inventory1Definition,
  InventoryPartsOptions
>

/** The search field of the toolbar, drawn only when `options.search` is set: it shows that text and reports the `search` event on every keystroke. */
export function InventorySearch({
  options,
  report,
  texts,
}: InventorySlotProps) {
  if (options.search === undefined) return null
  return (
    <Input
      aria-label={texts.search}
      className="w-40 max-w-64 sm:w-64"
      data-slot="inventory-search"
      onChange={(event) =>
        report({ event: 'search', payload: event.target.value, type: 'event' })
      }
      placeholder={texts.search}
      type="search"
      value={options.search}
    />
  )
}

/** The save bar below the table, drawn only when `options.unsavedCount` is set: the unsaved count, Descartar and Salvar alterações, which report the `discard` and `save` events. */
export function InventorySaveBar({
  options,
  report,
  texts,
}: InventorySlotProps) {
  const { saving, unsavedCount: count } = options
  if (count === undefined) return null
  const Icon = count === 0 ? CheckCircleIcon : PencilSimpleIcon
  const unsaved =
    count === 1 ? texts.unsavedChanges.one : texts.unsavedChanges.other

  return (
    <div
      className="flex flex-wrap items-center justify-between gap-3"
      data-dirty={count > 0 || undefined}
      data-slot="inventory-footer"
    >
      <output
        aria-live="polite"
        className="inline-flex items-center gap-1.5 text-muted-foreground text-sm"
      >
        <Icon
          aria-hidden="true"
          className={
            count === 0
              ? 'size-4 text-success-foreground'
              : 'size-4 text-warning-foreground'
          }
        />
        {count === 0
          ? texts.allSaved
          : unsaved.replace('{count}', String(count))}
      </output>
      <div className="flex items-center gap-2">
        <Button
          disabled={count === 0 || saving}
          onClick={() =>
            report({ event: 'discard', payload: null, type: 'event' })
          }
          size="sm"
          variant="outline"
        >
          {texts.discard}
        </Button>
        <Button
          disabled={count === 0}
          loading={saving}
          onClick={() =>
            report({ event: 'save', payload: null, type: 'event' })
          }
          size="sm"
        >
          {texts.save}
        </Button>
      </div>
    </div>
  )
}
