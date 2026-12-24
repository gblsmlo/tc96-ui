import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import type { RecordGroupMetricsProps } from '../../core'

/** A grid of `RecordGroupMetric` tiles in two columns. */
export function RecordGroupMetrics({
  children,
  className,
}: Readonly<RecordGroupMetricsProps>): ReactElement {
  return (
    <div
      className={cn('grid grid-cols-2 gap-2', className)}
      data-slot="record-group-metrics"
    >
      {children}
    </div>
  )
}
