import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import {
  ArrowDownLeftIcon,
  ArrowSquareOutIcon,
  ArrowUUpLeftIcon,
  ArrowUpRightIcon,
  ArrowsClockwiseIcon,
  ArrowsLeftRightIcon,
  BooksIcon,
  ChatCircleIcon,
  CheckCircleIcon,
  ClockCountdownIcon,
  LinkIcon,
  ListNumbersIcon,
  TrophyIcon,
  UserFocusIcon,
  WarningCircleIcon,
  XCircleIcon,
} from '@phosphor-icons/react'
import { recordSingleContract1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-contract'
import {
  type ActivityEntry,
  type ActivityPersonActor,
  defineActivity,
  defineRecordGroup,
  defineRecordProperties,
  type RecordGroupListItem,
  type RecordGroupValue,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const activityTexts = recordSingleContract1Texts.activity
const groupTexts = recordSingleContract1Texts.groups
const propertyTexts = recordSingleContract1Texts.properties.properties

const team = [
  {
    imageUrl: avatarUrl('Marina Costa'),
    label: 'Marina Costa',
    value: 'marina',
  },
  { imageUrl: avatarUrl('Bruno Lima'), label: 'Bruno Lima', value: 'bruno' },
]

const marina: ActivityPersonActor = {
  id: 'marina',
  imageUrl: avatarUrl('Marina Costa'),
  kind: 'person',
  label: 'Marina Costa',
}

const bruno: ActivityPersonActor = {
  id: 'bruno',
  imageUrl: avatarUrl('Bruno Lima'),
  kind: 'person',
  label: 'Bruno Lima',
}

export const contractTitle =
  'Honorários de Helena Siqueira contra o Banco Exemplo'

export const contractSchema = defineRecordProperties({
  properties: [
    {
      id: 'client',
      icon: 'client',
      kind: 'text',
      label: propertyTexts.client.label,
      readOnly: true,
    },
    {
      id: 'status',
      icon: 'status',
      kind: 'select',
      label: propertyTexts.status.label,
      options: [
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label: propertyTexts.status.options.active.label,
          value: 'active',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label: propertyTexts.status.options.closed.label,
          value: 'closed',
        },
      ],
      readOnly: true,
    },
    {
      id: 'billingModel',
      allowEmpty: true,
      icon: 'feeType',
      kind: 'select',
      label: propertyTexts.billingModel.label,
      options: [
        {
          label: propertyTexts.billingModel.options.fixed.label,
          value: 'fixed',
        },
        {
          label: propertyTexts.billingModel.options.hourly.label,
          value: 'hourly',
        },
        {
          label: propertyTexts.billingModel.options.subscription.label,
          value: 'subscription',
        },
        {
          label: propertyTexts.billingModel.options.contingency.label,
          value: 'contingency',
        },
        {
          label: propertyTexts.billingModel.options.other.label,
          value: 'other',
        },
      ],
      placeholder: propertyTexts.billingModel.placeholder,
    },
    {
      id: 'amount',
      currency: 'BRL',
      icon: 'amount',
      kind: 'money',
      label: propertyTexts.amount.label,
      placeholder: propertyTexts.amount.placeholder,
    },
    {
      id: 'successFee',
      icon: 'success',
      kind: 'text',
      label: propertyTexts.successFee.label,
      placeholder: propertyTexts.successFee.placeholder,
    },
    {
      id: 'signedOn',
      calendarDay: true,
      icon: 'date',
      kind: 'date',
      label: propertyTexts.signedOn.label,
      placeholder: propertyTexts.signedOn.placeholder,
    },
    {
      id: 'owner',
      icon: 'person',
      kind: 'person',
      label: propertyTexts.owner.label,
      placeholder: propertyTexts.owner.placeholder,
    },
    {
      id: 'area',
      allowEmpty: true,
      icon: 'subject',
      kind: 'select',
      label: propertyTexts.area.label,
      placeholder: propertyTexts.area.placeholder,
      searchable: true,
    },
  ],
})

export const contractOptions = {
  area: [
    { label: 'Consumidor', value: 'Consumidor' },
    { label: 'Bancário', value: 'Bancário' },
    { label: 'Trabalhista', value: 'Trabalhista' },
  ],
  owner: team,
}

export const contractProperties: RecordPropertiesValue<typeof contractSchema> =
  {
    amount: 850000,
    area: 'Consumidor',
    billingModel: 'fixed',
    client: 'Helena Siqueira',
    owner: 'marina',
    signedOn: '2026-08-03',
    status: 'active',
    successFee: '30%',
  }

export const feesMetrics = [
  {
    id: 'received',
    icon: ArrowDownLeftIcon,
    label: groupTexts.fees.metrics.received.label,
    progress: 0.3,
    value: 'R$ 2.550,00',
  },
  {
    id: 'open',
    icon: ClockCountdownIcon,
    label: groupTexts.fees.metrics.open.label,
    value: 'R$ 5.950,00',
  },
  {
    id: 'overdue',
    icon: WarningCircleIcon,
    label: groupTexts.fees.metrics.overdue.label,
    value: 'R$ 850,00',
  },
  {
    id: 'successFee',
    icon: TrophyIcon,
    label: groupTexts.fees.metrics.successFee.label,
    value: 'R$ 8.520,00',
  },
]

export const costsSchema = defineRecordGroup({
  actions: [
    { id: 'open', icon: 'open', label: groupTexts.costs.actions.open.label },
    {
      id: 'status',
      icon: 'status',
      label: groupTexts.costs.actions.status.label,
      options: [
        {
          appearance: { kind: 'status', value: 'todo' },
          label: groupTexts.costs.actions.status.options.open.label,
          value: 'open',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label: groupTexts.costs.actions.status.options.settled.label,
          value: 'settled',
        },
      ],
    },
    {
      id: 'contact',
      icon: 'contact',
      label: groupTexts.costs.actions.contact.label,
    },
    {
      id: 'receipt',
      icon: 'email',
      label: groupTexts.costs.actions.receipt.label,
    },
  ],
  add: {
    items: [
      {
        id: 'expense',
        icon: 'moneyOut',
        label: groupTexts.costs.add.items.expense.label,
      },
      {
        id: 'reimbursement',
        icon: 'refund',
        label: groupTexts.costs.add.items.reimbursement.label,
      },
    ],
  },
  display: 'list',
  icon: 'moneyOut',
  iconVariant: 'plain',
  labels: groupTexts.costs.labels,
  sections: [
    {
      id: 'expenses',
      collapsible: false,
      count: false,
      label: groupTexts.costs.sections.expenses.label,
    },
    {
      id: 'reimbursements',
      collapsible: false,
      count: false,
      label: groupTexts.costs.sections.reimbursements.label,
    },
  ],
  title: groupTexts.costs.title,
})

export const costsItems: readonly RecordGroupListItem[] = [
  {
    id: 'court-fees',
    actionValues: { status: 'settled' },
    actions: ['open', 'status', 'receipt'],
    icon: 'moneyOut',
    section: 'expenses',
    text: 'R$ 426,00',
    title: 'Custas iniciais',
  },
  {
    id: 'copies',
    actionValues: { status: 'settled' },
    actions: ['open', 'status', 'receipt'],
    icon: 'moneyOut',
    section: 'expenses',
    text: 'R$ 105,00',
    title: 'Cópias autenticadas',
  },
  {
    id: 'copies-reimbursement',
    actionValues: { status: 'open' },
    actions: ['open', 'status', 'contact'],
    icon: 'refund',
    section: 'reimbursements',
    text: 'R$ 105,00',
    title: 'Cópias autenticadas',
  },
]

export const installmentsSchema = defineRecordGroup({
  actions: [
    {
      id: 'settle',
      icon: 'settle',
      label: groupTexts.installments.actions.settle.label,
    },
    {
      id: 'contact',
      icon: 'contact',
      label: groupTexts.installments.actions.contact.label,
    },
    {
      id: 'issueCharge',
      icon: 'charge',
      label: groupTexts.installments.actions.issueCharge.label,
    },
    {
      id: 'reissueCharge',
      icon: 'reissue',
      label: groupTexts.installments.actions.reissueCharge.label,
    },
    {
      id: 'receipt',
      icon: 'email',
      label: groupTexts.installments.actions.receipt.label,
    },
    {
      id: 'reverse',
      destructive: true,
      icon: 'refund',
      label: groupTexts.installments.actions.reverse.label,
    },
  ],
  display: 'list',
  icon: 'installment',
  iconVariant: 'plain',
  labels: groupTexts.installments.labels,
  title: groupTexts.installments.title,
})

export const installmentsItems: readonly RecordGroupListItem[] = [
  {
    id: 'installment-1',
    actions: ['receipt', 'reverse'],
    badge: { label: 'Pago', status: 'success' },
    href: '/financeiro/lancamentos/1',
    text: '10/08/2026',
    title: 'Parcela 1',
  },
  {
    id: 'installment-2',
    actions: ['receipt', 'reverse'],
    badge: { label: 'Pago', status: 'success' },
    href: '/financeiro/lancamentos/2',
    text: '10/09/2026',
    title: 'Parcela 2',
  },
  {
    id: 'installment-3',
    actions: ['receipt', 'reverse'],
    badge: { label: 'Pago', status: 'success' },
    href: '/financeiro/lancamentos/3',
    text: '10/10/2026',
    title: 'Parcela 3',
  },
  {
    id: 'installment-4',
    actions: ['settle', 'contact', 'reissueCharge'],
    badge: { label: 'Vencido', status: 'error' },
    text: '10/11/2026',
    title: 'Parcela 4',
  },
  {
    id: 'installment-5',
    actions: ['settle', 'issueCharge'],
    badge: { label: 'Em aberto', status: 'plan' },
    href: '/financeiro/lancamentos/5',
    text: '10/12/2026',
    title: 'Parcela 5',
  },
  {
    id: 'installment-6',
    actions: ['settle', 'issueCharge'],
    badge: { label: 'Em aberto', status: 'plan' },
    href: '/financeiro/lancamentos/6',
    text: '10/01/2027',
    title: 'Parcela 6',
  },
  {
    id: 'installment-7',
    actions: ['settle', 'issueCharge'],
    badge: { label: 'Em aberto', status: 'plan' },
    href: '/financeiro/lancamentos/7',
    text: '10/02/2027',
    title: 'Parcela 7',
  },
  {
    id: 'installment-8',
    actions: ['settle', 'issueCharge'],
    badge: { label: 'Em aberto', status: 'plan' },
    href: '/financeiro/lancamentos/8',
    text: '10/03/2027',
    title: 'Parcela 8',
  },
  {
    id: 'installment-9',
    actions: ['settle', 'issueCharge'],
    badge: { label: 'Em aberto', status: 'plan' },
    href: '/financeiro/lancamentos/9',
    text: '10/04/2027',
    title: 'Parcela 9',
  },
  {
    id: 'installment-10',
    actions: ['settle', 'issueCharge'],
    badge: { label: 'Em aberto', status: 'plan' },
    href: '/financeiro/lancamentos/10',
    text: '10/05/2027',
    title: 'Parcela 10',
  },
]

export const associationsSchema = defineRecordGroup({
  add: {
    items: [
      {
        id: 'case',
        icon: 'case',
        label: groupTexts.associations.add.items.case.label,
      },
    ],
  },
  display: 'list',
  icon: 'link',
  iconVariant: 'plain',
  labels: groupTexts.associations.labels,
  sections: [
    {
      id: 'leads',
      collapsible: false,
      count: false,
      label: groupTexts.associations.sections.leads.label,
    },
    {
      id: 'cases',
      collapsible: false,
      count: false,
      label: groupTexts.associations.sections.cases.label,
    },
    {
      id: 'contracts',
      collapsible: false,
      count: false,
      label: groupTexts.associations.sections.contracts.label,
    },
  ],
  title: groupTexts.associations.title,
})

export const associationsItems: readonly RecordGroupListItem[] = [
  {
    id: 'helena-siqueira',
    href: '/crm/leads/helena-siqueira',
    icon: 'lead',
    section: 'leads',
    title: 'Cobrança de seguro no cartão',
  },
  {
    id: 'cobranca-indevida',
    href: '/processos/cobranca-indevida',
    text: 'Réplica',
    title: 'Indenização por cobrança indevida em cartão',
    icon: 'case',
    section: 'cases',
  },
]

export const recordSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'createdAt',
      kind: 'dateTime',
      label: groupTexts.record.fields.createdAt.label,
      readOnly: true,
    },
    {
      id: 'updatedAt',
      kind: 'dateTime',
      label: groupTexts.record.fields.updatedAt.label,
      readOnly: true,
    },
    {
      id: 'createdBy',
      kind: 'person',
      label: groupTexts.record.fields.createdBy.label,
      readOnly: true,
    },
  ],
  labels: groupTexts.record.labels,
  title: groupTexts.record.title,
})

