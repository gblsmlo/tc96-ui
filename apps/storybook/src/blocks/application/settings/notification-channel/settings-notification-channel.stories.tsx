import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsNotificationChannel1 as SettingsNotificationChannel1Block } from '@tc96/blocks/application/settings/notification-channel/settings-notification-channel-1'
import { fn } from 'storybook/test'
import {
  settingsNotificationChannel1Categories,
  settingsNotificationChannel1Channels,
  settingsNotificationChannel1Matrix,
} from '../fixtures/settings-notification-channel-1.ts'
import { settingsNotificationChannel1PtBr } from '../../../../vocabulary/pt-br/blocks/application/settings/notification-channel/settings-notification-channel-1.ts'

const meta = {
  args: {
    ...settingsNotificationChannel1PtBr,
    categories: settingsNotificationChannel1Categories,
    channels: settingsNotificationChannel1Channels,
    matrix: settingsNotificationChannel1Matrix,
    onChange: fn(),
  },
  component: SettingsNotificationChannel1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Settings/Notification Channel',
} satisfies Meta<typeof SettingsNotificationChannel1Block>

export default meta

type Story = StoryObj<typeof meta>

export const SettingsNotificationChannel1: Story = {
  name: 'SettingsNotificationChannel1',
}
