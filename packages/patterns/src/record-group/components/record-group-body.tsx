'use client'

import { Card } from '@tc96/primitives/card'
import { Skeleton } from '@tc96/primitives/skeleton'
import { cn } from '@tc96/utils'
import { Children, type ReactElement } from 'react'
import type { RecordGroupProps, RecordGroupVariant } from '../core'
import { isShown } from '../lib/is-shown'
import {
  recordGroupContentVariants,
  recordGroupRowLabelVariants,
  recordGroupRowValueVariants,
  recordGroupRowVariants,
  recordGroupShellClassName,
} from '../lib/variants'
import { RecordGroupLoadingContext } from '../store/record-group-loading'

const loadingRows = [
  { id: 'first', value: 'w-full' },
  { id: 'second', value: 'w-full' },
  { id: 'third', value: 'w-2/3' },
] as const

function LoadingRows() {
  return loadingRows.map((row) => (
    <div
      className={recordGroupRowVariants()}
      data-slot="record-group-loading-row"
      key={row.id}
    >
      <span className={recordGroupRowLabelVariants()}>
        <Skeleton aria-hidden className="h-4 w-20" />
      </span>
      <span className={recordGroupRowValueVariants()}>
        <Skeleton aria-hidden className={cn('h-4', row.value)} />
      </span>
    </div>
  ))
}

interface RecordGroupBodyProps extends Pick<
  RecordGroupProps,
  'children' | 'emptyLabel' | 'error' | 'footer' | 'loadingLabel'
> {
  empty: boolean
  loading: boolean
  variant: RecordGroupVariant
}

export function RecordGroupBody({
  children,
  empty,
  emptyLabel,
  error,
  footer,
  loading,
  loadingLabel,
  variant,
}: Readonly<RecordGroupBodyProps>): ReactElement {
  const content = (
    <div
      className={recordGroupContentVariants({
        empty: empty && !loading,
        variant,
      })}
      data-slot="record-group-content"
    >
      {loading ? (
        <output
          aria-busy="true"
          aria-label={loadingLabel}
          className="sr-only"
          data-slot="record-group-loading"
        />
      ) : null}
      {isShown(error) ? (
        <p
          className="text-destructive-foreground text-sm"
          data-slot="record-group-error"
          role="alert"
        >
          {error}
        </p>
      ) : null}
      {empty && !loading && isShown(emptyLabel) ? (
        <p
          className="text-muted-foreground text-sm"
          data-slot="record-group-empty"
        >
          {emptyLabel}
        </p>
      ) : null}
      {loading && Children.toArray(children).length === 0 ? (
        <LoadingRows />
      ) : (
        <RecordGroupLoadingContext value={loading}>
          {children}
        </RecordGroupLoadingContext>
      )}
    </div>
  )

  return (
    <>
      {variant === 'inset' ? (
        <Card className={recordGroupShellClassName}>{content}</Card>
      ) : (
        content
      )}
      {isShown(footer) && !loading ? (
        <div className="py-2" data-slot="record-group-footer">
          {footer}
        </div>
      ) : null}
    </>
  )
}
