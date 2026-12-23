import { defaultCardLoadLabels } from '../shared/labels'
import type { Card6Labels } from './types'

export const defaultCard6Labels: Card6Labels = {
  ...defaultCardLoadLabels,
  errorTitle: 'Could not load the jobs',
  loading: 'Loading jobs',
  apply: 'Apply',
  applyTo: (title, company) => `Apply to ${title} at ${company}`,
  emptyDescription: 'Jobs recommended for you appear here.',
  emptyTitle: 'No recommended jobs',
  salary: (min, max) => `${min} to ${max}`,
  save: (title) => `Save job ${title}`,
  title: 'Recommended jobs',
  unsave: (title) => `Remove ${title} from saved jobs`,
  workModes: { hybrid: 'Hybrid', onsite: 'On-site', remote: 'Remote' },
}
