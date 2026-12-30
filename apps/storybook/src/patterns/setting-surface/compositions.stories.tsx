import { AtIcon, BellIcon, GlobeIcon } from '@phosphor-icons/react'
import {
  SettingsCollapsed,
  SettingsRow,
  SettingsSection,
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns'
import { IconFrame } from '@tc96/primitives/icon-frame'
import preview from '../../../.storybook/preview'
import {
  SettingSurfaceCanvas,
  settingsParameters,
} from './setting-surface-fixtures.tsx'

const meta = preview.meta({
  args: {
    header: (
      <SettingsSectionHeader>
        <SettingsSectionTitle>General</SettingsSectionTitle>
        <SettingsSectionDescription>
          Applies to everyone in the workspace.
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  component: SettingsSection,
  decorators: [SettingSurfaceCanvas],
  parameters: { ...settingsParameters, controls: { disable: true } },
  tags: ['!autodocs'],
  title: 'Patterns/SettingSurface/Compositions',
})

/** For a list whose items have items of their own, such as a category and its subcategories. */
export const Groups = meta.story({
  args: {
    children: (
      <div>
        <SettingsCollapsed title="Identity">
          <SettingsRow
            description="Shown in the sidebar and in invitations"
            leading={
              <IconFrame shape="rounded">
                <AtIcon aria-hidden="true" />
              </IconFrame>
            }
            title="Workspace name"
            trailing="Acme Legal"
          />
          <SettingsRow
            description="The language of menus and messages"
            leading={
              <IconFrame shape="rounded">
                <GlobeIcon aria-hidden="true" />
              </IconFrame>
            }
            title="Language"
            trailing="English"
          />
        </SettingsCollapsed>
        <SettingsCollapsed title="Notifications">
          <SettingsRow
            description="Sends a summary of the day's activity"
            leading={
              <IconFrame shape="rounded">
                <BellIcon aria-hidden="true" />
              </IconFrame>
            }
            title="Email notifications"
            trailing="On"
          />
        </SettingsCollapsed>
      </div>
    ),
  },
})
