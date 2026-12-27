import { recordSingleCrm2Schemas } from '@tc96/blocks/records/record-single-crm/record-single-crm-2'
import { toPtBr } from '../../../../config/translate.ts'
import { crmTexts } from './crm-record-texts.ts'

export const recordSingleCrm2SchemasPtBr = toPtBr(recordSingleCrm2Schemas, {
  ...crmTexts,
  'Annual revenue': 'Receita anual',
  State: 'UF',
})
