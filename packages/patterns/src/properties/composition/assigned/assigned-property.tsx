'use client'

import {
  PersonProperty,
  PersonPropertyBadge,
  type PersonPropertyOption,
} from '../../display/person/index'
import type {
  PropertyChangeContext,
  PropertySelectDropdownPlacement,
} from '../../shared/property-catalog'
import {
  defaultPropertyAriaLabels,
  defaultPropertyPlaceholders,
} from '../../shared/property-labels'
import type { PropertyVariant } from '../../shared/property-surface'
import { usePatternTexts } from '../../../locale/use-pattern-texts'

export interface AssignedPropertyActionContext<
  TValue extends string = string,
> extends PropertyChangeContext<TValue | null> {
  option: PersonPropertyOption<TValue>
}

export interface AssignedPropertyProps<TValue extends string = string> {
  value: TValue | null
  options: readonly PersonPropertyOption<TValue>[]
  action?: (
    value: TValue,
    context: AssignedPropertyActionContext<TValue>,
  ) => void
  ariaLabel?: string
  className?: string
  disabled?: boolean
  dropdownPlacement?: PropertySelectDropdownPlacement
  placeholder?: string
  readOnly?: boolean
  variant?: PropertyVariant
  onValueChange?: (value: TValue) => void
}

export function AssignedProperty<TValue extends string = string>({
  action,
  ariaLabel: ariaLabelProp,
  dropdownPlacement,
  options,
  placeholder: placeholderProp,
  ...props
}: Readonly<AssignedPropertyProps<TValue>>) {
  const names = usePatternTexts('propertyNames', defaultPropertyAriaLabels)
  const placeholders = usePatternTexts(
    'propertyPlaceholders',
    defaultPropertyPlaceholders,
  )
  const ariaLabel = ariaLabelProp ?? names.assigned
  const placeholder = placeholderProp ?? placeholders.assigned
  return (
    <PersonProperty
      action={action}
      ariaLabel={ariaLabel}
      dropdownPlacement={dropdownPlacement}
      options={options}
      placeholder={placeholder}
      {...props}
    />
  )
}

export function AssignedPropertyBadge<TValue extends string = string>({
  className,
  option,
  placeholder: placeholderProp,
}: Readonly<{
  className?: string
  option: PersonPropertyOption<TValue> | null
  placeholder?: string
}>) {
  const placeholders = usePatternTexts(
    'propertyPlaceholders',
    defaultPropertyPlaceholders,
  )
  const placeholder = placeholderProp ?? placeholders.assigned
  return (
    <PersonPropertyBadge
      className={className}
      option={option}
      placeholder={placeholder}
    />
  )
}
