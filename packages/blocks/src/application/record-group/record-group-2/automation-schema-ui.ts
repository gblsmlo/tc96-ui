import { defineRecordGroup } from '@tc96/patterns/record-group/core'

export const recordGroup2AutomationSchema = defineRecordGroup({
  display: 'list',
  icon: 'link',
  labels: { empty: 'No actions yet', loading: 'Loading actions' },
  title: 'Actions',
})

export type RecordGroup2AutomationSchema = typeof recordGroup2AutomationSchema
