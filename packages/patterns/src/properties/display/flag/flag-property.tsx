'use client'

import type { PropertyIcon } from '../../shared/property-catalog'
import type { PropertyVariant } from '../../shared/property-surface'
import { IconLabelProperty } from '../icon-label/icon-label-property'

export interface FlagPropertyProps {
  active: boolean
  /** Shown while `active`. */
  label: string
  activeIcon?: PropertyIcon
  /** Prefixes the label in the accessible name. Without it, the flag is unnamed. */
  ariaLabel?: string
  className?: string
  iconClassName?: string
  /** Shown while not `active`; falls back to `label`. */
  inactiveLabel?: string
  inactiveIcon?: PropertyIcon
  /** Renders the flag while not `active`, instead of nothing. */
  showInactive?: boolean
  variant?: PropertyVariant
}

export function FlagProperty({
  active,
  activeIcon,
  ariaLabel,
  className,
  iconClassName,
  inactiveIcon,
  inactiveLabel,
  label,
  showInactive = false,
  variant = 'badge',
}: Readonly<FlagPropertyProps>) {
  if (!active && !showInactive) return null

  return (
    <IconLabelProperty
      ariaLabel={ariaLabel}
      className={className}
      icon={active ? activeIcon : inactiveIcon}
      iconClassName={iconClassName}
      label={active ? label : (inactiveLabel ?? label)}
      variant={variant}
    />
  )
}
