import {
  CameraIcon,
  DotsThreeIcon,
  StarIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react'
import {
  settingsWorkspace1Labels,
  settingsWorkspace2Labels,
  settingsWorkspace3Labels,
} from '@tc96/locales/pt-BR/blocks/settings/settings-workspace'
import {
  FlagProperty,
  SettingsCollapsed,
  SettingsRow,
  SettingsSection,
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Input } from '@tc96/primitives/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@tc96/primitives/input-group'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { useState } from 'react'
import preview from '../../../../.storybook/preview'
import { withSettingsPage } from '../shared/settings-page.tsx'
import {
  home,
  invitations,
  members,
  monthStartDays,
  organization,
  privateWorkspaces,
  roles,
  seats,
  timeZones,
  workspace,
} from './fixtures/settings-workspaces.ts'

/** Settings sections for a workspace: its details, its people and the spaces of a family. */
const meta = preview.meta({
  component: SettingsSection,
  decorators: [withSettingsPage],
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Settings/Workspace',
})

/** For the logo, name, address and time zone of a workspace, with its deletion apart. */
export const SettingsWorkspace1 = meta.story({
  name: 'SettingsWorkspace1',
  render: () => (
    <Stack gap="8">
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>
              {settingsWorkspace1Labels.workspaceTitle}
            </SettingsSectionTitle>
            <SettingsSectionDescription>
              {settingsWorkspace1Labels.workspaceDescription(workspace.name)}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        <SettingsRow
          description={settingsWorkspace1Labels.logoDescription}
          title={settingsWorkspace1Labels.logoTitle}
          trailing={
            <Avatar
              aria-label={settingsWorkspace1Labels.uploadLogo}
              className="group cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background"
              render={<button type="button" />}
            >
              <AvatarFallback>{workspace.initials}</AvatarFallback>
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center bg-foreground/64 text-background opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <CameraIcon aria-hidden="true" className="size-4" />
              </span>
            </Avatar>
          }
        />
        <SettingsRow
          title={settingsWorkspace1Labels.nameLabel}
          trailing={
            <Input
              aria-label={settingsWorkspace1Labels.nameLabel}
              className="w-64"
              defaultValue={workspace.name}
            />
          }
        />
        <SettingsRow
          description={settingsWorkspace1Labels.urlDescription}
          title={settingsWorkspace1Labels.urlLabel}
          trailing={
            <InputGroup className="w-64">
              <InputGroupAddon>
                <InputGroupText>
                  {settingsWorkspace1Labels.urlPrefix}
                </InputGroupText>
              </InputGroupAddon>
              <InputGroupInput
                aria-label={settingsWorkspace1Labels.urlLabel}
                defaultValue={workspace.slug}
              />
            </InputGroup>
          }
        />
        <SettingsRow
          description={settingsWorkspace1Labels.timeZoneDescription}
          title={settingsWorkspace1Labels.timeZoneLabel}
          trailing={
            <Select defaultValue={workspace.timeZone} items={timeZones}>
              <SelectTrigger
                aria-label={settingsWorkspace1Labels.timeZoneLabel}
                className="w-64"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectPopup
                listProps={{
                  'aria-label': settingsWorkspace1Labels.timeZoneLabel,
                }}
              >
                {timeZones.map((timeZone) => (
                  <SelectItem key={timeZone.value} value={timeZone.value}>
                    {timeZone.label}
                  </SelectItem>
                ))}
              </SelectPopup>
            </Select>
          }
        />
      </SettingsSection>
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>
              {settingsWorkspace1Labels.dangerTitle}
            </SettingsSectionTitle>
          </SettingsSectionHeader>
        }
      >
        <SettingsRow
          description={settingsWorkspace1Labels.deleteDescription}
          title={settingsWorkspace1Labels.deleteTitle}
          trailing={
            <Button size="sm" variant="destructive">
              {settingsWorkspace1Labels.deleteWorkspace}
            </Button>
          }
        />
      </SettingsSection>
    </Stack>
  ),
})

