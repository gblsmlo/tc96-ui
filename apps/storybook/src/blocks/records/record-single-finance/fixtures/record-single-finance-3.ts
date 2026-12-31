import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import {
  ArrowDownLeftIcon,
  ArrowUpRightIcon,
  FileTextIcon,
  HashIcon,
  LinkIcon,
  PixLogoIcon,
} from '@phosphor-icons/react'
import { recordSingleFinance3Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-finance'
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

const activityTexts = recordSingleFinance3Texts.activity
const groupTexts = recordSingleFinance3Texts.groups
const propertyTexts = recordSingleFinance3Texts.properties.properties

export const clientMoneyTitle = 'Helena Siqueira'

export const clientMoneySubtitle = 'Valores de cliente em custódia'

export const clientMoneySchema = defineRecordProperties({
  properties: [
    {
      id: 'beneficiary',
      icon: 'client',
      kind: 'text',
      label: propertyTexts.beneficiary.label,
      placeholder: propertyTexts.beneficiary.placeholder,
    },
    {
      id: 'pixKey',
      copyable: true,
      icon: 'pix',
      kind: 'text',
      label: propertyTexts.pixKey.label,
      placeholder: propertyTexts.pixKey.placeholder,
    },
    {
      id: 'bank',
      icon: 'account',
      kind: 'text',
      label: propertyTexts.bank.label,
      placeholder: propertyTexts.bank.placeholder,
    },
    {
      id: 'account',
      copyable: true,
      icon: 'number',
      kind: 'text',
      label: propertyTexts.account.label,
      placeholder: propertyTexts.account.placeholder,
    },
    {
      id: 'owner',
      icon: 'person',
      kind: 'person',
      label: propertyTexts.owner.label,
      placeholder: propertyTexts.owner.placeholder,
    },
    {
      id: 'tags',
      display: 'count',
      icon: 'tags',
      kind: 'tags',
      label: propertyTexts.tags.label,
    },
  ],
})

export const clientMoneyOptions = {
  owner: team,
  tags: [
    { label: 'Alvará', value: 'Alvará' },
    { label: 'Acordo', value: 'Acordo' },
  ],
}

export const clientMoneyProperties: RecordPropertiesValue<
  typeof clientMoneySchema
> = {
  account: '0000 / 00000-0',
  bank: 'Banco do Brasil',
  beneficiary: 'Helena Siqueira',
  owner: 'bruno',
  pixKey: '+55 11 5555 0142',
  tags: ['Alvará'],
}

export const clientMoneyCasesSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'case',
  iconVariant: 'plain',
  labels: groupTexts.cases.labels,
  title: groupTexts.cases.title,
})

export const clientMoneyCasesItems: readonly RecordGroupListItem[] = [
  {
    id: 'cobranca-indevida',
    href: '/processos/cobranca-indevida',
    text: 'Réplica',
    title: 'Indenização por cobrança indevida em cartão',
  },
]

export const clientMoneyMovementsSchema = defineRecordGroup({
  add: {
    items: [
      {
        id: 'received',
        icon: 'moneyIn',
        label: groupTexts.movements.add.items.received.label,
      },
      {
        id: 'transfer',
        icon: 'moneyOut',
        label: groupTexts.movements.add.items.transfer.label,
      },
    ],
  },
  display: 'list',
  icon: 'moneyIn',
  iconVariant: 'plain',
  labels: groupTexts.movements.labels,
  title: groupTexts.movements.title,
})

export const clientMoneyMovementsItems: readonly RecordGroupListItem[] = [
  {
    id: 'warrant',
    href: '/financeiro/lancamentos/alvara',
    icon: 'moneyIn',
    text: 'R$ 12.000,00 · 03/11',
    title: 'Alvará de levantamento',
  },
  {
    id: 'first-payout',
    href: '/financeiro/lancamentos/repasse',
    icon: 'moneyOut',
    text: 'R$ 2.400,00 · 02/10',
    title: 'Repasse do acordo parcial',
  },
  {
    id: 'settlement',
    href: '/financeiro/lancamentos/acordo',
    icon: 'moneyIn',
    text: 'R$ 4.300,00 · 18/09',
    title: 'Acordo parcial com o banco',
  },
]

