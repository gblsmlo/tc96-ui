import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import {
  DownloadSimpleIcon,
  ArrowDownLeftIcon,
  ArrowUUpLeftIcon,
  ArrowUpRightIcon,
  ArrowsClockwiseIcon,
  CalendarCheckIcon,
  ChatCircleIcon,
  CheckCircleIcon,
  FileTextIcon,
  LinkIcon,
  ListNumbersIcon,
  PencilSimpleIcon,
  PercentIcon,
  PlusMinusIcon,
  PushPinIcon,
  PushPinSlashIcon,
  TrashIcon,
  WarningCircleIcon,
  XCircleIcon,
} from '@phosphor-icons/react'
import { recordSingleFinance1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-finance'
import {
  type ActivityEntry,
  defineActivity,
  defineRecordGroup,
  defineRecordProperties,
  type RecordGroupListItem,
  type RecordGroupValue,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { team, marina, bruno, recordSchema } from './finance-page.ts'

const activityTexts = recordSingleFinance1Texts.activity
const groupTexts = recordSingleFinance1Texts.groups
const propertyTexts = recordSingleFinance1Texts.properties.properties

export const entryTitle = 'Parcela 4 dos honorários de Helena Siqueira'

export const entrySchema = defineRecordProperties({
  properties: [
    {
      id: 'kind',
      icon: 'type',
      kind: 'select',
      label: propertyTexts.kind.label,
      options: [
        {
          icon: 'moneyIn',
          label: propertyTexts.kind.options.fee.label,
          value: 'fee',
        },
      ],
      readOnly: true,
    },
    {
      id: 'status',
      icon: 'status',
      kind: 'select',
      label: propertyTexts.status.label,
      options: [
        {
          appearance: { kind: 'status', value: 'blocked' },
          label: propertyTexts.status.options.overdue.label,
          value: 'overdue',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label: propertyTexts.status.options.settled.label,
          value: 'settled',
        },
        {
          appearance: { kind: 'status', value: 'in-review' },
          label: propertyTexts.status.options.renegotiated.label,
          value: 'renegotiated',
        },
        {
          appearance: { kind: 'status', value: 'canceled' },
          label: propertyTexts.status.options.canceled.label,
          value: 'canceled',
        },
      ],
    },
    {
      id: 'amount',
      currency: 'BRL',
      icon: 'amount',
      kind: 'money',
      label: propertyTexts.amount.label,
    },
    {
      id: 'discount',
      currency: 'BRL',
      icon: 'discount',
      kind: 'money',
      label: propertyTexts.discount.label,
      placeholder: propertyTexts.discount.placeholder,
    },
    {
      id: 'paidAmount',
      currency: 'BRL',
      icon: 'moneyIn',
      hideEmpty: true,
      kind: 'money',
      label: propertyTexts.paidAmount.label,
      readOnly: true,
    },
    {
      id: 'paidDifference',
      allowNegative: true,
      currency: 'BRL',
      icon: 'difference',
      hideEmpty: true,
      kind: 'money',
      label: propertyTexts.paidDifference.label,
      readOnly: true,
    },
    {
      id: 'dueOn',
      calendarDay: true,
      icon: 'due',
      kind: 'date',
      label: propertyTexts.dueOn.label,
    },
    {
      id: 'account',
      icon: 'account',
      kind: 'select',
      label: propertyTexts.account.label,
      placeholder: propertyTexts.account.placeholder,
    },
    {
      id: 'category',
      allowEmpty: true,
      icon: 'category',
      kind: 'select',
      label: propertyTexts.category.label,
      placeholder: propertyTexts.category.placeholder,
    },
    {
      id: 'costCenter',
      allowEmpty: true,
      icon: 'costCenter',
      kind: 'select',
      label: propertyTexts.costCenter.label,
      placeholder: propertyTexts.costCenter.placeholder,
    },
    {
      id: 'feeType',
      icon: 'feeType',
      hideEmpty: true,
      kind: 'select',
      label: propertyTexts.feeType.label,
      options: [
        {
          label: propertyTexts.feeType.options.contractual.label,
          value: 'contractual',
        },
      ],
      readOnly: true,
    },
    {
      id: 'owner',
      icon: 'person',
      kind: 'person',
      label: propertyTexts.owner.label,
      placeholder: propertyTexts.owner.placeholder,
    },
  ],
})

export const entryOptions = {
  account: [
    { label: 'Itaú PJ', value: 'Itaú PJ' },
    { label: 'Banco do Brasil', value: 'Banco do Brasil' },
    { label: 'Caixa do escritório', value: 'Caixa do escritório' },
  ],
  category: [
    { label: 'Honorários', value: 'Honorários' },
    { label: 'Reembolsos', value: 'Reembolsos' },
  ],
  costCenter: [
    { label: 'Consumidor', value: 'Consumidor' },
    { label: 'Trabalhista', value: 'Trabalhista' },
  ],
  owner: team,
}

export const entryProperties: RecordPropertiesValue<typeof entrySchema> = {
  account: 'Itaú PJ',
  amount: 85000,
  category: 'Honorários',
  costCenter: 'Consumidor',
  discount: null,
  dueOn: '2026-11-10',
  feeType: 'contractual',
  kind: 'fee',
  owner: 'marina',
  paidAmount: null,
  paidDifference: null,
  status: 'overdue',
}

export const entryCaseSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'case',
  iconVariant: 'plain',
  labels: groupTexts.case.labels,
  title: groupTexts.case.title,
})

