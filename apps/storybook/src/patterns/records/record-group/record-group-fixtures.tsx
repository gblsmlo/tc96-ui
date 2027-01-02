import type { Decorator } from '@storybook/react-vite'
import {
  defineRecordGroup,
  type PropertyOption,
  type RecordGroupProps,
  type RecordGroupValue,
  type RecordGroupVariant,
} from '@tc96/patterns'
import {
  createVocabularyOptions,
  defineStatusAppearance,
  enVocabularyLabels,
} from '@tc96/primitives/lib/vocabulary'

export const recordGroupControls = {
  include: [
    'variant',
    'actionsAlign',
    'actionsOnHover',
    'chevron',
    'collapsible',
    'empty',
    'loading',
  ] satisfies (keyof RecordGroupProps)[],
}

export const RecordGroupCanvas: Decorator = (Story) => (
  <div className="w-96 max-w-full">
    <Story />
  </div>
)

export const contractInstallments = [
  { id: 'first', status: 'paid', title: 'Installment 1' },
  { id: 'second', status: 'scheduled', title: 'Installment 2' },
  { id: 'third', status: 'scheduled', title: 'Installment 3' },
] as const

export const installmentStatuses = {
  paid: { label: 'Paid', status: 'success' },
  scheduled: { label: 'Scheduled', status: 'plan' },
} as const

export const contracts = [
  {
    date: 'Since Oct 3',
    id: 'services',
    status: 'scheduled',
    title: 'Services contract',
  },
  { date: 'Oct 1 – 14', id: 'license', status: 'paid', title: 'License' },
] as const

export const recordGroupVariants = [
  'plain',
  'card',
  'inset',
] as const satisfies readonly RecordGroupVariant[]

const contractMetrics = [
  { icon: 'amount', id: 'amount', label: 'Amount' },
  { icon: 'status', id: 'paid', label: 'Paid' },
  { icon: 'charge', id: 'installments', label: 'Installments' },
  { icon: 'due', id: 'due', label: 'Next due' },
] as const

export const contractMetricsSchema = defineRecordGroup({
  display: 'metrics',
  metrics: contractMetrics,
  title: 'Contract',
})

export const contractMetricsValue: RecordGroupValue<
  typeof contractMetricsSchema
> = {
  amount: { value: '$ 42,000' },
  due: { value: 'Oct 21' },
  installments: { value: 12 },
  paid: { progress: 0.7, value: '70%' },
}

export const linkedRecordsSchema = defineRecordGroup({
  actions: [
    { id: 'edit', label: 'Edit' },
    { id: 'duplicate', label: 'Duplicate' },
    { destructive: true, id: 'unlink', label: 'Unlink' },
  ],
  display: 'list',
  icon: 'contract',
  title: 'Linked records',
})

export const linkedRecordsValue: RecordGroupValue<typeof linkedRecordsSchema> =
  [
    {
      badge: { label: 'Signed', status: 'success' },
      href: '#contract-2026',
      id: 'contract',
      text: 'Oct 2',
      title: 'Service agreement 2026',
    },
    {
      badge: { label: 'Overdue', status: 'error' },
      href: '#invoice-118',
      icon: 'charge',
      id: 'invoice',
      text: '$ 4,500',
      tone: 'danger',
      title: 'Invoice 118',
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

export const todoSchema = defineRecordGroup({
  actions: [
    {
      id: 'queue',
      label: 'Move to',
      options: [
        { label: 'This week', value: 'week' },
        { label: 'Later', value: 'later' },
      ],
    },
  ],
  display: 'list',
  title: 'To do',
})

export const todoValue: RecordGroupValue<typeof todoSchema> = [
  {
    actionValues: { queue: 'later' },
    checked: false,
    href: '#draft',
    id: 'draft',
    title: 'Review the draft',
  },
]

export const singleActionSchema = defineRecordGroup({
  actions: [{ icon: 'link', id: 'copy', label: 'Copy link' }],
  display: 'list',
  title: 'Linked records',
})

export const singleActionValue: RecordGroupValue<typeof singleActionSchema> = [
  { href: '#contract-2026', id: 'contract', title: 'Service agreement 2026' },
]

export const signatureSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    { id: 'signing', kind: 'schedule', label: 'Signing' },
    { id: 'createdAt', kind: 'dateTime', label: 'Created' },
    { id: 'health', kind: 'badge', label: 'Health' },
    {
      countLabel: { one: '{count} reminder', other: '{count} reminders' },
      display: 'count',
      id: 'reminders',
      kind: 'tags',
      label: 'Reminders',
      options: [
        { label: '10 minutes before', value: '10' },
        { label: '30 minutes before', value: '30' },
      ],
    },
  ],
  title: 'Signature',
})

export const signatureValue: RecordGroupValue<typeof signatureSchema> = {
  createdAt: '2026-11-23T01:34:00.000Z',
  health: { label: 'On track', status: 'success', text: 'due in 2 weeks' },
  reminders: ['10', '30'],
  signing: { day: '2026-11-30', endTime: '01:00', startTime: '00:00' },
}

export const stageOptions: PropertyOption[] = createVocabularyOptions(
  ['progress', 'hold', 'done'],
  defineStatusAppearance({
    done: 'done',
    hold: 'todo',
    progress: 'in-progress',
  }),
  {
    done: enVocabularyLabels.status.done,
    hold: 'On hold',
    progress: 'In progress',
  },
)

export const longInstallmentTitle =
  'Installment 3 of the service agreement, renegotiated in September with the customer'
