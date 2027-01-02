import {
  defineRecordDialog,
  type RecordDialogFormProps,
  type RecordDialogProps,
} from '@tc96/patterns'

export const recordDialogFormControls = {
  include: [
    'layout',
    'size',
    'bodyWidth',
    'variant',
    'submitOnModEnter',
  ] satisfies (keyof RecordDialogFormProps)[],
}

export const recordDialogControls = {
  include: [
    'size',
    'bodyWidth',
    'stretchBody',
    'submitLabel',
    'cancelLabel',
    'submitDisabled',
    'submitOnModEnter',
  ] satisfies (keyof RecordDialogProps)[],
}

const documentProperties = [
  {
    icon: 'tags',
    id: 'type',
    kind: 'select',
    label: 'Type',
    options: [
      { label: 'Contract', value: 'contract' },
      { label: 'Invoice', value: 'invoice' },
    ],
  },
  {
    icon: 'person',
    id: 'ownerId',
    kind: 'person',
    label: 'Owner',
    options: [
      { fallback: 'MC', label: 'Marina Costa', value: 'marina' },
      { fallback: 'RN', label: 'Rafael Nunes', value: 'rafael' },
    ],
  },
  { icon: 'link', id: 'reference', kind: 'text', label: 'Reference' },
  {
    allowClear: true,
    icon: 'due',
    id: 'signedAt',
    kind: 'date',
    label: 'Signed on',
  },
] as const

const documentTexts = {
  cancel: 'Cancel',
  createMore: 'Create more',
  moreProperties: 'More properties',
  saveFailed: 'Could not create the document.',
  submit: 'Create document',
  submitting: 'Creating',
  title: 'New document',
  titleRequired: 'Give the document a title.',
} as const

export const documentSchema = defineRecordDialog({
  createMore: true,
  defaults: ['type', 'ownerId', 'reference'],
  headline: {
    description: { label: 'Description', placeholder: 'Add a description' },
    title: { label: 'Title', placeholder: 'Document title', required: true },
  },
  key: 'document',
  properties: documentProperties,
  texts: documentTexts,
})

export const guardedDocumentSchema = defineRecordDialog({
  ...documentSchema,
  texts: {
    ...documentTexts,
    discardCancel: 'Keep editing',
    discardConfirm: 'Discard',
    discardTitle: 'Discard the document?',
  },
})

export const steppedDocumentSchema = defineRecordDialog({
  defaults: [],
  groups: [
    { id: 'identity', label: 'Identity', properties: ['reference', 'type'] },
    { id: 'people', label: 'People', properties: ['ownerId'] },
  ],
  key: 'stepped-document',
  properties: [
    documentProperties[0],
    documentProperties[1],
    { ...documentProperties[2], required: true },
  ],
  texts: {
    cancel: 'Cancel',
    issues: { required: 'Fill in the reference.' },
    next: 'Next',
    previous: 'Previous',
    stepCount: '{current} of {total}',
    submit: 'Create document',
    title: 'New document',
  },
})

export const recordDialogParameters = {
  docs: { story: { height: '640px', inline: false } },
} as const
