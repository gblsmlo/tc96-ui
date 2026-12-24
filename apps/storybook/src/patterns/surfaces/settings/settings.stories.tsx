import {
  SettingsCollapsed,
  SettingsFields,
  SettingsRow,
  SettingsSection,
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import {
  generalHeader,
  generalSettings,
  settingsIcons,
  settingsParameters,
} from './settings-fixtures.tsx'

const meta = preview.meta({
  args: {
    children: <SettingsFields icons={settingsIcons} schema={generalSettings} />,
    header: generalHeader,
  },
  component: SettingsSection,
  parameters: settingsParameters,
  subcomponents: {
    SettingsCollapsed,
    SettingsFields,
    SettingsRow,
    SettingsSectionDescription,
    SettingsSectionHeader,
    SettingsSectionTitle,
  },
  tags: ['autodocs'],
  title: 'Patterns/Surfaces/Settings',
})

export const Default = meta.story()
