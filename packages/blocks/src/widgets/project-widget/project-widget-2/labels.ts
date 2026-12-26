import { statusLabels } from '@tc96/primitives/lib/vocabulary'
import type { ProjectWidget2Labels } from './types'

export const defaultProjectWidget2Labels: Omit<
  ProjectWidget2Labels,
  'errorDescription' | 'retry'
> = {
  days: { one: '{count} day', other: '{count} days' },
  empty: 'No milestones yet',
  errorTitle: 'Could not load the milestones',
  loading: 'Loading the milestones',
  state: {
    'at-risk': 'At risk',
    blocked: statusLabels.blocked,
    done: statusLabels.done,
    'on-track': 'On track',
  },
  waiting: 'Waiting for {owner}',
}
