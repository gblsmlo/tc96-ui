import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import {
  CalendarCheckIcon,
  FileTextIcon,
  ListChecksIcon,
  MegaphoneIcon,
} from '@phosphor-icons/react'
import { recordSingleCrm1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-crm'
import {
  type ActivityEntry,
  defineRecordGroup,
  defineRecordProperties,
  type RecordGroupListItem,
  type RecordGroupValue,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { team, marina, bruno, recordSchema } from './crm-page.ts'

const groupTexts = recordSingleCrm1Texts.groups
const propertyTexts = recordSingleCrm1Texts.properties.properties

export const leadTitle = 'Golpe do Pix: contestação e ressarcimento'

export const leadSchema = defineRecordProperties({
  properties: [
    {
      id: 'stage',
      icon: 'phase',
      kind: 'select',
      label: propertyTexts.stage.label,
    },
    {
      id: 'owner',
      icon: 'person',
      kind: 'person',
      label: propertyTexts.owner.label,
    },
    {
      id: 'phone',
      copyable: true,
      icon: 'phone',
      kind: 'phone',
      label: propertyTexts.phone.label,
    },
    {
      id: 'amount',
      currency: 'BRL',
      icon: 'amount',
      kind: 'money',
      label: propertyTexts.amount.label,
    },
    {
      id: 'source',
      icon: 'link',
      kind: 'select',
      label: propertyTexts.source.label,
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

export const leadOptions = {
  owner: team,
  source: [
    { label: 'Redes sociais', value: 'Redes sociais' },
    { label: 'Indicação', value: 'Indicação' },
  ],
  stage: [
    { label: 'Novo', value: 'Novo' },
    { label: 'Qualificação', value: 'Qualificação' },
    { label: 'Proposta', value: 'Proposta' },
    { label: 'Ganho', value: 'Ganho' },
  ],
  tags: [
    { label: 'Pix', value: 'Pix' },
    { label: 'Banco', value: 'Banco' },
  ],
}

export const leadProperties: RecordPropertiesValue<typeof leadSchema> = {
  amount: 600000,
  owner: 'bruno',
  phone: '+551155550142',
  source: 'Redes sociais',
  stage: 'Qualificação',
  tags: ['Pix'],
}

export const leadDocumentsItems: readonly RecordGroupListItem[] = [
  {
    id: 'report',
    text: '17/11/2026',
    title: 'Boletim de ocorrência.pdf',
    tone: 'info',
  },
  {
    id: 'pix',
    text: '16/11/2026',
    title: 'Comprovante do Pix.pdf',
    tone: 'info',
  },
]

export const leadAssociationsSchema = defineRecordGroup({
  add: {
    items: [
      {
        id: 'contact',
        icon: 'person',
        label: groupTexts.associations.add.items.contact.label,
      },
      {
        id: 'task',
        icon: 'task',
        label: groupTexts.associations.add.items.task.label,
      },
      {
        id: 'appointment',
        icon: 'schedule',
        label: groupTexts.associations.add.items.appointment.label,
      },
    ],
  },
  display: 'list',
  icon: 'link',
  iconVariant: 'plain',
  labels: groupTexts.associations.labels,
  sections: [
    {
      id: 'contacts',
      collapsible: false,
      count: false,
      label: groupTexts.associations.sections.contacts.label,
    },
    {
      id: 'tasks',
      collapsible: false,
      count: false,
      label: groupTexts.associations.sections.tasks.label,
    },
    {
      id: 'appointments',
      collapsible: false,
      count: false,
      label: groupTexts.associations.sections.appointments.label,
    },
  ],
  title: groupTexts.associations.title,
})

export const leadAssociationsItems: readonly RecordGroupListItem[] = [
  {
    id: 'joaquim',
    icon: 'person',
    section: 'contacts',
    text: 'Titular da conta',
    title: 'Joaquim Nogueira',
  },
  {
    id: 'contest',
    icon: 'task',
    section: 'tasks',
    text: '20/11/2026',
    title: 'Preparar a contestação do Pix',
  },
  {
    id: 'fees',
    icon: 'task',
    section: 'tasks',
    text: '24/11/2026',
    title: 'Enviar a proposta de honorários',
  },
  {
    id: 'meeting',
    icon: 'schedule',
    section: 'appointments',
    text: '23/11/2026, 10:00',
    title: 'Reunião com Joaquim',
  },
]

export const leadOriginSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'campaign',
      icon: 'campaign',
      kind: 'select',
      label: groupTexts.origin.fields.campaign.label,
      placeholder: groupTexts.origin.fields.campaign.placeholder,
    },
    {
      id: 'referredBy',
      icon: 'person',
      kind: 'person',
      label: groupTexts.origin.fields.referredBy.label,
      placeholder: groupTexts.origin.fields.referredBy.placeholder,
    },
  ],
  labels: groupTexts.origin.labels,
  title: groupTexts.origin.title,
})

export const leadOriginOptions = {
  campaign: [{ label: 'Golpe do Pix', value: 'Golpe do Pix' }],
}

export const leadOriginValue: RecordGroupValue<typeof leadOriginSchema> = {
  campaign: 'Golpe do Pix',
  referredBy: null,
}

export const leadFirstContactSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'arrivedAt',
      icon: 'schedule',
      kind: 'dateTime',
      label: groupTexts.firstContact.fields.arrivedAt.label,
      readOnly: true,
    },
    {
      id: 'answeredAt',
      icon: 'answered',
      kind: 'dateTime',
      label: groupTexts.firstContact.fields.answeredAt.label,
      placeholder: groupTexts.firstContact.fields.answeredAt.placeholder,
      readOnly: true,
    },
    {
      id: 'wait',
      icon: 'due',
      kind: 'text',
      label: groupTexts.firstContact.fields.wait.label,
      readOnly: true,
    },
  ],
  labels: groupTexts.firstContact.labels,
  title: groupTexts.firstContact.title,
})

