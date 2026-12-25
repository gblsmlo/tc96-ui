import type { RecordDialogDocuments1Props } from '@tc96/blocks/records/record-dialog-documents/record-dialog-documents-1'

export const recordDialogDocumentNoteOptions = {
  responsible: [
    { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
    { fallback: 'GM', label: 'Gabriel Melo', value: 'gabriel' },
  ],
} satisfies RecordDialogDocuments1Props['options']
