import { defineRecordGroup } from '@tc96/patterns/record-group/core'
import { recordInfoSchema } from '../../shared/record-single/schemas'

export const companyGroupSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'company',
  labels: {
    add: 'Choose a company',
    empty: 'No linked company',
    loading: 'Loading company',
  },
  title: 'Company',
})

export const opportunitiesGroupSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'amount',
  iconVariant: 'plain',
  labels: {
    add: 'New opportunity',
    empty: 'No opportunities yet',
    loading: 'Loading opportunities',
  },
  title: 'Opportunities',
})

export const crmRecordInfoSchema = defineRecordGroup({
  ...recordInfoSchema,
  fields: [
    ...recordInfoSchema.fields,
    { id: 'createdBy', kind: 'text', label: 'Created by', readOnly: true },
  ],
})
