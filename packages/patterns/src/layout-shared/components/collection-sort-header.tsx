'use client'

import {
  CaretDownIcon,
  CaretUpDownIcon,
  CaretUpIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'

export interface CollectionSortHeaderProps {
  align?: 'center' | 'end' | 'start' | undefined
  ariaLabel?: string
  direction: 'asc' | 'desc' | false
  label: ReactNode
  onSort: () => void
}

const directionIcons = {
  asc: CaretUpIcon,
  desc: CaretDownIcon,
} as const

const alignClasses = {
  center: 'max-w-full',
  end: '-me-2.5 max-w-[calc(100%+--spacing(2.5))]',
  start: '-ms-2.5 max-w-[calc(100%+--spacing(2.5))]',
} as const

export function CollectionSortHeader({
  align = 'start',
  ariaLabel,
  direction,
  label,
  onSort,
}: Readonly<CollectionSortHeaderProps>) {
  const Icon = direction ? directionIcons[direction] : CaretUpDownIcon
  return (
    <Button
      aria-label={ariaLabel}
      className={cn(
        'min-w-0 shrink text-muted-foreground [&>svg]:me-0! hover:text-foreground data-sorted:text-foreground',
        alignClasses[align],
      )}
      data-slot="collection-sort-header"
      data-sorted={direction || undefined}
      onClick={onSort}
      size="sm"
      type="button"
      variant="ghost"
    >
      <span className="truncate">{label}</span>
      <Icon aria-hidden="true" />
    </Button>
  )
}
