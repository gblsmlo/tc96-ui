'use client'

import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import {
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
} from '@tc96/primitives/select'
import { cn } from '@tc96/utils'
import { useState } from 'react'
import { emitChange, isEditable } from '../../shared/lib/property-change'
import {
  type PropertyChangeContext,
  type PropertyIcon,
  type PropertyOption,
  type PropertySelectDropdownPlacement,
  propertyToneClassName,
} from '../../shared/property-catalog'
import {
  defaultPropertyLabels,
  resolvePropertyLabels,
  type SelectPropertyLabels,
} from '../../shared/property-labels'
import { PropertySearchableSelectShell } from '../../shared/property-searchable-select-shell'
import {
  PropertySelectShell,
  propertySelectItemClassName,
} from '../../shared/property-select-shell'
import type { PropertyVariant } from '../../shared/property-surface'

export interface SelectPropertyGroup {
  label: string
  options: readonly PropertyOption[]
}

interface SelectPropertyBaseProps {
  ariaLabel: string
  value: string | null
  action?: (
    value: string | null,
    context: PropertyChangeContext<string | null>,
  ) => void
  allowEmpty?: boolean
  className?: string
  disabled?: boolean
  dropdownPlacement?: PropertySelectDropdownPlacement
  /** Shown before the value when the chosen option has no icon of its own, or nothing is chosen. */
  icon?: PropertyIcon
  labels?: Partial<SelectPropertyLabels>
  placeholder?: string
  readOnly?: boolean
  variant?: PropertyVariant
  /** Called with the searched text by the command that creates an option, under the list; needs `searchable`. */
  onCreate?: (search: string) => void
  onValueChange?: (value: string | null) => void
}

export type SelectPropertyItems =
  | {
      groups?: undefined
      options: readonly PropertyOption[]
      /** Opens the list with a search field; for a long list. */
      searchable?: boolean
    }
  | {
      groups: readonly SelectPropertyGroup[]
      options?: undefined
      searchable?: undefined
    }

export type SelectPropertyProps = SelectPropertyBaseProps & SelectPropertyItems

export function SelectProperty({
  action,
  allowEmpty = false,
  ariaLabel,
  className,
  disabled = false,
  dropdownPlacement,
  groups,
  icon,
  labels: labelOverrides,
  onCreate,
  onValueChange,
  options,
  placeholder,
  readOnly = false,
  searchable = false,
  value,
  variant = 'badge',
}: Readonly<SelectPropertyProps>) {
  const labels = resolvePropertyLabels(
    defaultPropertyLabels.select,
    labelOverrides,
  )
  const catalog = groups ? groups.flatMap((group) => group.options) : options
  const selectedOption =
    value === null ? undefined : catalog.find((o) => o.value === value)
  const emptyOption: PropertyOption | null = allowEmpty
    ? {
        icon: catalog.some((option) => option.icon)
          ? propertyIcons.empty
          : undefined,
        label: labels.emptyOption,
        tone: 'neutral',
        value: '',
      }
    : null
  const [chosenEmpty, setChosenEmpty] = useState(false)
  const [seenValue, setSeenValue] = useState(value)
  if (seenValue !== value) {
    setSeenValue(value)
    if (value !== null) setChosenEmpty(false)
  }
  const explicitEmpty = emptyOption !== null && value === null && chosenEmpty
  const absent = value === null && !explicitEmpty

  const currentLabel =
    selectedOption?.label ??
    (explicitEmpty
      ? emptyOption.label
      : value === null
        ? (placeholder ?? labels.fallback)
        : labels.fallback)

  const accessibleLabel = absent ? ariaLabel : `${ariaLabel}: ${currentLabel}`
  const items = emptyOption ? [emptyOption, ...catalog] : catalog

  const chosen = selectedOption ?? (explicitEmpty ? emptyOption : null)
  const editable = isEditable({ action, onValueChange, readOnly })
  const choose = (option: PropertyOption | null) => {
    if (!option) return
    const next = option.value === '' ? null : option.value
    setChosenEmpty(next === null)
    if (next === value) return
    emitChange({ action, onValueChange }, next, { previousValue: value })
  }
  const renderValue = () => (
    <SelectPropertyContent
      fallbackIcon={icon}
      label={currentLabel}
      option={chosen ?? undefined}
    />
  )

  if (searchable && editable) {
    return (
      <PropertySearchableSelectShell
        ariaLabel={accessibleLabel}
        className={className}
        createLabel={labels.create}
        disabled={disabled}
        dropdownPlacement={dropdownPlacement}
        emptyLabel={labels.empty}
        items={items}
        listLabel={ariaLabel}
        muted={absent}
        onCreate={onCreate}
        onValueChange={choose}
        renderOption={(option) => (
          <SelectPropertyContent label={option.label} option={option} />
        )}
        renderValue={renderValue}
        searchLabel={labels.search}
        value={chosen}
        variant={variant}
      />
    )
  }

  return (
    <PropertySelectShell
      ariaLabel={accessibleLabel}
      className={className}
      disabled={disabled}
      dropdownPlacement={dropdownPlacement}
      items={items}
      itemToStringLabel={(option) => option.label}
      itemToStringValue={(option) => option.value}
      muted={absent}
      onValueChange={choose}
      readOnly={!editable}
      variant={variant}
      renderValue={renderValue}
      value={chosen}
    >
      {emptyOption ? (
        <SelectItem className={propertySelectItemClassName} value={emptyOption}>
          <SelectPropertyContent
            label={emptyOption.label}
            option={emptyOption}
          />
        </SelectItem>
      ) : null}
      {groups
        ? groups.map((group) => (
            <SelectGroup key={group.label}>
              <SelectGroupLabel>{group.label}</SelectGroupLabel>
              {group.options.map((option) => (
                <SelectItem
                  key={option.value}
                  className={propertySelectItemClassName}
                  value={option}
                >
                  <SelectPropertyContent label={option.label} option={option} />
                </SelectItem>
              ))}
            </SelectGroup>
          ))
        : catalog.map((option) => (
            <SelectItem
              key={option.value}
              className={propertySelectItemClassName}
              value={option}
            >
              <SelectPropertyContent label={option.label} option={option} />
            </SelectItem>
          ))}
    </PropertySelectShell>
  )
}

function SelectPropertyContent({
  fallbackIcon,
  label,
  option,
}: Readonly<{
  fallbackIcon?: PropertyIcon
  label: string
  option?: PropertyOption
}>) {
  const Icon = option?.icon ?? fallbackIcon

  return (
    <span className="flex min-w-0 items-center gap-1.5">
      {option?.imageUrl ? (
        <img
          alt=""
          className="size-4 shrink-0 rounded-sm object-contain"
          data-slot="property-image"
          src={option.imageUrl}
        />
      ) : Icon ? (
        <Icon
          aria-hidden
          className={cn(
            'size-4',
            option?.tone ? propertyToneClassName[option.tone] : undefined,
          )}
          data-slot="property-icon"
          weight={option?.weight}
        />
      ) : null}
      <span className="truncate">{label}</span>
    </span>
  )
}
