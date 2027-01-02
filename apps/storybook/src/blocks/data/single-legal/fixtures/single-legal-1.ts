import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import {
  BankIcon,
  BooksIcon,
  BriefcaseIcon,
  BuildingIcon,
  BuildingsIcon,
  CalendarCheckIcon,
  FileTextIcon,
  FlagIcon,
  NewspaperIcon,
  ScalesIcon,
  StackIcon,
  WarningCircleIcon,
  ClockCounterClockwiseIcon,
} from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import {
  recordSingleLegal1Labels,
  recordSingleLegal1Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-single-legal'
import {
  type ActivityEntry,
  defineActivity,
  defineRecordDialog,
  defineRecordGroup,
  defineRecordProperties,
  type RecordGroupListItem,
  type RecordGroupValue,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { team, marina, bruno, recordSchema } from './legal-page.ts'

const activityTexts = recordSingleLegal1Texts.activity
const groupTexts = recordSingleLegal1Texts.groups
const propertyTexts = recordSingleLegal1Texts.properties.properties

export const lawsuitTitle = 'Indenização por cobrança indevida em cartão'

export const lawsuitSchema = defineRecordProperties({
  properties: [
    {
      id: 'plaintiff',
      icon: 'person',
      kind: 'text',
      label: propertyTexts.plaintiff.label,
      readOnly: true,
    },
    {
      id: 'defendant',
      icon: 'person',
      kind: 'text',
      label: propertyTexts.defendant.label,
      readOnly: true,
    },
    {
      id: 'phase',
      icon: 'phase',
      kind: 'select',
      label: propertyTexts.phase.label,
    },
    {
      id: 'owner',
      icon: 'person',
      kind: 'person',
      label: propertyTexts.owner.label,
    },
    {
      id: 'contract',
      icon: 'contract',
      kind: 'select',
      label: propertyTexts.contract.label,
    },
    {
      id: 'tags',
      icon: 'tags',
      display: 'count',
      kind: 'tags',
      label: propertyTexts.tags.label,
    },
  ],
})

export const lawsuitOptions = {
  contract: [{ label: 'Honorários 2026/031', value: 'Honorários 2026/031' }],
  owner: team,
  phase: [
    { label: 'Conhecimento', value: 'Conhecimento' },
    { label: 'Réplica', value: 'Réplica' },
    { label: 'Instrução', value: 'Instrução' },
    { label: 'Sentença', value: 'Sentença' },
  ],
  tags: [
    { label: 'Consumidor', value: 'Consumidor' },
    { label: 'Banco', value: 'Banco' },
    { label: 'Pix', value: 'Pix' },
  ],
}

export const lawsuitProperties: RecordPropertiesValue<typeof lawsuitSchema> = {
  contract: 'Honorários 2026/031',
  defendant: 'Banco Exemplo S.A.',
  owner: 'marina',
  phase: 'Réplica',
  plaintiff: 'Helena Siqueira',
  tags: ['Consumidor', 'Banco'],
}

export const lawsuitDocumentsItems: readonly RecordGroupListItem[] = [
  {
    id: 'defense',
    text: '26/10/2026',
    title: 'Contestação do banco.pdf',
    tone: 'info',
  },
  {
    id: 'petition',
    text: '10/09/2026',
    title: 'Petição inicial.pdf',
    tone: 'info',
  },
  {
    id: 'receipt',
    text: '10/09/2026',
    title: 'Comprovante das custas.pdf',
    tone: 'info',
  },
  {
    id: 'card',
    text: '08/09/2026',
    title: 'Contrato do cartão.pdf',
    tone: 'info',
  },
  { id: 'proxy', text: '08/09/2026', title: 'Procuração.pdf', tone: 'info' },
]

export const lawsuitMoneySchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'received',
      currency: 'BRL',
      kind: 'money',
      label: groupTexts.money.fields.received.label,
      readOnly: true,
    },
    {
      id: 'open',
      currency: 'BRL',
      kind: 'money',
      label: groupTexts.money.fields.open.label,
      readOnly: true,
    },
    {
      id: 'overdue',
      kind: 'badge',
      label: groupTexts.money.fields.overdue.label,
    },
    {
      id: 'successFee',
      currency: 'BRL',
      kind: 'money',
      label: groupTexts.money.fields.successFee.label,
      readOnly: true,
    },
    {
      id: 'expenses',
      currency: 'BRL',
      kind: 'money',
      label: groupTexts.money.fields.expenses.label,
      readOnly: true,
    },
    {
      id: 'refundable',
      currency: 'BRL',
      kind: 'money',
      label: groupTexts.money.fields.refundable.label,
      readOnly: true,
    },
  ],
  labels: groupTexts.money.labels,
  title: groupTexts.money.title,
})

