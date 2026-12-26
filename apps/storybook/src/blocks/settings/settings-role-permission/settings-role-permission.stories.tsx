import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsRolePermission1 as SettingsRolePermission1Block } from '@tc96/blocks/settings/settings-role-permission/settings-role-permission-1'
import { fn } from 'storybook/test'
import { capabilities, roles } from '../fixtures/settings-role-permission-1.ts'
import { settingsRolePermission1PtBr } from './fixtures/settings-role-permission-1-texts.ts'
import { withSettingsPage } from '../shared/settings-page.tsx'

const meta = {
  args: {
    ...settingsRolePermission1PtBr,
    capabilities,
    onCapabilityChange: fn(),
    onRoleChange: fn(),
    roles,
    selectedRole: 'editor',
  },
  component: SettingsRolePermission1Block,
  decorators: [withSettingsPage],
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Settings/Role Permission',
} satisfies Meta<typeof SettingsRolePermission1Block>

export default meta

type Story = StoryObj<typeof meta>

export const SettingsRolePermission1: Story = {
  name: 'SettingsRolePermission1',
}
