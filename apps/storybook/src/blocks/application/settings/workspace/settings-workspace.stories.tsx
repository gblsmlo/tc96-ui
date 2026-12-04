import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsWorkspace1 } from '@tc96/ui/blocks/application/settings/workspace/settings-workspace-1'
import { SettingsWorkspace2 } from '@tc96/ui/blocks/application/settings/workspace/settings-workspace-2'
import { fn } from 'storybook/test'
import { timeZones, workspace } from '../fixtures/settings-workspace-1.ts'
import { roles, seats, team } from '../fixtures/settings-workspace-2.ts'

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
  component: SettingsWorkspace1,
  parameters: { layout: 'padded' },
  subcomponents: { SettingsWorkspace2 },
  title: 'Blocks/Application/Settings/Workspace',
} satisfies Meta<typeof SettingsWorkspace1>

export default meta

type Story = StoryObj<typeof meta>

export const General: Story = {}

export const Members: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsWorkspace2
      invitations={team.invitations}
      members={team.members}
      onInvitationAction={() => undefined}
      onInvite={() => undefined}
      onMemberAction={() => undefined}
      onRoleChange={() => undefined}
      roles={roles}
      seats={seats}
    />
  ),
}
