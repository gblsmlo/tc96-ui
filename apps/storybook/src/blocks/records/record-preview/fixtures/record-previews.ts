import {
  ClockCounterClockwiseIcon,
  IdentificationCardIcon,
  SquaresFourIcon,
} from '@phosphor-icons/react'
import {
  recordPreview1TaskTexts,
  recordPreview2TaskTexts,
  recordPreview3DocumentTexts,
} from '@tc96/locales/pt-BR/blocks/records/record-preview'
import { defineRecordGroup, defineRecordPreview } from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const propertiesTexts = recordPreview1TaskTexts.sections.properties.group

const propertiesGroup = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'status',
      kind: 'select',
      label: propertiesTexts.fields.status.label,
      placeholder: propertiesTexts.fields.status.placeholder,
      options: [
        {
          appearance: { kind: 'status', value: 'todo' },
          label: propertiesTexts.fields.status.options.todo.label,
          value: 'todo',
        },
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label: propertiesTexts.fields.status.options['in-progress'].label,
          value: 'in-progress',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label: propertiesTexts.fields.status.options.done.label,
          value: 'done',
        },
        {
          appearance: { kind: 'status', value: 'canceled' },
          label: propertiesTexts.fields.status.options.canceled.label,
          value: 'canceled',
        },
      ],
    },
    {
      id: 'priority',
      kind: 'select',
      label: propertiesTexts.fields.priority.label,
      placeholder: propertiesTexts.fields.priority.placeholder,
      options: [
        {
          appearance: { kind: 'priority', value: 'urgent' },
          label: propertiesTexts.fields.priority.options.urgent.label,
          value: 'urgent',
        },
        {
          appearance: { kind: 'priority', value: 'high' },
          label: propertiesTexts.fields.priority.options.high.label,
          value: 'high',
        },
        {
          appearance: { kind: 'priority', value: 'medium' },
          label: propertiesTexts.fields.priority.options.medium.label,
          value: 'medium',
        },
        {
          appearance: { kind: 'priority', value: 'low' },
          label: propertiesTexts.fields.priority.options.low.label,
          value: 'low',
        },
      ],
    },
    {
      id: 'type',
      kind: 'select',
      label: propertiesTexts.fields.type.label,
      placeholder: propertiesTexts.fields.type.placeholder,
      options: [
        {
          label: propertiesTexts.fields.type.options.internal.label,
          value: 'internal',
        },
        {
          label: propertiesTexts.fields.type.options.meeting.label,
          value: 'meeting',
        },
        {
          label: propertiesTexts.fields.type.options.call.label,
          value: 'call',
        },
      ],
    },
    {
      id: 'tags',
      countLabel: propertiesTexts.fields.tags.countLabel,
      display: 'count',
      kind: 'tags',
      label: propertiesTexts.fields.tags.label,
      placeholder: propertiesTexts.fields.tags.placeholder,
      options: [
        {
          label: propertiesTexts.fields.tags.options.campaign.label,
          value: 'campaign',
        },
        {
          label: propertiesTexts.fields.tags.options.proposal.label,
          value: 'proposal',
        },
        {
          label: propertiesTexts.fields.tags.options.urgent.label,
          value: 'urgent',
        },
      ],
    },
    {
      id: 'owner',
      kind: 'person',
      label: propertiesTexts.fields.owner.label,
      placeholder: propertiesTexts.fields.owner.placeholder,
    },
    {
      id: 'visibility',
      allowEmpty: false,
      display: 'summary',
      kind: 'tags',
      label: propertiesTexts.fields.visibility.label,
      placeholder: propertiesTexts.fields.visibility.placeholder,
      options: [
        {
          exclusive: true,
          icon: 'public',
          label: propertiesTexts.fields.visibility.options.public.label,
          value: 'public',
        },
        {
          exclusive: true,
          icon: 'private',
          label: propertiesTexts.fields.visibility.options.private.label,
          value: 'private',
        },
        {
          icon: 'person',
          label: propertiesTexts.fields.visibility.options.owner.label,
          value: 'owner',
        },
        {
          icon: 'meeting',
          label: propertiesTexts.fields.visibility.options.team.label,
          value: 'team',
        },
        {
          icon: 'visibility',
          label: propertiesTexts.fields.visibility.options.followers.label,
          value: 'followers',
        },
      ],
      valueIcon: 'visibility',
    },
  ],
  labels: propertiesTexts.labels,
  title: propertiesTexts.title,
})

const scheduleTexts = recordPreview1TaskTexts.sections.schedule.group

