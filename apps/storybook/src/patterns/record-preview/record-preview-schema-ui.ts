import { defineRecordGroup, defineRecordPreview } from '@tc96/ui/patterns'

const details = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'type',
      kind: 'select',
      label: 'Type',
      options: [
        { label: 'Feature', value: 'feature' },
        { label: 'Bug', value: 'bug' },
        { label: 'Chore', value: 'chore' },
      ],
    },
    { id: 'due', kind: 'date', label: 'Due date' },
  ],
  title: 'Details',
})

const files = defineRecordGroup({
  display: 'list',
  icon: 'document',
  title: 'Files',
})

const record = defineRecordGroup({
  display: 'fields',
  fields: [
    { copyable: true, id: 'id', kind: 'text', label: 'ID', readOnly: true },
    { id: 'createdAt', kind: 'dateTime', label: 'Created' },
  ],
  title: 'Record',
})

export const groupsPreviewSchema = defineRecordPreview({
  display: 'groups',
  sections: [
    { id: 'notice', kind: 'slot' },
    { group: details, id: 'details', kind: 'group' },
    { group: files, id: 'files', kind: 'group' },
    { group: record, id: 'record', kind: 'group' },
  ],
})

export const tabsPreviewSchema = defineRecordPreview({
  display: 'tabs',
  tabs: [
    {
      id: 'overview',
      label: 'Overview',
      sections: [{ group: details, id: 'details', kind: 'group' }],
    },
    {
      id: 'files',
      label: 'Files',
      sections: [{ group: files, id: 'files', kind: 'group' }],
    },
    {
      id: 'record',
      label: 'Record',
      sections: [{ group: record, id: 'record', kind: 'group' }],
    },
  ],
})

export const previewValue = {
  details: { due: '2026-12-18', type: 'feature' },
  files: [
    { href: '#brief', id: 'brief', text: '12 Dec', title: 'Brief.pdf' },
    { href: '#plan', id: 'plan', text: '14 Dec', title: 'Plan.docx' },
  ],
  record: { createdAt: '2026-12-01T13:00:00.000Z', id: 'TASK-42' },
} as const
