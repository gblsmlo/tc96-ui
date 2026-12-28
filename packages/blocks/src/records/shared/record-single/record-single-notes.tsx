import { RichTextEditor } from '@tc96/patterns/rich-text-editor/rich-text-editor'
import { Skeleton } from '@tc96/primitives/skeleton'
import type { RecordSingleNotesValue } from './types'

/** The free text about the record; without `notes` it renders nothing. */
export function RecordSingleNotes({
  locale,
  notes,
  pending,
}: Readonly<{
  locale: string
  notes?: RecordSingleNotesValue
  pending: boolean
}>) {
  if (!notes) return null
  if (pending) return <Skeleton className="h-24 w-full" />

  return (
    <RichTextEditor
      aria-label="Notes"
      placeholder="Write about this record, or type '/' for blocks"
      {...notes}
      locale={locale}
      readOnly={!notes.onValueChange}
    />
  )
}
