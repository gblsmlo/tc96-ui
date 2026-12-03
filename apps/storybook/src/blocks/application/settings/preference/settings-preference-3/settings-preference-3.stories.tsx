import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsPreference3 } from '@tc96/ui/blocks/application/settings/preference/settings-preference-3'
import { expect, fn, userEvent, within } from 'storybook/test'
import { settingsPreference3Data } from '../../fixtures/settings-preference-3.ts'

const meta = {
  args: {
    ...settingsPreference3Data,
    onColorThemeChange: fn(),
    onModeChange: fn(),
  },
  component: SettingsPreference3,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Settings/Preference/Settings3',
} satisfies Meta<typeof SettingsPreference3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'SettingsPreference3',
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
  tags: ['!dev', '!autodocs'],
}
