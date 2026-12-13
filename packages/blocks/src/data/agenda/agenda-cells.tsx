'use client'

import { XCircleIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { statusLabels } from '@tc96/primitives/lib/vocabulary'
import type { CollectionCellProps } from '@tc96/patterns/collection/parts'
import {
  DataCollectionCaption,
  DataCollectionTitleCell,
} from '../shared/collection/data-collection-record-parts'
import {
  DataOwner,
  DataSelect,
  dataSelectOptions,
} from '../shared/properties/data-properties'
import type { agendaDefinition } from './agenda-definition'
import {
  agendaKindAppearance,
  agendaKinds,
  agendaModalities,
  agendaModalityAppearance,
} from './agenda-options'
import type {
  AgendaEntry,
  AgendaKind,
  AgendaModality,
  AgendaPartsOptions,
} from './types'

export type AgendaCellProps = CollectionCellProps<
  typeof agendaDefinition,
  AgendaPartsOptions
>

export const agendaWhenOf = ({ options, record, texts }: AgendaCellProps) =>
  options.formatters.when(record, texts.allDay)

export const agendaCanCancel = (entry: AgendaEntry) =>
  entry.kind === 'appointment' && !entry.completed

/** The title with the entry's caption and, once done, Concluído under it. */
export function AgendaTitleCell({ record }: AgendaCellProps) {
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
export function AgendaKindCell({ labels, record, texts }: AgendaCellProps) {
  return (
    <DataSelect<AgendaKind>
      ariaLabel={labels.columns.kind}
      options={dataSelectOptions(
        agendaKinds,
        texts.kinds,
        agendaKindAppearance,
      )}
      value={record.kind}
    />
  )
}

/** When the entry happens, in the time zone of the screen. */
export function AgendaWhenCell(props: AgendaCellProps) {
  return (
    <span className="whitespace-nowrap tabular-nums">
      <DataCollectionCaption parts={agendaWhenOf(props)} />
    </span>
  )
}

/** How the entry happens: in person, by phone or by video; nothing without one. */
export function AgendaModalityCell({ labels, record, texts }: AgendaCellProps) {
  if (!record.modality) return null
  return (
    <DataSelect<AgendaModality>
      ariaLabel={labels.columns.modality}
      options={dataSelectOptions(
        agendaModalities,
        texts.modalities,
        agendaModalityAppearance,
      )}
      value={record.modality}
    />
  )
}

/** Where the entry happens, cut to one line. */
export function AgendaLocationCell({ record }: AgendaCellProps) {
  return <span className="block max-w-56 truncate">{record.location}</span>
}

/** The owner of the entry from `options.owners`; nothing while the catalog is empty. */
export function AgendaOwnerCell({
  avatarOnly,
  labels,
  options,
  record,
  texts,
}: AgendaCellProps & {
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
export function AgendaCancelCell({ record, report, texts }: AgendaCellProps) {
  if (!agendaCanCancel(record)) return null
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
