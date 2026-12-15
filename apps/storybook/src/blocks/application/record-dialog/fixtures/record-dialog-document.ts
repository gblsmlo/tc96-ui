import type { RecordDialogDocument1Props } from '@tc96/blocks/application/record-dialog/record-dialog-document-1'

export const recordDialogDocumentNoteOptions = {
  responsible: [
    { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
    { fallback: 'GM', label: 'Gabriel Melo', value: 'gabriel' },
  ],
} satisfies RecordDialogDocument1Props['options']
