'use client'

import { Skeleton } from '@tc96/primitives/skeleton'
import { cn } from '@tc96/utils'
import { RecordPropertyValue } from '../../../../properties/composition/record-property-value/record-property-value'
import type {
  RecordPropertiesDefinition,
  RecordPropertyIdOf,
} from '../../../../properties/core'
import { RecordGroupRow } from '../../../record-group/composition/record-group-row/record-group-row'
import type { RecordPropertiesProps } from '../../core'
import { useRecordPropertyRows } from '../../hooks/use-record-property-rows'
import { badgeHasIcon } from '../../lib/value-has-icon'
import {
  recordPropertiesGridClassName,
  recordPropertiesRowClassName,
} from '../../lib/variants'

/** Label and value rows of a record, built from a schema. Each row is a `RecordGroupRow` whose value is the display of the property's `kind` (`RecordPropertyValue`), or the `render` of its id; the consumer passes the value and receives the whole next value through `onValueChange`. A loading value shows a skeleton named by `labels.loadingValue`. One column of label and value pairs, two from the `@lg` container up; each label column takes the width of its longest label, up to 144px, and its values start 16px after it. With `labelIcons`, a `plain` row hides the icon of its value, and a `badge` row shows the label icon only when the badge has none. */
export function RecordProperties<S extends RecordPropertiesDefinition>(
  props: Readonly<RecordPropertiesProps<S>>,
) {
  const {
    ariaLabel,
    className,
    copyText,
    displayLabels,
    icons,
    labelIcons = true,
    locale,
    readOnly,
    timeZone,
    variant = 'plain',
  } = props
  const { labels, rows } = useRecordPropertyRows(props)
  return (
    <fieldset
      aria-label={ariaLabel}
      className={cn('@container min-w-0', className)}
      data-slot="record-properties"
      data-variant={variant}
    >
      <div className={recordPropertiesGridClassName}>
        {rows.map((row) => {
          const Icon =
            !labelIcons || (variant === 'badge' && badgeHasIcon(row.property))
              ? undefined
              : row.icon
          return (
            <RecordGroupRow
              className={recordPropertiesRowClassName}
              key={row.property.id}
              label={row.property.label}
              leading={Icon ? <Icon aria-hidden="true" /> : undefined}
            >
              {row.pending ? (
                <output
                  aria-busy="true"
                  aria-label={labels.loadingValue(row.property.label)}
                  className="flex h-6 items-center"
                  data-slot="record-properties-pending"
                >
                  <Skeleton
                    className={cn('w-24', variant === 'badge' ? 'h-6' : 'h-4')}
                  />
                </output>
              ) : row.custom ? (
                row.custom({
                  onValueChange: (next) => row.onValueChange?.(next),
                  property: row.property,
                  value: row.value,
                })
              ) : (
                <RecordPropertyValue
                  copyText={
                    copyText &&
                    (() => copyText(row.property.id as RecordPropertyIdOf<S>))
                  }
                  icons={icons}
                  labels={displayLabels}
                  locale={locale}
                  onValueChange={row.onValueChange}
                  options={row.options}
                  property={row.property}
                  readOnly={readOnly}
                  timeZone={timeZone}
                  value={row.value}
                  variant={variant}
                />
              )}
            </RecordGroupRow>
          )
        })}
      </div>
    </fieldset>
  )
}
