import { crm2Definition } from '@tc96/blocks/data/crm/crm-2/crm-2-definition'
import { toPtBr } from '../../../../config/translate.ts'

export const crm2DefinitionPtBr = toPtBr(crm2Definition, {
  Lost: 'Perdidos',
  Won: 'Ganhos',
  'labels.filters.archived': 'Arquivados',
  'texts.selectedCount.other': '{count} selecionadas',
})
