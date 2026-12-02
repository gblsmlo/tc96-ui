import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'

/** One label and value pair of a `StatList`. */
export interface WidgetStat {
  /** Stable key of the stat. */
  id: string
  /** Name of the figure. */
  label: ReactNode
  /** Figure shown under the label. */
  value: ReactNode
}

/** Props of `StatList`. */
export interface StatListProps extends Omit<ComponentProps<'dl'>, 'children'> {
  /** Stats in display order. */
  stats: readonly WidgetStat[]
}

/** Row of label and value pairs separated by thin dividers. */
export function StatList({
  className,
  stats,
  ...props
}: Readonly<StatListProps>): ReactElement {
  return (
    <dl
      className={cn('flex flex-wrap gap-x-4 gap-y-3', className)}
      data-slot="stat-list"
      {...props}
    >
      {stats.map((stat) => (
        <div
          className="grid gap-1 not-first:border-border/40 not-first:border-s not-first:ps-4"
          key={stat.id}
        >
          <dt className="text-muted-foreground text-sm">{stat.label}</dt>
          <dd className="font-medium text-lg tabular-nums">{stat.value}</dd>
        </div>
      ))}
    </dl>
  )
}
