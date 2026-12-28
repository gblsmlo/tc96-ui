import { defineRecordProperties } from '@tc96/patterns/properties/core'
import {
  authoredRecordInfoSchema,
  documentsSchema,
  emailActivitySchema,
} from '../../shared/record-single/schemas'
import { opportunitiesGroupSchema } from '../shared/schemas'

export const recordSingleCrm3Schemas = {
  activity: emailActivitySchema,
  groups: {
    documents: documentsSchema,
    opportunities: opportunitiesGroupSchema,
    record: authoredRecordInfoSchema,
  },
  properties: defineRecordProperties({
    properties: [
      { icon: 'email', id: 'email', kind: 'email', label: 'Email' },
      { icon: 'phone', id: 'phone', kind: 'phone', label: 'Phone' },
      {
        allowEmpty: true,
        icon: 'company',
        id: 'company',
        kind: 'select',
        label: 'Company',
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
      },
    ],
  }),
}

export type RecordSingleCrm3Schemas = typeof recordSingleCrm3Schemas
