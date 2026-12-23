import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import { ptBRPropertyLabels } from '@tc96/patterns/properties/core'

export const recordDialogNoteLabels = {
  bodyLabel: 'Conteúdo da nota',
  bodyPlaceholder: 'Comece a escrever sua nota',
  copyLink: 'Copiar link',
  editSubmit: 'Salvar nota',
  editTitle: 'Editar nota',
}

export const recordDialogNoteDisplayLabels = {
  select: ptBRPropertyLabels.select,
  text: ptBRPropertyLabels.text,
} satisfies RecordPropertyDisplayLabels
