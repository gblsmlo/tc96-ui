import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsNotificationChannel1 as SettingsNotificationChannel1Block } from '@tc96/blocks/settings/settings-notification-channel/settings-notification-channel-1'
import { SettingsNotificationChannel2 as SettingsNotificationChannel2Block } from '@tc96/blocks/settings/settings-notification-channel/settings-notification-channel-2'
import { fn } from 'storybook/test'
import {
  settingsNotificationChannel1Categories,
  settingsNotificationChannel1Channels,
  settingsNotificationChannel1Matrix,
} from '../fixtures/settings-notification-channel-1.ts'
import { settingsNotificationChannel2Channels } from '../fixtures/settings-notification-channel-2.ts'
import { withSettingsPage } from '../shared/settings-page.tsx'
import {
  settingsNotificationChannel2Labels,
  settingsNotificationChannel1Labels,
} from '@tc96/locales/pt-BR/blocks/settings/settings-notification-channel'

const meta = {
  args: {
    labels: settingsNotificationChannel1Labels,
    categories: settingsNotificationChannel1Categories,
    channels: settingsNotificationChannel1Channels,
    matrix: settingsNotificationChannel1Matrix,
    onChange: fn(),
  },
  component: SettingsNotificationChannel1Block,
  decorators: [withSettingsPage],
  parameters: { layout: 'padded' },
  subcomponents: {
    SettingsNotificationChannel2: SettingsNotificationChannel2Block,
  },
  tags: ['!autodocs'],
  title: 'Blocks/Settings/Notification Channel',
} satisfies Meta<typeof SettingsNotificationChannel1Block>

export default meta

type Story = StoryObj<typeof meta>

export const SettingsNotificationChannel1: Story = {
  name: 'SettingsNotificationChannel1',
}

export const SettingsNotificationChannel2: Story = {
  name: 'SettingsNotificationChannel2',
  parameters: { controls: { disable: true } },
  render: ({ onChange }) => (
    <SettingsNotificationChannel2Block
      labels={settingsNotificationChannel2Labels}
      categories={settingsNotificationChannel1Categories}
      channels={settingsNotificationChannel2Channels}
      matrix={settingsNotificationChannel1Matrix}
      onChange={onChange}
    />
  ),
}
