import { defaultSectionLoadLabels } from '../../shared/labels'
import type { Jobs1Labels } from './types'

export const defaultJobs1Labels: Jobs1Labels = {
  ...defaultSectionLoadLabels,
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
