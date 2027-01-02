import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { contactRecordGroupSchema } from '../../shared/record-group/list/contact-schema-ui'
import { documentsRecordGroupSchema } from '../../shared/record-group/list/documents-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { emailActivitySchema } from '../../shared/record-single/schemas'
import { companyGroupSchema } from '../shared/schemas'

export const recordSingleCrm4Schemas = {
  activity: emailActivitySchema,
  groups: {
    company: companyGroupSchema,
    contact: defineRecordGroup({
      ...contactRecordGroupSchema,
      labels: {
        add: 'Choose the main contact',
        empty: 'No main contact',
        loading: 'Loading main contact',
      },
      title: 'Main contact',
    }),
    documents: documentsRecordGroupSchema,
    record: infoRecordGroupSchema,
  },
  properties: defineRecordProperties({
    properties: [
      {
        icon: 'phase',
        id: 'stage',
        kind: 'select',
        label: propertyLabels.stage,
      },
      {
        currency: 'USD',
        icon: 'amount',
        id: 'amount',
        kind: 'money',
        label: propertyLabels.amount,
      },
      {
        calendarDay: true,
        icon: 'due',
        id: 'closeDate',
        kind: 'date',
        label: 'Close date',
      },
      {
        icon: 'person',
        id: 'owner',
        kind: 'person',
        label: propertyLabels.owner,
      },
      {
        icon: 'status',
        id: 'lossReason',
        kind: 'select',
        label: 'Loss reason',
        placeholder: 'Choose the reason',
      },
    ],
  }),
}

export type RecordSingleCrm4Schemas = typeof recordSingleCrm4Schemas
