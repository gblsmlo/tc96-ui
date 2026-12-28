import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsAgent7Labels } from './types'

export const defaultSettingsAgent7Labels: SettingsAgent7Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the skills',
  loading: 'Loading skills',
  actions: (name) => `Actions for ${name}`,
  add: 'Add skill',
  description: 'Instructions the agent loads when a task needs them.',
  emptyDescription: 'Add a skill to teach the agent a task.',
  emptyTitle: 'No skills yet',
  remove: 'Remove',
  sources: {
    marketplace: 'Marketplace',
    repository: 'Repository',
    workspace: 'Workspace',
  },
  title: 'Skills',
  update: (version) => `Update to v${version}`,
  updateAvailable: (version) => `v${version} available`,
  version: (version) => `v${version}`,
}
