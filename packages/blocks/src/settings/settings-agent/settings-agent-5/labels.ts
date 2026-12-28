import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsAgent5Labels } from './types'

export const defaultSettingsAgent5Labels: SettingsAgent5Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the arguments',
  loading: 'Loading arguments',
  actions: (argument) => `Actions for ${argument}`,
  add: 'Add argument',
  commandLine: 'Resulting command',
  copyCommandLine: 'Copy command',
  description:
    'Passed to the runtime, in this order, when it starts the agent.',
  edit: 'Edit',
  emptyDescription: 'The runtime starts the agent with its own defaults.',
  emptyTitle: 'No custom arguments',
  moveDown: 'Move down',
  moveUp: 'Move up',
  remove: 'Remove',
  title: 'Custom arguments',
}
