import { recordSingleTask1Schemas } from '@tc96/blocks/records/record-single'
import { toPtBr } from '../../../../config/translate.ts'
import { emailActivityTexts } from '../../shared/record-single/record-single-texts.ts'

export const recordSingleTask1SchemasPtBr = toPtBr(
  recordSingleTask1Schemas,
  emailActivityTexts,
)
