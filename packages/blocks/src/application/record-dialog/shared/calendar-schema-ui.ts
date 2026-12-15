import { defineRecordDialog } from '@tc96/patterns/record-dialog/core'
import {
  eventAvailabilityLabels,
  eventCalendarLabels,
  eventTypeLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'

const eventTypeIcons = {
  call: 'phone',
  meeting: 'meeting',
  video: 'video',
} as const

const eventTypes = ['meeting', 'video', 'call'] as const

const calendars = ['personal', 'sales', 'appointments'] as const

const availabilities = ['busy', 'free'] as const

export const calendarRecordDialogSchema = defineRecordDialog({
  key: 'calendar',
  headline: {
    title: {
      label: 'Título do evento',
      placeholder: 'Adicionar título',
      required: true,
    },
    description: {
      label: propertyLabels.notes,
      placeholder: 'Notas ou link da reunião',
    },
  },
  properties: [
    {
      icon: 'schedule',
      id: 'schedule',
      kind: 'schedule',
      label: propertyLabels.schedule,
    },
    {
      icon: 'type',
      id: 'eventType',
      kind: 'select',
      label: propertyLabels.type,
      options: eventTypes.map((value) => ({
        icon: eventTypeIcons[value],
        label: eventTypeLabels[value],
        value,
      })),
    },
    {
      icon: 'location',
      id: 'location',
      kind: 'text',
      label: propertyLabels.location,
    },
    {
      display: 'stack',
      icon: 'person',
      id: 'guestIds',
      kind: 'people',
      label: propertyLabels.guests,
    },
    {
      icon: 'category',
      id: 'calendar',
      kind: 'select',
      label: propertyLabels.calendar,
      options: calendars.map((value) => ({
        label: eventCalendarLabels[value],
        value,
      })),
    },
    {
      icon: 'status',
      id: 'availability',
      kind: 'select',
      label: propertyLabels.availability,
      options: availabilities.map((value) => ({
        label: eventAvailabilityLabels[value],
        value,
      })),
    },
  ],
  defaults: ['schedule', 'eventType', 'location', 'guestIds'],
  createMore: true,
  texts: {
    discardCancel: 'Continuar editando',
    discardConfirm: 'Descartar',
    discardDescription: 'O que você escreveu será perdido.',
    discardTitle: 'Descartar o evento?',
    cancel: 'Cancelar',
    createMore: 'Criar outro',
    moreProperties: 'Mais propriedades',
    saveFailed: 'Não foi possível salvar o evento.',
    submit: 'Salvar',
    submitting: 'Salvando',
    title: 'Novo evento',
    titleRequired: 'Dê um título ao evento.',
  },
})

export type CalendarRecordDialogSchema = typeof calendarRecordDialogSchema
