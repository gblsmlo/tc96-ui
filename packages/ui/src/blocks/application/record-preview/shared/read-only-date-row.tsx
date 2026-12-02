import { DateProperty } from '@tc96/ui/patterns/properties/display/date/date-property'
import { RecordGroupRow } from '@tc96/ui/patterns/records/group/composition/record-group-row/record-group-row'
import type * as React from 'react'
import { withoutValueIcon } from './without-value-icon'

/** A `RecordGroupRow` with a read-only, plain date property. Shared by the record preview blocks. */
export function ReadOnlyDateRow({
  display,
  fallback,
  label,
  locale,
  timeZone,
  value,
}: Readonly<{
  /** Text shown instead of the formatted value. */
  display?: string
  /** Text shown when there is no value. */
  fallback?: string
  /** Label of the row. */
  label: string
  /** BCP 47 locale that formats dates and numbers. */
  locale: string
  /** IANA time zone that formats instants; defaults to the viewer zone. */
  timeZone?: string
  /** The value shown. */
  value: string | null
}>): React.ReactElement {
  return (
    <RecordGroupRow label={label}>
      <DateProperty
        ariaLabel={label}
        className={withoutValueIcon}
        displayLabel={display}
        labels={{ fallback }}
        locale={locale}
        readOnly
        timeZone={timeZone}
        value={value}
        variant="plain"
      />
    </RecordGroupRow>
  )
}
