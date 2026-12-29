import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'

export function StatCaption({
  alert = false,
  children,
  value,
}: Readonly<{ alert?: boolean; children?: ReactNode; value?: ReactNode }>) {
  return (
    <p className="flex min-h-5 flex-wrap items-center gap-x-1.5 text-muted-foreground text-sm">
      {value === undefined ? null : (
        <span
          className={cn(
            'font-medium tabular-nums',
            alert ? 'text-destructive-foreground' : 'text-foreground',
          )}
        >
          {value}
        </span>
      )}
      {children}
    </p>
  )
}
