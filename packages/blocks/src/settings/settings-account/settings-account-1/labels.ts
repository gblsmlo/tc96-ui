import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsAccount1Labels } from './types'

export const defaultSettingsAccount1Labels: SettingsAccount1Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the profile',
  loading: 'Loading profile',
  avatarDescription: 'PNG or JPG, at least 256 × 256 px',
  avatarTitle: 'Avatar',
  profileDescription: 'How you appear to your team in every workspace.',
  profileTitle: 'Profile',
  uploadAvatar: 'Upload avatar',
}