export const clientMoneyDocumentsSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'document',
  iconVariant: 'plain',
  labels: groupTexts.documents.labels,
  title: groupTexts.documents.title,
})

export const clientMoneyDocumentsItems: readonly RecordGroupListItem[] = [
  {
    id: 'warrant',
    text: '03/11/2026',
    title: 'Alvará de levantamento.pdf',
    tone: 'info',
  },
  {
    id: 'payout-receipt',
    text: '02/10/2026',
    title: 'Comprovante do repasse.pdf',
    tone: 'info',
  },
]

export const clientMoneyRecordValue: RecordGroupValue<typeof recordSchema> = {
  createdAt: '2026-08-03T12:00:00.000Z',
  createdBy: 'marina',
  updatedAt: '2026-11-18T13:10:00.000Z',
}

export const clientMoneyAttentionSchema = defineRecordGroup({
  actions: [
    { id: 'pay', icon: 'moneyOut', label: 'Registrar repasse' },
    { id: 'notify', icon: 'email', label: 'Avisar a cliente' },
  ],
  display: 'list',
  iconVariant: 'plain',
  title: recordSingleLabels.attention,
})

export const clientMoneyAttentionItems: readonly RecordGroupListItem[] = [
  {
    id: 'payout',
    icon: 'due',
    text: 'Até 24/11',
    title: 'Repassar R$ 9.100,00 do alvará',
  },
]

export const clientMoneyMoreActions = [
  { id: 'copy-link', icon: LinkIcon, label: 'Copiar link' },
  { id: 'report', icon: FileTextIcon, label: 'Gerar prestação de contas' },
]

export const clientMoneyActivityEntries: readonly ActivityEntry[] = [
  {
    id: 'key',
    at: '2026-11-17T15:10:00.000Z',
    body: 'Pode mandar para a minha chave Pix, por favor.',
    connector: 'email',
    kind: 'connector',
    object: 'Dados para o repasse, de Helena Siqueira',
    state: 'answered',
    verb: 'recebeu',
  },
  {
    id: 'split',
    actor: bruno,
    at: '2026-11-16T18:00:00.000Z',
    body: 'Separei os honorários de êxito. O repasse é de R$ 9.100,00.',
    kind: 'comment',
  },
  {
    id: 'warrant',
    actor: marina,
    at: '2026-11-03T13:00:00.000Z',
    kind: 'action',
    object: 'o valor do alvará',
    verb: 'registrou',
  },
  {
    id: 'first-payout',
    actor: marina,
    at: '2026-10-02T13:00:00.000Z',
    kind: 'action',
    object: 'o repasse do acordo',
    verb: 'registrou',
  },
]

export const clientMoneyNotes = [
  {
    children: [
      {
        text: 'O alvará cobre o acordo e os honorários de êxito. O repasse sai ',
      },
      { bold: true, text: 'até 24/11, por Pix' },
      { text: '.' },
    ],
    type: 'p',
  },
]

export const clientMoneyBalanceHistory = [
  { label: 'ago.', value: 0 },
  { label: 'set.', value: 4300 },
  { label: 'out.', value: 1900 },
  { label: 'nov.', value: 13900 },
]

export const clientMoneyActivitySchema = defineActivity({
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

export const clientMoneyIcons = {
  pix: PixLogoIcon,
  number: HashIcon,
  moneyIn: ArrowDownLeftIcon,
  moneyOut: ArrowUpRightIcon,
  document: FileTextIcon,
}

export const movementActions = [
  {
    id: 'received',
    icon: ArrowDownLeftIcon,
    label: groupTexts.movements.add.items.received.label,
  },
  {
    id: 'transfer',
    icon: ArrowUpRightIcon,
    label: groupTexts.movements.add.items.transfer.label,
  },
]
