import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsWorkspace1Labels } from './types'

export const defaultSettingsWorkspace1Labels: SettingsWorkspace1Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the workspace',
  loading: 'Loading workspace',
  dangerTitle: 'Danger zone',
  deleteDescription: 'Deletes every record and removes access for every member',
  deleteTitle: 'Delete workspace',
  deleteWorkspace: 'Delete workspace',
  logoDescription: 'Shown in the sidebar and in invitation emails',
  logoTitle: 'Logo',
  nameLabel: 'Workspace name',
  timeZoneDescription: 'Used in deadlines, reports and scheduled emails',
  timeZoneLabel: 'Time zone',
  uploadLogo: 'Upload logo',
  urlDescription: 'Changing it breaks links shared before',
  urlLabel: 'Workspace URL',
  urlPrefix: 'app.example.com/',
  workspaceDescription: (name) => `Details that every member of ${name} sees.`,
  workspaceTitle: 'Workspace',
}
