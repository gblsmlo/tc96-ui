import { recordPropertiesCalendar1Schema } from '@tc96/blocks/records/record-properties-calendar/record-properties-calendar-1/schema-ui'
import {
  recordPropertiesDisplayLabels,
  recordPropertiesLabels,
} from '../shared/record-properties.ts'
import { toPtBr } from '../../../translate.ts'

const schema = toPtBr(recordPropertiesCalendar1Schema, {
  'properties.0.options.2.label': 'Vencimento',
})

export const recordPropertiesCalendar1PtBr = {
  displayLabels: recordPropertiesDisplayLabels,
  labels: recordPropertiesLabels,
  schema,
}
