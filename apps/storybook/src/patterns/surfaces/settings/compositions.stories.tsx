import { SettingsCollapsed, SettingsRow, SettingsSection } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { generalHeader, settingsParameters } from './settings-fixtures.tsx'

const meta = preview.meta({
  args: { header: generalHeader },
  component: SettingsSection,
  parameters: settingsParameters,
  tags: ['!autodocs'],
  title: 'Patterns/Surfaces/Settings/Compositions',
})

/** For a list whose items have items of their own, such as a category and its subcategories. */
export const Groups = meta.story({
  args: {
    children: (
      <div>
        <SettingsCollapsed title="Identity">
          <SettingsRow
            description="Shown in the sidebar and in invitations"
            title="Workspace name"
            trailing="Acme Legal"
          />
          <SettingsRow
            description="The language of menus and messages"
            title="Language"
            trailing="English"
          />
        </SettingsCollapsed>
        <SettingsCollapsed title="Notifications">
          <SettingsRow
            description="Sends a summary of the day's activity"
            title="Email notifications"
            trailing="On"
          />
        </SettingsCollapsed>
      </div>
    ),
  },
})
