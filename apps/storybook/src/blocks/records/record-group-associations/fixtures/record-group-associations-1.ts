import { ListChecksIcon } from '@phosphor-icons/react'
import { recordGroupAssociations1Texts } from '@tc96/locales/pt-BR/blocks/records/record-group-associations'
import { defineRecordGroup, type RecordGroupListItem } from '@tc96/patterns'

export const associationsSchema = defineRecordGroup({
  add: {
    items: [
      {
        id: 'contact',
        icon: 'person',
        label: recordGroupAssociations1Texts.add.items.contact.label,
      },
      {
        id: 'task',
        icon: 'task',
        label: recordGroupAssociations1Texts.add.items.task.label,
      },
      {
        id: 'appointment',
        icon: 'schedule',
        label: recordGroupAssociations1Texts.add.items.appointment.label,
      },
    ],
  },
  display: 'list',
  icon: 'link',
  iconVariant: 'plain',
  labels: recordGroupAssociations1Texts.labels,
  sections: [
    {
      id: 'contacts',
      collapsible: false,
      count: false,
      label: recordGroupAssociations1Texts.sections.contacts.label,
    },
    {
      id: 'tasks',
      collapsible: false,
      count: false,
      label: recordGroupAssociations1Texts.sections.tasks.label,
    },
    {
      id: 'appointments',
      collapsible: false,
      count: false,
      label: recordGroupAssociations1Texts.sections.appointments.label,
    },
  ],
  title: recordGroupAssociations1Texts.title,
})

export const associationsIcons = { task: ListChecksIcon }

export const leadAssociations: readonly RecordGroupListItem[] = [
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
