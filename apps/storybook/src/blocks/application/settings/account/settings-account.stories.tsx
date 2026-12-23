import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsAccount1 as SettingsAccount1Block } from '@tc96/blocks/application/settings/account/settings-account-1'
import { SettingsAccount2 as SettingsAccount2Block } from '@tc96/blocks/application/settings/account/settings-account-2'
import { SettingsAccount3 as SettingsAccount3Block } from '@tc96/blocks/application/settings/account/settings-account-3'
import { SettingsAccount4 as SettingsAccount4Block } from '@tc96/blocks/application/settings/account/settings-account-4'
import { fn } from 'storybook/test'
import { settingsAccount1Profile } from '../fixtures/settings-account-1.ts'
import {
  settingsAccount2Plan,
  settingsAccount2Usage,
} from '../fixtures/settings-account-2.ts'
import { settingsAccount3Invoices } from '../fixtures/settings-account-3.ts'
import { settingsAccount4General } from '../fixtures/settings-account-4.ts'
import { settingsAccount1PtBr } from '../../../../vocabulary/pt-br/blocks/application/settings/account/settings-account-1.ts'
import { settingsAccount2PtBr } from '../../../../vocabulary/pt-br/blocks/application/settings/account/settings-account-2.ts'
import { settingsAccount3PtBr } from '../../../../vocabulary/pt-br/blocks/application/settings/account/settings-account-3.ts'
import { settingsAccount4PtBr } from '../../../../vocabulary/pt-br/blocks/application/settings/account/settings-account-4.ts'

const meta = {
  args: {
    ...settingsAccount4General,
    onDeleteAccount: fn(),
    onEmailSubmit: fn(),
    onSignOutEverywhere: fn(),
  },
  component: SettingsAccount4Block,
  parameters: { layout: 'padded' },
  subcomponents: {
    SettingsAccount1: SettingsAccount1Block,
    SettingsAccount2: SettingsAccount2Block,
    SettingsAccount3: SettingsAccount3Block,
  },
  title: 'Blocks/Application/Settings/Account',
} satisfies Meta<typeof SettingsAccount4Block>

export default meta

type Story = StoryObj<typeof meta>

export const SettingsAccount1: Story = {
  name: 'SettingsAccount1',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsAccount1Block
      {...settingsAccount1PtBr}
      {...settingsAccount1Profile}
      onFieldCommit={() => undefined}
      onUploadAvatar={() => undefined}
    />
  ),
}

export const SettingsAccount2: Story = {
  name: 'SettingsAccount2',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsAccount2Block
      {...settingsAccount2PtBr}
      locale="pt-BR"
      onChangePlan={() => undefined}
      plan={settingsAccount2Plan}
      usage={settingsAccount2Usage}
    />
  ),
}

export const SettingsAccount3: Story = {
  name: 'SettingsAccount3',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsAccount3Block
      {...settingsAccount3PtBr}
      locale="pt-BR"
      invoices={settingsAccount3Invoices}
      onDownload={() => undefined}
    />
  ),
}

export const SettingsAccount4: Story = {
  args: { ...settingsAccount4PtBr },
  name: 'SettingsAccount4',
}
