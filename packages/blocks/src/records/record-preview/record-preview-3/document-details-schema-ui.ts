import { defineRecordPreview } from '@tc96/patterns/records/record-preview/core'
import { detailsRecordGroupSchema } from '../../shared/record-group/fields/details-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { scheduleRecordGroupSchema } from '../../shared/record-group/fields/schedule-schema-ui'

export const recordPreview3DocumentDetailsSchema = defineRecordPreview({
  display: 'groups',
  labels: { fallbackTitle: 'Document', loading: 'Loading document' },
  sections: [
    { id: 'cover', kind: 'slot' },
    { group: detailsRecordGroupSchema, id: 'details', kind: 'group' },
    { group: scheduleRecordGroupSchema, id: 'schedule', kind: 'group' },
    { group: infoRecordGroupSchema, id: 'info', kind: 'group' },
  ],
})

export type RecordPreview3DocumentDetailsSchema =
  typeof recordPreview3DocumentDetailsSchema
