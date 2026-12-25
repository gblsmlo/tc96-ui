import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsModule1Labels } from './types'

export const defaultSettingsModule1Labels: SettingsModule1Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the modules',
  loading: 'Loading modules',
  add: (name) => `Add ${name}`,
  browseMore: 'See more',
  emptyDescription: 'The modules you can add appear here.',
  emptyTitle: 'No modules available',
  title: 'Available modules',
}
