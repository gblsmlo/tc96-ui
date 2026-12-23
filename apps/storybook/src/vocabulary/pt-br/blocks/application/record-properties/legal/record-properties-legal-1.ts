import { recordPropertiesLegal1Schema } from '@tc96/blocks/application/record-properties/legal/record-properties-legal-1/schema-ui'
import {
  recordPropertiesDisplayLabels,
  recordPropertiesLabels,
} from '../shared.ts'
import { toPtBr } from '../../../../translate.ts'

const schema = toPtBr(recordPropertiesLegal1Schema)

export const recordPropertiesLegal1PtBr = {
  displayLabels: recordPropertiesDisplayLabels,
  labels: recordPropertiesLabels,
  schema,
}
