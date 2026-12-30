import { Card } from '@tc96/primitives/card'
import { Gauge } from '@tc96/primitives/gauge'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { cn } from '@tc96/utils'
import { type ReactElement, useId } from 'react'
import type { RecordGroupMetricProps } from '../../core'
import { recordGroupMetricShellClassName } from '../../lib/variants'

/** An indicator tile: a label, a value and, with `progress`, a gauge. `target` shows after the value. */
export function RecordGroupMetric({
  className,
  icon: Icon,
  iconVariant = 'plain',
  label,
  progress,
  target,
  value,
}: Readonly<RecordGroupMetricProps>): ReactElement {
  const labelId = `record-group-metric-label-${useId()}`

  return (
    <dl className={cn('min-w-0', className)} data-slot="record-group-metric">
      <Card className={recordGroupMetricShellClassName}>
        <dt className="flex min-w-0 items-center justify-between gap-2 text-muted-foreground text-sm">
          <span className="min-w-0 truncate" id={labelId}>
            {label}
          </span>
          {Icon && iconVariant === 'frame' ? (
            <IconFrame className="bg-background" shape="rounded" size="xs">
              <Icon aria-hidden="true" />
            </IconFrame>
          ) : null}
          {Icon && iconVariant === 'plain' ? (
            <Icon aria-hidden="true" className="size-4 shrink-0" />
          ) : null}
        </dt>
        <dd
          className="flex min-w-0 flex-wrap items-baseline gap-x-1"
          data-slot="record-group-metric-value"
        >
          <span className="font-medium text-lg tabular-nums">{value}</span>
          {target ? (
            <span
              className="text-muted-foreground text-sm tabular-nums"
              data-slot="record-group-metric-target"
            >
              {target}
            </span>
          ) : null}
        </dd>
        {progress === undefined ? null : (
          <dd data-slot="record-group-metric-progress">
            <Gauge
              aria-labelledby={labelId}
              value={Number.isFinite(progress) ? progress * 100 : 0}
            />
          </dd>
        )}
      </Card>
    </dl>
  )
}
