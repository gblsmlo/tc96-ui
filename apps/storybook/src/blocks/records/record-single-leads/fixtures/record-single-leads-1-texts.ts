import { recordSingleLeads1Schemas } from '@tc96/blocks/records/record-single-leads/record-single-leads-1'
import { toPtBr } from '../../../../config/translate.ts'
import { recordSingleSchemaTexts } from '../../shared/record-single/record-single-texts.ts'

export const recordSingleLeads1SchemasPtBr = toPtBr(recordSingleLeads1Schemas, {
  ...recordSingleSchemaTexts,
  Activity: 'Atividades',
})
