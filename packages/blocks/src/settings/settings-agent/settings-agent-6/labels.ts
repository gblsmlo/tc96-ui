import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsAgent6Labels } from './types'

export const defaultSettingsAgent6Labels: SettingsAgent6Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the capabilities',
  loading: 'Loading capabilities',
  approval: (title) => `Approval of ${title}`,
  description: 'What the agent can do, and when it asks for approval first.',
  emptyDescription: 'The runtime of this agent offers no capabilities.',
  emptyTitle: 'No capabilities',
  title: 'Capabilities',
}
