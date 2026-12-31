import { tasks2Texts } from '@tc96/locales/pt-BR/blocks/data/tasks'
import { collectionType, defineCollection } from '@tc96/patterns'
import { taskPriorities, type TaskRecord, taskStatuses } from './tasks.ts'

export const tasks2Collection = defineCollection({
  key: 'tasks-2',
  record: {
    type: collectionType<TaskRecord>(),
    key: 'id',
    label: 'title',
    favorite: { field: 'favorite' },
    pin: { field: 'pinned' },
    subRecords: {
      field: 'subtasks',
      hideable: true,
      completed: 'completed',
      create: {
        fields: [{ id: 'status' }, { id: 'priority' }, { id: 'assignees' }],
      },
    },
  },
  layouts: {
    list: {
      fields: [
        { id: 'status', width: 'w-36' },
        { id: 'priority', width: 'w-36' },
        { id: 'due', width: 'w-32' },
        { id: 'assignees', width: 'w-40' },
        { id: 'kind', width: 'w-32' },
        { id: 'tags', width: 'w-24' },
        { id: 'updated', width: 'w-28' },
      ],
    },
    kanban: {
      groupBy: 'status',
      fields: [
        { id: 'due', interactive: true },
        { id: 'priority', interactive: true },
        { id: 'assignees', interactive: true },
        { id: 'tags', interactive: true },
      ],
    },
  },
  views: { all: true, saved: true },
  columns: [
    { id: 'title', sort: 'title', size: 360, loading: 'title' },
    {
      id: 'status',
      size: 160,
      loading: 'badge',
      hideable: true,
      icon: 'status',
    },
    {
      id: 'priority',
      sort: 'priority',
      size: 150,
      loading: 'badge',
      hideable: true,
      icon: 'priority',
    },
    { id: 'due', sort: 'due', size: 150, hideable: true, icon: 'calendar' },
    {
      id: 'assignees',
      size: 200,
      loading: 'avatar',
      hideable: true,
      icon: 'user',
    },
    { id: 'kind', sort: 'kind', size: 190, hideable: true, icon: 'project' },
    { id: 'tags', size: 200, loading: 'badge', hideable: true, icon: 'tag' },
    {
      id: 'updated',
      sort: 'updated',
      size: 170,
      hideable: true,
      icon: 'recent',
    },
  ],
  sorts: ['due', 'updated', 'priority', 'title', 'kind'],
  filters: {
    status: { options: taskStatuses, icon: 'status' },
    priority: { options: [...taskPriorities, 'none'], icon: 'priority' },
    assignee: { options: 'people', icon: 'user' },
    kind: { options: 'kinds', icon: 'project' },
  },
  groupings: {
    priority: { field: 'priority', options: taskPriorities, movable: true },
    status: { field: 'status', options: taskStatuses, movable: true },
    kind: { field: 'kindId', options: 'kinds' },
  },
  actions: {
    complete: { on: 'selection', icon: 'complete' },
    status: { on: 'selection', choices: taskStatuses, menu: 'more' },
    priority: {
      on: 'selection',
      choices: [...taskPriorities, 'none'],
      menu: 'more',
    },
    kind: { on: 'selection', choices: 'kindChoices', menu: 'more' },
    assignees: { on: 'selection', choices: 'assigneeChoices', menu: 'more' },
    delete: { on: 'selection', icon: 'delete', tone: 'destructive' },
  },
  edits: ['status', 'priority', 'assigneeIds', 'dueAt', 'kindId', 'tagIds'],
  create: { options: ['task'] },
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: {
    pageSize: 20,
    sort: { id: 'due', direction: 'asc' },
    visibleColumns: ['title', 'status', 'priority', 'due', 'assignees'],
  },
  labels: tasks2Texts.labels,
  texts: tasks2Texts.texts,
})
