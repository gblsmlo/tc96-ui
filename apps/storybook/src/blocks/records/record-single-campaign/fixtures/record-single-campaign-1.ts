import {
  ArchiveIcon,
  ArticleIcon,
  CopyIcon,
  ImageIcon,
  MegaphoneIcon,
  PauseIcon,
  PlayIcon,
  TargetIcon,
} from '@phosphor-icons/react'
import { recordSingleCampaign1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-campaign'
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

const activityTexts = recordSingleCampaign1Texts.activity
const groupTexts = recordSingleCampaign1Texts.groups
const propertyTexts = recordSingleCampaign1Texts.properties.properties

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

export const campaignTitle = 'Revisão de consignado – Meta'

export const campaignSchema = defineRecordProperties({
  properties: [
    {
      id: 'status',
      icon: 'status',
      kind: 'select',
      label: propertyTexts.status.label,
      options: [
        {
          appearance: { kind: 'status', value: 'backlog' },
          label: propertyTexts.status.options.draft.label,
          value: 'draft',
        },
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label: propertyTexts.status.options.active.label,
          value: 'active',
        },
        {
          appearance: { kind: 'status', value: 'todo' },
          label: propertyTexts.status.options.paused.label,
          value: 'paused',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label: propertyTexts.status.options.ended.label,
          value: 'ended',
        },
        {
          appearance: { kind: 'status', value: 'canceled' },
          label: propertyTexts.status.options.archived.label,
          value: 'archived',
        },
      ],
    },
    {
      id: 'platform',
      icon: 'campaign',
      kind: 'select',
      label: propertyTexts.platform.label,
      options: [
        { label: propertyTexts.platform.options.meta.label, value: 'meta' },
        {
          label: propertyTexts.platform.options.google_ads.label,
          value: 'google_ads',
        },
        { label: propertyTexts.platform.options.tiktok.label, value: 'tiktok' },
        { label: propertyTexts.platform.options.other.label, value: 'other' },
      ],
    },
    {
      id: 'objective',
      icon: 'objective',
      kind: 'select',
      label: propertyTexts.objective.label,
      options: [
        {
          label: propertyTexts.objective.options.awareness.label,
          value: 'awareness',
        },
        {
          label: propertyTexts.objective.options.traffic.label,
          value: 'traffic',
        },
        {
          label: propertyTexts.objective.options.engagement.label,
          value: 'engagement',
        },
        { label: propertyTexts.objective.options.leads.label, value: 'leads' },
        { label: propertyTexts.objective.options.sales.label, value: 'sales' },
        {
          label: propertyTexts.objective.options.app_promotion.label,
          value: 'app_promotion',
        },
      ],
    },
    {
      id: 'startAt',
      calendarDay: true,
      icon: 'schedule',
      kind: 'date',
      label: propertyTexts.startAt.label,
    },
    {
      id: 'endAt',
      allowClear: true,
      calendarDay: true,
      icon: 'due',
      kind: 'date',
      label: propertyTexts.endAt.label,
      placeholder: propertyTexts.endAt.placeholder,
    },
  ],
})

export const campaignProperties: RecordPropertiesValue<typeof campaignSchema> =
  {
    endAt: '2026-12-20',
    objective: 'leads',
    platform: 'meta',
    startAt: '2026-11-03',
    status: 'active',
  }

export const structureSchema = defineRecordGroup({
  actions: [
    {
      id: 'edit',
      icon: 'edit',
      label: groupTexts.structure.actions.edit.label,
    },
    {
      id: 'duplicate',
      icon: 'duplicate',
      label: groupTexts.structure.actions.duplicate.label,
    },
    {
      id: 'activate',
      icon: 'activate',
      label: groupTexts.structure.actions.activate.label,
    },
    {
      id: 'pause',
      icon: 'pause',
      label: groupTexts.structure.actions.pause.label,
    },
    {
      id: 'archive',
      destructive: true,
      icon: 'archive',
      label: groupTexts.structure.actions.archive.label,
    },
  ],
  add: {
    items: [
      { id: 'adSet', label: groupTexts.structure.add.items.adSet.label },
      { id: 'ad', label: groupTexts.structure.add.items.ad.label },
      { id: 'form', label: groupTexts.structure.add.items.form.label },
    ],
  },
  display: 'list',
  icon: 'ad',
  iconVariant: 'plain',
  labels: groupTexts.structure.labels,
  title: groupTexts.structure.title,
})

export const structureItems: readonly RecordGroupListItem[] = [
  {
    id: 'set-1',
    actions: ['edit', 'duplicate', 'pause', 'archive'],
    badge: { label: 'Ativo', status: 'run' },
    items: [
      {
        id: 'ad-1',
        actions: ['edit', 'duplicate', 'pause', 'archive'],
        badge: { label: 'Ativo', status: 'run' },
        title: 'Vídeo – Seu Antônio conta o caso',
      },
      {
        id: 'ad-2',
        actions: ['edit', 'duplicate', 'pause', 'archive'],
        badge: { label: 'Ativo', status: 'run' },
        title: 'Carrossel – 3 sinais no extrato do INSS',
      },
      {
        id: 'ad-3',
        actions: ['duplicate', 'archive'],
        badge: { label: 'Encerrado', status: 'success' },
        title: 'Foto – Escritório',
      },
    ],
    text: 'Desde 3 de nov.',
    title: 'Aposentados 60+ · Salvador',
  },
  {
    id: 'set-2',
    actions: ['edit', 'duplicate', 'activate', 'archive'],
    badge: { label: 'Pausado', status: 'default' },
    items: [
      {
        id: 'ad-4',
        actions: ['edit', 'duplicate', 'activate', 'archive'],
        badge: { label: 'Pausado', status: 'default' },
        title: 'Vídeo – Contracheque do servidor',
      },
      {
        id: 'ad-5',
        actions: ['edit', 'duplicate', 'activate', 'archive'],
        badge: { label: 'Rascunho', status: 'plan' },
        title: 'Imagem – Quanto você já pagou?',
      },
    ],
    text: '3 – 14 de nov.',
    title: 'Servidores públicos · Bahia',
  },
  {
    id: 'form-1',
    actions: ['edit', 'archive'],
    badge: { label: 'Ativo', status: 'run' },
    icon: 'form',
    text: 'Formulário nativo',
    title: 'Avaliação de consignado',
  },
  {
    id: 'form-2',
    actions: ['edit', 'archive'],
    badge: { label: 'Ativo', status: 'run' },
    icon: 'form',
    text: 'Formulário externo',
    title: 'Fale com um advogado',
  },
]

