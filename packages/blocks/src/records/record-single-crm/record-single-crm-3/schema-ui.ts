import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { documentsRecordGroupSchema } from '../../shared/record-group/list/documents-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { emailActivitySchema } from '../../shared/record-single/schemas'
import { opportunitiesGroupSchema } from '../shared/schemas'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'

export const recordSingleCrm3Schemas = {
  activity: emailActivitySchema,
  groups: {
    documents: documentsRecordGroupSchema,
    opportunities: opportunitiesGroupSchema,
    record: infoRecordGroupSchema,
  },
  properties: defineRecordProperties({
    properties: [
      {
        copyable: true,
        icon: 'email',
        id: 'email',
        kind: 'email',
        label: propertyLabels.email,
      },
      {
        copyable: true,
        icon: 'phone',
        id: 'phone',
        kind: 'phone',
        label: propertyLabels.phone,
      },
      {
        allowEmpty: true,
        icon: 'company',
        id: 'company',
        kind: 'select',
        label: propertyLabels.company,
        placeholder: 'No linked company',
        searchable: true,
      },
      { icon: 'type', id: 'jobTitle', kind: 'text', label: 'Job title' },
      {
        copyable: true,
        icon: 'link',
        id: 'linkedin',
        kind: 'text',
        label: 'LinkedIn',
        link: true,
      },
    ],
  }),
}

export type RecordSingleCrm3Schemas = typeof recordSingleCrm3Schemas
