import { recordPropertiesLeads1Schema } from '@tc96/blocks/records/record-properties-leads/record-properties-leads-1/schema-ui'
import {
  recordPropertiesDisplayLabels,
  recordPropertiesLabels,
} from '../../shared/record-properties-texts.ts'
import { toPtBr } from '../../../../config/translate.ts'

const schema = toPtBr(recordPropertiesLeads1Schema, {
  Other: 'Outro',
})

export const recordPropertiesLeads1PtBr = {
  displayLabels: recordPropertiesDisplayLabels,
  labels: recordPropertiesLabels,
  schema,
}