export const recordOptions = { createdBy: team }

export const recordValue: RecordGroupValue<typeof recordSchema> = {
  createdAt: '2026-08-03T12:00:00.000Z',
  createdBy: 'marina',
  updatedAt: '2026-11-18T13:10:00.000Z',
}

export const attentionSchema = defineRecordGroup({
  actions: [
    { id: 'adjust', icon: 'amount', label: 'Reajustar parcelas' },
    { id: 'notify', icon: 'email', label: 'Avisar a cliente' },
  ],
  display: 'list',
  iconVariant: 'plain',
  title: recordSingleLabels.attention,
})

export const attentionItems: readonly RecordGroupListItem[] = [
  {
    id: 'adjustment',
    icon: 'due',
    text: 'Até 30/11',
    title: 'Aplicar o reajuste anual do valor',
  },
]

export const moreActions = [
  {
    id: 'renegotiate',
    icon: ArrowsLeftRightIcon,
    label: 'Renegociar parcelas',
  },
  { id: 'copy-link', icon: LinkIcon, label: 'Copiar link' },
  {
    id: 'close',
    destructive: true,
    icon: XCircleIcon,
    label: 'Encerrar contrato',
  },
]

export const activityEntries: readonly ActivityEntry[] = [
  {
    id: 'question',
    actor: bruno,
    at: '2026-11-18T13:05:00.000Z',
    body: 'Helena perguntou se o reajuste muda as parcelas que já venceram. Respondi que não.',
    kind: 'comment',
  },
  {
    id: 'installments',
    actor: marina,
    at: '2026-08-03T12:20:00.000Z',
    kind: 'action',
    object: 'os honorários em 10 parcelas',
    verb: 'lançou',
  },
  {
    id: 'signed',
    actor: marina,
    at: '2026-08-03T12:10:00.000Z',
    kind: 'action',
    object: '03/08/2026',
    preposition: 'para',
    subject: 'Assinado em',
    verb: 'alterou',
  },
  {
    id: 'created',
    actor: marina,
    at: '2026-08-03T12:00:00.000Z',
    kind: 'action',
    verb: 'criou o contrato',
  },
]

