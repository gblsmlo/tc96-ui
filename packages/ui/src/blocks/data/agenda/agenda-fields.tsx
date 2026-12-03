import { XCircleIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/ui/button'
import type { PropertyOption } from '@tc96/ui/patterns/properties/core'
import {
  DataOwner,
  DataSelect,
  dataSelectOptions,
} from '../shared/properties/data-properties'
import type { AgendaFormatters } from './agenda-calendar'
import {
  agendaKindAppearance,
  agendaKinds,
  agendaModalities,
  agendaModalityAppearance,
} from './agenda-options'
import type {
  AgendaEntry,
  AgendaKind,
  AgendaLabels,
  AgendaModality,
  AgendaPerson,
} from './types'

export interface AgendaFieldContext {
  formatters: AgendaFormatters
  kindOptions: PropertyOption[]
  labels: AgendaLabels
  modalityOptions: PropertyOption[]
  onCancel?: (entryId: string) => void
  onOpen?: (entry: AgendaEntry) => void
  owners: readonly AgendaPerson[]
}

export function createAgendaOptions(labels: AgendaLabels) {
  return {
    kindOptions: dataSelectOptions(
      agendaKinds,
      labels.kinds,
      agendaKindAppearance,
    ),
    modalityOptions: dataSelectOptions(
      agendaModalities,
      labels.modalities,
      agendaModalityAppearance,
    ),
  }
}

interface FieldProps {
  context: AgendaFieldContext
  entry: AgendaEntry
}

export const agendaWhenOf = ({ context, entry }: FieldProps) =>
  context.formatters.when(entry, context.labels.allDay)

export const agendaCaptionOf = ({ context, entry }: FieldProps) => [
  ...agendaWhenOf({ context, entry }),
  ...(entry.caption ? [entry.caption] : []),
]

/** Renders the kind value of a `Agenda` record as a property display. Takes prepared values; it never fetches or edits them. */
export function AgendaKindField({ context, entry }: FieldProps) {
  return (
    <DataSelect<AgendaKind>
      ariaLabel={context.labels.columns.kind}
      options={context.kindOptions}
      value={entry.kind}
    />
  )
}

/** Renders the modality value of a `Agenda` record as a property display. Takes prepared values; it never fetches or edits them. */
export function AgendaModalityField({ context, entry }: FieldProps) {
  if (!entry.modality) return null
  return (
    <DataSelect<AgendaModality>
      ariaLabel={context.labels.columns.modality}
      options={context.modalityOptions}
      value={entry.modality}
    />
  )
}

/** Renders the owner value of a `Agenda` record as a property display. Takes prepared values; it never fetches or edits them. */
export function AgendaOwnerField({
  avatarOnly,
  context,
  entry,
}: FieldProps & {
  /** Shows only the avatar, without the name. */
  avatarOnly?: boolean
}) {
  const { labels, owners } = context
  if (owners.length === 0) return null
  return (
    <DataOwner
      ariaLabel={labels.columns.owner}
      avatarOnly={avatarOnly}
      owners={owners}
      placeholder={labels.unassigned}
      value={entry.ownerId ?? null}
    />
  )
}

/** Renders the completed mark of a `Agenda` record. Takes prepared values and never fetches. */
export function AgendaCompletedMark({ context, entry }: FieldProps) {
  if (!entry.completed) return null
  return (
    <span className="shrink-0 text-muted-foreground">
      {context.labels.completed}
    </span>
  )
}

export const canCancelAgenda = (
  context: AgendaFieldContext,
  entry: AgendaEntry,
) =>
  Boolean(context.onCancel) && entry.kind === 'appointment' && !entry.completed

/** Renders the cancel button part of `Agenda`. Takes prepared data through props; it never fetches or persists. */
export function AgendaCancelButton({ context, entry }: FieldProps) {
  const { labels, onCancel } = context
  if (!onCancel || !canCancelAgenda(context, entry)) return null
  return (
    <Button
      aria-label={labels.cancelEntry(entry.title)}
      onClick={(event) => {
        event.stopPropagation()
        onCancel(entry.id)
      }}
      size="sm"
      type="button"
      variant="ghost"
    >
      <XCircleIcon aria-hidden="true" />
      {labels.cancel}
    </Button>
  )
}
