import { defineRecordGroup, type RecordGroupValue } from '@tc96/ui/patterns'

export const fieldsSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      icon: 'type',
      id: 'type',
      kind: 'select',
      label: 'Type',
      options: [
        { label: 'Request', value: 'request' },
        { label: 'Contract', value: 'contract' },
      ],
    },
    { icon: 'person', id: 'owner', kind: 'text', label: 'Owner' },
    {
      copyable: true,
      icon: 'link',
      id: 'reference',
      kind: 'text',
      label: 'Reference',
    },
    { icon: 'due', id: 'due', kind: 'date', label: 'Due' },
    { icon: 'status', id: 'health', kind: 'badge', label: 'Health' },
  ],
  filters: [
    {
      allLabel: 'All types',
      id: 'type',
      label: 'Type',
      options: [
        { label: 'Request', value: 'request' },
        { label: 'Contract', value: 'contract' },
      ],
    },
  ],
  sortOptions: [
    { label: 'Label', value: 'label' },
    { label: 'Recently changed', value: 'recent' },
  ],
  title: 'Details',
})

export const fieldsValue: RecordGroupValue<typeof fieldsSchema> = {
  due: '2026-10-21',
  health: { label: 'On track', text: 'due in 2 weeks', tone: 'success' },
  owner: 'Mariana Souza',
  reference: 'REQ-1042',
  type: 'request',
}

export const listSchema = defineRecordGroup({
  actions: [
    { id: 'edit', label: 'Edit' },
    { id: 'duplicate', label: 'Duplicate' },
    { destructive: true, id: 'unlink', label: 'Unlink' },
  ],
  add: {
    items: [
      { icon: 'contract', id: 'contract', label: 'Contract' },
      { icon: 'charge', id: 'invoice', label: 'Invoice' },
    ],
  },
  display: 'list',
  icon: 'contract',
  labels: { empty: 'No linked records yet' },
  title: 'Linked records',
})

export const listValue: RecordGroupValue<typeof listSchema> = [
  {
    badge: { label: 'Signed', tone: 'success' },
    href: '#contract-2026',
    id: 'contract',
    text: 'Oct 2',
    title: 'Service agreement 2026',
  },
  {
    badge: { label: 'Overdue', tone: 'danger' },
    href: '#invoice-118',
    icon: 'charge',
    id: 'invoice',
    text: '$ 4,500.00',
    tone: 'danger',
    title: 'Invoice 118, installment 1',
  },
  {
    actions: ['edit'],
    href: '#request-1042',
    icon: 'type',
    id: 'request',
    text: 'Oct 21',
    title: 'Document request',
  },
]

export const metricsSchema = defineRecordGroup({
  display: 'metrics',
  metrics: [
    { icon: 'person', id: 'leads', label: 'Leads' },
    { icon: 'amount', id: 'revenue', label: 'Revenue' },
    { icon: 'status', id: 'conversion', label: 'Conversion' },
    { icon: 'schedule', id: 'cycle', label: 'Cycle' },
  ],
  title: 'Indicators',
})

export const metricsValue: RecordGroupValue<typeof metricsSchema> = {
  conversion: { value: '18.5%' },
  cycle: { value: '12 days' },
  leads: { progress: 0.7, target: 'of 120', value: 84 },
  revenue: { value: '$ 42,000' },
}
