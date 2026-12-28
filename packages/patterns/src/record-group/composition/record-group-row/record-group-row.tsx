'use client'

import { Skeleton } from '@tc96/primitives/skeleton'
import { cn } from '@tc96/utils'
import type * as React from 'react'
import type { RecordGroupRowProps } from '../../core'
import {
  recordGroupRowLabelVariants,
  recordGroupRowValueVariants,
  recordGroupRowVariants,
} from '../../lib/variants'
import { useRecordGroupLoading } from '../../store/record-group-loading'

/** A label, an optional leading icon and a value, as a `dl`. Inside a loading `RecordGroup` the value is replaced by a skeleton. */
export function RecordGroupRow({
  align = 'start',
  children,
  className,
  emptyTone = 'default',
  label,
  labelWidth = 'default',
  leading,
}: Readonly<RecordGroupRowProps>): React.ReactElement {
  const loading = useRecordGroupLoading()

  return (
    <dl
      className={cn(recordGroupRowVariants({ align }), className)}
      data-align={align}
      data-loading={loading ? 'true' : undefined}
      data-slot="record-group-row"
    >
      <dt
        className={recordGroupRowLabelVariants({ align, width: labelWidth })}
        data-slot="record-group-row-label"
      >
        {leading ? (
          <span className="flex shrink-0 items-center [&_svg]:size-4">
            {leading}
          </span>
        ) : null}
        <span className="truncate">{label}</span>
      </dt>
      <dd
        aria-busy={loading ? 'true' : undefined}
        className={recordGroupRowValueVariants({
          align,
          emptyTone,
          leading: Boolean(leading),
        })}
        data-slot="record-group-row-value"
      >
        {loading ? (
          <Skeleton aria-hidden className="h-4 w-24 max-w-full" />
        ) : (
          children
        )}
      </dd>
    </dl>
  )
}
