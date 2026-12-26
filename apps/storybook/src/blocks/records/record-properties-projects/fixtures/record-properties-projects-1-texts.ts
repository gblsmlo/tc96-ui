import { recordPropertiesProjects1Schema } from '@tc96/blocks/records/record-properties-projects/record-properties-projects-1/schema-ui'
import {
  recordPropertiesDisplayLabels,
  recordPropertiesLabels,
} from '../../shared/record-properties-texts.ts'
import { toPtBr } from '../../../../config/translate.ts'

const schema = toPtBr(recordPropertiesProjects1Schema)

export const recordPropertiesProjects1PtBr = {
  displayLabels: recordPropertiesDisplayLabels,
  labels: recordPropertiesLabels,
  schema,
}
