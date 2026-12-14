import type { RecordDialogNote1Props } from '@tc96/blocks/application/record-dialog/record-dialog-note-1'

export const recordDialogNoteOptions = {
  responsible: [
    { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
    { fallback: 'GM', label: 'Gabriel Melo', value: 'gabriel' },
  ],
} satisfies RecordDialogNote1Props['options']
