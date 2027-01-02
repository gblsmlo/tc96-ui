import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'
import { projectRecordPropertiesSchema } from '../../shared/record-properties/project-schema-ui'

export const recordGroupProperties1ProjectsSchema = defineRecordGroup({
  display: 'fields',
  fields: projectRecordPropertiesSchema.properties,
  labels: { loading: 'Loading properties' },
  title: 'Properties',
})

export type RecordGroupProperties1ProjectsSchema =
  typeof recordGroupProperties1ProjectsSchema
