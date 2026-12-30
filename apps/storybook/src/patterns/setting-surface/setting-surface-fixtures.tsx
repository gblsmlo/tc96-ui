import { AtIcon, BellIcon, GlobeIcon } from '@phosphor-icons/react'
import { defineSettings } from '@tc96/patterns'
import type { ComponentType } from 'react'

export const languages = [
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

export const SettingSurfaceCanvas = (Story: ComponentType) => (
  <div className="mx-auto w-full max-w-[800px]">
    <Story />
  </div>
)

export const settingsParameters = { layout: 'padded' } as const
