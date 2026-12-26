import { crm1Definition } from '@tc96/blocks/data/crm/crm-1/crm-1-definition'
import { toPtBr } from '../../../../config/translate.ts'

export const crm1DefinitionPtBr = toPtBr(crm1Definition, {
  Lost: 'Perdidos',
  Won: 'Ganhos',
  'labels.filters.archived': 'Arquivados',
  'texts.selectedCount.one': '{count} selecionado',
  'texts.selectedCount.other': '{count} selecionados',
})
