import { AtIcon, BellIcon, GlobeIcon } from '@phosphor-icons/react'
import {
  defineSettings,
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns'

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
      options: [
        { label: 'English', value: 'en' },
        { label: 'Português', value: 'pt-BR' },
        { label: 'Español', value: 'es' },
      ],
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

export const settingsParameters = { layout: 'padded' } as const
