import { ViewSettingsMenu } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  inToolbar,
  SeparateTaskMenus,
  StackedTaskSettings,
  taskSettingsWithOptionIcons,
  toolbarParameters,
  viewSettingsArgs,
} from './view-settings-fixtures.tsx'

const meta = preview.meta({
  args: { ...viewSettingsArgs, onSavePreference: fn() },
  component: ViewSettingsMenu,
  decorators: [inToolbar],
  parameters: toolbarParameters,
  tags: ['!autodocs'],
  title: 'Patterns/ViewSettings/Layouts',
})

/** For layout names too long to sit beside their icons. */
export const StackedTabs = meta.story({
  render: ({ onSavePreference }) => (
    <StackedTaskSettings
      onSavePreference={() => onSavePreference?.({ value: {}, version: 1 })}
    />
  ),
})

/** For options people recognize by their icon, such as a status or a priority. */
export const OptionIcons = meta.story({
  render: ({ onSavePreference }) => (
    <ViewSettingsMenu
      onSavePreference={onSavePreference}
      schema={taskSettingsWithOptionIcons}
    />
  ),
})

/** For a toolbar with room for one button per setting. */
export const SeparateMenus = meta.story({
  render: () => <SeparateTaskMenus />,
})
