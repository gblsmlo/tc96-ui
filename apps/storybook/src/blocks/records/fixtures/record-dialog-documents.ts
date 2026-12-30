import type { RecordDialogDocuments1Props } from '@tc96/blocks/records/record-dialog'

export const recordDialogDocumentNoteOptions = {
  responsible: [
    { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
    { fallback: 'GM', label: 'Gabriel Melo', value: 'gabriel' },
  ],
} satisfies RecordDialogDocuments1Props['options']
