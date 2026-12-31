import { settingsRolePermission1Labels } from '@tc96/locales/pt-BR/blocks/settings/settings-role-permission'
import {
  SettingsRow,
  SettingsSection,
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { Switch } from '@tc96/primitives/switch'
import { useState } from 'react'
import preview from '../../../../.storybook/preview'
import { withSettingsPage } from '../shared/settings-page.tsx'
import { capabilities, roles } from './fixtures/settings-role-permissions.ts'

/** Settings sections for what each role may do in a workspace. */
const meta = preview.meta({
  component: SettingsSection,
  decorators: [withSettingsPage],
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Settings/Role Permission',
})

/** For the capabilities of one role, picked in the header and switched one by one. */
export const SettingsRolePermission1 = meta.story({
  name: 'SettingsRolePermission1',
  render: function Render() {
    const [selectedRole, setSelectedRole] = useState('editor')

    return (
      <SettingsSection
        header={
          <SettingsSectionHeader
            actions={
              <Select
                items={roles}
                onValueChange={(role) => {
                  if (role) setSelectedRole(role)
                }}
                value={selectedRole}
              >
                <SelectTrigger
                  aria-label={settingsRolePermission1Labels.role}
                  className="w-44"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectPopup
                  listProps={{
                    'aria-label': settingsRolePermission1Labels.role,
                  }}
                >
                  {roles.map((role) => (
                    <SelectItem key={role.value} value={role.value}>
                      {role.label}
                    </SelectItem>
                  ))}
                </SelectPopup>
              </Select>
            }
          >
            <SettingsSectionTitle>
              {settingsRolePermission1Labels.title}
            </SettingsSectionTitle>
            <SettingsSectionDescription>
              {settingsRolePermission1Labels.description}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        {capabilities.map((capability) => (
          <SettingsRow
            description={capability.description}
            key={`${selectedRole}-${capability.id}`}
            title={capability.title}
            trailing={
              <Switch
                aria-label={capability.title}
                defaultChecked={capability.roles.includes(selectedRole)}
              />
            }
          />
        ))}
      </SettingsSection>
    )
  },
})
