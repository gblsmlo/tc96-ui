'use client'

import { RecordPropertyValue } from '@tc96/ui/patterns/properties/composition/record-property-value/record-property-value'
import type { RecordPropertiesDefinition } from '@tc96/ui/patterns/properties/core'
import { RecordGroupRow } from '@tc96/ui/patterns/record-group/composition/record-group-row/record-group-row'
import { Skeleton } from '@tc96/ui/skeleton'
import { cn } from '@tc96/utils'
import type { DefaultRecordPropertiesSchema } from '../shared/schema-ui'
import type { RecordPropertiesProps } from '../shared/types'
import { useRecordPropertyRows } from '../shared/use-record-property-rows'

/** Label and value rows of a record, built from a schema: every label takes its property's icon and the values are `plain`, so a row with a label icon hides the icon of its value. Each row is a `RecordGroupRow` whose value is the display of the property's `kind` (`RecordPropertyValue`), or the `render` of its id; the consumer passes the value and receives the whole next value through `onValueChange`. A loading value shows a skeleton named by `labels.loadingValue`. */
export function RecordProperties1<
  S extends RecordPropertiesDefinition = DefaultRecordPropertiesSchema,
>(props: Readonly<RecordPropertiesProps<S>>) {
  const {
    ariaLabel,
    className,
    displayLabels,
    icons,
    locale,
    readOnly,
    timeZone,
  } = props
  const { labels, rows } = useRecordPropertyRows(props)
  return (
    <fieldset
      aria-label={ariaLabel}
      className={cn('@container min-w-0', className)}
      data-slot="record-properties"
    >
      <div className="grid grid-cols-1 gap-x-8 @lg:grid-cols-2">
        {rows.map((row) => {
          const Icon = row.icon
          return (
            <RecordGroupRow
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
                  <Skeleton className="h-4 w-24" />
                </output>
              ) : row.custom ? (
                row.custom({
                  onValueChange: (next) => row.onValueChange?.(next),
                  property: row.property,
                  value: row.value,
                })
              ) : (
                <RecordPropertyValue
                  icons={icons}
                  labels={displayLabels}
                  locale={locale}
                  onValueChange={row.onValueChange}
                  options={row.options}
                  property={row.property}
                  readOnly={readOnly}
                  timeZone={timeZone}
                  value={row.value}
                  variant="plain"
                />
              )}
            </RecordGroupRow>
          )
        })}
      </div>
    </fieldset>
  )
}
