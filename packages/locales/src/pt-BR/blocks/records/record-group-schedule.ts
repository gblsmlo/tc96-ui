import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordGroupSchedule1Texts = {
  fields: {
    start: {
      label: vocabulary.property.start,
    },
    due: {
      label: vocabulary.property.due,
      placeholder: 'Sem vencimento',
    },
    repeat: {
      label: 'Repetição',
      placeholder: 'Sem repetição',
      options: {
        none: {
          label: 'Não repete',
        },
        daily: {
          label: 'Todo dia',
        },
        weekly: {
          label: 'Toda semana',
        },
        monthly: {
          label: 'Todo mês',
        },
      },
    },
    reminders: {
      countLabel: {
        one: '{count} lembrete',
        other: '{count} lembretes',
      },
      label: 'Lembretes',
      placeholder: 'Sem lembretes',
      options: {
        '10': {
          label: '10 minutos antes',
        },
        '30': {
          label: '30 minutos antes',
        },
        '60': {
          label: '1 hora antes',
        },
        '1440': {
          label: '1 dia antes',
        },
      },
    },
  },
  labels: {
    loading: 'Carregando agenda',
  },
  title: vocabulary.property.calendar,
} satisfies TextTree
