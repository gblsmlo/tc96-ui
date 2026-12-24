import {
  AtIcon,
  BellIcon,
  GlobeIcon,
  type Icon as PhosphorIcon,
} from '@phosphor-icons/react'
import {
  defineSettings,
  SettingsCollapsed,
  SettingsRow,
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Input } from '@tc96/primitives/input'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { Switch } from '@tc96/primitives/switch'
import type { ComponentType } from 'react'

const languages = [
  { label: 'English', value: 'en' },
  { label: 'Português', value: 'pt-BR' },
  { label: 'Español', value: 'es' },
]

export const settingsIcons = { at: AtIcon, bell: BellIcon, globe: GlobeIcon }

export const generalSettings = defineSettings({
  defaults: { email: true, language: 'en', name: 'Acme Legal' },
  fields: [
    {
      control: 'input',
      description: 'Shown in the sidebar and in invitations',
      icon: 'at',
      id: 'name',
      title: 'Workspace name',
    },
    {
      control: 'select',
      description: 'The language of menus and messages',
      icon: 'globe',
      id: 'language',
      options: languages,
      title: 'Language',
    },
    {
      control: 'switch',
      description: "Sends a summary of the day's activity",
      icon: 'bell',
      id: 'email',
      title: 'Email notifications',
    },
  ],
})

export const generalHeader = (
  <SettingsSectionHeader>
    <SettingsSectionTitle>General</SettingsSectionTitle>
    <SettingsSectionDescription>
      Applies to everyone in the workspace.
    </SettingsSectionDescription>
  </SettingsSectionHeader>
)

const leadingKinds = ['none', 'icon', 'icon-frame'] as const

export type LeadingArgs = { leading: (typeof leadingKinds)[number] }

export const leadingArgTypes = {
  leading: {
    control: 'inline-radio',
    description:
      'The optional `leading` slot of each `SettingsRow`: empty, an icon or an `IconFrame`.',
    options: leadingKinds,
    table: { category: 'SettingsRow' },
  },
} as const

const leadingOf = (Icon: PhosphorIcon, leading: LeadingArgs['leading']) => {
  if (leading === 'none') return undefined
  const icon = <Icon aria-hidden="true" />
  return leading === 'icon' ? (
    icon
  ) : (
    <IconFrame shape="rounded">{icon}</IconFrame>
  )
}

export const GeneralRows = ({ leading }: Readonly<LeadingArgs>) => (
  <>
    <SettingsRow
      description="Shown in the sidebar and in invitations"
      leading={leadingOf(AtIcon, leading)}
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
      leading={leadingOf(GlobeIcon, leading)}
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
      leading={leadingOf(BellIcon, leading)}
      title="Email notifications"
      trailing={<Switch aria-label="Email notifications" defaultChecked />}
    />
  </>
)

export const GroupedRows = ({ leading }: Readonly<LeadingArgs>) => (
  <div>
    <SettingsCollapsed title="Identity">
      <SettingsRow
        description="Shown in the sidebar and in invitations"
        leading={leadingOf(AtIcon, leading)}
        title="Workspace name"
        trailing="Acme Legal"
      />
      <SettingsRow
        description="The language of menus and messages"
        leading={leadingOf(GlobeIcon, leading)}
        title="Language"
        trailing="English"
      />
    </SettingsCollapsed>
    <SettingsCollapsed title="Notifications">
      <SettingsRow
        description="Sends a summary of the day's activity"
        leading={leadingOf(BellIcon, leading)}
        title="Email notifications"
        trailing="On"
      />
    </SettingsCollapsed>
  </div>
)

export const SettingSurfaceCanvas = (Story: ComponentType) => (
  <div className="mx-auto w-full max-w-[800px]">
    <Story />
  </div>
)

export const settingsParameters = { layout: 'padded' } as const
