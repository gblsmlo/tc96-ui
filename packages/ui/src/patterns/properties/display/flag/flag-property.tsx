'use client'

import type { PropertyIcon } from '../../shared/property-catalog'
import type { PropertyVariant } from '../../shared/property-surface'
import { IconLabelProperty } from '../icon-label/icon-label-property'

/** Props of `FlagProperty`. */
export interface FlagPropertyProps {
  /** Whether the flag is on. */
  active: boolean
  /** Text shown while the flag is active. */
  label: string
  /** Icon shown while active. */
  activeIcon?: PropertyIcon
  /** Accessible name. The trigger reads `<ariaLabel>: <value>` and a read-only value reads as an image with this name. */
  ariaLabel?: string
  /** Classes added to the root element. */
  className?: string
  /** Classes added to the icon. */
  iconClassName?: string
  /** Text shown while inactive and `showInactive` is set. */
  inactiveLabel?: string
  /** Icon shown while inactive and `showInactive` is set. */
  inactiveIcon?: PropertyIcon
  /** Renders the flag also while inactive. */
  showInactive?: boolean
  /** `badge` fills the surface; `plain` draws inline text with no fill. */
  variant?: PropertyVariant
}

/** A read-only yes or no marker: an icon and a label, shown only when active unless `showInactive` is set. */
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
