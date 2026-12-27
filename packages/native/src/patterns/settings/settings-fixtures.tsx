import { useState } from 'react'
import { Button } from '../../components/button'
import { Switch } from '../../components/switch'
import { Text } from '../../components/text'
import { SelectProperty } from '../select-property'
import {
  SettingsRow,
  SettingsSection,
  SettingsSectionDescription,
  SettingsSectionHeader,
  type SettingsSectionProps,
  SettingsSectionTitle,
  type SettingsSectionTitleProps,
} from './settings'

const ThemeControl = () => {
  const [theme, setTheme] = useState<string | null>('light')
  return (
    <SelectProperty
      ariaLabel="Theme"
      onValueChange={setTheme}
      options={[
        { label: 'Light', value: 'light' },
        { label: 'Dark', value: 'dark' },
      ]}
      value={theme}
    />
  )
}

export interface AppSettingsProps extends SettingsSectionProps {
  action?: boolean
  level?: SettingsSectionTitleProps['level']
  withHeader?: boolean
}

export const AppSettings = ({
  action = false,
  level,
  withHeader = true,
  ...props
}: AppSettingsProps) => (
  <SettingsSection
    header={
      withHeader ? (
        <SettingsSectionHeader
          actions={
            action ? (
              <Button size="sm" variant="outline">
                Reset
              </Button>
            ) : undefined
          }
        >
          <SettingsSectionTitle level={level}>Appearance</SettingsSectionTitle>
          <SettingsSectionDescription>
            How the app looks on this phone.
          </SettingsSectionDescription>
        </SettingsSectionHeader>
      ) : undefined
    }
    {...props}
  >
    <SettingsRow
      description="The colors of the whole app."
      title="Theme"
      trailing={<ThemeControl />}
    />
    <SettingsRow
      title="Reminders"
      trailing={<Switch aria-label="Reminders" />}
    />
    <SettingsRow
      title="Language"
      trailing={
        <Text foreground="muted" size="sm">
          English
        </Text>
      }
    />
    <SettingsRow title="Version" trailing={<Text size="sm">1.4.0</Text>} />
  </SettingsSection>
)