export const lawsuitMoneyValue: RecordGroupValue<typeof lawsuitMoneySchema> = {
  open: 595000,
  overdue: { label: 'R$ 850,00', status: 'error', text: 'há 8 dias' },
  received: 255000,
  successFee: 852000,
  expenses: 53100,
  refundable: 10500,
}

export const lawsuitPartiesSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'person',
  iconVariant: 'plain',
  labels: groupTexts.parties.labels,
  title: groupTexts.parties.title,
})

export const lawsuitPartiesItems: readonly RecordGroupListItem[] = [
  {
    id: 'helena',
    badge: { label: 'Cliente' },
    text: 'Autora',
    title: 'Helena Siqueira',
  },
  { id: 'bank', icon: 'company', text: 'Réu', title: 'Banco Exemplo S.A.' },
  { id: 'rui', icon: 'lawyer', text: 'Advogado do réu', title: 'Rui Tavares' },
  {
    id: 'appeal',
    icon: 'appeal',
    text: '2º grau',
    title: 'Agravo de instrumento',
  },
]

export const lawsuitCourtSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'number',
      copyable: true,
      icon: 'case',
      kind: 'text',
      label: groupTexts.lawsuit.fields.number.label,
      placeholder: groupTexts.lawsuit.fields.number.placeholder,
      readOnly: true,
    },
    {
      id: 'justice',
      icon: 'action',
      kind: 'select',
      label: groupTexts.lawsuit.fields.justice.label,
      options: [
        {
          label: groupTexts.lawsuit.fields.justice.options.state.label,
          value: 'state',
        },
        {
          label: groupTexts.lawsuit.fields.justice.options.federal.label,
          value: 'federal',
        },
        {
          label: groupTexts.lawsuit.fields.justice.options.labor.label,
          value: 'labor',
        },
      ],
      placeholder: groupTexts.lawsuit.fields.justice.placeholder,
    },
    {
      id: 'court',
      icon: 'court',
      kind: 'text',
      label: groupTexts.lawsuit.fields.court.label,
      placeholder: groupTexts.lawsuit.fields.court.placeholder,
      readOnly: true,
    },
    {
      id: 'division',
      icon: 'courtDivision',
      kind: 'text',
      label: groupTexts.lawsuit.fields.division.label,
      placeholder: groupTexts.lawsuit.fields.division.placeholder,
      readOnly: true,
    },
    {
      id: 'venue',
      icon: 'location',
      kind: 'text',
      label: groupTexts.lawsuit.fields.venue.label,
      placeholder: groupTexts.lawsuit.fields.venue.placeholder,
      readOnly: true,
    },
    {
      id: 'actionClass',
      icon: 'type',
      kind: 'text',
      label: groupTexts.lawsuit.fields.actionClass.label,
      placeholder: groupTexts.lawsuit.fields.actionClass.placeholder,
      readOnly: true,
    },
    {
      id: 'subject',
      icon: 'subject',
      kind: 'text',
      label: groupTexts.lawsuit.fields.subject.label,
      placeholder: groupTexts.lawsuit.fields.subject.placeholder,
      readOnly: true,
    },
    {
      id: 'instance',
      icon: 'appeal',
      kind: 'select',
      label: groupTexts.lawsuit.fields.instance.label,
      options: [
        {
          label: groupTexts.lawsuit.fields.instance.options.first.label,
          value: 'first',
        },
        {
          label: groupTexts.lawsuit.fields.instance.options.second.label,
          value: 'second',
        },
        {
          label: groupTexts.lawsuit.fields.instance.options.higher.label,
          value: 'higher',
        },
      ],
      placeholder: groupTexts.lawsuit.fields.instance.placeholder,
    },
    {
      id: 'claimAmount',
      currency: 'BRL',
      icon: 'amount',
      kind: 'money',
      label: groupTexts.lawsuit.fields.claimAmount.label,
      placeholder: groupTexts.lawsuit.fields.claimAmount.placeholder,
    },
  ],
  labels: groupTexts.lawsuit.labels,
  title: groupTexts.lawsuit.title,
})

