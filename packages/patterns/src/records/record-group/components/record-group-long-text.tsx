'use client'

import { Skeleton } from '@tc96/primitives/skeleton'
import type { ReactElement } from 'react'
import {
  recordGroupRowLabelVariants,
  recordGroupRowPaddingClassName,
} from '../lib/variants'
import { useRecordGroupLoading } from '../store/record-group-loading'

export interface RecordGroupLongTextProps {
  label: string
  text: string | null
  leading?: ReactElement | null
  placeholder?: string
}

export function RecordGroupLongText({
  label,
  leading,
  placeholder,
  text,
}: Readonly<RecordGroupLongTextProps>) {
  const loading = useRecordGroupLoading()

  return (
    <dl
      className={recordGroupRowPaddingClassName}
      data-slot="record-group-long-text"
    >
      <dt className={recordGroupRowLabelVariants({ align: 'between' })}>
        {leading ? (
          <span className="flex shrink-0 items-center [&_svg]:size-4">
            {leading}
          </span>
        ) : null}
        <span className="truncate">{label}</span>
      </dt>
      <dd
        aria-busy={loading ? 'true' : undefined}
        className="wrap-anywhere whitespace-pre-line pb-1 text-sm"
      >
        {loading ? (
          <Skeleton aria-hidden className="h-4 w-full" />
        ) : (
          text?.trim() || (
            <span className="text-muted-foreground">{placeholder}</span>
          )
        )}
      </dd>
    </dl>
  )
}