export const leadFirstContactValue: RecordGroupValue<
  typeof leadFirstContactSchema
> = {
  answeredAt: '2026-11-16T12:27:00.000Z',
  arrivedAt: '2026-11-16T12:05:00.000Z',
  wait: '22 min',
}

export const leadRecordValue: RecordGroupValue<typeof recordSchema> = {
  createdAt: '2026-11-16T12:05:00.000Z',
  updatedAt: '2026-11-18T13:10:00.000Z',
}

export const leadAttentionSchema = defineRecordGroup({
  actions: [
    { id: 'open', icon: 'status', label: 'Ver tarefa' },
    { id: 'complete', icon: 'answered', label: 'Concluir tarefa' },
    { id: 'call', icon: 'phone', label: 'Ligar para o contato' },
  ],
  display: 'list',
  iconVariant: 'plain',
  title: recordSingleLabels.attention,
})

export const leadAttentionItems: readonly RecordGroupListItem[] = [
  {
    id: 'agenda',
    icon: 'answered',
    text: 'Bruno Lima · hoje',
    title: 'Cobrar o extrato do banco',
  },
]

export const leadActivityEntries: readonly ActivityEntry[] = [
  {
    id: 'call',
    actor: bruno,
    at: '2026-11-18T13:10:00.000Z',
    body: 'Liguei agora. O extrato sai do banco amanhã.',
    kind: 'comment',
  },
  {
    id: 'proof',
    at: '2026-11-18T12:30:00.000Z',
    body: 'Bom dia! Segue o comprovante do Pix. O extrato eu peço ao banco hoje.',
    connector: 'email',
    kind: 'connector',
    object: 'Comprovante do Pix, de Joaquim Nogueira',
    state: 'unanswered',
    verb: 'recebeu',
  },
  {
    id: 'report',
    actor: bruno,
    at: '2026-11-17T18:20:00.000Z',
    body: 'O cliente mandou o boletim de ocorrência. Falta o extrato do banco.',
    kind: 'comment',
  },
  {
    id: 'report-file',
    actor: bruno,
    at: '2026-11-17T18:05:00.000Z',
    kind: 'action',
    object: 'Boletim de ocorrência.pdf',
    verb: 'anexou',
  },
  {
    id: 'amount',
    actor: marina,
    at: '2026-11-17T13:15:00.000Z',
    kind: 'action',
    object: 'R$ 6.000,00',
    preposition: 'para',
    subject: 'Valor',
    verb: 'alterou',
  },
]

export const leadIcons = {
  document: FileTextIcon,
  task: ListChecksIcon,
  campaign: MegaphoneIcon,
  answered: CalendarCheckIcon,
}

export const leadNotes = [
  {
    children: [
      { text: 'Caiu em um golpe do Pix e quer o valor de volta. Falta ' },
      { bold: true, text: 'o extrato do banco' },
      { text: ' para seguir com a contestação.' },
    ],
    type: 'p',
  },
]
