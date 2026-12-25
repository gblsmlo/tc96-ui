import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsPreference3Labels } from './types'

export const defaultSettingsPreference3Labels: SettingsPreference3Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the appearance',
  loading: 'Loading appearance',
  mode: 'Mode',
  modeDescription: 'Light, dark or your system setting',
  theme: 'Theme',
  themeDescription: 'Colors, radius and fonts of the interface',
  title: 'Appearance',
}
