import { defaultListLoadLabels } from '../shared/labels'
import type { List5Labels } from './types'

export const defaultList5Labels: List5Labels = {
  ...defaultListLoadLabels,
  errorTitle: 'Could not load the modules',
  loading: 'Loading modules',
  add: (name) => `Add ${name}`,
  browseMore: 'See more',
  title: 'Available modules',
}
