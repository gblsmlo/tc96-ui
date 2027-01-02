import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'
import { addressRecordGroupSchema } from '../../shared/record-group/fields/address-schema-ui'
import { documentsRecordGroupSchema } from '../../shared/record-group/list/documents-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { emailActivitySchema } from '../../shared/record-single/schemas'
import { contactRecordPropertiesSchema } from '../../shared/record-properties/contact-schema-ui'

export const recordSingleContact1Schemas = {
  activity: emailActivitySchema,
  groups: {
    address: addressRecordGroupSchema,
    campaigns: defineRecordGroup({
      add: {},
      display: 'list',
      icon: 'campaign',
      iconVariant: 'plain',
      labels: {
        add: 'Add to a campaign',
        empty: 'No campaigns yet',
        loading: 'Loading campaigns',
      },
      title: 'Campaigns',
    }),
    documents: documentsRecordGroupSchema,
    record: infoRecordGroupSchema,
  },
  properties: contactRecordPropertiesSchema,
}

export type RecordSingleContact1Schemas = typeof recordSingleContact1Schemas
