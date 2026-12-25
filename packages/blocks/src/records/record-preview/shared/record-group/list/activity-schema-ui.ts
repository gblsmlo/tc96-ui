import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

export const activityRecordGroupSchema = defineRecordGroup({
  display: 'list',
  filters: [
    {
      allLabel: 'All',
      id: 'kind',
      label: propertyLabels.type,
      options: [
        { label: 'Creation', value: 'create' },
        { label: 'Change', value: 'update' },
        { label: 'Automation', value: 'automation' },
      ],
    },
  ],
  icon: 'phase',
  labels: {
    add: 'Log activity',
    empty: 'No activity yet',
    loading: 'Loading activity',
  },
  sortOptions: [
    { label: 'Newest', value: 'newest' },
    { label: 'Oldest', value: 'oldest' },
  ],
  title: 'Activity',
})

export type ActivityRecordGroupSchema = typeof activityRecordGroupSchema
