import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsIntegration1 } from '@tc96/ui/blocks/application/settings/integration/settings-integration-1'
import { SettingsIntegration2 } from '@tc96/ui/blocks/application/settings/integration/settings-integration-2'
import { SettingsIntegration3 } from '@tc96/ui/blocks/application/settings/integration/settings-integration-3'
import { SettingsIntegration4 } from '@tc96/ui/blocks/application/settings/integration/settings-integration-4'
import { SettingsIntegration5 } from '@tc96/ui/blocks/application/settings/integration/settings-integration-5'
import { SettingsIntegration6 } from '@tc96/ui/blocks/application/settings/integration/settings-integration-6'
import { SettingsIntegration7 } from '@tc96/ui/blocks/application/settings/integration/settings-integration-7'
import { SettingsIntegration8 } from '@tc96/ui/blocks/application/settings/integration/settings-integration-8'
import { fn } from 'storybook/test'
import { endpoints } from '../fixtures/settings-integration-1.ts'
import { settingsIntegration2Apps } from '../fixtures/settings-integration-2.ts'
import { settingsIntegration3Keys } from '../fixtures/settings-integration-3.ts'
import { settingsIntegration4Sections } from '../fixtures/settings-integration-4.ts'
import { settingsIntegration5Apps } from '../fixtures/settings-integration-5.ts'
import { settingsIntegration6Apps } from '../fixtures/settings-integration-6.ts'
import { settingsIntegration7Apps } from '../fixtures/settings-integration-7.ts'
import { settingsIntegration8Items } from '../fixtures/settings-integration-8.ts'

const meta = {
  args: {
    endpoints,
    onCreate: fn(),
    onEnabledChange: fn(),
    onEndpointAction: fn(),
  },
  component: SettingsIntegration1,
  parameters: { layout: 'padded' },
  subcomponents: {
    SettingsIntegration2,
    SettingsIntegration3,
    SettingsIntegration4,
    SettingsIntegration5,
    SettingsIntegration6,
    SettingsIntegration7,
    SettingsIntegration8,
  },
  title: 'Blocks/Application/Settings/Integration',
} satisfies Meta<typeof SettingsIntegration1>

export default meta

type Story = StoryObj<typeof meta>

export const WebhookEndpoints: Story = {}

export const ConnectedApps: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsIntegration2
      apps={settingsIntegration2Apps}
      onConnect={() => undefined}
      onDisconnect={() => undefined}
    />
  ),
}

export const ApiKeys: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsIntegration3
      keys={settingsIntegration3Keys}
      onActiveChange={() => undefined}
      onCopy={() => undefined}
      onCreate={() => undefined}
      onKeyAction={() => undefined}
    />
  ),
}

export const AppConnections: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsIntegration4
      onAction={() => undefined}
      onCreate={() => undefined}
      sections={settingsIntegration4Sections}
    />
  ),
}

export const IntegrationEvents: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsIntegration5
      apps={settingsIntegration5Apps}
      onChannelChange={() => undefined}
      onConnect={() => undefined}
      onDisconnect={() => undefined}
    />
  ),
}

export const IntegrationsGallery: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsIntegration6
      apps={settingsIntegration6Apps}
      onConnect={() => undefined}
      onDisconnect={() => undefined}
      onEnabledChange={() => undefined}
    />
  ),
}

export const ConnectorCatalog: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsIntegration7
      apps={settingsIntegration7Apps}
      onAction={() => undefined}
      onBuild={() => undefined}
    />
  ),
}

export const ApiIntegrations: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsIntegration8
      integrations={settingsIntegration8Items}
      onAllPausedChange={() => undefined}
      onCopyKey={() => undefined}
      onEnabledChange={() => undefined}
    />
  ),
}