export const detailsSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'code',
      copyable: true,
      kind: 'text',
      label: groupTexts.details.fields.code.label,
      placeholder: groupTexts.details.fields.code.placeholder,
      readOnly: true,
    },
    {
      id: 'providerId',
      copyable: true,
      kind: 'text',
      label: groupTexts.details.fields.providerId.label,
      placeholder: groupTexts.details.fields.providerId.placeholder,
    },
  ],
  labels: groupTexts.details.labels,
  title: groupTexts.details.title,
})

export const detailsValue: RecordGroupValue<typeof detailsSchema> = {
  code: 'consignado-meta-01',
  providerId: '120214589963310275',
}

export const budgetSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'budgetPeriod',
      allowEmpty: true,
      kind: 'select',
      label: groupTexts.budget.fields.budgetPeriod.label,
      options: [
        {
          label: groupTexts.budget.fields.budgetPeriod.options.daily.label,
          value: 'daily',
        },
        {
          label: groupTexts.budget.fields.budgetPeriod.options.lifetime.label,
          value: 'lifetime',
        },
      ],
      placeholder: groupTexts.budget.fields.budgetPeriod.placeholder,
    },
    {
      id: 'budgetCents',
      currency: 'BRL',
      kind: 'money',
      label: groupTexts.budget.fields.budgetCents.label,
      placeholder: groupTexts.budget.fields.budgetCents.placeholder,
    },
  ],
  labels: groupTexts.budget.labels,
  title: groupTexts.budget.title,
})

export const budgetValue: RecordGroupValue<typeof budgetSchema> = {
  budgetCents: 10000,
  budgetPeriod: 'daily',
}

export const destinationSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'destinationKind',
      kind: 'select',
      label: groupTexts.destination.fields.destinationKind.label,
      options: [
        {
          label:
            groupTexts.destination.fields.destinationKind.options.landing_page
              .label,
          value: 'landing_page',
        },
        {
          label:
            groupTexts.destination.fields.destinationKind.options.lead_form
              .label,
          value: 'lead_form',
        },
      ],
      placeholder: groupTexts.destination.fields.destinationKind.placeholder,
    },
    {
      id: 'destinationFormId',
      kind: 'select',
      label: groupTexts.destination.fields.destinationFormId.label,
      placeholder: groupTexts.destination.fields.destinationFormId.placeholder,
    },
  ],
  labels: groupTexts.destination.labels,
  title: groupTexts.destination.title,
})

export const destinationOptions = {
  destinationFormId: [
    { label: 'Avaliação de consignado', value: 'form-1' },
    { label: 'Fale com um advogado', value: 'form-2' },
  ],
}

export const destinationValue: RecordGroupValue<typeof destinationSchema> = {
  destinationFormId: 'form-1',
  destinationKind: 'lead_form',
}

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
  createdAt: '2026-10-28T12:00:00.000Z',
  createdBy: 'bruno',
  updatedAt: '2026-11-18T12:30:00.000Z',
}

export const activityEntries: readonly ActivityEntry[] = [
  {
    id: 'video',
    actor: bruno,
    at: '2026-11-18T12:30:00.000Z',
    body: 'O vídeo do Seu Antônio está trazendo lead mais barato que a foto.',
    kind: 'comment',
  },
  {
    id: 'budget',
    actor: marina,
    at: '2026-11-12T14:00:00.000Z',
    kind: 'action',
    subject: 'Orçamento',
    verb: 'alterou',
  },
  {
    id: 'started',
    actor: bruno,
    at: '2026-11-03T13:20:00.000Z',
    kind: 'action',
    object: 'Ativa',
    subject: 'Status',
    verb: 'alterou',
  },
  {
    id: 'created',
    actor: bruno,
    at: '2026-10-28T12:00:00.000Z',
    kind: 'action',
    verb: 'criou a campanha',
  },
]

export const campaignDescription =
  'Leva quem tem desconto de cartão consignado no benefício para a avaliação gratuita do contrato.'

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

export const campaignIcons = {
  campaign: MegaphoneIcon,
  objective: TargetIcon,
  duplicate: CopyIcon,
  activate: PlayIcon,
  pause: PauseIcon,
  archive: ArchiveIcon,
  ad: ImageIcon,
  form: ArticleIcon,
}

export const campaignNumbers = {
  contracts: 9,
  conversion: 0.107,
  costPerContract: 172.22,
  costPerLead: 18.45,
  leads: 84,
  spend: 1550,
}
