import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsAgent1 as SettingsAgent1Block } from '@tc96/blocks/settings/settings-agent/settings-agent-1'
import { SettingsAgent2 as SettingsAgent2Block } from '@tc96/blocks/settings/settings-agent/settings-agent-2'
import { SettingsAgent3 as SettingsAgent3Block } from '@tc96/blocks/settings/settings-agent/settings-agent-3'
import { SettingsAgent4 as SettingsAgent4Block } from '@tc96/blocks/settings/settings-agent/settings-agent-4'
import { SettingsAgent5 as SettingsAgent5Block } from '@tc96/blocks/settings/settings-agent/settings-agent-5'
import { SettingsAgent6 as SettingsAgent6Block } from '@tc96/blocks/settings/settings-agent/settings-agent-6'
import { SettingsAgent7 as SettingsAgent7Block } from '@tc96/blocks/settings/settings-agent/settings-agent-7'
import { SettingsAgent8 as SettingsAgent8Block } from '@tc96/blocks/settings/settings-agent/settings-agent-8'
import { SettingsAgent9 as SettingsAgent9Block } from '@tc96/blocks/settings/settings-agent/settings-agent-9'
import { fn } from 'storybook/test'
import { settingsAgent1Identity } from '../fixtures/settings-agent-1.ts'
import { settingsAgent2Execution } from '../fixtures/settings-agent-2.ts'
import { settingsAgent3Access } from '../fixtures/settings-agent-3.ts'
import { settingsAgent4Variables } from '../fixtures/settings-agent-4.ts'
import { settingsAgent5Arguments } from '../fixtures/settings-agent-5.ts'
import { settingsAgent6Capabilities } from '../fixtures/settings-agent-6.ts'
import { settingsAgent7Skills } from '../fixtures/settings-agent-7.ts'
import { settingsAgent8Servers } from '../fixtures/settings-agent-8.ts'
import { settingsAgent9Apps } from '../fixtures/settings-agent-9.ts'
import { withSettingsPage } from '../shared/settings-page.tsx'
import {
  settingsAgent2Labels,
  settingsAgent3Labels,
  settingsAgent4Labels,
  settingsAgent5Labels,
  settingsAgent6Labels,
  settingsAgent7Labels,
  settingsAgent8Labels,
  settingsAgent9Labels,
  settingsAgent1Labels,
} from '@tc96/locales/pt-BR/blocks/settings/settings-agent'

const meta = {
  args: {
    ...settingsAgent1Identity,
    onDescriptionCommit: fn(),
    onNameCommit: fn(),
    onStarterAction: fn(),
    onStarterCreate: fn(),
    onUploadAvatar: fn(),
  },
  component: SettingsAgent1Block,
  decorators: [withSettingsPage],
  parameters: { layout: 'padded' },
  subcomponents: {
    SettingsAgent2: SettingsAgent2Block,
    SettingsAgent3: SettingsAgent3Block,
    SettingsAgent4: SettingsAgent4Block,
    SettingsAgent5: SettingsAgent5Block,
    SettingsAgent6: SettingsAgent6Block,
    SettingsAgent7: SettingsAgent7Block,
    SettingsAgent8: SettingsAgent8Block,
    SettingsAgent9: SettingsAgent9Block,
  },
  tags: ['!autodocs'],
  title: 'Blocks/Settings/Agent',
} satisfies Meta<typeof SettingsAgent1Block>

export default meta

type Story = StoryObj<typeof meta>

export const SettingsAgent1: Story = {
  args: { labels: settingsAgent1Labels },
  name: 'SettingsAgent1',
}

export const SettingsAgent2: Story = {
  name: 'SettingsAgent2',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsAgent2Block
      labels={settingsAgent2Labels}
      {...settingsAgent2Execution}
      onConcurrencyChange={() => undefined}
      onModelChange={() => undefined}
      onRuntimeChange={() => undefined}
    />
  ),
}

export const SettingsAgent3: Story = {
  name: 'SettingsAgent3',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsAgent3Block
      labels={settingsAgent3Labels}
      {...settingsAgent3Access}
      onAdd={() => undefined}
      onGrantAction={() => undefined}
      onRoleChange={() => undefined}
      onVisibilityChange={() => undefined}
    />
  ),
}

export const SettingsAgent4: Story = {
  name: 'SettingsAgent4',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsAgent4Block
      labels={settingsAgent4Labels}
      onAdd={() => undefined}
      onCopy={() => undefined}
      onVariableAction={() => undefined}
      variables={settingsAgent4Variables}
    />
  ),
}

export const SettingsAgent5: Story = {
  name: 'SettingsAgent5',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsAgent5Block
      labels={settingsAgent5Labels}
      {...settingsAgent5Arguments}
      onAdd={() => undefined}
      onArgumentAction={() => undefined}
      onCopyCommandLine={() => undefined}
    />
  ),
}

export const SettingsAgent6: Story = {
  name: 'SettingsAgent6',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsAgent6Block
      labels={settingsAgent6Labels}
      {...settingsAgent6Capabilities}
      onApprovalChange={() => undefined}
      onEnabledChange={() => undefined}
    />
  ),
}

export const SettingsAgent7: Story = {
  name: 'SettingsAgent7',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsAgent7Block
      labels={settingsAgent7Labels}
      onAdd={() => undefined}
      onEnabledChange={() => undefined}
      onSkillAction={() => undefined}
      skills={settingsAgent7Skills}
    />
  ),
}

export const SettingsAgent8: Story = {
  name: 'SettingsAgent8',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsAgent8Block
      labels={settingsAgent8Labels}
      onAdd={() => undefined}
      onEnabledChange={() => undefined}
      onServerAction={() => undefined}
      servers={settingsAgent8Servers}
    />
  ),
}

export const SettingsAgent9: Story = {
  name: 'SettingsAgent9',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsAgent9Block
      labels={settingsAgent9Labels}
      {...settingsAgent9Apps}
      onEnabledChange={() => undefined}
      onPermissionChange={() => undefined}
    />
  ),
}