export const contractNotes = [
  {
    children: [
      { text: 'O valor cobre a ação até a sentença. ' },
      { bold: true, text: 'Recurso é cobrado à parte' },
      { text: ', com novo contrato.' },
    ],
    type: 'p',
  },
]

export const activitySchema = defineActivity({
  comment: { variant: 'plain' },
  filters: [
    {
      id: 'kind',
      allLabel: activityTexts.filters.kind.allLabel,
      label: activityTexts.filters.kind.label,
    },
    {
      id: 'actor',
      allLabel: activityTexts.filters.actor.allLabel,
      label: activityTexts.filters.actor.label,
    },
  ],
  groupBy: {
    default: 'none',
    label: activityTexts.groupBy.label,
    options: [
      { label: activityTexts.groupBy.options.none.label, value: 'none' },
      { label: activityTexts.groupBy.options.day.label, value: 'day' },
      { label: activityTexts.groupBy.options.actor.label, value: 'actor' },
      { label: activityTexts.groupBy.options.kind.label, value: 'kind' },
    ],
  },
  sort: {
    default: 'newest',
    label: activityTexts.sort.label,
    options: [
      { label: activityTexts.sort.options.newest.label, value: 'newest' },
      { label: activityTexts.sort.options.oldest.label, value: 'oldest' },
    ],
  },
  version: 1,
  connectors: [
    { id: 'email', icon: 'email', label: activityTexts.connectors.email.label },
  ],
  connectorStates: [
    {
      id: 'unanswered',
      category: 'blocked',
      label: activityTexts.connectorStates.unanswered.label,
    },
    {
      id: 'answered',
      category: 'done',
      label: activityTexts.connectorStates.answered.label,
    },
  ],
  labels: activityTexts.labels,
})

export const activityNow = new Date('2026-11-18T14:00:00.000Z')

export const activitySeenAt = '2026-11-18T10:00:00.000Z'

export const activityViewer = marina

export const activityPeople = [marina, bruno]

export const activityMentions = [
  { id: bruno.id, kind: 'person', label: bruno.label },
]

export const contractIcons = {
  success: TrophyIcon,
  subject: BooksIcon,
  open: ArrowSquareOutIcon,
  contact: ChatCircleIcon,
  moneyOut: ArrowUpRightIcon,
  refund: ArrowUUpLeftIcon,
  settle: CheckCircleIcon,
  reissue: ArrowsClockwiseIcon,
  installment: ListNumbersIcon,
  lead: UserFocusIcon,
}
