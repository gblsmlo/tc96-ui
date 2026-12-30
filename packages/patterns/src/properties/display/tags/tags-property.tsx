'use client'

import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { cn } from '@tc96/utils'
import { useMemo } from 'react'
import { emitChange, isEditable } from '../../shared/lib/property-change'
import { resolveOptions } from '../../shared/lib/property-options'
import type {
  PropertyIcon,
  PropertyListChangeContext,
  PropertyMultiSelectDropdownPlacement,
  PropertyOption,
} from '../../shared/property-catalog'
import {
  defaultPropertyAriaLabels,
  defaultPropertyLabels,
  defaultPropertyPlaceholders,
  resolvePropertyLabels,
  type TagsPropertyLabels,
} from '../../shared/property-labels'
import { PropertyMultiSelectShell } from '../../shared/property-multi-select-shell'
import { PropertyOptionContent } from '../../shared/property-option-content'
import { PropertyRow } from '../../shared/property-row'
import {
  PropertySurface,
  type PropertyVariant,
} from '../../shared/property-surface'
import { usePatternTexts } from '../../../locale/use-pattern-texts'

export interface TagsPropertyProps<TValue extends string = string> {
  value: readonly TValue[]
  options: readonly PropertyOption<TValue>[]
  action?: (
    value: readonly TValue[],
    context: PropertyListChangeContext<PropertyOption<TValue>, TValue>,
  ) => void
  /** `false` keeps the last choice: it cannot be cleared. */
  allowEmpty?: boolean
  /** Names the row and the list, and prefixes the count. */
  ariaLabel?: string
  className?: string
  disabled?: boolean
  /** `chips` shows each choice, `count` their number and `summary` their names in one line; the last two open the list from one button. */
  display?: 'chips' | 'count' | 'summary'
  dropdownPlacement?: PropertyMultiSelectDropdownPlacement
  /** Shown before the value; in `summary`, a single choice shows its own. Defaults to the tag. */
  icon?: PropertyIcon
  /** Shows a status line at the top of the open list. */
  isLoading?: boolean
  labels?: Partial<TagsPropertyLabels>
  /** Shown by the read-only chips while no tag is applied. */
  placeholder?: string
  readOnly?: boolean
  variant?: PropertyVariant
  onValueChange?: (value: readonly TValue[]) => void
}

export function TagsProperty<TValue extends string = string>({
  action,
  allowEmpty,
  ariaLabel: ariaLabelProp,
  className,
  disabled = false,
  display = 'chips',
  dropdownPlacement,
  icon = propertyIcons.tags,
  isLoading = false,
  labels: labelOverrides,
  onValueChange,
  options,
  placeholder: placeholderProp,
  readOnly = false,
  value,
  variant = 'plain',
}: Readonly<TagsPropertyProps<TValue>>) {
  const texts = usePatternTexts('properties', defaultPropertyLabels)
  const names = usePatternTexts('propertyNames', defaultPropertyAriaLabels)
  const placeholders = usePatternTexts(
    'propertyPlaceholders',
    defaultPropertyPlaceholders,
  )
  const ariaLabel = ariaLabelProp ?? names.tags
  const placeholder = placeholderProp ?? placeholders.tags
  const labels = resolvePropertyLabels(texts.tags, labelOverrides)
  const selectedOptions = useMemo(
    () => resolveOptions(options, value),
    [options, value],
  )

  const compact = display !== 'chips'
  const isEmpty = selectedOptions.length === 0
  const compactText =
    display === 'count'
      ? labels.count(selectedOptions.length)
      : selectedOptions.map((option) => option.label).join(', ') || placeholder
  const onlyOption =
    display === 'summary' && value.length === 1
      ? options.find((option) => option.value === value[0])
      : undefined
  const Icon = onlyOption?.icon ?? icon
  const compactContent = (
    <>
      <Icon aria-hidden="true" className="size-4 shrink-0" />
      <span
        className={cn(
          'tabular-nums',
          display === 'count' ? 'shrink-0' : 'truncate',
        )}
      >
        {compactText}
      </span>
    </>
  )

  if (!isEditable({ action, onValueChange, readOnly })) {
    return (
      <PropertyRow
        ariaLabel={ariaLabel}
        className={cn('flex flex-wrap gap-1', className)}
        data-display={display}
        slot="tags-property"
        variant={variant}
      >
        {compact ? (
          <PropertySurface muted={isEmpty} variant={variant}>
            {compactContent}
          </PropertySurface>
        ) : selectedOptions.length > 0 ? (
          selectedOptions.map((option) => (
            <PropertySurface key={option.value} variant={variant}>
              {option.label}
            </PropertySurface>
          ))
        ) : (
          <PropertySurface className="text-muted-foreground" variant={variant}>
            {placeholder}
          </PropertySurface>
        )}
      </PropertyRow>
    )
  }

  return (
    <div
      className={cn(
        compact ? 'flex min-w-0 items-center' : 'min-w-0 w-full',
        className,
      )}
      data-display={display}
      data-slot="tags-property"
      data-variant={variant}
    >
      <PropertyMultiSelectShell
        addIcon={icon}
        addLabel={labels.add}
        allowEmpty={allowEmpty}
        ariaLabel={ariaLabel}
        disabled={disabled}
        dropdownPlacement={dropdownPlacement}
        emptyLabel={labels.empty}
        isLoading={isLoading}
        loadingLabel={labels.loading}
        onChange={(nextValue, change) =>
          emitChange({ action, onValueChange }, nextValue, change)
        }
        options={options}
        placeholder={labels.add}
        removeLabel={(option) => `${labels.remove} ${option.label}`}
        renderChip={(option) => option.label}
        renderOption={(option) => (
          <PropertyOptionContent label={option.label} option={option} />
        )}
        renderTrigger={
          compact
            ? ({ anchorRef, open }) => (
                <PropertySurface
                  aria-label={`${ariaLabel}: ${compactText}`}
                  muted={isEmpty}
                  render={
                    <button
                      disabled={disabled}
                      onClick={open}
                      ref={anchorRef}
                      type="button"
                    />
                  }
                  variant={variant}
                >
                  {compactContent}
                </PropertySurface>
              )
            : undefined
        }
        selectedOptions={selectedOptions}
        value={value}
        variant={variant}
      />
    </div>
  )
}
