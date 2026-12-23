import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsCatalog3Labels } from './types'

export const defaultSettingsCatalog3Labels: SettingsCatalog3Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the rules',
  loading: 'Loading rules',
  actions: (field, operator, value) =>
    `Actions for ${field} ${operator} ${value}`,
  addRule: 'Add rule',
  condition: 'Condition',
  delete: 'Delete',
  description:
    'Use automation rules to add or remove SLAs automatically based on filters.',
  edit: 'Edit',
  emptyDescription: 'Add a rule to apply or remove SLAs automatically.',
  emptyTitle: 'No rules yet',
  thenLabel: 'Then',
  title: 'Automation rules',
  whenLabel: 'When',
}
