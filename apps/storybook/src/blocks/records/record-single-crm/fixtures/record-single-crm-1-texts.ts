import { associationsTexts } from '../../shared/record-group-texts.ts'
import { recordSingleCrm1Schemas } from '@tc96/blocks/records/record-single'
import { toPtBr } from '../../../../config/translate.ts'
import { emailActivityTexts } from '../../shared/record-single/record-single-texts.ts'

export const recordSingleCrm1SchemasPtBr = toPtBr(recordSingleCrm1Schemas, {
  ...emailActivityTexts,
  ...associationsTexts,
})
