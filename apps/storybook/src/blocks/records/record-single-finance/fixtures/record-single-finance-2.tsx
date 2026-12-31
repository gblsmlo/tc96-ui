import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import {
  DownloadSimpleIcon,
  EnvelopeSimpleIcon,
  ArrowUUpLeftIcon,
  CalendarCheckIcon,
  CreditCardIcon,
  FileTextIcon,
  LinkIcon,
} from '@phosphor-icons/react'
import { recordSingleFinance2Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-finance'
import {
  type ActivityEntry,
  defineActivity,
  defineRecordGroup,
  defineRecordProperties,
  type RecordGroupListItem,
  type RecordGroupValue,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { marina, recordSchema } from './finance-page.ts'

const ChargeIcon = propertyIcons.charge
const ContractIcon = propertyIcons.contract

const activityTexts = recordSingleFinance2Texts.activity
const groupTexts = recordSingleFinance2Texts.groups
const propertyTexts = recordSingleFinance2Texts.properties.properties

export const paymentTitle = 'Honorários de outubro'

export const paymentSubtitle = 'Helena Siqueira'

export const paymentSchema = defineRecordProperties({
  properties: [
    {
      id: 'status',
      icon: 'status',
      kind: 'select',
      label: propertyTexts.status.label,
      options: [
        {
          appearance: { kind: 'status', value: 'done' },
          label: propertyTexts.status.options.settled.label,
          value: 'settled',
        },
        {
          appearance: { kind: 'status', value: 'todo' },
          label: propertyTexts.status.options.pending.label,
          value: 'pending',
        },
        {
          appearance: { kind: 'status', value: 'canceled' },
          label: propertyTexts.status.options.refunded.label,
          value: 'refunded',
        },
      ],
    },
    {
      id: 'amount',
      currency: 'BRL',
      icon: 'amount',
      kind: 'money',
      label: propertyTexts.amount.label,
      readOnly: true,
    },
    {
      id: 'paidAt',
      icon: 'date',
      kind: 'date',
      label: propertyTexts.paidAt.label,
      readOnly: true,
    },
    {
      id: 'method',
      icon: 'method',
      kind: 'select',
      label: propertyTexts.method.label,
      options: [
        {
          icon: 'card',
          label: propertyTexts.method.options.card.label,
          value: 'card',
        },
      ],
      readOnly: true,
    },
    {
      id: 'account',
      icon: 'account',
      kind: 'select',
      label: propertyTexts.account.label,
      placeholder: propertyTexts.account.placeholder,
      readOnly: true,
    },
  ],
})

export const paymentOptions = {
  account: [
    { label: 'Itaú PJ', value: 'Itaú PJ' },
    { label: 'Banco do Brasil', value: 'Banco do Brasil' },
    { label: 'Caixa do escritório', value: 'Caixa do escritório' },
  ],
}

export const paymentProperties: RecordPropertiesValue<typeof paymentSchema> = {
  account: 'Itaú PJ',
  amount: 85000,
  method: 'card',
  paidAt: '2026-10-10',
  status: 'settled',
}

export const paymentTransactionSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'id',
      copyable: true,
      kind: 'text',
      label: groupTexts.transaction.fields.id.label,
      readOnly: true,
    },
    {
      id: 'authorization',
      copyable: true,
      kind: 'text',
      label: groupTexts.transaction.fields.authorization.label,
      readOnly: true,
    },
    {
      id: 'card',
      kind: 'text',
      label: groupTexts.transaction.fields.card.label,
      readOnly: true,
    },
    {
      id: 'availableOn',
      kind: 'date',
      label: groupTexts.transaction.fields.availableOn.label,
      readOnly: true,
    },
  ],
  labels: groupTexts.transaction.labels,
  title: groupTexts.transaction.title,
})

export const paymentTransactionValue: RecordGroupValue<
  typeof paymentTransactionSchema
> = {
  id: 'txn_9f27c1',
  authorization: '073194',
  availableOn: '2026-11-09',
  card: '•••• 4821',
}

export const paymentRefundSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'amount',
      currency: 'BRL',
      kind: 'money',
      label: groupTexts.refund.fields.amount.label,
      readOnly: true,
    },
    {
      id: 'refundedOn',
      kind: 'date',
      label: groupTexts.refund.fields.refundedOn.label,
      readOnly: true,
    },
    {
      id: 'reason',
      kind: 'text',
      label: groupTexts.refund.fields.reason.label,
      readOnly: true,
    },
  ],
  labels: groupTexts.refund.labels,
  title: groupTexts.refund.title,
})

