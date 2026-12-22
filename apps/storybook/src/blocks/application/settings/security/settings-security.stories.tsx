import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsSecurity1 as SettingsSecurity1Block } from '@tc96/blocks/application/settings/security/settings-security-1'
import { fn } from 'storybook/test'
import { privacyControls } from '../fixtures/settings-security-1.ts'

const meta = {
  args: {
    controls: privacyControls,
    onAction: fn(),
    onCheckedChange: fn(),
  },
  component: SettingsSecurity1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Settings/Security',
} satisfies Meta<typeof SettingsSecurity1Block>

export default meta

type Story = StoryObj<typeof meta>

export const SettingsSecurity1: Story = { name: 'SettingsSecurity1' }
