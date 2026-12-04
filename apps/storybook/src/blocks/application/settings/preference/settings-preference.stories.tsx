import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsPreference1 } from '@tc96/ui/blocks/application/settings/preference/settings-preference-1'
import { SettingsPreference2 } from '@tc96/ui/blocks/application/settings/preference/settings-preference-2'
import { SettingsPreference3 } from '@tc96/ui/blocks/application/settings/preference/settings-preference-3'
import { expect, fn, userEvent, within } from 'storybook/test'
import {
  settingsPreference1Options,
  settingsPreference1Values,
} from '../fixtures/settings-preference-1.ts'
import { settingsPreference2Data } from '../fixtures/settings-preference-2.ts'
import { settingsPreference3Data } from '../fixtures/settings-preference-3.ts'

const meta = {
  args: {
    onValueChange: fn(),
    options: settingsPreference1Options,
    values: settingsPreference1Values,
  },
  component: SettingsPreference1,
  parameters: { layout: 'padded' },
  subcomponents: { SettingsPreference2, SettingsPreference3 },
  title: 'Blocks/Application/Settings/Preference',
} satisfies Meta<typeof SettingsPreference1>

export default meta

type Story = StoryObj<typeof meta>

export const Interface: Story = {}

export const LanguageAndInterface: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsPreference2
      {...settingsPreference2Data}
      onValueChange={() => undefined}
    />
  ),
}

export const Appearance: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsPreference3
      {...settingsPreference3Data}
      onColorThemeChange={() => undefined}
      onModeChange={() => undefined}
    />
  ),
}

export const NamesOpenListbox: Story = {
  name: 'Names The Open Listbox',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getAllByRole('combobox')[0]
    if (!trigger) throw new Error('Select trigger not found')
    const name = trigger.getAttribute('aria-label')
    await userEvent.click(trigger)
    const listbox = await within(document.body).findByRole('listbox')
    await expect(listbox).toHaveAccessibleName(name ?? '')
  },
  render: Appearance.render,
  tags: ['!dev', '!autodocs'],
}
