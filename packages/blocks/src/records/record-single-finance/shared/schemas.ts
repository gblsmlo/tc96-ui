import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'

export const clientGroupSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'client',
  iconVariant: 'plain',
  labels: {
    add: 'Choose a client',
    empty: 'No linked client',
    loading: 'Loading client',
  },
  title: propertyLabels.client,
})

export const casesGroupSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'case',
  iconVariant: 'plain',
  labels: {
    add: 'Choose a case or lawsuit',
    empty: 'No linked case or lawsuit',
    loading: 'Loading case or lawsuit',
  },
  title: propertyLabels.case,
})
