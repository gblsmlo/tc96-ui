import { defaultCardLoadLabels } from '../shared/labels'
import type { Card3Labels } from './types'

export const defaultCard3Labels: Card3Labels = {
  ...defaultCardLoadLabels,
  errorTitle: 'Could not load the profile',
  loading: 'Loading profile',
  title: 'Profile',
  follow: 'Follow',
  message: 'Message',
  stats: 'Numbers',
}
