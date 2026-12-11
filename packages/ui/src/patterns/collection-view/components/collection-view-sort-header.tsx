'use client'

import {
  CaretDownIcon,
  CaretUpDownIcon,
  CaretUpIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/ui/button'

export interface CollectionViewSortHeaderProps {
  align: 'end' | 'start' | undefined
  direction: 'asc' | 'desc' | false
  label: string
  onSort: () => void
}

const directionIcons = {
  asc: CaretUpIcon,
  desc: CaretDownIcon,
} as const

export function CollectionViewSortHeader({
  align,
  direction,
  label,
  onSort,
}: Readonly<CollectionViewSortHeaderProps>) {
  const Icon = direction ? directionIcons[direction] : CaretUpDownIcon
  return (
    <Button
      className={
        align === 'end'
          ? '-me-[calc(--spacing(2)-1px)]'
          : '-ms-[calc(--spacing(2)-1px)]'
      }
      data-slot="collection-view-sort-header"
      data-sorted={direction || undefined}
      onClick={onSort}
      size="xs"
      type="button"
      variant="ghost"
    >
      {label}
      <Icon
        aria-hidden="true"
        className={direction ? undefined : 'text-muted-foreground'}
      />
    </Button>
  )
}
