import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsCatalog10Labels } from './types'

export const defaultSettingsCatalog10Labels: SettingsCatalog10Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the cost centers',
  loading: 'Loading cost centers',
  actions: (name) => `Actions for ${name}`,
  archive: 'Archive',
  archived: 'Archived',
  description:
    'Where a cost is recorded: a practice area, an office, a project.',
  edit: 'Edit',
  emptyDescription: 'Create a cost center to see where the money is spent.',
  emptyTitle: 'No cost centers yet',
  entries: (count) => `${count} ${count === 1 ? 'entry' : 'entries'}`,
  newCostCenter: 'New cost center',
  restore: 'Restore',
  title: 'Cost centers',
}
