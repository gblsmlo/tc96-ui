import type {
  TasksRecordDialogOption,
  TasksRecordDialogPerson,
} from '@tc96/ui/blocks/application/record-dialog/tasks'

export const tasksRecordDialogPeople: readonly TasksRecordDialogPerson[] = [
  { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
  { fallback: 'BL', label: 'Bruno Lima', value: 'bruno' },
  { fallback: 'CM', label: 'Carla Mendes', value: 'carla' },
]

export const tasksRecordDialogTags: readonly TasksRecordDialogOption[] = [
  { label: 'Urgente do cliente', tone: 'danger', value: 'client' },
  { label: 'Financeiro', tone: 'info', value: 'finance' },
  { label: 'Prazo judicial', tone: 'warning', value: 'deadline' },
]

export const tasksRecordDialogTypes: readonly TasksRecordDialogOption[] = [
  { label: 'Análise', value: 'analysis' },
  { label: 'Ligação', value: 'call' },
  { label: 'Reunião', value: 'meeting' },
  { label: 'Outro', value: 'other' },
]
