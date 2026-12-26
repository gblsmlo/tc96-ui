import { legal1Definition } from '@tc96/blocks/data/legal/legal-1/legal-1-definition'
import { toPtBr } from '../../../../config/translate.ts'

export const legal1DefinitionPtBr = toPtBr(legal1Definition, {
  Active: 'Ativos',
  Status: 'Situação',
  'labels.filters.archived': 'Arquivados',
})
