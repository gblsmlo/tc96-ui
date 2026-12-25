import type { Changelog1Labels } from './types'

export const defaultChangelog1Labels: Changelog1Labels = {
  emptyDescription: 'Published versions appear here.',
  emptyTitle: 'No published versions',
  errorDescription: 'Try again in a moment.',
  errorTitle: 'Could not load the version history',
  loading: 'Loading version history',
  retry: 'Try again',
  title: 'Version history',
  types: { fix: 'Fix', improvement: 'Improvement', new: 'New' },
}
