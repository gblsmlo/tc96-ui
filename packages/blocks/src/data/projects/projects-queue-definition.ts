import {
  priorityLabels,
  propertyLabels,
  statusLabels,
} from '@tc96/core/vocabulary'
import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import { projectsPriorities, projectsQueueSorts } from './options'
import type { ProjectsQueueTask, ProjectsQueueView } from './types'

export const projectsQueueDefinition = defineCollection({
  key: 'projects-queue',
  record: {
    type: collectionType<ProjectsQueueTask>(),
    key: 'id',
    label: 'title',
    subRecords: { field: 'subtasks', hideable: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'task', sort: 'task', size: 420, loading: 'title' },
    {
      id: 'status',
      sort: 'status',
      size: 150,
      hideable: true,
      loading: 'badge',
    },
    {
      id: 'assignee',
      sort: 'assignee',
      size: 180,
      hideable: true,
      loading: 'avatar',
    },
    {
      id: 'priority',
      sort: 'priority',
      size: 130,
      hideable: true,
      loading: 'badge',
    },
    {
      id: 'project',
      sort: 'project',
      size: 170,
      hideable: true,
      loading: 'badge',
    },
  ],
  sorts: projectsQueueSorts,
  filters: {
    priority: { options: projectsPriorities, icon: 'priority' },
    project: { options: 'projects', icon: 'project' },
  },
  events: {
    search: collectionType<string>(),
    view: collectionType<ProjectsQueueView>(),
  },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: { pageSize: 20, showSubRecords: true },
  labels: {
    columns: {
      task: 'Task',
      status: propertyLabels.status,
      assignee: propertyLabels.owner,
      priority: propertyLabels.priority,
      project: 'Project',
    },
    sorts: {
      task: 'Task',
      status: propertyLabels.status,
      assignee: propertyLabels.owner,
      priority: propertyLabels.priority,
      project: 'Project',
    },
    filters: { priority: propertyLabels.priority, project: 'Project' },
    options: {
      priority: {
        urgent: priorityLabels.urgent,
        high: priorityLabels.high,
        medium: priorityLabels.medium,
        low: priorityLabels.low,
      },
    },
    anyValue: { priority: 'All', project: 'All' },
  },
  texts: {
    collapseRecord: 'Collapse subtasks of {label}',
    create: 'New task',
    display: 'Settings',
    empty: 'No tasks to show.',
    emptyFiltered: 'No tasks to show.',
    errorTitle: 'Could not load the tasks',
    expandRecord: 'Expand subtasks of {label}',
    loading: 'Loading tasks',
    organizeBy: 'Display',
    pagination: 'Table pagination',
    search: 'Search tasks',
    showAllColumns: 'Show all columns',
    showSubRecords: 'Show subtasks',
    statuses: {
      backlog: statusLabels.backlog,
      todo: statusLabels.todo,
      'in-progress': statusLabels['in-progress'],
      'in-review': statusLabels['in-review'],
      done: statusLabels.done,
    },
    title: 'Task delivery',
    toolbar: 'Task controls',
    views: { all: 'All', active: 'Active', backlog: statusLabels.backlog },
    viewsLabel: 'Task views',
  },
})
