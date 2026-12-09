import type { DataCollectionLoadingAnatomy } from '../shared/collection/data-collection'
import { dataCollectionLoadingAnatomy } from '../shared/collection/data-collection-loading'

export const tasksLoadingAnatomy: DataCollectionLoadingAnatomy =
  dataCollectionLoadingAnatomy([
    ['title', 'title'],
    ['tags', 'badge'],
    ['due', 'text'],
    ['kind', 'text'],
    ['assignees', 'avatar'],
    ['priority', 'badge'],
    ['updated', 'text'],
  ])
