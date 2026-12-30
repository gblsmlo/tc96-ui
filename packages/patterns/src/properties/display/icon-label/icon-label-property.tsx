'use client'

import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'
import type { PropertyIcon } from '../../shared/property-catalog'
import {
  PropertySurface,
  type PropertySurfaceProps,
  type PropertyVariant,
} from '../../shared/property-surface'
import {
  PropertyTrailing,
  type PropertyTrailingVisibility,
} from '../../shared/property-trailing'

export interface IconLabelPropertyProps {
  label: ReactNode
  /** Prefixes the label in the accessible name. Without it, the surface is unnamed. */
  ariaLabel?: string
  className?: string
  icon?: PropertyIcon
  iconClassName?: string
  /** Drawn before the icon. */
  leading?: ReactNode
  /** The empty look. */
  muted?: boolean
  render?: PropertySurfaceProps['render']
  /** Drawn after the label. */
  trailing?: ReactNode
  /** `hover` hides `trailing` until the property is hovered or focused by keyboard; a touch screen always shows it. By default `hover` on `plain` and `always` on `badge`. */
  trailingVisibility?: PropertyTrailingVisibility
  variant?: PropertyVariant
}

export function IconLabelProperty({
  ariaLabel,
  className,
  icon: Icon,
  iconClassName,
  label,
  leading,
  muted = false,
  render,
  trailing,
  variant = 'badge',
  trailingVisibility = variant === 'plain' ? 'hover' : 'always',
}: Readonly<IconLabelPropertyProps>) {
  return (
    <PropertySurface
      aria-label={
        ariaLabel
          ? `${ariaLabel}: ${typeof label === 'string' ? label : ''}`.trim()
          : undefined
      }
      className={cn('max-w-full', trailing && 'group/property', className)}
      data-hover-reveal={
        trailing && trailingVisibility === 'hover' ? '' : undefined
      }
      muted={muted}
      render={render}
      {...(trailing && ariaLabel ? { role: 'group' } : {})}
      variant={variant}
    >
      {leading}
      {Icon ? (
        <Icon
          aria-hidden
          className={cn('size-4', iconClassName)}
          data-slot="property-icon"
        />
      ) : null}
      <span className="truncate">{label}</span>
      <PropertyTrailing visibility={trailingVisibility}>
        {trailing}
      </PropertyTrailing>
    </PropertySurface>
  )
}
