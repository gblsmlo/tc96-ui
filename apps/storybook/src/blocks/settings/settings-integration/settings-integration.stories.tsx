import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsIntegration1 as SettingsIntegration1Block } from '@tc96/blocks/settings/settings-integration/settings-integration-1'
import { SettingsIntegration2 as SettingsIntegration2Block } from '@tc96/blocks/settings/settings-integration/settings-integration-2'
import { SettingsIntegration3 as SettingsIntegration3Block } from '@tc96/blocks/settings/settings-integration/settings-integration-3'
import { SettingsIntegration4 as SettingsIntegration4Block } from '@tc96/blocks/settings/settings-integration/settings-integration-4'
import { SettingsIntegration5 as SettingsIntegration5Block } from '@tc96/blocks/settings/settings-integration/settings-integration-5'
import { SettingsIntegration6 as SettingsIntegration6Block } from '@tc96/blocks/settings/settings-integration/settings-integration-6'
import { SettingsIntegration7 as SettingsIntegration7Block } from '@tc96/blocks/settings/settings-integration/settings-integration-7'
import { SettingsIntegration8 as SettingsIntegration8Block } from '@tc96/blocks/settings/settings-integration/settings-integration-8'
import { SettingsIntegration9 as SettingsIntegration9Block } from '@tc96/blocks/settings/settings-integration/settings-integration-9'
import { fn } from 'storybook/test'
import { endpoints } from '../fixtures/settings-integration-1.ts'
import { settingsIntegration2Apps } from '../fixtures/settings-integration-2.ts'
import { settingsIntegration3Keys } from '../fixtures/settings-integration-3.ts'
import { settingsIntegration4Sections } from '../fixtures/settings-integration-4.ts'
import { settingsIntegration5Apps } from '../fixtures/settings-integration-5.ts'
import { settingsIntegration6Apps } from '../fixtures/settings-integration-6.ts'
import { settingsIntegration7Apps } from '../fixtures/settings-integration-7.ts'
import { settingsIntegration8Items } from '../fixtures/settings-integration-8.ts'
import { settingsIntegration9Sections } from '../fixtures/settings-integration-9.ts'
import { settingsIntegration1PtBr } from './fixtures/settings-integration-1-texts.ts'
import { settingsIntegration2PtBr } from './fixtures/settings-integration-2-texts.ts'
import { settingsIntegration3PtBr } from './fixtures/settings-integration-3-texts.ts'
import { settingsIntegration4PtBr } from './fixtures/settings-integration-4-texts.ts'
import { settingsIntegration5PtBr } from './fixtures/settings-integration-5-texts.ts'
import { settingsIntegration6PtBr } from './fixtures/settings-integration-6-texts.ts'
import { settingsIntegration7PtBr } from './fixtures/settings-integration-7-texts.ts'
import { settingsIntegration8PtBr } from './fixtures/settings-integration-8-texts.ts'
import { settingsIntegration9PtBr } from './fixtures/settings-integration-9-texts.ts'
import { withSettingsPage } from '../shared/settings-page.tsx'

const meta = {
  args: {
    endpoints,
    onCreate: fn(),
    onEnabledChange: fn(),
    onEndpointAction: fn(),
  },
  component: SettingsIntegration1Block,
  decorators: [withSettingsPage],
  parameters: { layout: 'padded' },
  subcomponents: {
    SettingsIntegration2: SettingsIntegration2Block,
    SettingsIntegration3: SettingsIntegration3Block,
    SettingsIntegration4: SettingsIntegration4Block,
    SettingsIntegration5: SettingsIntegration5Block,
    SettingsIntegration6: SettingsIntegration6Block,
    SettingsIntegration7: SettingsIntegration7Block,
    SettingsIntegration8: SettingsIntegration8Block,
    SettingsIntegration9: SettingsIntegration9Block,
  },
  tags: ['!autodocs'],
  title: 'Blocks/Settings/Integration',
} satisfies Meta<typeof SettingsIntegration1Block>

export default meta

type Story = StoryObj<typeof meta>

export const SettingsIntegration1: Story = {
  args: { ...settingsIntegration1PtBr },
  name: 'SettingsIntegration1',
}

export const SettingsIntegration2: Story = {
  name: 'SettingsIntegration2',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsIntegration2Block
      {...settingsIntegration2PtBr}
      apps={settingsIntegration2Apps}
      onConnect={() => undefined}
      onDisconnect={() => undefined}
    />
  ),
}

export const SettingsIntegration3: Story = {
  name: 'SettingsIntegration3',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsIntegration3Block
      {...settingsIntegration3PtBr}
      keys={settingsIntegration3Keys}
      onActiveChange={() => undefined}
      onCopy={() => undefined}
      onCreate={() => undefined}
      onKeyAction={() => undefined}
    />
  ),
}

export const SettingsIntegration4: Story = {
  name: 'SettingsIntegration4',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsIntegration4Block
      {...settingsIntegration4PtBr}
      onAction={() => undefined}
      onCreate={() => undefined}
      sections={settingsIntegration4Sections}
    />
  ),
}

export const SettingsIntegration5: Story = {
  name: 'SettingsIntegration5',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsIntegration5Block
      {...settingsIntegration5PtBr}
      apps={settingsIntegration5Apps}
      onChannelChange={() => undefined}
      onConnect={() => undefined}
      onDisconnect={() => undefined}
    />
  ),
}

export const SettingsIntegration6: Story = {
  name: 'SettingsIntegration6',
  parameters: { container: 'lg', controls: { disable: true } },
  render: () => (
    <SettingsIntegration6Block
      {...settingsIntegration6PtBr}
      apps={settingsIntegration6Apps}
      onConnect={() => undefined}
      onDisconnect={() => undefined}
      onEnabledChange={() => undefined}
    />
  ),
}

export const SettingsIntegration7: Story = {
  name: 'SettingsIntegration7',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsIntegration7Block
      {...settingsIntegration7PtBr}
      apps={settingsIntegration7Apps}
      onAction={() => undefined}
      onBuild={() => undefined}
    />
  ),
}

export const SettingsIntegration8: Story = {
  name: 'SettingsIntegration8',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsIntegration8Block
      {...settingsIntegration8PtBr}
      integrations={settingsIntegration8Items}
      onAllPausedChange={() => undefined}
      onCopyKey={() => undefined}
      onEnabledChange={() => undefined}
    />
  ),
}

export const SettingsIntegration9: Story = {
  name: 'SettingsIntegration9',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsIntegration9Block
      {...settingsIntegration9PtBr}
      onAction={() => undefined}
      onConnectedChange={() => undefined}
      onCreate={() => undefined}
      sections={settingsIntegration9Sections}
    />
  ),
}
