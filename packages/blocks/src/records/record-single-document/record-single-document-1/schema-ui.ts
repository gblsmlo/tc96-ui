import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { documentRecordPropertiesSchema } from '../../shared/record-properties/document-schema-ui'
import { emailActivitySchema } from '../../shared/record-single/schemas'

export const recordSingleDocument1Schemas = {
  activity: emailActivitySchema,
  groups: {},
  properties: defineRecordProperties({
    properties: [
      ...documentRecordPropertiesSchema.properties,
      {
        icon: 'visibility',
        id: 'visibility',
        kind: 'select',
        label: propertyLabels.visibility,
        options: [
          { icon: 'private', label: 'Only the author', value: 'private' },
          { icon: 'meeting', label: 'Chosen people', value: 'shared' },
          { icon: 'public', label: 'Everyone', value: 'workspace' },
        ],
      },
      { icon: 'pin', id: 'pinned', kind: 'toggle', label: 'Pinned' },
    ],
  }),
}

export type RecordSingleDocument1Schemas = typeof recordSingleDocument1Schemas
