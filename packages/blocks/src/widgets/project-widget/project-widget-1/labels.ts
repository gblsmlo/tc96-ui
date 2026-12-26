import type { ProjectWidget1Labels } from './types'

export const defaultProjectWidget1Labels: Omit<
  ProjectWidget1Labels,
  'errorDescription' | 'retry'
> = {
  decision: 'Decision needed',
  empty: 'No update yet',
  errorTitle: 'Could not load the update',
  health: {
    'at-risk': 'At risk',
    'off-track': 'Off track',
    'on-track': 'On track',
  },
  loading: 'Loading the update',
  signal: 'The tasks point to {health}: {reason}',
  stale: 'Out of date',
}
