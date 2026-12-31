'use client'

import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import {
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
} from '@tc96/primitives/select'
import { useState } from 'react'
import { emitChange, isEditable } from '../../shared/lib/property-change'
import type {
  PropertyChangeContext,
  PropertyIcon,
  PropertyOption,
  PropertySelectDropdownPlacement,
} from '../../shared/property-catalog'
import {
  defaultPropertyLabels,
  resolvePropertyLabels,
  type SelectPropertyLabels,
} from '../../shared/property-labels'
import { PropertyOptionContent } from '../../shared/property-option-content'
import { PropertySearchableSelectShell } from '../../shared/property-searchable-select-shell'
import {
  PropertySelectShell,
  propertySelectItemClassName,
} from '../../shared/property-select-shell'
import type { PropertyVariant } from '../../shared/property-surface'
import { usePatternTexts } from '../../../locale/use-pattern-texts'

export interface SelectPropertyGroup {
  label: string
  options: readonly PropertyOption[]
}

interface SelectPropertyBaseProps {
  /** Prefixes the label of the value in the accessible name. */
  ariaLabel: string
  value: string | null
  action?: (
    value: string | null,
    context: PropertyChangeContext<string | null>,
  ) => void
  /** Adds an option at the top of the list that reports `null`. */
  allowEmpty?: boolean
  className?: string
  disabled?: boolean
  dropdownPlacement?: PropertySelectDropdownPlacement
  /** Shown before the value when the chosen option has no icon of its own, or nothing is chosen. */
  icon?: PropertyIcon
  labels?: Partial<SelectPropertyLabels>
  placeholder?: string
  /** Keeps the look, with no list to open. */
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
  const texts = usePatternTexts('properties', defaultPropertyLabels)
  const labels = resolvePropertyLabels(texts.select, labelOverrides)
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
    <PropertyOptionContent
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
          <PropertyOptionContent label={option.label} option={option} />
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
          <PropertyOptionContent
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
                  <PropertyOptionContent label={option.label} option={option} />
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
              <PropertyOptionContent label={option.label} option={option} />
            </SelectItem>
          ))}
    </PropertySelectShell>
  )
}
