import type { ArgTypes, Meta } from '@storybook/react-vite'
import type { RecordDialogBodyWidth, RecordDialogSize } from '@tc96/patterns'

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
  submitOnModEnter: true,
  submittingLabel: 'Creating',
  title: 'New project',
  titleAncestor: 'Projects',
  trigger: 'New project',
}

type RecordDialogComponent = typeof import('@tc96/patterns').RecordDialog

export type RecordDialogStoryMeta<TArgs> = Omit<Meta<TArgs>, 'component'> & {
  component: RecordDialogComponent
}

export interface RecordDialogDefaultControls {
  bodyWidth: RecordDialogBodyWidth
  description: string
  size: RecordDialogSize
  submitOnModEnter: boolean
  titleAncestor: string
}

export const recordDialogDefaultArgs: RecordDialogDefaultControls = {
  bodyWidth: 'fill',
  description: '',
  size: 'default',
  submitOnModEnter: true,
  titleAncestor: 'Projects',
}

export const recordDialogDefaultArgTypes: Partial<
  ArgTypes<RecordDialogDefaultControls>
> = {
  bodyWidth: {
    control: 'inline-radio',
    description: 'The `bodyWidth` of `RecordDialogForm`.',
    options: recordDialogBodyWidths,
  },
  description: {
    control: 'text',
    description:
      'The `texts.description` of `RecordDialogForm`: a line under the title. With `titleAncestor` empty, the header is the title and the description alone.',
  },
  size: {
    control: 'inline-radio',
    description: 'The `size` of `RecordDialogForm`.',
    options: recordDialogSizes,
  },
  submitOnModEnter: {
    control: 'boolean',
    description:
      'The `submitOnModEnter` of `RecordDialogForm`: Cmd+Enter or Ctrl+Enter submits and the submit shows the key hint.',
  },
  titleAncestor: {
    control: 'text',
    description:
      'The `titleAncestor` of `RecordDialogForm`: the breadcrumb before the title. Empty, no breadcrumb.',
  },
}
