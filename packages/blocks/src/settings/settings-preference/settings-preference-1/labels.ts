import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsPreference1Labels } from './types'

export const defaultSettingsPreference1Labels: SettingsPreference1Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the preferences',
  loading: 'Loading preferences',
  displayNames: 'Display names',
  displayNamesDescription: "How people's names appear in the interface",
  fontSize: 'Font size',
  fontSizeDescription: 'Adjusts the text size across the app',
  generalTitle: 'General',
  interfaceTitle: 'Interface and theme',
  theme: 'Interface theme',
  themeDescription: 'Choose the color scheme of the interface',
  underlineLinks: 'Underline links',
  underlineLinksDescription: 'Always underline the titles in lists',
}
