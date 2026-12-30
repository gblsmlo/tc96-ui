import { recordSingleTasks1Schemas } from '@tc96/blocks/records/record-single'
import { toPtBr } from '../../../../config/translate.ts'
import { emailActivityTexts } from '../../shared/record-single/record-single-texts.ts'

export const recordSingleTasks1SchemasPtBr = toPtBr(
  recordSingleTasks1Schemas,
  emailActivityTexts,
)