export const paymentDocumentsSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'document',
  iconVariant: 'plain',
  labels: groupTexts.documents.labels,
  title: groupTexts.documents.title,
})

export const paymentDocumentsItems: readonly RecordGroupListItem[] = [
  {
    id: 'receipt',
    text: '13/10/2026',
    title: 'Recibo de outubro.pdf',
    tone: 'info',
  },
]

export const paymentRecordValue: RecordGroupValue<typeof recordSchema> = {
  createdAt: '2026-10-10T14:36:00.000Z',
  createdBy: 'marina',
  updatedAt: '2026-11-18T13:10:00.000Z',
}

export const paymentAttentionSchema = defineRecordGroup({
  actions: [
    { id: 'reconcile', icon: 'answered', label: 'Conciliar' },
    { id: 'statement', icon: 'account', label: 'Ver extrato' },
  ],
  display: 'list',
  iconVariant: 'plain',
  title: recordSingleLabels.attention,
})

export const paymentAttentionItems: readonly RecordGroupListItem[] = [
  {
    id: 'reconcile',
    icon: 'account',
    text: 'Extrato de novembro',
    title: 'Conciliar com o extrato',
  },
]

export const paymentMoreActions = [
  { id: 'copy-link', icon: LinkIcon, label: 'Copiar link' },
  {
    id: 'refund',
    destructive: true,
    icon: ArrowUUpLeftIcon,
    label: 'Estornar pagamento',
  },
]

export const paymentActivityEntries: readonly ActivityEntry[] = [
  {
    id: 'receipt',
    actor: marina,
    at: '2026-10-13T12:20:00.000Z',
    body: 'Enviei o recibo para a Helena.',
    kind: 'comment',
  },
  {
    id: 'confirmed',
    at: '2026-10-10T14:36:00.000Z',
    connector: 'provider',
    kind: 'connector',
    object: 'a segunda tentativa, no cartão final 4821',
    state: 'confirmed',
    verb: 'aprovou',
  },
  {
    id: 'failed',
    at: '2026-10-10T14:31:00.000Z',
    body: 'Limite insuficiente.',
    connector: 'provider',
    kind: 'connector',
    object: 'a primeira tentativa, no cartão final 1234',
    state: 'failed',
    verb: 'recusou',
  },
  {
    id: 'link',
    actor: marina,
    at: '2026-10-05T12:00:00.000Z',
    kind: 'action',
    object: 'o link de pagamento',
    verb: 'enviou',
  },
]

export const paymentNotes = [
  {
    children: [
      { text: 'Pago no cartão, em uma vez. A cliente pediu o recibo ' },
      { bold: true, text: 'em nome da empresa' },
      { text: '.' },
    ],
    type: 'p',
  },
]

export const paymentReferences = [
  {
    id: 'installment-3',
    href: '/financeiro/lancamentos/3',
    icon: <ChargeIcon />,
    title: 'Parcela 3 de 10',
  },
  {
    id: 'contract',
    href: '/contratos/2026-031',
    icon: <ContractIcon />,
    title: 'Contrato 2026/031',
  },
]

export const paymentSplit = [
  {
    id: 'net',
    amount: 822.8,
    color: 'var(--chart-1)',
    label: 'Líquido',
    share: 0.968,
    statLabel: 'Líquido',
  },
  {
    id: 'fee',
    amount: 27.2,
    color: 'var(--chart-2)',
    label: 'Taxa',
    share: 0.032,
    statLabel: 'Taxa do cartão',
  },
]

export const receivedActions = [
  { id: 'receipt', icon: EnvelopeSimpleIcon, label: 'Enviar recibo' },
  { id: 'export', icon: DownloadSimpleIcon, label: 'Exportar comprovante' },
]

export const paymentRefundValue: RecordGroupValue<typeof paymentRefundSchema> =
  {
    amount: 85000,
    reason: 'Pedido da cliente',
    refundedOn: '2026-11-18',
  }

export const paymentActivitySchema = defineActivity({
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
    {
      id: 'provider',
      icon: 'method',
      label: activityTexts.connectors.provider.label,
    },
  ],
  connectorStates: [
    {
      id: 'failed',
      category: 'blocked',
      label: activityTexts.connectorStates.failed.label,
    },
    {
      id: 'confirmed',
      category: 'done',
      label: activityTexts.connectorStates.confirmed.label,
    },
  ],
  labels: activityTexts.labels,
})

export const paymentIcons = {
  card: CreditCardIcon,
  document: FileTextIcon,
  answered: CalendarCheckIcon,
}