/** For who is in a workspace, the role of each person and the invitations not answered yet. */
export const SettingsWorkspace2 = meta.story({
  name: 'SettingsWorkspace2',
  render: () => (
    <Stack gap="8">
      <SettingsSection
        header={
          <SettingsSectionHeader
            actions={
              <Button size="sm">{settingsWorkspace2Labels.invite}</Button>
            }
          >
            <SettingsSectionTitle>
              {settingsWorkspace2Labels.title}
            </SettingsSectionTitle>
            <SettingsSectionDescription>
              {settingsWorkspace2Labels.seats(
                seats.used,
                seats.limit,
                seats.plan,
              )}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        {members.map((member) => (
          <SettingsRow
            description={member.email}
            key={member.id}
            leading={
              <Avatar>
                <AvatarFallback>{member.initials}</AvatarFallback>
              </Avatar>
            }
            title={member.name}
            trailing={
              member.canChangeRole ? (
                <Stack align="center" direction="row" gap="3">
                  <Select defaultValue={member.role} items={roles}>
                    <SelectTrigger
                      aria-label={settingsWorkspace2Labels.memberRole(
                        member.name,
                      )}
                      className="w-32"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectPopup
                      listProps={{
                        'aria-label': settingsWorkspace2Labels.memberRole(
                          member.name,
                        ),
                      }}
                    >
                      {roles.map((role) => (
                        <SelectItem key={role.value} value={role.value}>
                          {role.label}
                        </SelectItem>
                      ))}
                    </SelectPopup>
                  </Select>
                  <Menu>
                    <MenuTrigger
                      aria-label={settingsWorkspace2Labels.actions(member.name)}
                      render={<Button size="icon-sm" variant="ghost" />}
                    >
                      <DotsThreeIcon aria-hidden="true" />
                    </MenuTrigger>
                    <MenuPopup align="end">
                      <MenuItem variant="destructive">
                        {settingsWorkspace2Labels.removeMember}
                      </MenuItem>
                    </MenuPopup>
                  </Menu>
                </Stack>
              ) : (
                <Stack align="center" direction="row" gap="3">
                  <Text className="w-36 px-3" foreground="muted" size="sm">
                    {settingsWorkspace2Labels.owner}
                  </Text>
                  <span aria-hidden="true" className="size-8 sm:size-7" />
                </Stack>
              )
            }
          />
        ))}
      </SettingsSection>
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>
              {settingsWorkspace2Labels.invitationsTitle}
            </SettingsSectionTitle>
          </SettingsSectionHeader>
        }
      >
        {invitations.map((invitation) => (
          <SettingsRow
            description={settingsWorkspace2Labels.invitationMeta(
              invitation.role,
              invitation.sent,
            )}
            key={invitation.id}
            title={invitation.email}
            trailing={
              <Stack align="center" direction="row" gap="3">
                <Badge variant="outline">
                  {settingsWorkspace2Labels.pending}
                </Badge>
                <Menu>
                  <MenuTrigger
                    aria-label={settingsWorkspace2Labels.actions(
                      invitation.email,
                    )}
                    render={<Button size="icon-sm" variant="ghost" />}
                  >
                    <DotsThreeIcon aria-hidden="true" />
                  </MenuTrigger>
                  <MenuPopup align="end">
                    <MenuItem>
                      {settingsWorkspace2Labels.resendInvitation}
                    </MenuItem>
                    <MenuItem variant="destructive">
                      {settingsWorkspace2Labels.revokeInvitation}
                    </MenuItem>
                  </MenuPopup>
                </Menu>
              </Stack>
            }
          />
        ))}
      </SettingsSection>
    </Stack>
  ),
})

