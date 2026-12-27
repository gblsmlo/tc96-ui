'use client'

import { MagnifyingGlassIcon } from '@phosphor-icons/react'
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
import type { ReactNode } from 'react'
import type { PropertySelectDropdownPlacement } from './property-catalog'
import { propertySelectItemClassName } from './property-select-shell'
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
  disabled?: boolean
  dropdownPlacement?: PropertySelectDropdownPlacement
  muted?: boolean
  variant?: PropertyVariant
}

export function PropertySearchableSelectShell<
  TOption extends { label: string; value: string },
>({
  ariaLabel,
  className,
  disabled = false,
  dropdownPlacement,
  emptyLabel,
  items,
  listLabel,
  muted = false,
  onValueChange,
  renderOption,
  renderValue,
  searchLabel,
  value,
  variant = 'badge',
}: Readonly<PropertySearchableSelectShellProps<TOption>>) {
  return (
    <Combobox<TOption>
      autoHighlight
      isItemEqualToValue={(item, current) => item.value === current.value}
      items={items}
      itemToStringLabel={(option) => option.label}
      itemToStringValue={(option) => option.value}
      onValueChange={onValueChange}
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
        className="w-max max-w-[calc(100vw-2rem)]"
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
      </ComboboxPopup>
    </Combobox>
  )
}
