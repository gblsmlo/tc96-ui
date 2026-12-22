import type { RecordDialogTasks1Props } from '@tc96/blocks/application/record-dialog/tasks/record-dialog-tasks-1'

export const recordDialogTaskOptions = {
  assigneeIds: [
    { fallback: 'MP', label: 'Marina Peres', value: 'marina' },
    { fallback: 'JR', label: 'Jonas Ribeiro', value: 'jonas' },
    { fallback: 'EN', label: 'Emílio Novaes', value: 'emilio' },
  ],
  kindId: [
    { label: 'API de registro', value: 'api-de-registro' },
    { label: 'Faturamento', value: 'faturamento' },
  ],
  tagIds: [
    { label: 'Cliente', tone: 'teal', value: 'cliente' },
    { label: 'Interno', tone: 'neutral', value: 'interno' },
  ],
} satisfies RecordDialogTasks1Props['options']
