import type { RecordDialogBodyWidth, RecordDialogSize } from '@tc96/ui/patterns'

export const recordDialogSizes: readonly RecordDialogSize[] = [
  'small',
  'default',
  'large',
]

export const recordDialogBodyWidths: readonly RecordDialogBodyWidth[] = [
  'fill',
  'readable',
]

export interface RecordDialogControls {
  actions: boolean
  bodyWidth: RecordDialogBodyWidth
  cancelLabel: string
  createMore: boolean
  description: string
  errorMessage: string
  headline: boolean
  headlineDescription: boolean
  properties: boolean
  size: RecordDialogSize
  stretchBody: boolean
  submitDisabled: boolean
  submitLabel: string
  submitOnModEnter: boolean
  submittingLabel: string
  title: string
  titleAncestor: string
  trigger: string
}

export const recordDialogControlArgs: RecordDialogControls = {
  actions: false,
  bodyWidth: 'fill',
  cancelLabel: 'Cancel',
  createMore: false,
  description: '',
  errorMessage: '',
  headline: true,
  headlineDescription: true,
  properties: false,
  size: 'default',
  stretchBody: false,
  submitDisabled: false,
  submitLabel: 'Create project',
  submitOnModEnter: false,
  submittingLabel: 'Creating',
  title: 'New project',
  titleAncestor: 'Projects',
  trigger: 'New project',
}
