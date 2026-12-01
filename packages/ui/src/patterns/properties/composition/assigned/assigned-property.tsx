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

/** Change context of `AssignedProperty`: the previous value and the picked option. */
export interface AssignedPropertyActionContext<TValue extends string = string>
  extends PropertyChangeContext<TValue | null> {
  /** The option the user picked. */
  option: PersonPropertyOption<TValue>
}

/** Props of `AssignedProperty`. */
export interface AssignedPropertyProps<TValue extends string = string> {
  /** Id of the assigned person, or `null` when no one is assigned. */
  value: TValue | null
  /** People that can be assigned. */
  options: readonly PersonPropertyOption<TValue>[]
  /** Called with the picked id and a context that carries `previousValue` and the picked `option`; runs instead of `onValueChange` when both are set. */
  action?: (
    value: TValue,
    context: AssignedPropertyActionContext<TValue>,
  ) => void
  /** Accessible name. The trigger reads `<ariaLabel>: <value>` and a read-only value reads as an image with this name. */
  ariaLabel?: string
  /** Classes added to the root element. */
  className?: string
  /** Disables the trigger so it does not open or change. */
  disabled?: boolean
  /** Moves the popup against its trigger; each field wins over the display's default. */
  dropdownPlacement?: PropertySelectDropdownPlacement
  /** Text shown while there is no value; it also names the empty add button. */
  placeholder?: string
  /** Shows the value without letting it change. */
  readOnly?: boolean
  /** `badge` fills the surface; `plain` draws inline text with no fill. */
  variant?: PropertyVariant
  /** Called with the next value when the user changes it. */
  onValueChange?: (value: TValue) => void
}

/** A `PersonProperty` with the defaults of an assignee: the avatar and name, and an empty state that asks to assign someone. */
export function AssignedProperty<TValue extends string = string>({
  action,
  ariaLabel = defaultPropertyAriaLabels.assigned,
  dropdownPlacement,
  options,
  placeholder = defaultPropertyPlaceholders.assigned,
  ...props
}: Readonly<AssignedPropertyProps<TValue>>) {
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

/** The `AssignedProperty` value on a `badge` surface. */
export function AssignedPropertyBadge<TValue extends string = string>({
  className,
  option,
  placeholder = defaultPropertyPlaceholders.assigned,
}: Readonly<{
  className?: string
  option: PersonPropertyOption<TValue> | null
  placeholder?: string
}>) {
  return (
    <PersonPropertyBadge
      className={className}
      option={option}
      placeholder={placeholder}
    />
  )
}
