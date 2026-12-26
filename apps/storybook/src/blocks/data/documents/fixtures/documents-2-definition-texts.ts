import { documents2Definition } from '@tc96/blocks/data/documents/documents-2/documents-2-definition'
import { toPtBr } from '../../../../config/translate.ts'

export const documents2DefinitionPtBr = toPtBr(documents2Definition, {
  Oldest: 'Mais antigos',
  Open: 'Abrir',
  'labels.anyValue.creator': 'Todas',
  'texts.pinned': 'Fixado',
})
