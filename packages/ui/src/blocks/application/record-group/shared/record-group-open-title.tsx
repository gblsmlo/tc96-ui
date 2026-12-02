'use client'

import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'

export interface RecordGroupOpenTitleProps {
  /** Title text of the row. */
  children: ReactNode
  /** Extra classes for the button. */
  className?: string
  /** Called when the title is pressed. */
  onClick: () => void
}

/** A truncating text button that opens a row of a record group, used as the title of a `RecordGroupItem`. It renders a native button and never navigates or fetches. */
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
