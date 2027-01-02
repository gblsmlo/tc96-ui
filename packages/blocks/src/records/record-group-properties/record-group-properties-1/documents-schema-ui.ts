import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'
import { documentRecordPropertiesSchema } from '../../shared/record-properties/document-schema-ui'

export const recordGroupProperties1DocumentsSchema = defineRecordGroup({
  display: 'fields',
  fields: documentRecordPropertiesSchema.properties,
  labels: { loading: 'Loading properties' },
  title: 'Properties',
})

export type RecordGroupProperties1DocumentsSchema =
  typeof recordGroupProperties1DocumentsSchema
