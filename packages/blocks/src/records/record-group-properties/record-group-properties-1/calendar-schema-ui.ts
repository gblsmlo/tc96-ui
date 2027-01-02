import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'
import { calendarEventRecordPropertiesSchema } from '../../shared/record-properties/calendar-event-schema-ui'

export const recordGroupProperties1CalendarSchema = defineRecordGroup({
  display: 'fields',
  fields: calendarEventRecordPropertiesSchema.properties,
  labels: { loading: 'Loading properties' },
  title: 'Properties',
})

export type RecordGroupProperties1CalendarSchema =
  typeof recordGroupProperties1CalendarSchema
