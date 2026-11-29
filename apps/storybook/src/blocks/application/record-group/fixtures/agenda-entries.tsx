import {
  CalendarBlankIcon,
  CheckSquareIcon,
  FlagIcon,
  PencilSimpleIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import type {
  RecordGroupActivity3Entry,
  RecordGroupActivity3Labels,
} from '@tc96/ui/blocks/application/record-group/activity/record-group-activity-3'
import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import type {
  RecordGroupAddItem,
  RecordGroupFilterField,
  RecordGroupFilterOption,
} from '@tc96/ui/patterns/records/group/core'
import { shellLabels } from './shell.tsx'

export const agendaLabels: Partial<RecordGroupActivity3Labels> = {
  ...shellLabels,
  add: 'Adicionar à agenda',
  empty: 'Nenhuma tarefa, prazo ou compromisso ainda',
  loading: 'Carregando agenda',
  rowActions: (title) => `Ações de ${title}`,
  title: 'Agenda',
}

export const agendaAddItems: readonly RecordGroupAddItem[] = [
  {
    icon: <CheckSquareIcon aria-hidden="true" />,
    id: 'task',
    label: 'Nova tarefa',
  },
  {
    icon: <FlagIcon aria-hidden="true" />,
    id: 'deadline',
    label: 'Novo prazo',
  },
  {
    icon: <CalendarBlankIcon aria-hidden="true" />,
    id: 'appointment',
    label: 'Novo compromisso',
  },
]

const entryActions = [
  {
    icon: <PencilSimpleIcon aria-hidden="true" />,
    id: 'edit',
    label: 'Editar',
  },
  {
    destructive: true,
    icon: <TrashIcon aria-hidden="true" />,
    id: 'delete',
    label: 'Excluir',
  },
]

export const agendaEntries: readonly RecordGroupActivity3Entry[] = [
  {
    actions: entryActions,
    at: '2026-12-02T09:00',
    atLabel: '02 dez',
    atTitle: '02/12/2026 09:00',
    id: 'review',
    kind: 'task',
    title: 'Revisar minuta do contrato',
  },
  {
    actions: entryActions,
    at: '2026-11-25T17:00',
    atLabel: '25 nov',
    atTitle: '25/11/2026 17:00',
    done: true,
    id: 'documents',
    kind: 'task',
    title: 'Enviar documentos ao cliente',
  },
  {
    actions: entryActions,
    at: '2026-11-27T23:59',
    atLabel: '27 nov',
    atTitle: '27/11/2026 23:59',
    id: 'response',
    kind: 'deadline',
    overdue: true,
    title: 'Prazo para contestação',
  },
  {
    actions: entryActions,
    at: '2026-12-05T15:00',
    atLabel: '05 dez',
    atTitle: '05/12/2026 15:00',
    id: 'meeting',
    kind: 'appointment',
    title: 'Reunião com o cliente',
  },
]

export const agendaKindOf = (entry: RecordGroupActivity3Entry) => entry.kind

export const agendaFilters: readonly RecordGroupFilterField[] = [
  {
    allLabel: 'Todos os tipos',
    id: 'kind',
    label: propertyLabels.type,
    options: [
      { label: 'Tarefa', value: 'task' },
      { label: propertyLabels.dueDate, value: 'deadline' },
      { label: 'Compromisso', value: 'appointment' },
    ],
  },
]

export const agendaSortOptions: readonly RecordGroupFilterOption[] = [
  { label: 'Mais próximas', value: 'nearest' },
  { label: 'Mais distantes', value: 'farthest' },
]

export const compareAgenda = (
  a: RecordGroupActivity3Entry,
  b: RecordGroupActivity3Entry,
  sort: string,
) => (sort === 'farthest' ? b.at.localeCompare(a.at) : a.at.localeCompare(b.at))
