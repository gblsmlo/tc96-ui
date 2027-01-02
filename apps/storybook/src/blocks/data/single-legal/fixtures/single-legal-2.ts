import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import {
  ArchiveIcon,
  ArrowDownLeftIcon,
  BooksIcon,
  ClockCountdownIcon,
  FileTextIcon,
  LinkIcon,
  ListChecksIcon,
  TrophyIcon,
  UserFocusIcon,
  WarningCircleIcon,
} from '@phosphor-icons/react'
import { recordSingleLegal2Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-legal'
import {
  type ActivityEntry,
  defineActivity,
  defineRecordGroup,
  defineRecordProperties,
  type RecordGroupListItem,
  type RecordGroupValue,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { team, marina, bruno, recordSchema } from './legal-page.ts'

const activityTexts = recordSingleLegal2Texts.activity
const groupTexts = recordSingleLegal2Texts.groups
const propertyTexts = recordSingleLegal2Texts.properties.properties

export const legalCaseTitle = 'Cancelamento do seguro no cartão'

export const legalCaseSchema = defineRecordProperties({
  properties: [
    {
      id: 'client',
      icon: 'client',
      kind: 'text',
      label: propertyTexts.client.label,
      readOnly: true,
    },
    {
      id: 'otherParty',
      icon: 'person',
      kind: 'text',
      label: propertyTexts.otherParty.label,
      placeholder: propertyTexts.otherParty.placeholder,
      readOnly: true,
    },
    {
      id: 'phase',
      icon: 'phase',
      kind: 'select',
      label: propertyTexts.phase.label,
      placeholder: propertyTexts.phase.placeholder,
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
    {
      id: 'tags',
      display: 'count',
      icon: 'tags',
      kind: 'tags',
      label: propertyTexts.tags.label,
      placeholder: propertyTexts.tags.placeholder,
    },
  ],
})

export const legalCaseOptions = {
  area: [
    { label: 'Consumidor', value: 'Consumidor' },
    { label: 'Bancário', value: 'Bancário' },
    { label: 'Trabalhista', value: 'Trabalhista' },
  ],
  owner: team,
  phase: [
    { label: 'Análise', value: 'Análise' },
    { label: 'Negociação', value: 'Negociação' },
    { label: 'Acordo', value: 'Acordo' },
    { label: 'Encerrado', value: 'Encerrado' },
  ],
  tags: [
    { label: 'Consumidor', value: 'Consumidor' },
    { label: 'Banco', value: 'Banco' },
    { label: 'Pix', value: 'Pix' },
  ],
}

export const legalCaseProperties: RecordPropertiesValue<
  typeof legalCaseSchema
> = {
  area: 'Consumidor',
  client: 'Helena Siqueira',
  otherParty: 'Banco Exemplo S.A.',
  owner: 'marina',
  phase: 'Negociação',
  tags: ['Consumidor', 'Banco'],
}

export const legalCaseFeesMetrics = [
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

export const legalCaseAssociationsSchema = defineRecordGroup({
  add: {
    items: [
      {
        id: 'case',
        icon: 'case',
        label: groupTexts.associations.add.items.case.label,
      },
      {
        id: 'contract',
        icon: 'contract',
        label: groupTexts.associations.add.items.contract.label,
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

export const legalCaseAssociationsItems: readonly RecordGroupListItem[] = [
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
  {
    id: 'contract-2026-031',
    href: '/contratos/2026-031',
    title: 'Contrato 2026/031',
    icon: 'contract',
    section: 'contracts',
  },
]

export const legalCaseDocumentsItems: readonly RecordGroupListItem[] = [
  {
    id: 'claim',
    text: '16/11/2026',
    title: 'Reclamação no Procon.pdf',
    tone: 'info',
  },
  { id: 'proxy', text: '03/08/2026', title: 'Procuração.pdf', tone: 'info' },
]

export const legalCaseRecordValue: RecordGroupValue<typeof recordSchema> = {
  createdAt: '2026-08-03T12:00:00.000Z',
  createdBy: 'marina',
  updatedAt: '2026-11-18T13:10:00.000Z',
}

export const legalCaseAttentionSchema = defineRecordGroup({
  actions: [
    { id: 'open', icon: 'schedule', label: 'Ver compromisso' },
    { id: 'task', icon: 'task', label: 'Criar tarefa' },
  ],
  display: 'list',
  iconVariant: 'plain',
  title: recordSingleLabels.attention,
})

export const legalCaseAttentionItems: readonly RecordGroupListItem[] = [
  {
    id: 'hearing',
    icon: 'schedule',
    text: '02/12, 10:00',
    title: 'Audiência de conciliação no Procon',
  },
]

export const legalCaseMoreActions = [
  { id: 'copy-link', icon: LinkIcon, label: 'Copiar link' },
  { id: 'archive', icon: ArchiveIcon, label: 'Arquivar caso' },
]

export const legalCaseActivityEntries: readonly ActivityEntry[] = [
  {
    id: 'hearing',
    actor: bruno,
    at: '2026-11-18T13:20:00.000Z',
    body: 'O Procon marcou a audiência de conciliação para 2 de dezembro.',
    kind: 'comment',
  },
  {
    id: 'phase',
    actor: marina,
    at: '2026-11-16T17:30:00.000Z',
    kind: 'action',
    object: 'Negociação',
    preposition: 'para',
    subject: 'Fase',
    verb: 'alterou',
  },
  {
    id: 'created',
    actor: marina,
    at: '2026-08-03T12:00:00.000Z',
    kind: 'action',
    verb: 'criou o caso',
  },
]

export const legalCaseDescription =
  'Helena quer cancelar o seguro e receber de volta o que pagou. A negociação com o banco corre no Procon enquanto o processo trata do dano moral.'

export const legalCaseActivitySchema = defineActivity({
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

export const legalCaseActivitySeenAt = '2026-11-18T10:00:00.000Z'

export const legalCaseIcons = {
  subject: BooksIcon,
  lead: UserFocusIcon,
  document: FileTextIcon,
  task: ListChecksIcon,
}
