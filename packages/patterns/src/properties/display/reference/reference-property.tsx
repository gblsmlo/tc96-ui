'use client'

import {
  type ReferencePropertyKind,
  referenceKindIcons,
} from '@tc96/primitives/lib/vocabulary'
import type { PropertyVariant } from '../../shared/property-surface'
import { IconLabelProperty } from '../icon-label/icon-label-property'

export type { ReferencePropertyKind }

export interface ReferencePropertyProps {
  label: string
  /** With text, the chip reads as one image named `<ariaLabel>: <label>`. */
  ariaLabel?: string
  className?: string
  /** Picks the icon. */
  kind?: ReferencePropertyKind
  variant?: PropertyVariant
}

export function ReferenceProperty({
  ariaLabel,
  className,
  kind = 'record',
  label,
  variant = 'badge',
}: Readonly<ReferencePropertyProps>) {
  return (
    <IconLabelProperty
      ariaLabel={ariaLabel}
      className={className}
      icon={referenceKindIcons[kind]}
      label={label}
      variant={variant}
    />
  )
}