export const entryCaseItems: readonly RecordGroupListItem[] = [
  {
    id: 'cobranca-indevida',
    href: '/processos/cobranca-indevida',
    text: 'Réplica',
    title: 'Indenização por cobrança indevida em cartão',
  },
]

export const entryChargeSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'status',
      kind: 'badge',
      label: groupTexts.charge.fields.status.label,
    },
    {
      id: 'lastContact',
      kind: 'text',
      label: groupTexts.charge.fields.lastContact.label,
      readOnly: true,
    },
    {
      id: 'contract',
      kind: 'slot',
      label: groupTexts.charge.fields.contract.label,
    },
  ],
  labels: groupTexts.charge.labels,
  title: groupTexts.charge.title,
})

export const entryChargeValue: RecordGroupValue<typeof entryChargeSchema> = {
  lastContact: '12/11/2026, por e-mail',
  status: { label: 'Ativa', status: 'run' },
}

export const entryExpectedSchema = defineRecordGroup({
  display: 'list',
  icon: 'amount',
  iconVariant: 'plain',
  labels: groupTexts.expected.labels,
  title: groupTexts.expected.title,
})

export const entryExpectedItems: readonly RecordGroupListItem[] = [
  { id: 'success', text: 'Após a sentença', title: 'Êxito de 30%' },
  { id: 'defeated', text: 'Se o banco perder', title: 'Sucumbência' },
]

export const entryInstallmentsSchema = defineRecordGroup({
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

export const entryInstallmentsItems: readonly RecordGroupListItem[] = [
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

export const entryDocumentsSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'document',
  iconVariant: 'plain',
  labels: groupTexts.documents.labels,
  title: groupTexts.documents.title,
  actions: [
    {
      id: 'download',
      icon: 'download',
      label: groupTexts.documents.actions.download.label,
    },
    {
      id: 'rename',
      icon: 'rename',
      label: groupTexts.documents.actions.rename.label,
    },
    { id: 'pin', icon: 'pin', label: groupTexts.documents.actions.pin.label },
    {
      id: 'unpin',
      icon: 'unpin',
      label: groupTexts.documents.actions.unpin.label,
    },
    {
      id: 'delete',
      destructive: true,
      icon: 'delete',
      label: groupTexts.documents.actions.delete.label,
    },
  ],
})

export const entryDocumentsItems: readonly RecordGroupListItem[] = [
  {
    id: 'contract',
    actions: ['download', 'rename', 'pin', 'delete'],
    text: '03/08/2026',
    title: 'Contrato de honorários.pdf',
    tone: 'info',
  },
]

export const entryRecordValue: RecordGroupValue<typeof recordSchema> = {
  createdAt: '2026-08-03T12:00:00.000Z',
  createdBy: 'marina',
  updatedAt: '2026-11-18T13:10:00.000Z',
}

export const entryAttentionSchema = defineRecordGroup({
  actions: [
    { id: 'pay', icon: 'answered', label: 'Registrar pagamento' },
    { id: 'charge', icon: 'email', label: 'Enviar cobrança' },
    { id: 'renegotiate', icon: 'due', label: 'Renegociar' },
    { id: 'payout', icon: 'moneyOut', label: 'Registrar repasse' },
  ],
  display: 'list',
  iconVariant: 'plain',
  title: recordSingleLabels.attention,
})

export const entryAttentionItems: readonly RecordGroupListItem[] = [
  {
    id: 'overdue',
    actions: ['pay', 'charge', 'renegotiate'],
    icon: 'overdue',
    text: 'Helena prometeu pagar até 20/11',
    title: 'Cobrar a parcela vencida há 8 dias',
  },
  {
    id: 'payout',
    actions: ['payout'],
    icon: 'moneyOut',
    text: 'Até 24/11',
    title: 'Repassar R$ 9.100,00 do alvará à cliente',
  },
]

export const entryMoreActions = [
  { id: 'copy-link', icon: LinkIcon, label: 'Copiar link' },
  {
    id: 'cancel',
    destructive: true,
    icon: XCircleIcon,
    label: 'Cancelar lançamento',
  },
]

export const entryActivityEntries: readonly ActivityEntry[] = [
  {
    id: 'call',
    actor: bruno,
    at: '2026-11-18T13:05:00.000Z',
    body: 'Liguei para falar da parcela. Ela paga até sexta.',
    kind: 'comment',
  },
  {
    id: 'reversal',
    actor: marina,
    at: '2026-11-12T12:00:00.000Z',
    kind: 'action',
    object: 'o Pix de R$ 850,00, devolvido pelo banco',
    verb: 'estornou',
  },
  {
    id: 'settlement',
    actor: bruno,
    at: '2026-11-10T17:00:00.000Z',
    kind: 'action',
    object: 'o pagamento de R$ 850,00 em Itaú PJ',
    verb: 'registrou',
  },
  {
    id: 'charge',
    actor: marina,
    at: '2026-11-03T12:00:00.000Z',
    kind: 'action',
    object: 'a cobrança por Pix',
    verb: 'emitiu',
  },
  {
    id: 'created',
    actor: marina,
    at: '2026-08-03T12:00:00.000Z',
    kind: 'action',
    verb: 'criou o lançamento',
  },
]

export const entryNotes = [
  {
    children: [
      { text: 'Honorários contratuais da ação contra o Banco Exemplo, ' },
      { bold: true, text: 'em 10 parcelas mensais' },
      { text: '.' },
    ],
    type: 'p',
  },
]

export const entryActivitySchema = defineActivity({
  comment: { variant: 'plain' },
  filters: [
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
    ],
  },
  labels: activityTexts.labels,
  sort: {
    default: 'newest',
    label: activityTexts.sort.label,
    options: [
      { label: activityTexts.sort.options.newest.label, value: 'newest' },
      { label: activityTexts.sort.options.oldest.label, value: 'oldest' },
    ],
  },
  version: 1,
})

