import { recordPropertiesContacts1Schema } from '@tc96/blocks/application/record-properties/contacts/record-properties-contacts-1/schema-ui'
import {
  recordPropertiesDisplayLabels,
  recordPropertiesLabels,
} from './record-properties-shared.ts'
import { toPtBr } from './translate.ts'

const schema = toPtBr(recordPropertiesContacts1Schema)

export const recordPropertiesContacts1PtBr = {
  displayLabels: recordPropertiesDisplayLabels,
  labels: recordPropertiesLabels,
  schema,
}
