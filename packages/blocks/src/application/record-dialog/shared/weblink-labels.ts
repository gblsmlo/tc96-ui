export const recordDialogWeblinkFields = {
  name: 'Name',
  namePlaceholder: 'Weblink name',
  previewLoading: 'Loading the URL preview',
  url: 'URL',
  urlInvalid: 'Enter a valid URL, such as https://example.com.',
  urlPlaceholder: 'https://',
} as const

export type RecordDialogWeblinkLabels = Record<
  keyof typeof recordDialogWeblinkFields,
  string
>
