import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsPreference2Labels } from './types'

export const defaultSettingsPreference2Labels: SettingsPreference2Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the settings',
  loading: 'Loading settings',
  emailNotifications: 'Email notifications',
  emailNotificationsDescription: "Sends a summary of the day's activity",
  fontSize: 'Font size',
  fontSizeDescription: 'Adjusts the text size across the app',
  language: 'Language',
  languageDescription: 'The language of the menus and messages',
  title: 'Interface and theme',
}