const scheduleGroup = defineRecordGroup({
  display: 'fields',
  fields: [
    { id: 'start', kind: 'schedule', label: scheduleTexts.fields.start.label },
    {
      id: 'due',
      kind: 'date',
      label: scheduleTexts.fields.due.label,
      placeholder: scheduleTexts.fields.due.placeholder,
    },
    {
      id: 'repeat',
      kind: 'select',
      label: scheduleTexts.fields.repeat.label,
      placeholder: scheduleTexts.fields.repeat.placeholder,
      options: [
        {
          label: scheduleTexts.fields.repeat.options.none.label,
          value: 'none',
        },
        {
          label: scheduleTexts.fields.repeat.options.daily.label,
          value: 'daily',
        },
        {
          label: scheduleTexts.fields.repeat.options.weekly.label,
          value: 'weekly',
        },
        {
          label: scheduleTexts.fields.repeat.options.monthly.label,
          value: 'monthly',
        },
      ],
      valueIcon: 'repeat',
    },
    {
      id: 'reminders',
      countLabel: scheduleTexts.fields.reminders.countLabel,
      display: 'count',
      kind: 'tags',
      label: scheduleTexts.fields.reminders.label,
      placeholder: scheduleTexts.fields.reminders.placeholder,
      options: [
        {
          label: scheduleTexts.fields.reminders.options['10'].label,
          value: '10',
        },
        {
          label: scheduleTexts.fields.reminders.options['30'].label,
          value: '30',
        },
        {
          label: scheduleTexts.fields.reminders.options['60'].label,
          value: '60',
        },
        {
          label: scheduleTexts.fields.reminders.options['1440'].label,
          value: '1440',
        },
      ],
      valueIcon: 'reminders',
    },
  ],
  labels: scheduleTexts.labels,
  title: scheduleTexts.title,
})

const infoTexts = recordPreview1TaskTexts.sections.info.group

const infoGroup = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'id',
      copyable: true,
      kind: 'text',
      label: infoTexts.fields.id.label,
      readOnly: true,
    },
    {
      id: 'createdAt',
      kind: 'dateTime',
      label: infoTexts.fields.createdAt.label,
      readOnly: true,
    },
    {
      id: 'updatedAt',
      kind: 'dateTime',
      label: infoTexts.fields.updatedAt.label,
      readOnly: true,
    },
    {
      id: 'createdBy',
      kind: 'person',
      label: infoTexts.fields.createdBy.label,
      readOnly: true,
    },
  ],
  labels: infoTexts.labels,
  title: infoTexts.title,
})

export const taskPreviewSchema = defineRecordPreview({
  display: 'groups',
  labels: recordPreview1TaskTexts.labels,
  sections: [
    { id: 'properties', group: propertiesGroup, kind: 'group' },
    { id: 'schedule', group: scheduleGroup, kind: 'group' },
    { id: 'info', group: infoGroup, kind: 'group' },
  ],
})

const tabsTexts = recordPreview2TaskTexts.tabs

export const taskTabsPreviewSchema = defineRecordPreview({
  display: 'tabs',
  labels: recordPreview2TaskTexts.labels,
  tabs: [
    {
      id: 'overview',
      icon: 'overview',
      label: tabsTexts.overview.label,
      sections: [
        { id: 'properties', group: propertiesGroup, kind: 'group' },
        { id: 'schedule', group: scheduleGroup, kind: 'group' },
      ],
    },
    {
      id: 'activity',
      icon: 'activity',
      label: tabsTexts.activity.label,
      sections: [{ id: 'activity', keepWhileLoading: true, kind: 'slot' }],
    },
    {
      id: 'record',
      icon: 'record',
      label: tabsTexts.record.label,
      sections: [{ id: 'info', group: infoGroup, kind: 'group' }],
    },
  ],
})

export const taskTabsIcons = {
  activity: ClockCounterClockwiseIcon,
  overview: SquaresFourIcon,
  record: IdentificationCardIcon,
}

export const documentPreviewSchema = defineRecordPreview({
  display: 'groups',
  labels: recordPreview3DocumentTexts.labels,
  sections: [
    { id: 'cover', kind: 'slot' },
    { id: 'properties', group: propertiesGroup, kind: 'group' },
    { id: 'schedule', group: scheduleGroup, kind: 'group' },
    { id: 'info', group: infoGroup, kind: 'group' },
  ],
})

const teamMembers = [
  {
    imageUrl: avatarUrl('Gabriel Melo'),
    label: 'Gabriel Melo',
    value: 'gabriel',
  },
  { imageUrl: avatarUrl('Ana Souza'), label: 'Ana Souza', value: 'ana' },
]

export const recordGroupOptions = {
  info: { options: { createdBy: teamMembers } },
  properties: { options: { owner: teamMembers } },
}

export const recordValue = {
  info: {
    id: '16',
    createdAt: '2026-11-23T01:34:00.000Z',
    createdBy: 'gabriel',
    updatedAt: '2026-12-05T15:23:00.000Z',
  },
  properties: {
    owner: 'gabriel',
    priority: 'high',
    status: 'canceled',
    tags: ['campaign', 'proposal'],
    type: 'internal',
    visibility: ['owner', 'team'],
  },
  schedule: {
    due: '2026-11-30',
    reminders: ['10', '30', '60', '1440'],
    repeat: 'none',
    start: { day: '2026-11-30', endTime: '01:00', startTime: '00:00' },
  },
}

export const documentThumbnail = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><rect width="160" height="90" fill="#e7e5e4"/><rect x="56" y="10" width="48" height="70" rx="2" fill="#fafaf9"/><rect x="62" y="20" width="36" height="3" fill="#a8a29e"/><rect x="62" y="28" width="30" height="3" fill="#d6d3d1"/><rect x="62" y="35" width="34" height="3" fill="#d6d3d1"/><rect x="62" y="42" width="28" height="3" fill="#d6d3d1"/></svg>',
)}`
