'use client'

import {
  type ReferencePropertyKind,
  referenceKindIcons,
} from '@tc96/ui/lib/vocabulary'
import type { PropertyVariant } from '../../shared/property-surface'
import { IconLabelProperty } from '../icon-label/icon-label-property'

export type { ReferencePropertyKind }

/** Props of `ReferenceProperty`. */
export interface ReferencePropertyProps {
  /** Name of the referenced record. */
  label: string
  /** Accessible name. The trigger reads `<ariaLabel>: <value>` and a read-only value reads as an image with this name. */
  ariaLabel?: string
  /** Classes added to the root element. */
  className?: string
  /** Kind of the referenced record, which picks the icon. */
  kind?: ReferencePropertyKind
  /** `badge` fills the surface; `plain` draws inline text with no fill. */
  variant?: PropertyVariant
}

/** A read-only reference to another record, with an icon for its kind. */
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
