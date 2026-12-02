import { TextProperty } from '@tc96/ui/patterns/properties/display/text/text-property'
import { RecordGroupRow } from '@tc96/ui/patterns/records/group/composition/record-group-row/record-group-row'
import type * as React from 'react'

/** A `RecordGroupRow` with a read-only, plain text property, copyable when `copyLabel` is passed. Shared by the record preview blocks. */
export function ReadOnlyTextRow({
  className,
  copyLabel,
  fallback,
  label,
  value,
}: Readonly<{
  /** Class names merged into the sheet popup. */
  className?: string
  /** Accessible name of the copy action; the value is copyable only when this is passed. */
  copyLabel?: string
  /** Text shown when there is no value. */
  fallback?: string
  /** Label of the row. */
  label: string
  /** The value shown. */
  value: string | null | undefined
}>): React.ReactElement {
  return (
    <RecordGroupRow label={label}>
      <TextProperty
        ariaLabel={label}
        className={className}
        copyable={Boolean(copyLabel)}
        labels={{ copy: copyLabel, fallback }}
        value={value ?? null}
        variant="plain"
      />
    </RecordGroupRow>
  )
}
