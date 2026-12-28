import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsSecurity1 as SettingsSecurity1Block } from '@tc96/blocks/settings/settings-security/settings-security-1'
import { SettingsSecurity2 as SettingsSecurity2Block } from '@tc96/blocks/settings/settings-security/settings-security-2'
import { SettingsSecurity3 as SettingsSecurity3Block } from '@tc96/blocks/settings/settings-security/settings-security-3'
import { fn } from 'storybook/test'
import { privacyControls } from '../fixtures/settings-security-1.ts'
import {
  settingsSecurity2Methods,
  settingsSecurity2Passkeys,
} from '../fixtures/settings-security-2.ts'
import { settingsSecurity3Sessions } from '../fixtures/settings-security-3.ts'
import { settingsSecurity1PtBr } from './fixtures/settings-security-1-texts.ts'
import { settingsSecurity2PtBr } from './fixtures/settings-security-2-texts.ts'
import { settingsSecurity3PtBr } from './fixtures/settings-security-3-texts.ts'
import { withSettingsPage } from '../shared/settings-page.tsx'

const meta = {
  args: {
    ...settingsSecurity1PtBr,
    controls: privacyControls,
    onAction: fn(),
    onCheckedChange: fn(),
  },
  component: SettingsSecurity1Block,
  decorators: [withSettingsPage],
  parameters: { layout: 'padded' },
  subcomponents: {
    SettingsSecurity2: SettingsSecurity2Block,
    SettingsSecurity3: SettingsSecurity3Block,
  },
  tags: ['!autodocs'],
  title: 'Blocks/Settings/Security',
} satisfies Meta<typeof SettingsSecurity1Block>

export default meta

type Story = StoryObj<typeof meta>

export const SettingsSecurity1: Story = { name: 'SettingsSecurity1' }

export const SettingsSecurity2: Story = {
  name: 'SettingsSecurity2',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsSecurity2Block
      {...settingsSecurity2PtBr}
      methods={settingsSecurity2Methods}
      onAddPasskey={() => undefined}
      onChangePassword={() => undefined}
      onMethodAction={() => undefined}
      onMethodSetup={() => undefined}
      onPasskeyAction={() => undefined}
      onRecoveryCodesAction={() => undefined}
      passkeys={settingsSecurity2Passkeys}
      passwordChangedAt="14 ago 2026"
      recoveryCodesLeft={8}
    />
  ),
}

export const SettingsSecurity3: Story = {
  name: 'SettingsSecurity3',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsSecurity3Block
      {...settingsSecurity3PtBr}
      onRevoke={() => undefined}
      onSignOutOthers={() => undefined}
      sessions={settingsSecurity3Sessions}
    />
  ),
}
