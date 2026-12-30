import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'

export interface StatLegendItem {
  className: string
  id: string
  label: ReactNode
  value: string
}

export function StatLegend({
  items,
}: Readonly<{ items: readonly StatLegendItem[] }>) {
  return (
    <div className="flex flex-wrap gap-x-3 text-muted-foreground text-xs">
      {items.map((item) => (
        <span className="flex items-center gap-1.5" key={item.id}>
          <span
            aria-hidden="true"
            className={cn('size-2 rounded-xs', item.className)}
          />
          <span>
            {item.value} {item.label}
          </span>
        </span>
      ))}
    </div>
  )
}
