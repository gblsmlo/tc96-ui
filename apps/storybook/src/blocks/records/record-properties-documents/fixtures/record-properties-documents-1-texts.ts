import { recordPropertiesDocuments1Schema } from '@tc96/blocks/records/record-properties-documents/record-properties-documents-1/schema-ui'
import {
  recordPropertiesDisplayLabels,
  recordPropertiesLabels,
} from '../../shared/record-properties-texts.ts'
import { toPtBr } from '../../../../config/translate.ts'

const schema = toPtBr(recordPropertiesDocuments1Schema)

export const recordPropertiesDocuments1PtBr = {
  displayLabels: recordPropertiesDisplayLabels,
  labels: recordPropertiesLabels,
  schema,
}
