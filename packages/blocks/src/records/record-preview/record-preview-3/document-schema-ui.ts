import { defineRecordPreview } from '@tc96/patterns/records/record-preview/core'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { propertiesRecordGroupSchema } from '../../shared/record-group/fields/properties-schema-ui'
import { scheduleRecordGroupSchema } from '../../shared/record-group/fields/schedule-schema-ui'

export const recordPreview3DocumentSchema = defineRecordPreview({
  display: 'groups',
  labels: { fallbackTitle: 'Document', loading: 'Loading document' },
  sections: [
    { id: 'cover', kind: 'slot' },
    { group: propertiesRecordGroupSchema, id: 'properties', kind: 'group' },
    { group: scheduleRecordGroupSchema, id: 'schedule', kind: 'group' },
    { group: infoRecordGroupSchema, id: 'info', kind: 'group' },
  ],
})

export type RecordPreview3DocumentSchema = typeof recordPreview3DocumentSchema
