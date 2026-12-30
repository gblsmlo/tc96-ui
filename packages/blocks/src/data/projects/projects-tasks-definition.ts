import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import {
  projectsTasksArchivedChoices,
  projectsTasksSorts,
  projectsTasksStatuses,
} from './options'
import type { ProjectsTasksRow } from './types'

const statusLabels = {
  todo: 'To do',
  'in-progress': 'In progress',
  done: 'Done',
  canceled: 'Canceled',
} as const

const priorityLabels = {
  urgent: 'Urgent',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
  none: 'No priority',
} as const

export const projectsTasksDefinition = defineCollection({
  key: 'projects-tasks',
  record: {
    type: collectionType<ProjectsTasksRow>(),
    key: 'id',
    label: 'title',
    subRecords: { field: 'subtasks' },
  },
  layouts: {
    datatable: true,
    kanban: {
      groupBy: 'status',
      fields: [
        { id: 'due', interactive: true },
        { id: 'priority', interactive: true },
        { id: 'tags', interactive: true },
      ],
    },
  },
  views: { all: true, saved: true },
  columns: [
    { id: 'title', size: 360, loading: 'title' },
    { id: 'type', size: 170, loading: 'text' },
    { id: 'priority', sort: 'priority', size: 150, loading: 'badge' },
    { id: 'status', size: 170, loading: 'badge' },
    { id: 'start', size: 140, loading: 'text' },
    { id: 'due', sort: 'due', size: 150, loading: 'text' },
    { id: 'assignee', size: 190, loading: 'avatar' },
    { id: 'tags', size: 220, loading: 'badge' },
  ],
  sorts: projectsTasksSorts,
  filters: {
    status: { options: projectsTasksStatuses, icon: 'status' },
    assignee: { options: 'people', icon: 'user' },
    archived: { options: projectsTasksArchivedChoices, icon: 'archive' },
    tags: { options: 'tags', multiple: true, icon: 'tag' },
  },
  groupings: {
    status: { field: 'status', options: projectsTasksStatuses, movable: true },
    priority: { field: 'priorityGroup', options: 'priorityChoices' },
    assignee: { field: 'assigneeGroup', options: 'assigneeChoices' },
  },
  actions: {
    complete: { on: 'selection', icon: 'complete' },
    priority: { on: 'selection', choices: 'priorityChoices' },
    type: { on: 'selection', choices: 'types' },
    assignee: { on: 'selection', choices: 'assigneeChoices' },
    archive: { on: 'selection', icon: 'archive' },
  },
  edits: [
    'type',
    'priority',
    'status',
    'startAt',
    'dueAt',
    'assigneeId',
    'tagIds',
  ],
  events: { search: collectionType<string>() },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: { pageSize: 20, sort: { id: 'newest', direction: 'desc' } },
  labels: {
    columns: {
      title: 'Task',
      type: 'Type',
      priority: 'Priority',
      status: 'Status',
      start: 'Start',
      due: 'Due date',
      assignee: 'Owner',
      tags: 'Tags',
    },
    sorts: {
      newest: 'Newest',
      due: 'Due date',
      priority: 'Priority',
    },
    filters: {
      status: 'Status',
      assignee: 'Owner',
      archived: 'Archived',
      tags: 'Tags',
    },
    options: {
      status: statusLabels,
      archived: {
        include: 'Include archived',
        only: 'Archived only',
      },
    },
    anyValue: {
      status: 'All statuses',
      assignee: 'All assignees',
      archived: 'Hide archived',
    },
    groupings: {
      status: 'Status',
      priority: 'Priority',
      assignee: 'Owner',
    },
    actions: {
      complete: 'Completed',
      priority: 'Priority',
      type: 'Type',
      assignee: 'Owner',
      archive: 'Archive',
    },
    views: { all: 'All tasks' },
  },
  texts: {
    archived: 'Archived',
    clearDate: 'Clear date',
    collapseRecord: 'Collapse subtasks of {label}',
    create: 'New task',
    empty: 'No tasks yet.',
    emptyColumn: 'No tasks in this column.',
    emptyFiltered: 'No tasks match these filters.',
    errorTitle: 'Could not load the tasks',
    expandRecord: 'Expand subtasks of {label}',
    loading: 'Loading tasks',
    noDue: 'No due date',
    noGrouping: 'None',
    noStart: 'No start',
    noTags: 'No tags',
    priorities: priorityLabels,
    openRecord: 'Open task details: {label}',
    pagination: 'Tasks pagination',
    savedViews: {
      create: 'Save view',
      savedViews: 'My views',
      search: 'Search views',
      searchPlaceholder: 'Search views...',
      update: 'Update “{label}”',
    },
    search: 'Search tasks',
    selectAll: 'Select all tasks',
    selectedCount: {
      one: '{count} selected',
      other: '{count} selected',
    },
    selectionActions: 'Actions for the selected tasks',
    tagPicker: {
      add: 'Add tag',
      count: { one: '{count} tag', other: '{count} tags' },
      empty: 'No tags found.',
      loading: 'Loading tags…',
      remove: 'Remove tag',
    },
    title: 'Tasks',
    toolbar: 'Task controls',
    unassigned: 'Unassigned',
  },
})