/** For a family that shares a home while each person keeps private workspaces, one of them the default. */
export const SettingsWorkspace3 = meta.story({
  name: 'SettingsWorkspace3',
  render: function Render() {
    const [defaultId, setDefaultId] = useState<string>(home.id)
    const days = monthStartDays.map((day) => ({
      label: settingsWorkspace3Labels.monthStartDayOption(day),
      value: String(day),
    }))

    return (
      <Stack gap="8">
        <SettingsSection
          header={
            <SettingsSectionHeader>
              <SettingsSectionTitle>
                {settingsWorkspace3Labels.organizationTitle}
              </SettingsSectionTitle>
            </SettingsSectionHeader>
          }
        >
          <SettingsRow
            description={settingsWorkspace3Labels.organizationDescription(
              organization.kind,
            )}
            leading={
              <IconFrame shape="rounded">
                <UsersThreeIcon aria-hidden="true" className="size-4" />
              </IconFrame>
            }
            title={organization.name}
            trailing={
              <Badge variant="outline">
                {settingsWorkspace3Labels.organizationKind(organization.kind)}
              </Badge>
            }
          />
        </SettingsSection>
        <SettingsSection
          header={
            <SettingsSectionHeader>
              <SettingsSectionTitle>
                {settingsWorkspace3Labels.homeTitle}
              </SettingsSectionTitle>
              <SettingsSectionDescription>
                {settingsWorkspace3Labels.homeDescription}
              </SettingsSectionDescription>
            </SettingsSectionHeader>
          }
        >
          <SettingsCollapsed
            actions={
              <>
                <FlagProperty
                  active={home.id === defaultId}
                  activeIcon={StarIcon}
                  label={settingsWorkspace3Labels.default}
                />
                <Menu>
                  <MenuTrigger
                    aria-label={settingsWorkspace3Labels.actions(home.name)}
                    render={<Button size="icon-sm" variant="ghost" />}
                  >
                    <DotsThreeIcon aria-hidden="true" />
                  </MenuTrigger>
                  <MenuPopup align="end">
                    <MenuItem>{settingsWorkspace3Labels.rename}</MenuItem>
                    {home.id === defaultId ? null : (
                      <MenuItem onClick={() => setDefaultId(home.id)}>
                        {settingsWorkspace3Labels.makeDefault}
                      </MenuItem>
                    )}
                  </MenuPopup>
                </Menu>
              </>
            }
            nested
            title={home.name}
          >
            <SettingsRow
              description={home.members}
              title={settingsWorkspace3Labels.members}
              trailing={
                <Button
                  aria-label={settingsWorkspace3Labels.changeMembersOf(
                    home.name,
                  )}
                  size="sm"
                  variant="outline"
                >
                  {settingsWorkspace3Labels.changeMembers}
                </Button>
              }
            />
            <SettingsRow
              title={settingsWorkspace3Labels.monthStartDay}
              trailing={
                <Select defaultValue={String(home.monthStartDay)} items={days}>
                  <SelectTrigger
                    aria-label={settingsWorkspace3Labels.monthStartDayOf(
                      home.name,
                    )}
                    className="w-44"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectPopup
                    listProps={{
                      'aria-label': settingsWorkspace3Labels.monthStartDayOf(
                        home.name,
                      ),
                    }}
                  >
                    {days.map((day) => (
                      <SelectItem key={day.value} value={day.value}>
                        {day.label}
                      </SelectItem>
                    ))}
                  </SelectPopup>
                </Select>
              }
            />
            <SettingsRow
              description={settingsWorkspace3Labels.splitRule(home.splitRule)}
              title={settingsWorkspace3Labels.split}
              trailing={
                <Button size="sm" variant="outline">
                  {settingsWorkspace3Labels.agreement}
                </Button>
              }
            />
          </SettingsCollapsed>
        </SettingsSection>
        <SettingsSection
          header={
            <SettingsSectionHeader
              actions={
                <Button size="sm">
                  {settingsWorkspace3Labels.newWorkspace}
                </Button>
              }
            >
              <SettingsSectionTitle>
                {settingsWorkspace3Labels.privateTitle}
              </SettingsSectionTitle>
              <SettingsSectionDescription>
                {settingsWorkspace3Labels.privateDescription}
              </SettingsSectionDescription>
            </SettingsSectionHeader>
          }
        >
          <div>
            {privateWorkspaces.map(({ id, monthStartDay, name }) => (
              <SettingsCollapsed
                actions={
                  <>
                    <FlagProperty
                      active={id === defaultId}
                      activeIcon={StarIcon}
                      label={settingsWorkspace3Labels.default}
                    />
                    <Menu>
                      <MenuTrigger
                        aria-label={settingsWorkspace3Labels.actions(name)}
                        render={<Button size="icon-sm" variant="ghost" />}
                      >
                        <DotsThreeIcon aria-hidden="true" />
                      </MenuTrigger>
                      <MenuPopup align="end">
                        <MenuItem>{settingsWorkspace3Labels.rename}</MenuItem>
                        {id === defaultId ? null : (
                          <>
                            <MenuItem onClick={() => setDefaultId(id)}>
                              {settingsWorkspace3Labels.makeDefault}
                            </MenuItem>
                            <MenuItem variant="destructive">
                              {settingsWorkspace3Labels.archive}
                            </MenuItem>
                          </>
                        )}
                      </MenuPopup>
                    </Menu>
                  </>
                }
                key={id}
                nested
                title={name}
              >
                <SettingsRow
                  description={settingsWorkspace3Labels.privateMembers}
                  title={settingsWorkspace3Labels.members}
                />
                <SettingsRow
                  title={settingsWorkspace3Labels.monthStartDay}
                  trailing={
                    <Select defaultValue={String(monthStartDay)} items={days}>
                      <SelectTrigger
                        aria-label={settingsWorkspace3Labels.monthStartDayOf(
                          name,
                        )}
                        className="w-44"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectPopup
                        listProps={{
                          'aria-label':
                            settingsWorkspace3Labels.monthStartDayOf(name),
                        }}
                      >
                        {days.map((day) => (
                          <SelectItem key={day.value} value={day.value}>
                            {day.label}
                          </SelectItem>
                        ))}
                      </SelectPopup>
                    </Select>
                  }
                />
              </SettingsCollapsed>
            ))}
          </div>
        </SettingsSection>
      </Stack>
    )
  },
})
