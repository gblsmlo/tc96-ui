import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsAgent9Labels } from './types'

export const defaultSettingsAgent9Labels: SettingsAgent9Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the apps',
  loading: 'Loading apps',
  description: 'Apps of the workspace this agent may use, and what it may do.',
  emptyDescription: 'Apps connected to the workspace appear here.',
  emptyTitle: 'No connected apps',
  permission: (name) => `Permission in ${name}`,
  title: 'Apps',
}
