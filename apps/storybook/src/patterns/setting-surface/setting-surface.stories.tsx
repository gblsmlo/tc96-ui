import {
  SettingsCollapsed,
  SettingsFields,
  SettingsRow,
  SettingsSection,
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import {
  GeneralRows,
  generalHeader,
  type LeadingArgs,
  leadingArgTypes,
  SettingSurfaceCanvas,
  settingsParameters,
} from './setting-surface-fixtures.tsx'

const meta = preview.type<{ args: LeadingArgs }>().meta({
  args: { header: generalHeader, leading: 'icon' },
  argTypes: leadingArgTypes,
  component: SettingsSection,
  decorators: [SettingSurfaceCanvas],
  parameters: settingsParameters,
  render: ({ leading, ...args }) => (
    <SettingsSection {...args}>
      <GeneralRows leading={leading} />
    </SettingsSection>
  ),
  subcomponents: {
    SettingsCollapsed,
    SettingsFields,
    SettingsRow,
    SettingsSectionDescription,
    SettingsSectionHeader,
    SettingsSectionTitle,
  },
  tags: ['autodocs'],
  title: 'Patterns/SettingSurface',
})

export const Default = meta.story()
