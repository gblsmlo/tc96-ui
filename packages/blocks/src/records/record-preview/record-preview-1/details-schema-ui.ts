import { defineRecordPreview } from '@tc96/patterns/records/record-preview/core'
import { detailsRecordGroupSchema } from '../../shared/record-group/fields/details-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { propertiesRecordGroupSchema } from '../../shared/record-group/fields/properties-schema-ui'

export const recordPreview1DetailsSchema = defineRecordPreview({
  display: 'groups',
  sections: [
    { group: propertiesRecordGroupSchema, id: 'properties', kind: 'group' },
    { group: detailsRecordGroupSchema, id: 'details', kind: 'group' },
    { group: infoRecordGroupSchema, id: 'info', kind: 'group' },
  ],
})

export type RecordPreview1DetailsSchema = typeof recordPreview1DetailsSchema
