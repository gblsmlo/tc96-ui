import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsCatalog5Labels } from './types'

export const defaultSettingsCatalog5Labels: SettingsCatalog5Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the statuses',
  loading: 'Loading statuses',
  actions: (name) => `Actions for ${name}`,
  delete: 'Delete',
  description:
    'Statuses define the flow that projects go through from start to finish',
  edit: 'Edit',
  newStatus: 'New status',
  projects: (count) => `${count} ${count === 1 ? 'project' : 'projects'}`,
  title: 'Project statuses',
}
