import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { addressRecordGroupSchema } from '../../shared/record-group/fields/address-schema-ui'
import { peopleRecordGroupSchema } from '../../shared/record-group/list/contact-schema-ui'
import { documentsRecordGroupSchema } from '../../shared/record-group/list/documents-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { emailActivitySchema } from '../../shared/record-single/schemas'
import { opportunitiesGroupSchema } from '../shared/schemas'

export const recordSingleCrm2Schemas = {
  activity: emailActivitySchema,
  groups: {
    address: addressRecordGroupSchema,
    documents: documentsRecordGroupSchema,
    opportunities: opportunitiesGroupSchema,
    people: peopleRecordGroupSchema,
    record: infoRecordGroupSchema,
  },
  properties: defineRecordProperties({
    properties: [
      {
        copyable: true,
        icon: 'link',
        id: 'website',
        kind: 'text',
        label: 'Website',
        link: true,
      },
      {
        icon: 'person',
        id: 'owner',
        kind: 'person',
        label: propertyLabels.owner,
      },
      {
        currency: 'USD',
        icon: 'amount',
        id: 'annualRevenue',
        kind: 'money',
        label: 'Annual revenue',
      },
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

export type RecordSingleCrm2Schemas = typeof recordSingleCrm2Schemas
