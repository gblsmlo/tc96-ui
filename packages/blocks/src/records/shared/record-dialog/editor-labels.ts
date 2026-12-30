import type { RichTextEditorProps } from '@tc96/patterns/rich-text-editor/rich-text-editor'

/** The texts of the rich text body of a dialog; each one defaults to English. */
export type RecordDialogEditorLabels = Pick<
  RichTextEditorProps,
  | 'blockDragLabels'
  | 'blockLabels'
  | 'blockTypeLabel'
  | 'contentLabels'
  | 'extraBlockLabels'
  | 'linkLabels'
  | 'markLabels'
  | 'mentionEmptyLabel'
  | 'mentionLabel'
  | 'paragraphLabel'
  | 'slashMenuEmptyLabel'
  | 'slashMenuLabel'
  | 'toolbarLabel'
>
