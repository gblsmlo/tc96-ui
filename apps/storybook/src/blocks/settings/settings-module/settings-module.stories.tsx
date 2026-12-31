import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsModule1 as SettingsModule1Block } from '@tc96/blocks/settings/settings-module/settings-module-1'
import { fn } from 'storybook/test'
import { modules } from '../fixtures/settings-module-1.ts'
import { withSettingsPage } from '../shared/settings-page.tsx'
import { settingsModule1Labels } from '@tc96/locales/pt-BR/blocks/settings/settings-module'

const meta = {
  component: SettingsModule1Block,
  decorators: [withSettingsPage],
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Settings/Module',
} satisfies Meta<typeof SettingsModule1Block>

export default meta

export const SettingsModule1: StoryObj<typeof SettingsModule1Block> = {
  args: {
    modules,
    onAdd: fn(),
    onBrowseMore: fn(),
    onRetry: fn(),
  },
  name: 'SettingsModule1',
  render: (args) => (
    <SettingsModule1Block labels={settingsModule1Labels} {...args} />
  ),
}
