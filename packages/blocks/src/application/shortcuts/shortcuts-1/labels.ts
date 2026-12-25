import { defaultSectionLoadLabels } from '../../shared/labels'
import type { Shortcuts1Labels } from './types'

export const defaultShortcuts1Labels: Shortcuts1Labels = {
  ...defaultSectionLoadLabels,
  errorTitle: 'Could not load the shortcuts',
  loading: 'Loading shortcuts',
  emptyDescription: 'The shortcuts available to you appear here.',
  emptyTitle: 'No shortcuts available',
  title: 'Quick shortcuts',
}
