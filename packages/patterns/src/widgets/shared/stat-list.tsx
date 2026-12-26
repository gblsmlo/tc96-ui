import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { widgetTextClassName } from './widget-scale'

/** One label and value pair of a `StatList`. */
export interface WidgetStat {
  /** Stable key of the stat. */
  id: string
  /** Name of the figure. */
  label: ReactNode
  /** Figure shown above the label. */
  value: ReactNode
}

/** Props of `StatList`. */
export interface StatListProps extends Omit<ComponentProps<'dl'>, 'children'> {
  /** `center` centers the row and the text of each stat. Defaults to `start`. */
  align?: StatListAlign
  /** Stats in display order. */
  stats: readonly WidgetStat[]
  /** `muted` puts the row in a filled, rounded box. Defaults to `plain`. */
  variant?: StatListVariant
}

/** Where the stats sit in the row. */
export type StatListAlign = 'center' | 'start'

/** Surface under the stats. */
export type StatListVariant = 'muted' | 'plain'

const alignClassName: Record<StatListAlign, string | undefined> = {
  center: 'text-center',
  start: undefined,
}

const variantClassName: Record<StatListVariant, string | undefined> = {
  muted: 'rounded-lg bg-muted px-4 py-3',
  plain: undefined,
}

/** One row of figures in equal columns, each above its label, separated by thin dividers. */
export function StatList({
  align = 'start',
  className,
  stats,
  variant = 'plain',
  ...props
}: Readonly<StatListProps>): ReactElement {
  return (
    <dl
      className={cn(
        'grid auto-cols-fr grid-flow-col gap-x-4',
        alignClassName[align],
        variantClassName[variant],
        className,
      )}
      data-align={align}
      data-slot="stat-list"
      data-variant={variant}
      {...props}
    >
      {stats.map((stat) => (
        <div
          className="flex min-w-0 flex-col-reverse gap-1 not-first:border-border/40 not-first:border-s not-first:ps-4"
          data-stat={stat.id}
          key={stat.id}
        >
          <dt className={widgetTextClassName.label}>{stat.label}</dt>
          <dd className={widgetTextClassName.statValue}>{stat.value}</dd>
        </div>
      ))}
    </dl>
  )
}
