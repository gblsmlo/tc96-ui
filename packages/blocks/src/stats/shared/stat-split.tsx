import { cn } from '@tc96/utils'
import { share } from './share'

export interface StatSplitPart {
  className: string
  id: string
  value: number
}

export function StatSplit({ parts }: Readonly<{ parts: StatSplitPart[] }>) {
  const total = parts.reduce((sum, part) => sum + part.value, 0)
  const drawn = parts.filter((part) => part.value > 0)

  return (
    <div aria-hidden="true" className="flex gap-0.5" data-slot="stat-split">
      {(drawn.length > 0 ? drawn : parts.slice(0, 1)).map((part) => (
        <span
          className={cn('h-3 rounded-sm', part.className)}
          key={part.id}
          style={{ width: `${total > 0 ? share(part.value, total) : 100}%` }}
        />
      ))}
    </div>
  )
}
