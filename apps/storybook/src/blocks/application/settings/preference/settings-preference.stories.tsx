import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsPreference1 as SettingsPreference1Block } from '@tc96/blocks/application/settings/preference/settings-preference-1'
import { SettingsPreference2 as SettingsPreference2Block } from '@tc96/blocks/application/settings/preference/settings-preference-2'
import { SettingsPreference3 as SettingsPreference3Block } from '@tc96/blocks/application/settings/preference/settings-preference-3'
import { expect, fn, userEvent, within } from 'storybook/test'
import {
  settingsPreference1Options,
  settingsPreference1Values,
} from '../fixtures/settings-preference-1.ts'
import { settingsPreference2Data } from '../fixtures/settings-preference-2.ts'
import { settingsPreference3Data } from '../fixtures/settings-preference-3.ts'
import { settingsPreference1PtBr } from '../../../../vocabulary/pt-br/blocks/application/settings/preference/settings-preference-1.ts'
import { settingsPreference2PtBr } from '../../../../vocabulary/pt-br/blocks/application/settings/preference/settings-preference-2.ts'
import { settingsPreference3PtBr } from '../../../../vocabulary/pt-br/blocks/application/settings/preference/settings-preference-3.ts'

const meta = {
  args: {
    onValueChange: fn(),
    options: settingsPreference1Options,
    values: settingsPreference1Values,
  },
  component: SettingsPreference1Block,
  parameters: { layout: 'padded' },
  subcomponents: {
    SettingsPreference2: SettingsPreference2Block,
    SettingsPreference3: SettingsPreference3Block,
  },
  title: 'Blocks/Application/Settings/Preference',
} satisfies Meta<typeof SettingsPreference1Block>

export default meta

type Story = StoryObj<typeof meta>

export const SettingsPreference1: Story = {
  args: { ...settingsPreference1PtBr },
  name: 'SettingsPreference1',
}

export const SettingsPreference2: Story = {
  name: 'SettingsPreference2',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsPreference2Block
      {...settingsPreference2PtBr}
      {...settingsPreference2Data}
      onValueChange={() => undefined}
    />
  ),
}

export const SettingsPreference3: Story = {
  name: 'SettingsPreference3',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsPreference3Block
      {...settingsPreference3PtBr}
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
  render: SettingsPreference3.render,
  tags: ['!dev', '!autodocs'],
}
