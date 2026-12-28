import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsAgent3Labels } from './types'

export const defaultSettingsAgent3Labels: SettingsAgent3Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the access',
  loading: 'Loading access',
  actions: (name) => `Actions for ${name}`,
  add: 'Add access',
  description: 'Who finds the agent and starts a conversation with it.',
  grantRole: (name) => `Role of ${name}`,
  grantsDescription: 'Who uses or edits the agent, whatever its visibility.',
  grantsEmptyDescription: 'Add the people and teams that use this agent.',
  grantsEmptyTitle: 'Not shared with anyone yet',
  grantsTitle: 'People and teams',
  owner: 'Owner',
  private: 'Private',
  privateDescription: 'Only the people and teams below find the agent',
  remove: 'Remove access',
  title: 'Access',
  visibility: 'Visibility',
  workspace: 'Workspace',
  workspaceDescription: 'Everyone in the workspace finds the agent',
}
