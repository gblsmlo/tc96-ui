'use client'

import type { CollectionCellProps } from '@tc96/patterns/collection/parts'
import { ScheduleProperty } from '@tc96/patterns/properties/display/schedule/schedule-property'
import { TextProperty } from '@tc96/patterns/properties/display/text/text-property'
import { emptyValueLabels, statusLabels } from '@tc96/primitives/lib/vocabulary'
import { DataCollectionTitleCell } from '../../../shared/collection/data-collection-record-parts'
import { defaultDataCollectionTimeZone } from '../../../shared/collection/labels'
import {
  DataOwner,
  DataSelect,
  dataSelectOptions,
} from '../../../shared/properties/data-properties'
import type { calendar1Definition } from '../calendar-1-definition'
import {
  calendarKindAppearance,
  calendarKinds,
  calendarModalities,
  calendarModalityAppearance,
} from '../lib/calendar-options'
import { calendarScheduleOf } from '../lib/calendar-range'
import type {
  CalendarKind,
  CalendarModality,
  CalendarPartsOptions,
} from '../types'

export type CalendarCellProps = CollectionCellProps<
  typeof calendar1Definition,
  CalendarPartsOptions
>

/** The title with the entry's caption and, once done, Concluído under it. */
export function CalendarTitleCell({ record }: CalendarCellProps) {
  return (
    <DataCollectionTitleCell
      caption={[
        ...(record.caption ? [record.caption] : []),
        ...(record.completed ? [statusLabels.done] : []),
      ]}
      title={record.title}
    />
  )
}

/** The kind of the entry, with its icon and tone. */
export function CalendarKindCell({ labels, record, texts }: CalendarCellProps) {
  return (
    <DataSelect<CalendarKind>
      ariaLabel={labels.columns.kind}
      options={dataSelectOptions(
        calendarKinds,
        texts.kinds,
        calendarKindAppearance,
      )}
      value={record.kind}
      variant="plain"
    />
  )
}

/** When the entry happens, as a read-only `ScheduleProperty` in the time zone of the screen. */
export function CalendarWhenCell({
  labels,
  locale,
  record,
  timeZone,
}: CalendarCellProps) {
  return (
    <ScheduleProperty
      ariaLabel={labels.columns.when}
      locale={locale}
      readOnly
      value={calendarScheduleOf(
        record,
        timeZone ?? defaultDataCollectionTimeZone,
      )}
      variant="plain"
    />
  )
}

/** How the entry happens: in person, by phone or by video; nothing without one. */
export function CalendarModalityCell({
  labels,
  record,
  texts,
}: CalendarCellProps) {
  if (!record.modality) return null
  return (
    <DataSelect<CalendarModality>
      ariaLabel={labels.columns.modality}
      options={dataSelectOptions(
        calendarModalities,
        texts.modalities,
        calendarModalityAppearance,
      )}
      value={record.modality}
      variant="plain"
    />
  )
}

/** Where the entry happens, as a read-only `TextProperty`; Sem local without one. */
export function CalendarLocationCell({ labels, record }: CalendarCellProps) {
  return (
    <TextProperty
      ariaLabel={labels.columns.location}
      labels={{ fallback: emptyValueLabels.display(labels.columns.location) }}
      value={record.location ?? null}
      variant="plain"
    />
  )
}

/** The owner of the entry from `options.owners`; nothing while the catalog is empty. */
export function CalendarOwnerCell({
  avatarOnly,
  labels,
  options,
  record,
  texts,
}: CalendarCellProps & {
  /** Shows only the avatar, without the name. */
  avatarOnly?: boolean
}) {
  if (options.owners.length === 0) return null
  return (
    <DataOwner
      ariaLabel={labels.columns.owner}
      avatarOnly={avatarOnly}
      owners={options.owners}
      placeholder={texts.unassigned}
      value={record.ownerId ?? null}
      variant="plain"
    />
  )
}