export const lawsuitCourtValue: RecordGroupValue<typeof lawsuitCourtSchema> = {
  actionClass: 'Procedimento comum cível',
  claimAmount: 2840000,
  court: 'TJSP',
  division: '3ª Vara Cível',
  instance: 'first',
  justice: 'state',
  number: '9990002-37.2026.8.26.9999',
  subject: 'Dano moral',
  venue: 'Santo Amaro',
}

export const lawsuitRecordValue: RecordGroupValue<typeof recordSchema> = {
  createdAt: '2026-09-10T17:00:00.000Z',
  updatedAt: '2026-11-17T18:20:00.000Z',
}

export const lawsuitAttentionSchema = defineRecordGroup({
  actions: [
    { id: 'agenda-open', icon: 'deadline', label: 'Ver prazo' },
    { id: 'agenda-complete', icon: 'answered', label: 'Marcar como cumprido' },
    { id: 'agenda-task', icon: 'status', label: 'Criar tarefa' },
    { id: 'activity-open', icon: 'publication', label: 'Ler publicação' },
    { id: 'activity-deadline', icon: 'deadline', label: 'Criar prazo' },
    { id: 'activity-hearing', icon: 'schedule', label: 'Marcar audiência' },
    { id: 'activity-task', icon: 'status', label: 'Criar tarefa' },
    { id: 'money-open', icon: 'amount', label: 'Ver parcela' },
    { id: 'money-pay', icon: 'answered', label: 'Registrar pagamento' },
    { id: 'money-charge', icon: 'email', label: 'Enviar cobrança' },
  ],
  display: 'list',
  iconVariant: 'plain',
  title: recordSingleLabels.attention,
})

export const lawsuitAttentionItems: readonly RecordGroupListItem[] = [
  {
    id: 'agenda',
    actions: ['agenda-open', 'agenda-complete', 'agenda-task'],
    icon: 'deadline',
    text: 'Fatal 24/11',
    title: 'Réplica vence em 3 dias úteis',
  },
  {
    id: 'activity',
    actions: [
      'activity-open',
      'activity-deadline',
      'activity-hearing',
      'activity-task',
    ],
    icon: 'publication',
    text: 'Especificação de provas',
    title: '1 publicação sem decisão',
  },
  {
    id: 'money',
    actions: ['money-open', 'money-pay', 'money-charge'],
    icon: 'overdue',
    text: 'R$ 850,00',
    title: 'Parcela 4 de 10 vencida há 8 dias',
  },
]

export const publicationText =
  'Processo 9990002-37.2026.8.26.9999. Procedimento comum cível. Autora: Helena Siqueira. Réu: Banco Exemplo S.A.\n\nVistos. Especifiquem as partes, no prazo de 5 dias, as provas que pretendem produzir, dizendo o que cada uma vai demonstrar. Sem manifestação, o processo será julgado no estado em que se encontra. Intimem-se.\n\nAdvogados: Marina Costa e Rui Tavares.'

