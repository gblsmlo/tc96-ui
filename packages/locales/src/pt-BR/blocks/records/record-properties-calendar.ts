import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordPropertiesCalendar1Texts = {
  properties: {
    kind: {
      label: vocabulary.property.type,
      options: {
        appointment: {
          label: 'Compromisso',
        },
        task: {
          label: 'Tarefa',
        },
        due: {
          label: vocabulary.property.dueDate,
        },
        deadline: {
          label: vocabulary.property.dueDate,
        },
      },
    },
    modality: {
      label: 'Modalidade',
      options: {
        'in-person': {
          label: 'Presencial',
        },
        video: {
          label: 'Videochamada',
        },
        phone: {
          label: vocabulary.property.phone,
        },
      },
    },
    date: {
      label: vocabulary.property.schedule,
    },
    owner: {
      label: vocabulary.property.owner,
    },
    attendees: {
      label: 'Participantes',
    },
    location: {
      label: vocabulary.property.location,
    },
  },
} satisfies TextTree
