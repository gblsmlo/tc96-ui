import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'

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
