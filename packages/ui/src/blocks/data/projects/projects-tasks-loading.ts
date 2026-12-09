import type { DataCollectionLoadingAnatomy } from '../shared/collection/data-collection'
import { dataCollectionLoadingAnatomy } from '../shared/collection/data-collection-loading'

export const projectsTasksLoadingAnatomy: DataCollectionLoadingAnatomy =
  dataCollectionLoadingAnatomy([
    ['title', 'title'],
    ['type', 'text'],
    ['priority', 'badge'],
    ['status', 'badge'],
    ['start', 'text'],
    ['due', 'text'],
    ['assignee', 'avatar'],
    ['tags', 'badge'],
  ])
