import { defineViewSettings } from '@tc96/patterns'
import { viewSettingsMenuLabelsPtBr } from '../../vocabulary/pt-br/patterns/collection.ts'
import {
  priorityLabels,
  propertyLabels,
  statusLabels,
  viewSettingsLabels,
} from '../../vocabulary/pt-br/vocabulary.ts'

const organizeSection = {
  id: 'organize',
  items: [
    {
      icon: 'density',
      id: 'density',
      kind: 'single',
      label: 'Densidade',
      options: [
        { label: 'Confortável', value: 'comfortable' },
        { label: 'Compacta', value: 'compact' },
      ],
    },
    {
      icon: 'sort',
      id: 'sort',
      kind: 'single',
      label: viewSettingsLabels.sortBy,
      options: [
        { label: `${propertyLabels.dueDate}, mais próximo`, value: 'due-asc' },
        {
          label: `${propertyLabels.dueDate}, mais distante`,
          value: 'due-desc',
        },
        { label: 'Atualização, mais recente', value: 'updated-desc' },
      ],
    },
    {
      icon: 'group',
      id: 'groupBy',
      kind: 'single',
      label: viewSettingsLabels.groupBy,
      options: [
        { label: 'Sem agrupamento', value: 'none' },
        { label: propertyLabels.status, value: 'status' },
        { label: propertyLabels.priority, value: 'priority' },
        { label: propertyLabels.owner, value: 'assignee' },
      ],
    },
  ],
  label: 'Organizado por',
} as const

const filterSection = {
  id: 'filter',
  items: [
    {
      allLabel: 'Todos',
      countsAsFilter: true,
      icon: 'status',
      id: 'status',
      kind: 'single',
      label: propertyLabels.status,
      options: [
        {
          appearance: { kind: 'status', value: 'backlog' },
          label: statusLabels.backlog,
          value: 'backlog',
        },
        {
          appearance: { kind: 'status', value: 'todo' },
          label: statusLabels.todo,
          value: 'todo',
        },
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label: statusLabels['in-progress'],
          value: 'in-progress',
        },
        {
          appearance: { kind: 'status', value: 'in-review' },
          label: statusLabels['in-review'],
          value: 'in-review',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label: statusLabels.done,
          value: 'done',
        },
        {
          appearance: { kind: 'status', value: 'blocked' },
          label: statusLabels.blocked,
          value: 'blocked',
        },
      ],
    },
    {
      allLabel: 'Todas',
      countsAsFilter: true,
      icon: 'priority',
      id: 'priority',
      kind: 'single',
      label: propertyLabels.priority,
      options: [
        {
          appearance: { kind: 'priority', value: 'none' },
          label: priorityLabels.none,
          value: 'none',
        },
        {
          appearance: { kind: 'priority', value: 'urgent' },
          label: priorityLabels.urgent,
          value: 'urgent',
        },
        {
          appearance: { kind: 'priority', value: 'high' },
          label: priorityLabels.high,
          value: 'high',
        },
        {
          appearance: { kind: 'priority', value: 'medium' },
          label: priorityLabels.medium,
          value: 'medium',
        },
        {
          appearance: { kind: 'priority', value: 'low' },
          label: priorityLabels.low,
          value: 'low',
        },
      ],
    },
    {
      allLabel: 'Qualquer',
      countsAsFilter: true,
      icon: 'person',
      id: 'assignee',
      kind: 'single',
      label: propertyLabels.owner,
    },
    {
      allLabel: 'Qualquer',
      countsAsFilter: true,
      icon: 'schedule',
      id: 'start',
      kind: 'single',
      label: 'Início',
      options: [
        { label: 'Hoje', value: 'today' },
        { label: 'Esta semana', value: 'this-week' },
        { label: 'Próxima semana', value: 'next-week' },
        { label: 'Atrasado', value: 'overdue' },
      ],
    },
    {
      allLabel: 'Qualquer',
      countsAsFilter: true,
      icon: 'due',
      id: 'due',
      kind: 'single',
      label: propertyLabels.dueDate,
      options: [
        { label: 'Hoje', value: 'today' },
        { label: 'Esta semana', value: 'this-week' },
        { label: 'Próxima semana', value: 'next-week' },
        { label: 'Atrasado', value: 'overdue' },
      ],
    },
    {
      allLabel: 'Qualquer',
      countsAsFilter: true,
      icon: 'tags',
      id: 'tags',
      kind: 'multi',
      label: propertyLabels.tags,
    },
  ],
  label: viewSettingsLabels.filters,
} as const

