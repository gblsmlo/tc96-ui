import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsPreference1 as SettingsPreference1Block } from '@tc96/blocks/settings/settings-preference/settings-preference-1'
import { SettingsPreference2 as SettingsPreference2Block } from '@tc96/blocks/settings/settings-preference/settings-preference-2'
import { SettingsPreference3 as SettingsPreference3Block } from '@tc96/blocks/settings/settings-preference/settings-preference-3'
import { SettingsPreference4 as SettingsPreference4Block } from '@tc96/blocks/settings/settings-preference/settings-preference-4'
import { useState } from 'react'
import { fn } from 'storybook/test'
import {
  settingsPreference1Options,
  settingsPreference1Values,
} from '../fixtures/settings-preference-1.ts'
import { settingsPreference2Data } from '../fixtures/settings-preference-2.ts'
import { settingsPreference3Data } from '../fixtures/settings-preference-3.ts'
import { settingsPreference1PtBr } from './fixtures/settings-preference-1-texts.ts'
import { settingsPreference2PtBr } from './fixtures/settings-preference-2-texts.ts'
import { settingsPreference3PtBr } from './fixtures/settings-preference-3-texts.ts'
import { settingsPreference4Data } from './fixtures/settings-preference-4.ts'
import { settingsPreference4PtBr } from './fixtures/settings-preference-4-texts.ts'
import { withSettingsPage } from '../shared/settings-page.tsx'

const meta = {
  args: {
    onValueChange: fn(),
    options: settingsPreference1Options,
    values: settingsPreference1Values,
  },
  component: SettingsPreference1Block,
  decorators: [withSettingsPage],
  parameters: { layout: 'padded' },
  subcomponents: {
    SettingsPreference2: SettingsPreference2Block,
    SettingsPreference3: SettingsPreference3Block,
    SettingsPreference4: SettingsPreference4Block,
  },
  tags: ['!autodocs'],
  title: 'Blocks/Settings/Preference',
} satisfies Meta<typeof SettingsPreference1Block>

export default meta

function MoneyPreferences() {
  const [values, setValues] = useState(settingsPreference4Data.values)

  return (
    <SettingsPreference4Block
      {...settingsPreference4PtBr}
      {...values}
      currencies={settingsPreference4Data.currencies}
      locale="pt-BR"
      onAmountFormatChange={(amountFormat) =>
        setValues((current) => ({ ...current, amountFormat }))
      }
      onCurrencyChange={(currency) =>
        setValues((current) => ({ ...current, currency }))
      }
      onDateFormatChange={(dateFormat) =>
        setValues((current) => ({ ...current, dateFormat }))
      }
      onMonthStartDayChange={(monthStartDay) =>
        setValues((current) => ({ ...current, monthStartDay }))
      }
      onWeekStartChange={(weekStart) =>
        setValues((current) => ({ ...current, weekStart }))
      }
      sampleDay={settingsPreference4Data.sampleDay}
    />
  )
}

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

export const SettingsPreference4: Story = {
  name: 'SettingsPreference4',
  parameters: { controls: { disable: true } },
  render: () => <MoneyPreferences />,
}
