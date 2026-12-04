import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsAccount1 } from '@tc96/ui/blocks/application/settings/account/settings-account-1'
import { SettingsAccount2 } from '@tc96/ui/blocks/application/settings/account/settings-account-2'
import { SettingsAccount3 } from '@tc96/ui/blocks/application/settings/account/settings-account-3'
import { SettingsAccount4 } from '@tc96/ui/blocks/application/settings/account/settings-account-4'
import { fn } from 'storybook/test'
import { settingsAccount1Profile } from '../fixtures/settings-account-1.ts'
import {
  settingsAccount2Plan,
  settingsAccount2Usage,
} from '../fixtures/settings-account-2.ts'
import { settingsAccount3Invoices } from '../fixtures/settings-account-3.ts'
import { settingsAccount4General } from '../fixtures/settings-account-4.ts'

const meta = {
  args: {
    ...settingsAccount4General,
    onDeleteAccount: fn(),
    onEmailSubmit: fn(),
    onSignOutEverywhere: fn(),
  },
  component: SettingsAccount4,
  parameters: { layout: 'padded' },
  subcomponents: { SettingsAccount1, SettingsAccount2, SettingsAccount3 },
  title: 'Blocks/Application/Settings/Account',
} satisfies Meta<typeof SettingsAccount4>

export default meta

type Story = StoryObj<typeof meta>

export const General: Story = {}

export const Profile: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsAccount1
      {...settingsAccount1Profile}
      onFieldCommit={() => undefined}
      onUploadAvatar={() => undefined}
    />
  ),
}

export const Billing: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsAccount2
      onChangePlan={() => undefined}
      plan={settingsAccount2Plan}
      usage={settingsAccount2Usage}
    />
  ),
}

export const Invoices: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsAccount3
      invoices={settingsAccount3Invoices}
      onDownload={() => undefined}
    />
  ),
}
