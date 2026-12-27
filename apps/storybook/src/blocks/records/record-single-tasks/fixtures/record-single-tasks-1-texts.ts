import { recordSingleTasks1Schemas } from '@tc96/blocks/records/record-single-tasks/record-single-tasks-1'
import { toPtBr } from '../../../../config/translate.ts'
import { recordSingleSchemaTexts } from '../../shared/record-single/record-single-texts.ts'

export const recordSingleTasks1SchemasPtBr = toPtBr(recordSingleTasks1Schemas, {
  ...recordSingleSchemaTexts,
  Activity: 'Atividades',
})
