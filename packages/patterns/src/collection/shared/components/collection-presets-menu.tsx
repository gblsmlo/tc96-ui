'use client'

import { CaretDownIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { Menu, MenuPopup } from '@tc96/primitives/menu'
import type { ReactElement, ReactNode } from 'react'
import { CollectionToolbarMenuTrigger } from '../../../collection-toolbar/components/collection-toolbar-menu-trigger'

export interface PresetsMenuProps {
  /** Menu content, usually the preset items. */
  children: ReactNode
  /** Extra classes for the trigger. */
  className?: string
  /** Number shown in the badge of the trigger. */
  count: number
  /** Accessible label of the count badge. */
  countLabel?: string
  /** Text of the trigger. */
  label: string
}

/** Trigger with a count badge that opens the menu of saved presets of the collection. */
export function PresetsMenu({
  children,
  className,
  count,
  countLabel,
  label,
}: Readonly<PresetsMenuProps>): ReactElement {
  const normalizedCount = Math.max(0, count)

  return (
    <Menu>
      <CollectionToolbarMenuTrigger className={className}>
        <span className="min-w-0 truncate font-medium">{label}</span>
        <Badge
          aria-label={
            countLabel ??
            `${normalizedCount} ${normalizedCount === 1 ? 'item' : 'items'}`
          }
          variant="secondary"
        >
          {normalizedCount}
        </Badge>
        <CaretDownIcon aria-hidden="true" />
      </CollectionToolbarMenuTrigger>
      <MenuPopup align="start" className="w-56">
        {children}
      </MenuPopup>
    </Menu>
  )
}
