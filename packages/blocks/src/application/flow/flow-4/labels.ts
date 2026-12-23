import type { Flow4Labels } from './types'

export const defaultFlow4Labels: Flow4Labels = {
  emptyDescription:
    'Nodes appear here as soon as there are initiatives and metrics.',
  emptyTitle: 'No nodes on the map',
  errorDescription: 'Try again in a moment.',
  errorTitle: 'Could not load the impact map',
  kinds: {
    initiative: 'Initiative',
    metric: 'Metric',
    'north-star': 'North star',
  },
  loading: 'Loading impact map',
  map: 'Impact tree',
  owner: (name) => `Owner: ${name}`,
  progress: (title, value) => `Progress of ${title}: ${value}%`,
  retry: 'Try again',
  title: 'Growth impact map',
}
