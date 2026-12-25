export const recordDialogDocumentBody = {
  label: 'Document content',
  placeholder: 'Start writing your document',
} as const

export const recordDialogDocumentUntitled = 'Untitled'

export const recordDialogDocumentEditTexts = {
  copyLink: 'Copy link',
  submit: 'Save document',
  title: 'Edit document',
} as const

export const defaultRecordDialogDocumentLabels = {
  bodyLabel: recordDialogDocumentBody.label,
  bodyPlaceholder: recordDialogDocumentBody.placeholder,
  copyLink: recordDialogDocumentEditTexts.copyLink,
  editSubmit: recordDialogDocumentEditTexts.submit,
  editTitle: recordDialogDocumentEditTexts.title,
  untitled: recordDialogDocumentUntitled,
}

export type RecordDialogDocumentLabels = Record<
  keyof typeof defaultRecordDialogDocumentLabels,
  string
>
