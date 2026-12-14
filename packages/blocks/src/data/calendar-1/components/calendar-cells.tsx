'use client'

import { XCircleIcon } from '@phosphor-icons/react'
import type { CollectionCellProps } from '@tc96/patterns/collection/parts'
import { Button } from '@tc96/primitives/button'
import { statusLabels } from '@tc96/primitives/lib/vocabulary'
import {
  DataCollectionCaption,
  DataCollectionTitleCell,
} from '../../shared/collection/data-collection-record-parts'
import {
  DataOwner,
  DataSelect,
  dataSelectOptions,
} from '../../shared/properties/data-properties'
import type { calendarDefinition } from '../calendar-definition'
import {
  calendarKindAppearance,
  calendarKinds,
  calendarModalities,
  calendarModalityAppearance,
} from '../lib/calendar-options'
import type {
  CalendarEntry,
  CalendarKind,
  CalendarModality,
  CalendarPartsOptions,
} from '../types'

export type CalendarCellProps = CollectionCellProps<
  typeof calendarDefinition,
  CalendarPartsOptions
>

export const calendarWhenOf = ({ options, record, texts }: CalendarCellProps) =>
  options.formatters.when(record, texts.allDay)

export const calendarCanCancel = (entry: CalendarEntry) =>
  entry.kind === 'appointment' && !entry.completed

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
    />
  )
}

/** When the entry happens, in the time zone of the screen. */
export function CalendarWhenCell(props: CalendarCellProps) {
  return (
    <span className="whitespace-nowrap tabular-nums">
      <DataCollectionCaption parts={calendarWhenOf(props)} />
    </span>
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
    />
  )
}

/** Where the entry happens, cut to one line. */
export function CalendarLocationCell({ record }: CalendarCellProps) {
  return <span className="block max-w-56 truncate">{record.location}</span>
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
    />
  )
}

/** Cancelar on an appointment not yet done; reports the `cancel` event with the entry id. */
export function CalendarCancelCell({
  record,
  report,
  texts,
}: CalendarCellProps) {
  if (!calendarCanCancel(record)) return null
  return (
    <Button
      aria-label={texts.cancelEntry.replace('{label}', record.title)}
      onClick={(event) => {
        event.stopPropagation()
        report({ event: 'cancel', payload: record.id, type: 'event' })
      }}
      size="sm"
      type="button"
      variant="ghost"
    >
      <XCircleIcon aria-hidden="true" />
      {texts.cancel}
    </Button>
  )
}
