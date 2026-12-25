import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

export const recordGroup2DocumentsSchema = defineRecordGroup({
  actions: [{ icon: 'download', id: 'download', label: 'Download' }],
  add: {
    items: [
      { icon: 'contract', id: 'document', label: 'Document' },
      { icon: 'link', id: 'link', label: 'Link' },
    ],
  },
  display: 'list',
  filters: [
    {
      allLabel: 'All',
      id: 'type',
      label: propertyLabels.type,
      options: [
        { label: 'PDF', value: 'pdf' },
        { label: 'Image', value: 'image' },
        { label: 'Text', value: 'doc' },
      ],
    },
  ],
  icon: 'contract',
  labels: {
    add: 'New document',
    empty: 'No documents yet',
    loading: 'Loading documents',
  },
  title: 'Documents',
})

export type RecordGroup2DocumentsSchema = typeof recordGroup2DocumentsSchema
