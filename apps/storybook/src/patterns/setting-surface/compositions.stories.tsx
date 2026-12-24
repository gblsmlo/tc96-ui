import { SettingsSection } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import {
  GroupedRows,
  generalHeader,
  type LeadingArgs,
  leadingArgTypes,
  SettingSurfaceCanvas,
  settingsParameters,
} from './setting-surface-fixtures.tsx'

const meta = preview.type<{ args: LeadingArgs }>().meta({
  args: { header: generalHeader, leading: 'icon-frame' },
  argTypes: leadingArgTypes,
  component: SettingsSection,
  decorators: [SettingSurfaceCanvas],
  parameters: settingsParameters,
  tags: ['!autodocs'],
  title: 'Patterns/SettingSurface/Compositions',
})

/** For a list whose items have items of their own, such as a category and its subcategories. */
export const Groups = meta.story({
  render: ({ leading, ...args }) => (
    <SettingsSection {...args}>
      <GroupedRows leading={leading} />
    </SettingsSection>
  ),
})
