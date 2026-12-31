export const recordDialogNoteBody = {
  label: 'Note content',
  placeholder: 'Start writing your note',
} as const

export const recordDialogNoteEditTexts = {
  copyLink: 'Copy link',
  submit: 'Save note',
  title: 'Edit note',
} as const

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