export const entryIcons = {
  moneyIn: ArrowDownLeftIcon,
  discount: PercentIcon,
  difference: PlusMinusIcon,
  settle: CheckCircleIcon,
  contact: ChatCircleIcon,
  reissue: ArrowsClockwiseIcon,
  refund: ArrowUUpLeftIcon,
  installment: ListNumbersIcon,
  document: FileTextIcon,
  rename: PencilSimpleIcon,
  pin: PushPinIcon,
  unpin: PushPinSlashIcon,
  delete: TrashIcon,
  answered: CalendarCheckIcon,
  moneyOut: ArrowUpRightIcon,
  overdue: WarningCircleIcon,
}

export const paidInstallment = {
  actions: ['receipt', 'reverse'],
  badge: { label: 'Pago', status: 'success' },
} as const

const installmentsReceived = {
  color: 'var(--success)',
  id: 'received',
  label: 'Recebido',
}

const installmentsLeft = {
  color: 'var(--info)',
  id: 'remaining',
  label: 'Falta receber',
}

const openInstallments = [
  { ...installmentsReceived, amount: 2550, detail: '3 parcelas', share: 0.3 },
  { ...installmentsLeft, amount: 5950, detail: '7 parcelas', share: 0.7 },
]

export const entryFees = {
  overdue: {
    due: 850,
    label: 'vencidos há 8 dias',
    lateCharges: [],
    parts: openInstallments,
  },
  settled: {
    due: 850,
    label: 'a receber em 10/12',
    lateCharges: [],
    parts: [
      {
        ...installmentsReceived,
        amount: 3400,
        detail: '4 parcelas',
        share: 0.4,
      },
      { ...installmentsLeft, amount: 5100, detail: '6 parcelas', share: 0.6 },
    ],
  },
  updated: {
    due: 870.4,
    label: 'vencidos há 8 dias',
    lateCharges: [
      { id: 'installment', amount: 850, label: 'Parcela 4' },
      { id: 'fine', amount: 17, detail: '2%', label: 'Multa' },
      { id: 'interest', amount: 2.27, detail: '1% ao mês', label: 'Juros' },
      { id: 'correction', amount: 1.13, detail: 'IPCA', label: 'Correção' },
    ],
    parts: openInstallments,
  },
}

export const paidWithCharges = { paidAmount: 87040, paidDifference: 2040 }

const settlement = {
  id: 'second-settlement',
  actor: marina,
  at: '2026-11-18T14:00:00.000Z',
  kind: 'action',
  verb: 'registrou',
} as const

export const entrySettlements = {
  overdue: { ...settlement, object: 'o pagamento de R$ 850,00 em Itaú PJ' },
  updated: { ...settlement, object: 'o pagamento de R$ 870,40 em Itaú PJ' },
}

export const feesActions = [
  { id: 'contract', icon: FileTextIcon, label: 'Abrir contrato 2026/031' },
  { id: 'export', icon: DownloadSimpleIcon, label: 'Exportar parcelas' },
]

export const recalculateAction = {
  id: 'recalculate',
  icon: ArrowsClockwiseIcon,
  label: 'Recalcular encargos',
}