const fieldsGroup = {
  fields: [
    { icon: 'text', id: 'title', label: 'Título', typeLabel: 'Texto' },
    {
      icon: 'status',
      id: 'status',
      label: propertyLabels.status,
      typeLabel: 'Seleção',
    },
    {
      icon: 'person',
      id: 'assignee',
      label: propertyLabels.owner,
      typeLabel: 'Pessoa',
    },
    {
      icon: 'date',
      id: 'due',
      label: propertyLabels.dueDate,
      typeLabel: 'Data',
    },
    {
      icon: 'priority',
      id: 'priority',
      label: propertyLabels.priority,
      typeLabel: 'Seleção',
    },
    {
      icon: 'number',
      id: 'estimate',
      label: 'Estimativa',
      typeLabel: 'Número',
    },
    {
      icon: 'date',
      id: 'created',
      label: propertyLabels.createdAt,
      typeLabel: 'Data',
    },
    {
      icon: 'text',
      id: 'description',
      label: 'Descrição',
      typeLabel: 'Texto',
    },
  ],
  id: 'columns',
  label: 'Exibir',
  showAllLabel: 'Mostrar todos os campos',
} as const

const layoutDefaults = {
  assignee: null,
  columns: ['title', 'status', 'assignee', 'due'],
  density: 'comfortable',
  due: null,
  groupBy: 'none',
  priority: null,
  sort: 'due-asc',
  start: null,
  status: null,
  tags: [],
} as const

const kanbanLayout = {
  defaults: { groupBy: 'status' },
  items: { groupBy: { options: ['priority', 'status'] } },
  layout: 'kanban',
} as const

export const tasksViewSettingsSchema = defineViewSettings({
  defaults: {
    layouts: {
      datagrid: layoutDefaults,
      kanban: layoutDefaults,
      list: layoutDefaults,
    },
    mode: 'list',
  },
  fields: fieldsGroup,
  layouts: [kanbanLayout],
  modes: [
    { icon: 'kanban', label: 'Kanban', value: 'kanban' },
    { icon: 'list', label: 'Lista', value: 'list' },
    { icon: 'table', label: 'Tabela', value: 'datagrid' },
  ],
  labels: viewSettingsMenuLabelsPtBr,
  sections: [organizeSection, filterSection],
  version: 1,
})

export const spreadsheetViewSettingsSchema = defineViewSettings({
  defaults: {
    layouts: {
      datagrid: layoutDefaults,
      datatable: layoutDefaults,
      kanban: layoutDefaults,
    },
    mode: 'datatable',
  },
  fields: fieldsGroup,
  layouts: [kanbanLayout],
  modes: [
    { icon: 'table', label: 'Tabela', value: 'datatable' },
    { icon: 'kanban', label: 'Kanban', value: 'kanban' },
    { icon: 'table', label: 'Planilha', value: 'datagrid' },
  ],
  labels: viewSettingsMenuLabelsPtBr,
  sections: [organizeSection, filterSection],
  version: 1,
})

export const agendaViewSettingsSchema = defineViewSettings({
  defaults: {
    layouts: {
      calendar: layoutDefaults,
      datagrid: layoutDefaults,
      kanban: layoutDefaults,
      list: layoutDefaults,
    },
    mode: 'list',
  },
  fields: fieldsGroup,
  layouts: [kanbanLayout],
  modes: [
    { icon: 'kanban', label: 'Kanban', value: 'kanban' },
    { icon: 'list', label: 'Lista', value: 'list' },
    { icon: 'table', label: 'Tabela', value: 'datagrid' },
    { icon: 'calendar', label: 'Agenda', value: 'calendar' },
  ],
  labels: viewSettingsMenuLabelsPtBr,
  sections: [organizeSection, filterSection],
  version: 1,
})

export const plainViewSettingsSchema = defineViewSettings({
  defaults: layoutDefaults,
  fields: fieldsGroup,
  labels: viewSettingsMenuLabelsPtBr,
  sections: [organizeSection, filterSection],
  version: 1,
})
