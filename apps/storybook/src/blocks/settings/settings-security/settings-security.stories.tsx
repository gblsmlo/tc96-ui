import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsSecurity1 as SettingsSecurity1Block } from '@tc96/blocks/settings/settings-security/settings-security-1'
import { fn } from 'storybook/test'
import { privacyControls } from '../fixtures/settings-security-1.ts'
import { settingsSecurity1PtBr } from './fixtures/settings-security-1-texts.ts'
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
  tags: ['!autodocs'],
  title: 'Blocks/Settings/Security',
} satisfies Meta<typeof SettingsSecurity1Block>

export default meta

type Story = StoryObj<typeof meta>

export const SettingsSecurity1: Story = { name: 'SettingsSecurity1' }
