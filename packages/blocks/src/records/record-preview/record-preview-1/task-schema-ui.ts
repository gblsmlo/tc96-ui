import { defineRecordPreview } from '@tc96/patterns/records/record-preview/core'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { propertiesRecordGroupSchema } from '../../shared/record-group/fields/properties-schema-ui'
import { scheduleRecordGroupSchema } from '../../shared/record-group/fields/schedule-schema-ui'

export const recordPreview1TaskSchema = defineRecordPreview({
  display: 'groups',
  labels: { fallbackTitle: 'Task', loading: 'Loading task' },
  sections: [
    { group: propertiesRecordGroupSchema, id: 'properties', kind: 'group' },
    { group: scheduleRecordGroupSchema, id: 'schedule', kind: 'group' },
    { group: infoRecordGroupSchema, id: 'info', kind: 'group' },
  ],
})

export type RecordPreview1TaskSchema = typeof recordPreview1TaskSchema
