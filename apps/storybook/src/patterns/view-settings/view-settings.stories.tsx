import {
  ViewSettings,
  ViewSettingsFilterSection,
  ViewSettingsMenu,
  ViewSettingsMenuButton,
  ViewSettingsRadioMenu,
  ViewSettingsSection,
  ViewSettingsSubmenu,
} from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  documentSettings,
  inToolbar,
  viewSettingsControls,
} from './view-settings-fixtures.tsx'

const meta = preview.meta({
  args: {
    onSavePreference: fn(),
    schema: documentSettings,
  },
  component: ViewSettingsMenu,
  decorators: [inToolbar],
  parameters: { controls: viewSettingsControls, layout: 'padded' },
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
