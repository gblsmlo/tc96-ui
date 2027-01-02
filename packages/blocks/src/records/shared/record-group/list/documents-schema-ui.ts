import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'

export const documentsRecordGroupSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'document',
  iconVariant: 'plain',
  labels: {
    add: 'New document',
    empty: 'No documents yet',
    loading: 'Loading documents',
  },
  title: 'Documents',
})

/** `documentsRecordGroupSchema` with a filter by type, the types to add and the download of each document. */
export const filteredDocumentsRecordGroupSchema = defineRecordGroup({
  ...documentsRecordGroupSchema,
  actions: [{ icon: 'download', id: 'download', label: 'Download' }],
  add: {
    items: [
      { icon: 'document', id: 'document', label: 'Document' },
      { icon: 'link', id: 'link', label: 'Link' },
    ],
  },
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
})

export type DocumentsRecordGroupSchema = typeof documentsRecordGroupSchema
