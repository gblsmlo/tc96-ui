import { recordSingleCrm3Schemas } from '@tc96/blocks/records/record-single-crm/record-single-crm-3'
import { toPtBr } from '../../../../config/translate.ts'
import { crmTexts } from './crm-record-texts.ts'

export const recordSingleCrm3SchemasPtBr = toPtBr(recordSingleCrm3Schemas, {
  ...crmTexts,
  'Job title': 'Cargo',
})
