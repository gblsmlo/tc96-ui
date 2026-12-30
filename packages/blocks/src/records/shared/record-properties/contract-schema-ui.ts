import { defineRecordProperties } from '@tc96/patterns/properties/core'
import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { legalAreaProperty } from './case-schema-ui'
import { stateSchemaOptions } from './options'

const empty = emptyValueLabels.display

export const contractRecordPropertiesSchema = defineRecordProperties({
  properties: [
    {
      icon: 'client',
      id: 'client',
      kind: 'text',
      label: propertyLabels.client,
      readOnly: true,
    },
    {
      icon: 'status',
      id: 'status',
      kind: 'select',
      label: propertyLabels.status,
      options: stateSchemaOptions(['active', 'closed']),
      readOnly: true,
    },
    {
      allowEmpty: true,
      icon: 'feeType',
      id: 'billingModel',
      kind: 'select',
      label: 'Billing model',
      options: [
        { label: 'Fixed amount', value: 'fixed' },
        { label: 'Hourly', value: 'hourly' },
        { label: 'Monthly fee', value: 'subscription' },
        { label: 'Contingency', value: 'contingency' },
        { label: 'Other', value: 'other' },
      ],
      placeholder: empty('Billing model'),
    },
    {
      currency: 'USD',
      icon: 'amount',
      id: 'amount',
      kind: 'money',
      label: propertyLabels.amount,
      placeholder: empty(propertyLabels.amount),
    },
    {
      icon: 'success',
      id: 'successFee',
      kind: 'text',
      label: 'Success fee',
      placeholder: empty('Success fee'),
    },
    {
      calendarDay: true,
      icon: 'date',
      id: 'signedOn',
      kind: 'date',
      label: 'Signed on',
      placeholder: 'Not signed',
    },
    {
      icon: 'person',
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
      placeholder: empty(propertyLabels.owner),
    },
    legalAreaProperty,
  ],
})
