'use client'

import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'

export interface RecordGroupOpenTitleProps {
  children: ReactNode
  className?: string
  onClick: () => void
}

export function RecordGroupOpenTitle({
  children,
  className,
  onClick,
}: Readonly<RecordGroupOpenTitleProps>) {
  return (
    <button
      className={cn(
        'max-w-full truncate rounded-sm text-start outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className,
      )}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  )
}
