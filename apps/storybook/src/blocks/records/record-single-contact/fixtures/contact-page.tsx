import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import { recordSingleContact1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-contact'
import {
  type ActivityPersonActor,
  defineActivity,
  defineRecordGroup,
  type RecordGroupListItem,
} from '@tc96/patterns'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const ContractIcon = propertyIcons.contract
const AmountIcon = propertyIcons.amount

const pageActivityTexts = recordSingleContact1Texts.activity
const pageGroupTexts = recordSingleContact1Texts.groups

export const team = [
  {
    imageUrl: avatarUrl('Marina Costa'),
    label: 'Marina Costa',
    value: 'marina',
  },
  { imageUrl: avatarUrl('Bruno Lima'), label: 'Bruno Lima', value: 'bruno' },
]

export const marina: ActivityPersonActor = {
  id: 'marina',
  imageUrl: avatarUrl('Marina Costa'),
  kind: 'person',
  label: 'Marina Costa',
}

export const bruno: ActivityPersonActor = {
  id: 'bruno',
  imageUrl: avatarUrl('Bruno Lima'),
  kind: 'person',
  label: 'Bruno Lima',
}

export const addressSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'postalCode',
      kind: 'text',
      label: pageGroupTexts.address.fields.postalCode.label,
      placeholder: pageGroupTexts.address.fields.postalCode.placeholder,
    },
    {
      id: 'street',
      kind: 'text',
      label: pageGroupTexts.address.fields.street.label,
      placeholder: pageGroupTexts.address.fields.street.placeholder,
    },
    {
      id: 'number',
      kind: 'text',
      label: pageGroupTexts.address.fields.number.label,
      placeholder: pageGroupTexts.address.fields.number.placeholder,
    },
    {
      id: 'city',
      kind: 'text',
      label: pageGroupTexts.address.fields.city.label,
      placeholder: pageGroupTexts.address.fields.city.placeholder,
    },
    {
      id: 'state',
      kind: 'text',
      label: pageGroupTexts.address.fields.state.label,
      placeholder: pageGroupTexts.address.fields.state.placeholder,
    },
  ],
  labels: pageGroupTexts.address.labels,
  title: pageGroupTexts.address.title,
})

export const documentsSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'document',
  iconVariant: 'plain',
  labels: pageGroupTexts.documents.labels,
  title: pageGroupTexts.documents.title,
})

export const recordSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'createdAt',
      kind: 'dateTime',
      label: pageGroupTexts.record.fields.createdAt.label,
      readOnly: true,
    },
    {
      id: 'updatedAt',
      kind: 'dateTime',
      label: pageGroupTexts.record.fields.updatedAt.label,
      readOnly: true,
    },
  ],
  labels: pageGroupTexts.record.labels,
  title: pageGroupTexts.record.title,
})

export const attentionSchema = defineRecordGroup({
  actions: [
    { id: 'open', icon: 'amount', label: 'Ver parcela' },
    { id: 'pay', icon: 'answered', label: 'Registrar pagamento' },
    { id: 'charge', icon: 'email', label: 'Enviar cobrança' },
  ],
  display: 'list',
  iconVariant: 'plain',
  title: recordSingleLabels.attention,
})

export const attentionItems: readonly RecordGroupListItem[] = [
  {
    id: 'money',
    icon: 'overdue',
    text: 'R$ 850,00',
    title: 'Parcela 4 de 10 vencida há 8 dias',
  },
]

export const activitySchema = defineActivity({
  comment: { variant: 'plain' },
  filters: [
    {
      id: 'kind',
      allLabel: pageActivityTexts.filters.kind.allLabel,
      label: pageActivityTexts.filters.kind.label,
    },
    {
      id: 'actor',
      allLabel: pageActivityTexts.filters.actor.allLabel,
      label: pageActivityTexts.filters.actor.label,
    },
  ],
  groupBy: {
    default: 'none',
    label: pageActivityTexts.groupBy.label,
    options: [
      { label: pageActivityTexts.groupBy.options.none.label, value: 'none' },
      { label: pageActivityTexts.groupBy.options.day.label, value: 'day' },
      { label: pageActivityTexts.groupBy.options.actor.label, value: 'actor' },
      { label: pageActivityTexts.groupBy.options.kind.label, value: 'kind' },
    ],
  },
  sort: {
    default: 'newest',
    label: pageActivityTexts.sort.label,
    options: [
      { label: pageActivityTexts.sort.options.newest.label, value: 'newest' },
      { label: pageActivityTexts.sort.options.oldest.label, value: 'oldest' },
    ],
  },
  version: 1,
  connectors: [
    {
      id: 'email',
      icon: 'email',
      label: pageActivityTexts.connectors.email.label,
    },
  ],
  connectorStates: [
    {
      id: 'unanswered',
      category: 'blocked',
      label: pageActivityTexts.connectorStates.unanswered.label,
    },
    {
      id: 'answered',
      category: 'done',
      label: pageActivityTexts.connectorStates.answered.label,
    },
  ],
  labels: pageActivityTexts.labels,
})

export const activityNow = new Date('2026-11-18T14:00:00.000Z')

export const activitySeenAt = '2026-11-18T10:00:00.000Z'

export const activityViewer = marina

export const activityPeople = [marina, bruno]

export const activityMentions = [
  { id: bruno.id, kind: 'person', label: bruno.label },
]

export const contractIcon = <ContractIcon />

const amountIcon = <AmountIcon />

export const relationshipAmounts = [
  { id: 'received', amount: 2550, icon: amountIcon, label: 'Recebido' },
  { id: 'open', amount: 5950, icon: amountIcon, label: 'Em aberto' },
  { id: 'successFee', amount: 8520, icon: amountIcon, label: 'Êxito previsto' },
]

export const relationshipStats = [
  { id: 'contracts', label: 'Contratos', value: '1' },
  { id: 'ticket', label: 'Ticket médio', value: 'R$ 8.500' },
  { id: 'billed', label: 'Faturado', value: 'R$ 8.500' },
]
