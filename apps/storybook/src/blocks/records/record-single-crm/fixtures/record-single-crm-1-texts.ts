import { recordSingleCrm1Schemas } from '@tc96/blocks/records/record-single-crm/record-single-crm-1'
import { toPtBr } from '../../../../config/translate.ts'
import { emailActivityTexts } from '../../shared/record-single/record-single-texts.ts'

export const recordSingleCrm1SchemasPtBr = toPtBr(
  recordSingleCrm1Schemas,
  emailActivityTexts,
)
