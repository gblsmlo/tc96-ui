import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsWorkspace1 as SettingsWorkspace1Block } from '@tc96/blocks/settings/settings-workspace/settings-workspace-1'
import { SettingsWorkspace2 as SettingsWorkspace2Block } from '@tc96/blocks/settings/settings-workspace/settings-workspace-2'
import { SettingsWorkspace3 as SettingsWorkspace3Block } from '@tc96/blocks/settings/settings-workspace/settings-workspace-3'
import { type ComponentProps, useState } from 'react'
import { fn } from 'storybook/test'
import { timeZones, workspace } from '../fixtures/settings-workspace-1.ts'
import { roles, seats, team } from '../fixtures/settings-workspace-2.ts'
import { settingsWorkspace1PtBr } from './fixtures/settings-workspace-1-texts.ts'
import { settingsWorkspace2PtBr } from './fixtures/settings-workspace-2-texts.ts'
import { settingsWorkspace3Data } from './fixtures/settings-workspace-3.ts'
import { settingsWorkspace3PtBr } from './fixtures/settings-workspace-3-texts.ts'
import { withSettingsPage } from '../shared/settings-page.tsx'

const meta = {
  args: {
    initials: workspace.initials,
    name: workspace.name,
    onDeleteWorkspace: fn(),
    onNameCommit: fn(),
    onSlugCommit: fn(),
    onTimeZoneChange: fn(),
    onUploadLogo: fn(),
    slug: workspace.slug,
    timeZone: workspace.timeZone,
    timeZones,
  },
  component: SettingsWorkspace1Block,
  decorators: [withSettingsPage],
  parameters: { layout: 'padded' },
  subcomponents: {
    SettingsWorkspace2: SettingsWorkspace2Block,
    SettingsWorkspace3: SettingsWorkspace3Block,
  },
  tags: ['!autodocs'],
  title: 'Blocks/Settings/Workspace',
} satisfies Meta<typeof SettingsWorkspace1Block>

export default meta

function Team(props: Readonly<ComponentProps<typeof SettingsWorkspace2Block>>) {
  const [members, setMembers] = useState(props.members)

  return (
    <SettingsWorkspace2Block
      {...settingsWorkspace2PtBr}
      {...props}
      members={members}
      onRoleChange={(id, role) =>
        setMembers((current) =>
          current.map((member) =>
            member.id === id ? { ...member, role } : member,
          ),
        )
      }
    />
  )
}

function HomeAndPrivate() {
  const [workspaces, setWorkspaces] = useState(
    settingsWorkspace3Data.workspaces,
  )
  const [defaultWorkspaceId, setDefaultWorkspaceId] = useState(
    settingsWorkspace3Data.defaultWorkspaceId,
  )

  return (
    <SettingsWorkspace3Block
      {...settingsWorkspace3PtBr}
      defaultWorkspaceId={defaultWorkspaceId}
      locale="pt-BR"
      onCreate={() => undefined}
      onMonthStartDayChange={(id, monthStartDay) =>
        setWorkspaces((current) =>
          current.map((workspace) =>
            workspace.id === id ? { ...workspace, monthStartDay } : workspace,
          ),
        )
      }
      onWorkspaceAction={(id, action) => {
        if (action === 'make-default') setDefaultWorkspaceId(id)
      }}
      organization={settingsWorkspace3Data.organization}
      workspaces={workspaces}
    />
  )
}

type Story = StoryObj<typeof meta>

export const SettingsWorkspace1: Story = {
  args: { ...settingsWorkspace1PtBr },
  name: 'SettingsWorkspace1',
}

export const SettingsWorkspace2: Story = {
  name: 'SettingsWorkspace2',
  parameters: { controls: { disable: true } },
  render: () => (
    <Team
      invitations={team.invitations}
      members={team.members}
      onInvitationAction={() => undefined}
      onInvite={() => undefined}
      onMemberAction={() => undefined}
      roles={roles}
      seats={seats}
    />
  ),
}

export const SettingsWorkspace3: Story = {
  name: 'SettingsWorkspace3',
  parameters: { controls: { disable: true } },
  render: () => <HomeAndPrivate />,
}
