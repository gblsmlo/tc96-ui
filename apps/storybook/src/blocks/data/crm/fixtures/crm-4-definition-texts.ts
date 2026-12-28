import { crm4Definition } from '@tc96/blocks/data/crm/crm-4/crm-4-definition'
import { toPtBr } from '../../../../config/translate.ts'

export const crm4DefinitionPtBr = toPtBr(crm4Definition, {
  'labels.filters.archived': 'Arquivadas',
  'texts.archived': 'Arquivada',
  'texts.selectedCount.one': '{count} selecionada',
  'texts.selectedCount.other': '{count} selecionadas',
})
