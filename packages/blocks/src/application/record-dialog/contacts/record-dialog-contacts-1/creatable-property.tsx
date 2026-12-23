import {
  MagnifyingGlassIcon,
  type Icon as PhosphorIcon,
  PlusIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxSeparator,
  ComboboxTrigger,
  useComboboxFilter,
} from '@tc96/primitives/combobox'
import { PropertySurface } from '@tc96/patterns/properties/shared/property-surface'
import { useState } from 'react'
import type { RecordDialogContacts1CreatableLabels } from './types'

const isSameItem = (a: string, b: string) =>
  a.localeCompare(b, 'en-US', { sensitivity: 'base' }) === 0

/** A select property whose list also takes a new item typed by the user, reported through `onCreate`. It adds nothing to `items` itself. */
export function CreatableProperty({
  ariaLabel,
  icon: Icon,
  items,
  labels,
  onCreate,
  onValueChange,
  value,
}: Readonly<{
  /** Accessible name of the control. */
  ariaLabel: string
  /** Icon shown in the trigger. */
  icon: PhosphorIcon
  /** Items offered by the list. */
  items: readonly string[]
  /** Overrides for the visible texts, merged over the defaults. */
  labels: RecordDialogContacts1CreatableLabels
  /** Called with the values when the user submits; the app saves them. */
  onCreate: (item: string) => void
  /** Called with the chosen item, or `null` when it is cleared. */
  onValueChange: (item: string | null) => void
  /** The chosen item, or `null`. */
  value: string | null
}>) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const filter = useComboboxFilter({ sensitivity: 'base' })
  const draft = query.trim()
  const canCreate =
    draft !== '' && !items.some((item) => isSameItem(item, draft))
  const hasMatch = items.some((item) => filter.contains(item, query))

  const create = () => {
    if (!canCreate) return
    onCreate(draft)
    setOpen(false)
    setQuery('')
  }

  return (
    <Combobox
      autoHighlight
      filter={filter.contains}
      inputValue={query}
      items={items}
      onInputValueChange={setQuery}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) setQuery('')
      }}
      onValueChange={onValueChange}
      open={open}
      value={value}
    >
      <ComboboxTrigger
        aria-label={value ? `${ariaLabel}: ${value}` : ariaLabel}
        render={
          <PropertySurface muted={!value} render={<button type="button" />} />
        }
      >
        <Icon aria-hidden className="size-3.5" />
        <span className="truncate">{value ?? ariaLabel}</span>
      </ComboboxTrigger>
      <ComboboxPopup aria-label={ariaLabel} className="w-64">
        <ComboboxInput
          aria-label={labels.search}
          className="border-transparent! bg-transparent! shadow-none before:hidden has-focus-visible:ring-0"
          onKeyDown={(event) => {
            if (event.key !== 'Enter' || hasMatch || !canCreate) return
            event.preventDefault()
            create()
          }}
          placeholder={labels.searchPlaceholder}
          showTrigger={false}
          startAddon={<MagnifyingGlassIcon aria-hidden="true" />}
        />
        <ComboboxSeparator className="mx-0 my-0" />
        <ComboboxEmpty>{labels.empty}</ComboboxEmpty>
        <ComboboxList aria-label={labels.list}>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
        <ComboboxSeparator className="mx-0 my-0" />
        <div className="p-1">
          <Button
            className="w-full justify-start"
            disabled={!canCreate}
            onClick={create}
            size="sm"
            type="button"
            variant="ghost"
          >
            <PlusIcon aria-hidden />
            <span className="truncate">
              {canCreate ? labels.create(draft) : labels.createEmpty}
            </span>
          </Button>
        </div>
      </ComboboxPopup>
    </Combobox>
  )
}
