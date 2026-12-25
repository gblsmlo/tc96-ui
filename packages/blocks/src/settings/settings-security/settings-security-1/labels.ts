import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsSecurity1Labels } from './types'

export const defaultSettingsSecurity1Labels: SettingsSecurity1Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the privacy settings',
  loading: 'Loading privacy settings',
  beta: 'Beta',
  description: 'Decide what is collected and shared about your account.',
  pro: 'Pro',
  title: 'Privacy',
}
