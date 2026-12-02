import { XCircleIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/ui/button'
import type { PropertyOption } from '@tc96/ui/patterns/properties/core'
import {
  DataOwner,
  DataSelect,
  dataSelectOptions,
} from '../../shared/properties/data-properties'
import type { Agenda1Formatters } from './agenda-1-calendar'
import {
  agenda1KindAppearance,
  agenda1Kinds,
  agenda1Modalities,
  agenda1ModalityAppearance,
} from './agenda-1-options'
import type {
  Agenda1Entry,
  Agenda1Kind,
  Agenda1Labels,
  Agenda1Modality,
  Agenda1Person,
} from './types'

export interface Agenda1FieldContext {
  formatters: Agenda1Formatters
  kindOptions: PropertyOption[]
  labels: Agenda1Labels
  modalityOptions: PropertyOption[]
  onCancel?: (entryId: string) => void
  onOpen?: (entry: Agenda1Entry) => void
  owners: readonly Agenda1Person[]
}

export function createAgenda1Options(labels: Agenda1Labels) {
  return {
    kindOptions: dataSelectOptions(
      agenda1Kinds,
      labels.kinds,
      agenda1KindAppearance,
    ),
    modalityOptions: dataSelectOptions(
      agenda1Modalities,
      labels.modalities,
      agenda1ModalityAppearance,
    ),
  }
}

interface FieldProps {
  context: Agenda1FieldContext
  entry: Agenda1Entry
}

export const agenda1WhenOf = ({ context, entry }: FieldProps) =>
  context.formatters.when(entry, context.labels.allDay)

export const agenda1CaptionOf = ({ context, entry }: FieldProps) => [
  ...agenda1WhenOf({ context, entry }),
  ...(entry.caption ? [entry.caption] : []),
]

/** Renders the kind value of a `Agenda1` record as a property display. Takes prepared values; it never fetches or edits them. */
export function Agenda1KindField({ context, entry }: FieldProps) {
  return (
    <DataSelect<Agenda1Kind>
      ariaLabel={context.labels.columns.kind}
      options={context.kindOptions}
      value={entry.kind}
    />
  )
}

/** Renders the modality value of a `Agenda1` record as a property display. Takes prepared values; it never fetches or edits them. */
export function Agenda1ModalityField({ context, entry }: FieldProps) {
  if (!entry.modality) return null
  return (
    <DataSelect<Agenda1Modality>
      ariaLabel={context.labels.columns.modality}
      options={context.modalityOptions}
      value={entry.modality}
    />
  )
}

/** Renders the owner value of a `Agenda1` record as a property display. Takes prepared values; it never fetches or edits them. */
export function Agenda1OwnerField({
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

/** Renders the completed mark of a `Agenda1` record. Takes prepared values and never fetches. */
export function Agenda1CompletedMark({ context, entry }: FieldProps) {
  if (!entry.completed) return null
  return (
    <span className="shrink-0 text-muted-foreground">
      {context.labels.completed}
    </span>
  )
}

export const canCancelAgenda1 = (
  context: Agenda1FieldContext,
  entry: Agenda1Entry,
) =>
  Boolean(context.onCancel) && entry.kind === 'appointment' && !entry.completed

/** Renders the cancel button part of `Agenda1`. Takes prepared data through props; it never fetches or persists. */
export function Agenda1CancelButton({ context, entry }: FieldProps) {
  const { labels, onCancel } = context
  if (!onCancel || !canCancelAgenda1(context, entry)) return null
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
