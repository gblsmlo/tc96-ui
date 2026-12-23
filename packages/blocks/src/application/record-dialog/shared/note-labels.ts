import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import { defaultPropertyLabels } from '@tc96/patterns/properties/core'

export const recordDialogNoteBody = {
  label: 'Note content',
  placeholder: 'Start writing your note',
} as const

export const recordDialogNoteEditTexts = {
  copyLink: 'Copy link',
  submit: 'Save note',
  title: 'Edit note',
} as const

export const recordDialogNoteDisplayLabels = {
  select: defaultPropertyLabels.select,
  text: defaultPropertyLabels.text,
} satisfies RecordPropertyDisplayLabels

export function resolveRecordDialogNoteDisplayLabels(
  labels?: RecordPropertyDisplayLabels,
): RecordPropertyDisplayLabels {
  const base = recordDialogNoteDisplayLabels
  return {
    date: labels?.date,
    people: labels?.people,
    schedule: labels?.schedule,
    select: { ...base.select, ...labels?.select },
    tags: labels?.tags,
    text: { ...base.text, ...labels?.text },
  }
}

export const defaultRecordDialogNoteLabels = {
  bodyLabel: recordDialogNoteBody.label,
  bodyPlaceholder: recordDialogNoteBody.placeholder,
  copyLink: recordDialogNoteEditTexts.copyLink,
  editSubmit: recordDialogNoteEditTexts.submit,
  editTitle: recordDialogNoteEditTexts.title,
}

export type RecordDialogNoteLabels = Record<
  keyof typeof defaultRecordDialogNoteLabels,
  string
>
