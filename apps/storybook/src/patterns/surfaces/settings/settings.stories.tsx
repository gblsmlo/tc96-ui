import {
  AtIcon,
  BellIcon,
  BuildingsIcon,
  EnvelopeIcon,
  GlobeIcon,
  RowsIcon,
  TextAaIcon,
} from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  defineSettings,
  SettingsCollapsed,
  SettingsFields,
  SettingsRow,
} from '@tc96/ui/patterns'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { SettingsCanvas } from './settings-canvas.tsx'

const settingsIcons = {
  at: AtIcon,
  bell: BellIcon,
  buildings: BuildingsIcon,
  envelope: EnvelopeIcon,
  globe: GlobeIcon,
  rows: RowsIcon,
  textAa: TextAaIcon,
}

const languageOptions = [
  { label: 'English', value: 'en' },
  { label: 'Português', value: 'pt-BR' },
  { label: 'Español', value: 'es' },
]

const generalSettings = defineSettings({
  defaults: { email: true, language: 'en', name: 'Acme Legal' },
  fields: [
    {
      control: 'input',
      description: 'Shown in the sidebar and in invitations',
      icon: 'buildings',
      id: 'name',
      title: 'Workspace name',
    },
    {
      control: 'select',
      description: 'The language of menus and messages',
      icon: 'globe',
      id: 'language',
      options: languageOptions,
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

const notificationSettings = defineSettings({
  defaults: { digest: false, email: true, mentions: true },
  fields: [
    {
      control: 'switch',
      description: "Sends a summary of the day's activity",
      icon: 'bell',
      id: 'email',
      title: 'Email notifications',
    },
    {
      control: 'switch',
      description: 'Notifies you when someone mentions your name',
      icon: 'at',
      id: 'mentions',
      title: 'Mentions',
    },
    {
      control: 'switch',
      description: 'Sends the summary on Mondays',
      icon: 'envelope',
      id: 'digest',
      title: 'Weekly digest',
    },
  ],
})

const workspaceSettings = defineSettings({
  defaults: { domain: '', name: 'Acme Legal' },
  fields: [
    {
      control: 'input',
      description: 'Shown in the sidebar and in invitations',
      icon: 'buildings',
      id: 'name',
      title: 'Workspace name',
    },
    {
      control: 'input',
      description: 'People with this email domain can join',
      icon: 'at',
      id: 'domain',
      placeholder: 'acme.com',
      title: 'Email domain',
    },
  ],
})

const interfaceSettings = defineSettings({
  defaults: { density: 'comfortable', fontSize: 'default', language: 'en' },
  fields: [
    {
      control: 'select',
      description: 'Adjusts the text size across the whole app',
      icon: 'textAa',
      id: 'fontSize',
      options: [
        { label: 'Small', value: 'small' },
        { label: 'Default', value: 'default' },
        { label: 'Large', value: 'large' },
      ],
      title: 'Font size',
    },
    {
      control: 'select',
      description: 'The space between list rows',
      icon: 'rows',
      id: 'density',
      options: [
        { label: 'Compact', value: 'compact' },
        { label: 'Comfortable', value: 'comfortable' },
      ],
      title: 'Density',
    },
    {
      control: 'select',
      description: 'The language of menus and messages',
      icon: 'globe',
      id: 'language',
      options: languageOptions,
      title: 'Language',
    },
  ],
})

const pipelineSettings = defineSettings({
  defaults: { lossReason: true },
  fields: [
    {
      control: 'switch',
      description: 'Asks why a deal was lost when it moves to Lost',
      icon: 'envelope',
      id: 'lossReason',
      title: 'Ask for a loss reason',
    },
    { control: 'slot', id: 'stages' },
  ],
})

const pipelinePhases = [
  {
    name: 'Open',
    stages: [
      { leads: '12 leads', name: 'Qualification' },
      { leads: '8 leads', name: 'Proposal' },
      { leads: '3 leads', name: 'Negotiation' },
    ],
  },
  { name: 'Won', stages: [{ leads: '21 leads', name: 'Signed' }] },
  { name: 'Lost', stages: [] },
]

const meta = {
  args: {
    icons: settingsIcons,
    onValueChange: fn(),
    schema: generalSettings,
  },
  argTypes: {
    icons: { control: false },
    onValueChange: { control: false },
  },
  component: SettingsFields,
  decorators: [SettingsCanvas],
  parameters: { layout: 'centered' },
  subcomponents: { SettingsCollapsed, SettingsRow },
  title: 'Patterns/Surfaces/Settings',
} satisfies Meta<typeof SettingsFields>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Switch: Story = {
  args: { schema: notificationSettings },
  play: async ({ args, canvasElement }) => {
    const email = within(canvasElement).getByRole('switch', {
      name: 'Email notifications',
    })

    await expect(email).toBeChecked()
    await userEvent.click(email)
    await waitFor(() => expect(email).not.toBeChecked())
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      { ...notificationSettings.defaults, email: false },
      { id: 'email' },
    )
  },
}

export const Input: Story = {
  args: { schema: workspaceSettings },
  play: async ({ args, canvasElement }) => {
    const name = within(canvasElement).getByRole('textbox', {
      name: 'Workspace name',
    })

    await userEvent.click(name)
    await userEvent.tab()
    await expect(args.onValueChange).not.toHaveBeenCalled()

    await userEvent.type(name, ' Draft')
    await userEvent.keyboard('{Escape}')
    await expect(name).toHaveValue('Acme Legal')
    await userEvent.tab()
    await expect(args.onValueChange).not.toHaveBeenCalled()

    await userEvent.clear(name)
    await userEvent.type(name, 'Acme Partners{Enter}')
    await userEvent.tab()
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      { ...workspaceSettings.defaults, name: 'Acme Partners' },
      { id: 'name' },
    )
  },
}

export const Select: Story = {
  args: { schema: interfaceSettings },
  play: async ({ args, canvasElement }) => {
    const trigger = within(canvasElement).getByRole('combobox', {
      name: /^Font size/,
    })

    await expect(trigger).toHaveTextContent('Default')
    await userEvent.click(trigger)
    await userEvent.click(
      await screen.findByRole('option', { name: 'Default' }),
    )
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(args.onValueChange).not.toHaveBeenCalled()

    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole('option', { name: 'Large' }))
    await waitFor(() => expect(trigger).toHaveTextContent('Large'))
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      { ...interfaceSettings.defaults, fontSize: 'large' },
      { id: 'fontSize' },
    )
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
}

export const Slot: Story = {
  args: {
    schema: pipelineSettings,
    slots: {
      stages: (
        <div>
          {pipelinePhases.map((phase) => (
            <SettingsCollapsed key={phase.name} title={phase.name}>
              {phase.stages.length > 0
                ? phase.stages.map((stage) => (
                    <SettingsRow
                      description={stage.leads}
                      key={stage.name}
                      title={stage.name}
                    />
                  ))
                : null}
            </SettingsCollapsed>
          ))}
        </div>
      ),
    },
  },
  argTypes: { slots: { control: false } },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const open = canvas.getByRole('region', { name: 'Open' })

    await expect(within(open).getByText('Proposal')).toBeVisible()
    await expect(canvas.getByRole('region', { name: 'Lost' })).toBeVisible()
    await userEvent.click(
      canvas.getByRole('switch', { name: 'Ask for a loss reason' }),
    )
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      { lossReason: false },
      { id: 'lossReason' },
    )
  },
}
