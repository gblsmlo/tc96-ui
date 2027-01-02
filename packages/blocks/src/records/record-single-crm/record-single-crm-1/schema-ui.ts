import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'
import { emptyValueLabels } from '@tc96/primitives/lib/vocabulary'
import { documentsRecordGroupSchema } from '../../shared/record-group/list/documents-schema-ui'
import { associationsRecordGroupSchema } from '../../shared/record-group/list/associations-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { emailActivitySchema } from '../../shared/record-single/schemas'
import { leadRecordPropertiesSchema } from '../../shared/record-properties/lead-schema-ui'

const empty = emptyValueLabels.display

export const recordSingleCrm1Schemas = {
  activity: emailActivitySchema,
  groups: {
    documents: documentsRecordGroupSchema,
    firstContact: defineRecordGroup({
      display: 'fields',
      fields: [
        {
          icon: 'schedule',
          id: 'arrivedAt',
          kind: 'dateTime',
          label: 'Arrived',
          readOnly: true,
        },
        {
          icon: 'answered',
          id: 'answeredAt',
          kind: 'dateTime',
          label: 'Answered',
          placeholder: 'Not answered',
          readOnly: true,
        },
        {
          icon: 'due',
          id: 'wait',
          kind: 'text',
          label: 'Wait',
          readOnly: true,
        },
      ],
      labels: { loading: 'Loading first contact' },
      title: 'First contact',
    }),
    origin: defineRecordGroup({
      display: 'fields',
      fields: [
        {
          icon: 'campaign',
          id: 'campaign',
          kind: 'select',
          label: 'Campaign',
          placeholder: empty('Campaign'),
        },
        {
          icon: 'person',
          id: 'referredBy',
          kind: 'person',
          label: 'Referred by',
          placeholder: 'Nobody',
        },
      ],
      labels: { loading: 'Loading referral and campaign' },
      title: 'Referral and campaign',
    }),
    record: infoRecordGroupSchema,
    associations: associationsRecordGroupSchema,
  },
  properties: leadRecordPropertiesSchema,
}

export type RecordSingleCrm1Schemas = typeof recordSingleCrm1Schemas
