import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'
import { StatsSkeleton } from './stats-skeleton'
import type { StatsLabels, StatsProps } from './types'

const gridClassName =
  'm-0 grid list-none grid-cols-1 gap-4 p-0 @lg:grid-cols-2 @5xl:grid-cols-4'

export function StatsRow({
  children,
  className,
  error = false,
  labels,
  onRetry,
  pending = false,
  ...props
}: Readonly<
  StatsProps & { children: ReactNode; labels: StatsLabels }
>): ReactElement {
  function content(): ReactElement {
    if (pending)
      return <StatsSkeleton className={gridClassName} label={labels.loading} />
    if (error || !children)
      return (
        <Widget
          empty={labels.empty}
          error={error}
          labels={labels}
          onRetry={onRetry}
          title={labels.title}
        />
      )
    return (
      <ul aria-label={labels.title} className={gridClassName}>
        {children}
      </ul>
    )
  }

  return (
    <div className={cn('@container min-w-0', className)} {...props}>
      {content()}
    </div>
  )
}