export const lawsuitActivityEntries: readonly ActivityEntry[] = [
  {
    id: 'notice',
    actor: bruno,
    at: '2026-11-17T18:20:00.000Z',
    body: 'Avisei a cliente sobre a réplica. Ela manda o extrato até quinta.',
    kind: 'comment',
  },
  {
    id: 'evidence',
    at: '2026-11-17T11:00:00.000Z',
    body: publicationText,
    connector: 'publications',
    kind: 'connector',
    object: 'Especificação de provas',
    state: 'undecided',
    verb: 'publicou',
  },
  {
    id: 'conclusion',
    actor: { id: 'tjsp', icon: 'case', kind: 'system', label: 'TJSP' },
    at: '2026-11-16T17:00:00.000Z',
    kind: 'action',
    subject: 'Autos conclusos para despacho',
    verb: 'registrou',
  },
  {
    id: 'phase',
    actor: marina,
    at: '2026-10-30T12:12:00.000Z',
    kind: 'action',
    object: 'Réplica',
    preposition: 'para',
    subject: 'Fase',
    verb: 'alterou',
  },
  {
    id: 'deadline',
    actor: marina,
    at: '2026-10-30T12:05:00.000Z',
    kind: 'action',
    subject: 'Prazo da réplica',
    verb: 'criou',
  },
]

export const lawsuitDescription =
  'Cliente contesta 11 cobranças de um seguro que não contratou. O banco juntou um contrato com assinatura que ela não reconhece. Pedido: devolução em dobro e dano moral.'

export const publicationSchema = defineRecordDialog({
  defaults: [],
  key: 'publication',
  properties: [],
  texts: {
    cancel: recordSingleLegal1Labels.cancelPublication,
    close: recordSingleLegal1Labels.closePublication,
    description: `3ª Vara Cível, TJSP · ${formatDate({ day: 17, month: 11, year: 2026 }, 'date', { locale: 'pt-BR' })}`,
    submit: recordSingleLegal1Labels.decisions.deadline,
    title: 'Especificação de provas',
    titleAncestor: recordSingleLegal1Labels.publication,
  },
})

export const publicationDecisions = [
  {
    id: 'deadline',
    icon: FlagIcon,
    label: recordSingleLegal1Labels.decisions.deadline,
  },
  {
    id: 'hearing',
    icon: propertyIcons.schedule,
    label: recordSingleLegal1Labels.decisions.hearing,
  },
  {
    id: 'task',
    icon: propertyIcons.status,
    label: recordSingleLegal1Labels.decisions.task,
  },
  {
    id: 'history',
    icon: ClockCounterClockwiseIcon,
    label: recordSingleLegal1Labels.decisions.history,
  },
]

export const lawsuitActivitySchema = defineActivity({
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
      id: 'publications',
      icon: 'publication',
      label: activityTexts.connectors.publications.label,
    },
  ],
  connectorStates: [
    {
      id: 'undecided',
      category: 'blocked',
      label: activityTexts.connectorStates.undecided.label,
    },
    {
      id: 'decided',
      category: 'done',
      label: activityTexts.connectorStates.decided.label,
    },
  ],
  labels: activityTexts.labels,
})

export const lawsuitActivitySeenAt = '2026-11-16T20:00:00.000Z'

export const lawsuitIcons = {
  document: FileTextIcon,
  company: BuildingsIcon,
  lawyer: BriefcaseIcon,
  appeal: StackIcon,
  action: ScalesIcon,
  court: BankIcon,
  courtDivision: BuildingIcon,
  subject: BooksIcon,
  deadline: FlagIcon,
  answered: CalendarCheckIcon,
  publication: NewspaperIcon,
  overdue: WarningCircleIcon,
}
