import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsAgent4Labels } from './types'

export const defaultSettingsAgent4Labels: SettingsAgent4Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the variables',
  loading: 'Loading variables',
  actions: (key) => `Actions for ${key}`,
  add: 'Add variable',
  columnActions: 'Actions',
  columnKey: 'Key',
  columnValue: 'Value',
  copy: (key) => `Copy value of ${key}`,
  description: 'Variables the runtime sets when it starts the agent.',
  edit: 'Edit',
  emptyDescription: 'Add a variable to configure the agent at run time.',
  emptyTitle: 'No variables yet',
  hiddenValue: 'Hidden value',
  hide: (key) => `Hide value of ${key}`,
  remove: 'Remove',
  reveal: (key) => `Reveal value of ${key}`,
  title: 'Environment',
}
