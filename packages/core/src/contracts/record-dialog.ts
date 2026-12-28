export const recordDialogPartNames = [
  'RecordDialog',
  'RecordDialogHeadline',
  'RecordDialogCreateMore',
] as const
export type RecordDialogPartName = (typeof recordDialogPartNames)[number]

export interface RecordDialogContractProps {
  cancelLabel?: string
  keepOpenOnSuccess?: boolean
  onOpenChange: (open: boolean) => void
  open: boolean
  submitDisabled?: boolean
  submitLabel: string
  submittingLabel?: string
}

export interface RecordDialogHeadlineContractProps {
  description?: string
  descriptionLabel?: string
  descriptionPlaceholder?: string
  onDescriptionChange?: (description: string) => void
  onTitleChange: (title: string) => void
  title: string
  titleInputMode?: 'decimal' | 'text'
  titleLabel: string
  titlePlaceholder?: string
}

export interface RecordDialogCreateMoreContractProps {
  checked: boolean
  disabled?: boolean
  label: string
  onCheckedChange: (checked: boolean) => void
}
