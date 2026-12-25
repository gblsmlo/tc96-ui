import type { RichTextValue } from '@tc96/patterns/rich-text-editor/rich-text-editor'
import type {
  RecordDialogNote,
  RecordDialogNoteFormValues,
  RecordDialogNoteValues,
} from './note-types'

export function recordDialogNoteValues(
  values: RecordDialogNoteFormValues,
  body: RichTextValue,
): RecordDialogNoteValues {
  return {
    body,
    priority: values.priority,
    responsible: values.responsible,
    status: values.status,
    title: values.title,
  }
}

export function recordDialogNoteDefaults(
  note: RecordDialogNote | null,
): Partial<RecordDialogNoteFormValues> {
  if (!note) return { status: 'todo' }
  return {
    priority: note.priority,
    responsible: note.responsible,
    status: note.status,
    title: note.title,
  }
}
