import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { addressRecordGroupSchema } from '../../shared/record-group/fields/address-schema-ui'
import { documentsRecordGroupSchema } from '../../shared/record-group/list/documents-schema-ui'
import { associationsRecordGroupSchema } from '../../shared/record-group/list/associations-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { emailActivitySchema } from '../../shared/record-single/schemas'

export const recordSingleContact2Schemas = {
  activity: emailActivitySchema,
  groups: {
    address: addressRecordGroupSchema,
    documents: documentsRecordGroupSchema,
    leads: defineRecordGroup({
      add: {},
      display: 'list',
      icon: 'lead',
      iconVariant: 'plain',
      labels: {
        add: 'New lead',
        empty: 'No leads yet',
        loading: 'Loading leads',
      },
      title: 'Leads',
    }),
    record: infoRecordGroupSchema,
    associations: associationsRecordGroupSchema,
  },
  properties: defineRecordProperties({
    properties: [
      {
        copyable: true,
        icon: 'number',
        id: 'taxId',
        kind: 'text',
        label: propertyLabels.taxId,
      },
      {
        copyable: true,
        icon: 'phone',
        id: 'phone',
        kind: 'phone',
        label: propertyLabels.phone,
      },
      {
        copyable: true,
        icon: 'email',
        id: 'email',
        kind: 'email',
        label: propertyLabels.email,
      },
      {
        icon: 'person',
        id: 'owner',
        kind: 'person',
        label: propertyLabels.owner,
      },
      {
        icon: 'tags',
        display: 'count',
        id: 'tags',
        kind: 'tags',
        label: propertyLabels.tags,
      },
    ],
  }),
}

export type RecordSingleContact2Schemas = typeof recordSingleContact2Schemas
