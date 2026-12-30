import { AtIcon, BellIcon, GlobeIcon } from '@phosphor-icons/react'
import {
  SettingsCollapsed,
  SettingsFields,
  SettingsRow,
  SettingsSection,
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns'
import { Input } from '@tc96/primitives/input'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { Switch } from '@tc96/primitives/switch'
import preview from '../../../.storybook/preview'
import {
  languages,
  SettingSurfaceCanvas,
  settingsParameters,
} from './setting-surface-fixtures.tsx'

const meta = preview.meta({
  args: {
    children: (
      <>
        <SettingsRow
          description="Shown in the sidebar and in invitations"
          leading={<AtIcon aria-hidden="true" />}
          title="Workspace name"
          trailing={
            <Input
              aria-label="Workspace name"
              className="w-56"
              defaultValue="Acme Legal"
            />
          }
        />
        <SettingsRow
          description="The language of menus and messages"
          leading={<GlobeIcon aria-hidden="true" />}
          title="Language"
          trailing={
            <Select defaultValue="en" items={languages}>
              <SelectTrigger aria-label="Language" className="w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectPopup listProps={{ 'aria-label': 'Language' }}>
                {languages.map(({ label, value }) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectPopup>
            </Select>
          }
        />
        <SettingsRow
          description="Sends a summary of the day's activity"
          leading={<BellIcon aria-hidden="true" />}
          title="Email notifications"
          trailing={<Switch aria-label="Email notifications" defaultChecked />}
        />
      </>
    ),
    header: (
      <SettingsSectionHeader>
        <SettingsSectionTitle>General</SettingsSectionTitle>
        <SettingsSectionDescription>
          Applies to everyone in the workspace.
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  component: SettingsSection,
  decorators: [SettingSurfaceCanvas],
  parameters: { ...settingsParameters, controls: { disable: true } },
  subcomponents: {
    SettingsCollapsed,
    SettingsFields,
    SettingsRow,
    SettingsSectionDescription,
    SettingsSectionHeader,
    SettingsSectionTitle,
  },
  tags: ['autodocs'],
  title: 'Patterns/SettingSurface',
})

export const Default = meta.story()
