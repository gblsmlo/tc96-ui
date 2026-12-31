import { RichTextEditor } from '@tc96/patterns/rich-text-editor/rich-text-editor'
import { Skeleton } from '@tc96/primitives/skeleton'
import type { RecordSingleLabels, RecordSingleNotesValue } from './types'

/** The free text about the record; without `notes` it renders nothing. */
export function RecordSingleNotes({
  labels,
  locale,
  notes,
  pending,
}: Readonly<{
  labels: Pick<RecordSingleLabels, 'notes' | 'notesPlaceholder'>
  locale?: string
  notes?: RecordSingleNotesValue
  pending: boolean
}>) {
  if (!notes) return null
  if (pending) return <Skeleton className="h-24 w-full" />

  return (
    <RichTextEditor
      aria-label={labels.notes}
      placeholder={labels.notesPlaceholder}
      {...notes}
      locale={locale}
      readOnly={!notes.onValueChange}
    />
  )
}
