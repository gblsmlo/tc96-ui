import type { DataCollectionLoadingAnatomy } from '../shared/collection/data-collection'
import { dataCollectionLoadingAnatomy } from '../shared/collection/data-collection-loading'

export const agendaLoadingAnatomy: DataCollectionLoadingAnatomy =
  dataCollectionLoadingAnatomy([
    ['title', 'title'],
    ['kind', 'badge'],
    ['when', 'text'],
    ['modality', 'badge'],
    ['location', 'text'],
    ['owner', 'avatar'],
  ])
