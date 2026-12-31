import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordDialogTasks1Texts = {
  headline: {
    title: {
      label: 'Título da tarefa',
      placeholder: 'Sem título',
    },
    description: {
      label: 'Descrição da tarefa',
      placeholder: 'Adicionar descrição...',
    },
  },
  properties: {
    status: {
      label: vocabulary.property.status,
      options: {
        todo: {
          label: vocabulary.status.todo,
        },
        'in-progress': {
          label: vocabulary.status['in-progress'],
        },
        done: {
          label: vocabulary.status.done,
        },
        canceled: {
          label: vocabulary.status.canceled,
        },
      },
    },
    assigneeIds: {
      label: vocabulary.property.assignees,
      placeholder: 'Sem responsável',
    },
    priority: {
      label: vocabulary.property.priority,
      options: {
        urgent: {
          label: vocabulary.priority.urgent,
        },
        high: {
          label: vocabulary.priority.high,
        },
        medium: {
          label: vocabulary.priority.medium,
        },
        low: {
          label: vocabulary.priority.low,
        },
      },
    },
    dueAt: {
      label: vocabulary.property.dueDate,
    },
    kindId: {
      label: vocabulary.property.project,
    },
    tagIds: {
      label: vocabulary.property.tags,
    },
    visibility: {
      label: vocabulary.property.visibility,
      options: {
        workspace: {
          label: 'Criador e responsável',
        },
        restricted: {
          label: 'Restrita',
        },
      },
    },
  },
  texts: {
    titleAncestor: 'Tarefas',
    discardCancel: 'Continuar editando',
    discardConfirm: 'Descartar',
    discardDescription: 'O que você escreveu será perdido.',
    discardTitle: 'Descartar a tarefa?',
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    createMore: 'Criar mais',
    moreProperties: 'Mais propriedades',
    saveFailed: 'Não foi possível salvar a tarefa.',
    submit: 'Criar tarefa',
    submitting: 'Criando',
    title: 'Nova tarefa',
    titleRequired: 'Dê um título à tarefa.',
  },
} satisfies TextTree

export const recordDialogTasks1DisplayLabels = {
  people: {
    add: 'Adicionar responsável',
    count: (count: number) =>
      `${count} ${count === 1 ? 'responsável' : 'responsáveis'}`,
  },
} satisfies RecordPropertyDisplayLabels
