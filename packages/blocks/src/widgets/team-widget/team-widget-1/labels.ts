import { defaultWidgetLoadLabels } from '../../shared/labels'
import type { TeamWidget1Labels } from './types'

export const defaultTeamWidget1Labels: TeamWidget1Labels = {
  ...defaultWidgetLoadLabels,
  errorTitle: 'Could not load the profile',
  loading: 'Loading profile',
  title: 'Profile',
  follow: 'Follow',
  message: 'Message',
  stats: 'Numbers',
}
