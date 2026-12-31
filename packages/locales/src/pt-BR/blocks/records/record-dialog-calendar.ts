import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import type { RecordDialogCalendarLabels } from '@tc96/blocks/records/shared/record-dialog/calendar-labels'
import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordDialogCalendar1Texts = {
  headline: {
    title: {
      label: 'Título do evento',
      placeholder: 'Adicionar título',
    },
    description: {
      label: vocabulary.property.notes,
      placeholder: 'Notas ou link da reunião',
    },
  },
  properties: {
    schedule: {
      label: vocabulary.property.schedule,
    },
    eventType: {
      label: vocabulary.property.type,
      options: {
        meeting: {
          label: 'Reunião',
        },
        video: {
          label: 'Videochamada',
        },
        call: {
          label: 'Ligação',
        },
      },
    },
    location: {
      label: vocabulary.property.location,
    },
    guestIds: {
      label: vocabulary.property.guests,
    },
    calendar: {
      label: vocabulary.property.calendar,
      options: {
        personal: {
          label: 'Pessoal',
        },
        sales: {
          label: 'Comercial',
        },
        appointments: {
          label: 'Atendimentos',
        },
      },
    },
    availability: {
      label: vocabulary.property.availability,
      options: {
        busy: {
          label: 'Ocupado',
        },
        free: {
          label: 'Livre',
        },
      },
    },
  },
  texts: {
    titleAncestor: 'Agenda',
    discardCancel: 'Continuar editando',
    discardConfirm: 'Descartar',
    discardDescription: 'O que você escreveu será perdido.',
    discardTitle: 'Descartar o evento?',
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    createMore: 'Criar outro',
    moreProperties: 'Mais propriedades',
    saveFailed: 'Não foi possível salvar o evento.',
    submit: 'Salvar',
    submitting: 'Salvando',
    title: 'Novo evento',
    titleRequired: 'Dê um título ao evento.',
  },
} satisfies TextTree

export const recordDialogCalendar1Labels: RecordDialogCalendarLabels = {
  endBeforeStart: 'O horário de término deve ser depois do início.',
  missingTime: 'Escolha um horário de início e de término.',
}

export const recordDialogCalendar1DisplayLabels = {
  people: {
    add: 'Adicionar convidado',
    count: (count: number) =>
      `${count} ${count === 1 ? 'convidado' : 'convidados'}`,
  },
} satisfies RecordPropertyDisplayLabels
