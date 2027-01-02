import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'

export const contactRecordGroupSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'person',
  iconVariant: 'plain',
  labels: {
    add: 'New contact',
    empty: 'No contact yet',
    loading: 'Loading contact',
  },
  title: 'Contact',
})

export const peopleRecordGroupSchema = defineRecordGroup({
  ...contactRecordGroupSchema,
  labels: {
    add: 'Link a person',
    empty: 'No linked person',
    loading: 'Loading people',
  },
  title: 'People',
})
