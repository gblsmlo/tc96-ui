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
import type { RecordDialogLegal1Labels } from './types'

const MAX_LENGTH = 120

const isSameItem = (a: string, b: string) =>
  a.localeCompare(b, 'en-US', { sensitivity: 'base' }) === 0

interface LegalRecordCreatableProps {
  ariaLabel: string
  icon: PhosphorIcon
  items: readonly string[]
  labels: RecordDialogLegal1Labels['creatable']
  onValueChange: (item: string | null) => void
  placeholder: string
  value: string | null
}

/** A combobox that lists the given items, plus the ones the user types, and reports the chosen one. Internal to `RecordDialogLegal1`. */
export function LegalRecordCreatable({
  ariaLabel,
  icon: Icon,
  items: catalog,
  labels,
  onValueChange,
  placeholder,
  value,
}: Readonly<LegalRecordCreatableProps>) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [created, setCreated] = useState<readonly string[]>([])
  const filter = useComboboxFilter({ sensitivity: 'base' })
  const items = [
    ...new Set([...catalog, ...created, ...(value ? [value] : [])]),
  ]
  const draft = query.trim()
  const canCreate =
    draft !== '' &&
    draft.length <= MAX_LENGTH &&
    !items.some((item) => isSameItem(item, draft))
  const hasMatch = items.some((item) => filter.contains(item, query))

  const create = () => {
    if (!canCreate) return
    setCreated((current) => [...current, draft])
    onValueChange(draft)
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
          <PropertySurface
            muted={!value}
            render={<button type="button" />}
            variant="plain"
          />
        }
      >
        <Icon aria-hidden className="size-3.5" />
        <span className="truncate">{value ?? placeholder}</span>
      </ComboboxTrigger>
      <ComboboxPopup aria-label={ariaLabel} className="w-64">
        <ComboboxInput
          aria-label={labels.search}
          className="border-transparent! bg-transparent! shadow-none before:hidden has-focus-visible:ring-0"
          maxLength={MAX_LENGTH}
          onKeyDown={(event) => {
            if (event.key !== 'Enter' || hasMatch || !canCreate) return
            event.preventDefault()
            create()
          }}
          placeholder={labels.search}
          showTrigger={false}
          startAddon={<MagnifyingGlassIcon aria-hidden="true" />}
        />
        <ComboboxSeparator className="mx-0 my-0" />
        <ComboboxEmpty>{labels.empty}</ComboboxEmpty>
        <ComboboxList aria-label={ariaLabel}>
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
