import { defineRecordProperties } from '@tc96/patterns/properties/core'
import {
  documentsSchema,
  emailActivitySchema,
  recordInfoSchema,
} from '../../shared/record-single/schemas'
import { opportunitiesGroupSchema } from '../shared/schemas'

export const recordSingleCrm3Schemas = {
  activity: emailActivitySchema,
  groups: {
    documents: documentsSchema,
    opportunities: opportunitiesGroupSchema,
    record: recordInfoSchema,
  },
  properties: defineRecordProperties({
    properties: [
      { icon: 'email', id: 'email', kind: 'email', label: 'Email' },
      { icon: 'phone', id: 'phone', kind: 'phone', label: 'Phone' },
      { icon: 'type', id: 'jobTitle', kind: 'text', label: 'Job title' },
      {
        allowEmpty: true,
        icon: 'company',
        id: 'company',
        kind: 'select',
        label: 'Company',
        placeholder: 'No linked company',
        searchable: true,
      },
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
