import {
  ViewSettings,
  ViewSettingsFilterSection,
  ViewSettingsMenu,
  ViewSettingsMenuButton,
  ViewSettingsRadioMenu,
  ViewSettingsSection,
  ViewSettingsSubmenu,
} from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import {
  inToolbar,
  toolbarParameters,
  viewSettingsArgs,
} from './view-settings-fixtures.tsx'

const meta = preview.meta({
  args: viewSettingsArgs,
  component: ViewSettingsMenu,
  decorators: [inToolbar],
  parameters: toolbarParameters,
  subcomponents: {
    ViewSettings,
    ViewSettingsFilterSection,
    ViewSettingsMenuButton,
    ViewSettingsRadioMenu,
    ViewSettingsSection,
    ViewSettingsSubmenu,
  },
  tags: ['autodocs'],
  title: 'Patterns/ViewSettings',
})

export const Default = meta.story()
