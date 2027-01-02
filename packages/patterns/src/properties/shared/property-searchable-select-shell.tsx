'use client'

import { MagnifyingGlassIcon, PlusIcon } from '@phosphor-icons/react'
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
} from '@tc96/primitives/combobox'
import { cn } from '@tc96/utils'
import { type ReactNode, useState } from 'react'
import type { PropertySelectDropdownPlacement } from './property-catalog'
import {
  propertyComboboxPopupClassName,
  propertySelectItemClassName,
} from './property-select-shell'
import { PropertySurface, type PropertyVariant } from './property-surface'

export interface PropertySearchableSelectShellProps<
  TOption extends { label: string; value: string },
> {
  ariaLabel: string
  emptyLabel: string
  items: readonly TOption[]
  listLabel: string
  onValueChange: (option: TOption | null) => void
  renderOption: (option: TOption) => ReactNode
  renderValue: () => ReactNode
  searchLabel: string
  value: TOption | null
  className?: string
  createLabel?: string
  disabled?: boolean
  dropdownPlacement?: PropertySelectDropdownPlacement
  muted?: boolean
  /** Called with the searched text by the command under the list; without it there is no command. */
  onCreate?: (search: string) => void
  variant?: PropertyVariant
}

export function PropertySearchableSelectShell<
  TOption extends { label: string; value: string },
>({
  ariaLabel,
  className,
  createLabel,
  disabled = false,
  dropdownPlacement,
  emptyLabel,
  items,
  listLabel,
  muted = false,
  onCreate,
  onValueChange,
  renderOption,
  renderValue,
  searchLabel,
  value,
  variant = 'badge',
}: Readonly<PropertySearchableSelectShellProps<TOption>>) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')

  return (
    <Combobox<TOption>
      autoHighlight
      isItemEqualToValue={(item, current) => item.value === current.value}
      items={items}
      itemToStringLabel={(option) => option.label}
      itemToStringValue={(option) => option.value}
      onInputValueChange={setSearch}
      onOpenChange={setOpen}
      onValueChange={onValueChange}
      open={open}
      value={value}
    >
      <ComboboxTrigger
        aria-label={ariaLabel}
        disabled={disabled}
        render={
          <PropertySurface
            className={cn('max-w-full', className)}
            muted={muted}
            render={<button type="button" />}
            variant={variant}
          />
        }
      >
        {renderValue()}
      </ComboboxTrigger>
      <ComboboxPopup
        {...dropdownPlacement}
        aria-label={listLabel}
        className={propertyComboboxPopupClassName}
      >
        <ComboboxInput
          aria-label={searchLabel}
          className="border-transparent! bg-transparent! shadow-none before:hidden has-focus-visible:ring-0"
          placeholder={searchLabel}
          showTrigger={false}
          startAddon={<MagnifyingGlassIcon aria-hidden="true" />}
        />
        <ComboboxSeparator className="mx-0 my-0" />
        <ComboboxEmpty>{emptyLabel}</ComboboxEmpty>
        <ComboboxList aria-label={listLabel}>
          {(option: TOption) => (
            <ComboboxItem
              className={propertySelectItemClassName}
              key={option.value}
              value={option}
            >
              {renderOption(option)}
            </ComboboxItem>
          )}
        </ComboboxList>
        {onCreate ? (
          <>
            <ComboboxSeparator className="mx-0 my-0" />
            <div className="p-1">
              <Button
                className="w-full justify-start"
                onClick={() => {
                  setOpen(false)
                  onCreate(search.trim())
                }}
                size="sm"
                variant="ghost"
              >
                <PlusIcon aria-hidden="true" />
                {createLabel}
              </Button>
            </div>
          </>
        ) : null}
      </ComboboxPopup>
    </Combobox>
  )
}
