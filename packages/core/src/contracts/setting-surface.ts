export const settingsPartNames = [
  'SettingsSection',
  'SettingsSectionHeader',
  'SettingsSectionTitle',
  'SettingsSectionDescription',
  'SettingsRow',
] as const
export type SettingsPartName = (typeof settingsPartNames)[number]

export interface SettingsSectionTitleContractProps {
  level?: 2 | 3
}
