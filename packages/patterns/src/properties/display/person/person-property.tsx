'use client'

import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { SelectItem } from '@tc96/primitives/select'
import { cn } from '@tc96/utils'
import { emitChange, isEditable } from '../../shared/lib/property-change'
import { resolveOption } from '../../shared/lib/property-options'
import type {
  PropertyChangeContext,
  PropertySelectDropdownPlacement,
} from '../../shared/property-catalog'
import {
  defaultPropertyAriaLabels,
  defaultPropertyPlaceholders,
} from '../../shared/property-labels'
import {
  PropertySelectShell,
  propertySelectItemClassName,
} from '../../shared/property-select-shell'
import {
  PropertySurface,
  type PropertyVariant,
} from '../../shared/property-surface'
import {
  PersonAvatar,
  type PersonAvatarSize,
  PersonOptionContent,
  type PersonPropertyOption,
} from './person-option-content'
import { usePatternTexts } from '../../../locale/use-pattern-texts'

export type { PersonPropertyOption }

export interface PersonPropertyActionContext<
  TValue extends string = string,
> extends PropertyChangeContext<TValue | null> {
  option: PersonPropertyOption<TValue>
}

export interface PersonPropertyProps<TValue extends string = string> {
  value: TValue | null
  options: readonly PersonPropertyOption<TValue>[]
  action?: (value: TValue, context: PersonPropertyActionContext<TValue>) => void
  /** Prefixes the name of the person in the accessible name. */
  ariaLabel?: string
  /** Size of the avatar in the value. Without it, 16px, as the icons of the other properties. A size above `sm` (24px) does not fit the surface. */
  avatarSize?: PersonAvatarSize
  className?: string
  disabled?: boolean
  display?: 'avatar' | 'full'
  dropdownPlacement?: PropertySelectDropdownPlacement
  /** Shown and named while no one is set. */
  placeholder?: string
  /** Keeps the look, with no list to open. */
  readOnly?: boolean
  variant?: PropertyVariant
  onValueChange?: (value: TValue) => void
}

export function PersonProperty<TValue extends string = string>({
  action,
  ariaLabel,
  avatarSize,
  className,
  disabled = false,
  display = 'full',
  dropdownPlacement,
  onValueChange,
  options,
  placeholder: placeholderProp,
  readOnly = false,
  value,
  variant = 'badge',
}: Readonly<PersonPropertyProps<TValue>>) {
  const names = usePatternTexts('propertyNames', defaultPropertyAriaLabels)
  const placeholders = usePatternTexts(
    'propertyPlaceholders',
    defaultPropertyPlaceholders,
  )
  const placeholder = placeholderProp ?? placeholders.person
  const selectedOption = value ? resolveOption(options, value) : null
  const accessibleLabel = ariaLabel ?? names.person

  return (
    <PropertySelectShell
      ariaLabel={`${accessibleLabel}: ${selectedOption?.label ?? placeholder}`}
      className={className}
      disabled={disabled}
      dropdownPlacement={dropdownPlacement}
      items={options}
      itemToStringLabel={(option) => option.label}
      itemToStringValue={(option) => option.value}
      onValueChange={(option) => {
        if (option && option.value !== value) {
          emitChange({ action, onValueChange }, option.value, {
            option,
            previousValue: value,
          })
        }
      }}
      muted={!selectedOption}
      readOnly={!isEditable({ action, onValueChange, readOnly })}
      renderValue={(option) => (
        <PersonPropertyContent
          avatarSize={avatarSize}
          display={display}
          option={option}
          placeholder={placeholder}
        />
      )}
      variant={variant}
      value={selectedOption}
    >
      {options.map((option) => (
        <SelectItem
          aria-label={option.label}
          key={option.value}
          className={propertySelectItemClassName}
          value={option}
        >
          <PersonPropertyContent
            avatarSize="sm"
            option={option}
            placeholder={placeholder}
          />
        </SelectItem>
      ))}
    </PropertySelectShell>
  )
}

export function PersonPropertyBadge<TValue extends string = string>({
  ariaLabel,
  className,
  display = 'full',
  option,
  placeholder: placeholderProp,
  variant = 'badge',
}: Readonly<{
  ariaLabel?: string
  className?: string
  display?: 'avatar' | 'full'
  option: PersonPropertyOption<TValue> | null
  placeholder?: string
  variant?: PropertyVariant
}>) {
  const placeholders = usePatternTexts(
    'propertyPlaceholders',
    defaultPropertyPlaceholders,
  )
  const placeholder = placeholderProp ?? placeholders.person
  return (
    <PropertySurface
      aria-label={ariaLabel}
      className={cn('max-w-full', className)}
      muted={!option}
      variant={variant}
    >
      <PersonPropertyContent
        display={display}
        option={option}
        placeholder={placeholder}
      />
    </PropertySurface>
  )
}

function PersonPropertyContent<TValue extends string = string>({
  avatarSize,
  display,
  option,
  placeholder,
}: Readonly<{
  avatarSize?: PersonAvatarSize
  display?: 'avatar' | 'full'
  option: PersonPropertyOption<TValue> | null
  placeholder: string
}>) {
  if (display === 'avatar') {
    return <PersonAvatar option={option} size={avatarSize} />
  }

  if (!option) {
    const AddIcon = propertyIcons.personAdd

    return (
      <span className="flex min-w-0 items-center gap-1.5 text-muted-foreground">
        <AddIcon aria-hidden className="size-4" />
        <span className="truncate">{placeholder}</span>
      </span>
    )
  }

  return <PersonOptionContent option={option} size={avatarSize} />
}
